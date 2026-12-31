import fs from 'node:fs';
import { parseEnv } from 'node:util';
import nodemailer, { type SendMailOptions } from 'nodemailer';
import { issueEmail } from './issueEmail.ts';
import type { FeedbackRow } from './store.ts';

export const NOTIFY_EMAIL = 'ronakpanchal048@gmail.com';
const NOTIFY_TYPE = 'Issue';
/** Waits before trying again when the mail server cannot be reached. */
const RETRY_AFTER_MS = [30_000, 5 * 60_000];
const TIMEOUT_MS = 20_000;

export interface MailSettings {
  host: string;
  port: number;
  user: string;
  password: string;
}

/** Reads the settings each time, so a change in .env works without a restart. */
function readMailSettings(envFile: string): MailSettings | null {
  const env = { ...(fs.existsSync(envFile) ? parseEnv(fs.readFileSync(envFile, 'utf8')) : {}), ...process.env };
  const { SMTP_HOST: host, SMTP_PORT: port, SMTP_USER: user, SMTP_PASSWORD: password } = env;
  return host && user && password ? { host, port: Number(port) || 465, user, password } : null;
}

export async function sendMail(
  { host, port, user, password }: MailSettings,
  message: Pick<SendMailOptions, 'subject' | 'text' | 'html' | 'replyTo' | 'attachments'>
) {
  const isLocal = host === '127.0.0.1' || host === 'localhost';
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    // Never send the password over an unencrypted connection.
    requireTLS: !isLocal,
    auth: { user, pass: password },
    connectionTimeout: TIMEOUT_MS,
    greetingTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    await transport.sendMail({
      from: { name: 'ePaper Journal website', address: user },
      to: NOTIFY_EMAIL,
      headers: { 'Auto-Submitted': 'auto-generated' },
      ...message,
    });
  } finally {
    transport.close();
  }
}

/** A wrong password or a refused message will not improve by trying again. */
function isPermanent(error: unknown) {
  const { code, responseCode } = error as { code?: string; responseCode?: number };
  return code === 'EAUTH' || (responseCode ?? 0) >= 500;
}

/**
 * Emails support about each saved issue. It runs after the visitor has their answer, and a failure is only
 * logged: the issue is already in feedback.xlsx.
 */
export function createIssueNotifier(envFile: string, retryAfter = RETRY_AFTER_MS) {
  const attempt = async (row: FeedbackRow, tries: number): Promise<void> => {
    const settings = readMailSettings(envFile);
    if (!settings) {
      console.warn(`[feedback] No email sent for ${row.ID}: run \`npm run email:setup\` first.`);
      return;
    }
    try {
      await sendMail(settings, issueEmail(row));
      console.log(`[feedback] Email sent to ${NOTIFY_EMAIL} for ${row.ID}`);
    } catch (error) {
      const wait = isPermanent(error) ? undefined : retryAfter[tries];
      const reason = error instanceof Error ? error.message : error;
      console.error(`[feedback] Email for ${row.ID} failed${wait === undefined ? '' : ', trying again later'}: ${reason}`);
      if (wait !== undefined) setTimeout(() => void attempt(row, tries + 1), wait).unref();
    }
  };
  return (row: FeedbackRow) => {
    if (row.Type === NOTIFY_TYPE) void attempt(row, 0);
  };
}
