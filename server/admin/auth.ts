import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import fs from 'node:fs';
import type { IncomingMessage } from 'node:http';
import { parseEnv, promisify } from 'node:util';
import { HttpError, visitorAddress } from '../http.ts';

const COOKIE = 'epj_admin';
const IDLE_MS = 30 * 60 * 1000;
const MAX_AGE_MS = 8 * 60 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 5;
const MAX_WAITING_LOGINS = 20;

const KEY_LENGTH = 32;
const COST = { N: 2 ** 16, r: 8, p: 2, maxmem: 128 * 1024 * 1024 };
const deriveKey = promisify<string, Buffer, number, typeof COST, Buffer>(scrypt);

const sha256 = (value: string) => createHash('sha256').update(value).digest();

/** Salted scrypt hash, written as scrypt:<salt>:<key>. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await deriveKey(password.normalize(), salt, KEY_LENGTH, COST);
  return `scrypt:${salt.toString('hex')}:${key.toString('hex')}`;
}

async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const [, salt, key] = hash.split(':');
  const actual = await deriveKey(password.normalize(), Buffer.from(salt, 'hex'), KEY_LENGTH, COST);
  return timingSafeEqual(actual, Buffer.from(key, 'hex'));
}

interface Credentials {
  username: string;
  hash: string;
}

/** Reads the login each time, so a new password works at once and signs out everyone using the old one. */
function readCredentials(envFile: string): Credentials | null {
  const env = { ...(fs.existsSync(envFile) ? parseEnv(fs.readFileSync(envFile, 'utf8')) : {}), ...process.env };
  const username = env.ADMIN_USERNAME;
  const hash = env.ADMIN_PASSWORD_HASH;
  if (!username || !hash) return null;
  if (!/^scrypt:[0-9a-f]{32}:[0-9a-f]{64}$/.test(hash)) {
    console.error('[admin] ADMIN_PASSWORD_HASH is not valid. Run `npm run admin:setup`.');
    return null;
  }
  return { username, hash };
}

function sessionToken(req: IncomingMessage): string | undefined {
  return req.headers.cookie
    ?.split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
}

/** Plain http is only allowed on this computer or a local network address, for testing. */
function isLocalHost(req: IncomingMessage): boolean {
  const host = (req.headers.host ?? '').replace(/:\d+$/, '');
  return host === 'localhost' || /^\[.*\]$/.test(host) || /^\d+(\.\d+){3}$/.test(host);
}

function cookie(req: IncomingMessage, value: string, maxAgeMs: number): string {
  const secure = req.headers['x-forwarded-proto'] === 'https' || !isLocalHost(req);
  return `${COOKIE}=${value}; Path=/admin; Max-Age=${maxAgeMs / 1000}; HttpOnly; SameSite=Strict${secure ? '; Secure' : ''}`;
}

export function createAuth(envFile: string) {
  // Only a hash of each session token is kept, and only in memory, so a restart signs everyone out.
  const sessions = new Map<string, { createdAt: number; usedAt: number; login: string }>();
  let attempts: Array<{ time: number; visitor: string }> = [];
  let checking: Promise<unknown> = Promise.resolve();
  let waiting = 0;

  const sessionId = (token: string) => sha256(token).toString('hex');
  const loginId = ({ username, hash }: Credentials) => sha256(`${username}\n${hash}`).toString('hex');
  const isExpired = (session: { createdAt: number; usedAt: number }, now: number) =>
    now - session.usedAt > IDLE_MS || now - session.createdAt > MAX_AGE_MS;

  /** Checking a password is slow on purpose, so only one is checked at a time. */
  async function verifyInTurn(password: string, hash: string): Promise<boolean> {
    if (waiting >= MAX_WAITING_LOGINS) throw new HttpError(503, 'The server is busy. Please try again shortly.');
    waiting++;
    const result = checking.then(() => verifyPassword(password, hash));
    checking = result.catch(() => {}).finally(() => waiting--);
    return result;
  }

  return {
    isSignedIn(req: IncomingMessage): boolean {
      const token = sessionToken(req);
      const session = token && sessions.get(sessionId(token));
      if (!token || !session) return false;
      const now = Date.now();
      const credentials = readCredentials(envFile);
      if (!credentials || session.login !== loginId(credentials) || isExpired(session, now)) {
        sessions.delete(sessionId(token));
        return false;
      }
      session.usedAt = now;
      return true;
    },

    /** Returns the session cookie, or throws if the login is wrong. */
    async signIn(req: IncomingMessage, username: unknown, password: unknown): Promise<string> {
      const credentials = readCredentials(envFile);
      if (!credentials) throw new HttpError(503, 'Admin login is not set up yet. Run "npm run admin:setup" on the server.');
      if (typeof username !== 'string' || typeof password !== 'string' || !username || !password) {
        throw new HttpError(400, 'Enter your username and password.');
      }

      const now = Date.now();
      const visitor = visitorAddress(req);
      attempts = attempts.filter((attempt) => now - attempt.time < LOGIN_WINDOW_MS);
      if (attempts.filter((attempt) => attempt.visitor === visitor).length >= MAX_LOGIN_ATTEMPTS) {
        throw new HttpError(429, 'Too many attempts. Please try again in 15 minutes.');
      }
      // Counted before the check, so sending many guesses at once does not get around the limit.
      attempts.push({ time: now, visitor });

      // The password is checked even for an unknown username, so timing does not reveal which was wrong.
      const passwordOk = await verifyInTurn(password, credentials.hash);
      const usernameOk = timingSafeEqual(sha256(username.trim()), sha256(credentials.username));
      if (!passwordOk || !usernameOk) throw new HttpError(401, 'Incorrect username or password.');

      attempts = attempts.filter((attempt) => attempt.visitor !== visitor);
      for (const [id, session] of sessions) if (isExpired(session, now)) sessions.delete(id);
      const previous = sessionToken(req);
      if (previous) sessions.delete(sessionId(previous));
      const token = randomBytes(32).toString('base64url');
      sessions.set(sessionId(token), { createdAt: Date.now(), usedAt: Date.now(), login: loginId(credentials) });
      return cookie(req, token, MAX_AGE_MS);
    },

    /** Ends the session on the server and returns a cookie that clears it in the browser. */
    signOut(req: IncomingMessage): string {
      const token = sessionToken(req);
      if (token) sessions.delete(sessionId(token));
      return cookie(req, '', 0);
    },
  };
}
