// Run with `npm run email:setup`. Sends a test email, then saves the mailbox settings in .env.
import fs from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { Writable } from 'node:stream';
import { NOTIFY_EMAIL, sendMail } from './notify.ts';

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
const ask = async (question: string, fallback: string) =>
  (await terminal.question(`${question} [${fallback}]: `)).trim() || fallback;

console.log(`Issues will be emailed to ${NOTIFY_EMAIL}. Press Enter to accept a value in [brackets].\n`);
const host = await ask('Outgoing mail server', 'smtppro.zoho.in');
const port = Number(await ask('Port', '465'));
const user = await ask('Mailbox that sends the email', 'support@epaperjournal.com');
process.stdout.write('Password for that mailbox, or its app password (not shown): ');
hidden = true;
const password = (await terminal.question('')).trim();
hidden = false;
terminal.close();

console.log('\nSending a test email…');
try {
  await sendMail({ host, port, user, password }, {
    subject: 'Test: issue emails are working',
    text: 'New issues from the feedback form will arrive at this address.',
  });
} catch (error) {
  console.error(`It could not be sent, so nothing was saved: ${error instanceof Error ? error.message : error}`);
  process.exit(1);
}

// Quoted, so characters such as # stay part of the password. Other settings in .env are kept.
const quote = (value: string) => (value.includes("'") ? `\`${value}\`` : `'${value}'`);
const current = fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf8') : '';
const others = current.split(/\r?\n/).filter((line) => !/^\s*SMTP_(HOST|PORT|USER|PASSWORD)\s*=/.test(line));
const content = `${others.join('\n').trimEnd()}\n\nSMTP_HOST=${host}\nSMTP_PORT=${port}\nSMTP_USER=${user}\nSMTP_PASSWORD=${quote(password)}\n`;
fs.writeFileSync(envFile, content.trimStart(), { mode: 0o600 });
console.log(`Sent. Check the inbox of ${NOTIFY_EMAIL}, and its spam folder. The settings are saved in .env.`);
