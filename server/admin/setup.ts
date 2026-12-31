// Run with `npm run admin:setup`. Saves the admin login in .env, with the password hashed.
import fs from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { Writable } from 'node:stream';
import { hashPassword } from './auth.ts';

const MIN_LENGTH = 12;
const envFile = path.resolve(import.meta.dirname, '../../.env');

if (!process.stdin.isTTY) {
  console.error('Run this in a normal terminal window, so the password can be typed without being shown.');
  process.exit(1);
}

let hidden = false;
const output = new Writable({
  write(chunk, _encoding, done) {
    if (!hidden) process.stdout.write(chunk);
    done();
  },
});
const terminal = createInterface({ input: process.stdin, output, terminal: true });
const askHidden = async (question: string) => {
  process.stdout.write(question);
  hidden = true;
  const answer = await terminal.question('');
  hidden = false;
  process.stdout.write('\n');
  return answer;
};

let username = '';
while (!/^[\w.@-]{3,64}$/.test(username)) {
  username = (await terminal.question('Admin username (3 or more letters, numbers or . _ @ -): ')).trim();
}
let password = '';
for (;;) {
  password = await askHidden(`Password (at least ${MIN_LENGTH} characters, not shown): `);
  if (password.length < MIN_LENGTH) console.log('That password is too short.');
  else if (password !== (await askHidden('Repeat the password: '))) console.log('The passwords do not match.');
  else break;
}
terminal.close();

// Other settings in .env are kept.
const current = fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf8') : '';
const others = current.split(/\r?\n/).filter((line) => !/^\s*ADMIN_(USERNAME|PASSWORD_HASH)\s*=/.test(line));
const content = `${others.join('\n').trimEnd()}\n\nADMIN_USERNAME=${username}\nADMIN_PASSWORD_HASH=${await hashPassword(password)}\n`;
fs.writeFileSync(envFile, content.trimStart(), { mode: 0o600 });
console.log(`Saved to ${envFile}. Sign in at /admin.`);
