import assert from 'node:assert/strict';
import { mkdtemp, rm, stat, writeFile } from 'node:fs/promises';
import { createServer as createHttpServer } from 'node:http';
import { createServer, type AddressInfo, type Server } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { issueEmail } from '../server/feedback/issueEmail.ts';
import { createIssueNotifier } from '../server/feedback/notify.ts';
import { createFeedbackHandler } from '../server/feedback/submit.ts';

// Uses a pretend mail server on this computer and a temporary workbook. No real email is sent.
let dir: string;
let mail: Server;
let form: ReturnType<typeof createHttpServer>;
let received: Array<{ to: string; body: string }> = [];
let refusals = 0;
let connections = 0;
const envFile = () => path.join(dir, '.env');
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const port = (server: { address(): unknown }) => (server.address() as AddressInfo).port;

async function until(check: () => boolean) {
  for (let i = 0; i < 100 && !check(); i++) await wait(30);
  assert.ok(check(), 'timed out');
}

const send = async (data: Record<string, string>) => {
  const response = await fetch(`http://127.0.0.1:${port(form)}/api/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': `10.0.0.${Math.floor(Math.random() * 250)}` },
    body: JSON.stringify({ type: 'Issue', area: 'Mood', subject: 'Broken', message: 'It fails', device: '', rating: '', email: '', ...data }),
  });
  return { status: response.status, body: await response.json() };
};
const useMailServer = () =>
  writeFile(envFile(), `SMTP_HOST=127.0.0.1\nSMTP_PORT=${port(mail)}\nSMTP_USER=site@example.com\nSMTP_PASSWORD='a#b$c'\n`);

before(async () => {
  dir = await mkdtemp(path.join(os.tmpdir(), 'epj-notify-'));
  mail = createServer((socket) => {
    connections++;
    let data = '';
    let to = '';
    let inBody = false;
    socket.on('error', () => {});
    socket.write('220 test\r\n');
    socket.on('data', (chunk) => {
      data += chunk;
      if (inBody) {
        const end = data.indexOf('\r\n.\r\n');
        if (end < 0) return;
        received.push({ to, body: data.slice(0, end) });
        data = '';
        inBody = false;
        return void socket.write('250 saved\r\n');
      }
      for (let end = data.indexOf('\r\n'); end >= 0 && !inBody; end = data.indexOf('\r\n')) {
        const line = data.slice(0, end);
        data = data.slice(end + 2);
        if (/^EHLO/i.test(line)) socket.write('250-test\r\n250 AUTH PLAIN\r\n');
        else if (/^AUTH PLAIN/i.test(line)) {
          const login = Buffer.from(line.split(' ')[2], 'base64').toString();
          socket.write(login === '\0site@example.com\0a#b$c' ? '235 ok\r\n' : '535 wrong password\r\n');
        } else if (/^MAIL/i.test(line) && refusals > 0) {
          refusals--;
          socket.write('451 try later\r\n');
        } else if (/^RCPT/i.test(line)) {
          to = line;
          socket.write('250 ok\r\n');
        } else if (/^DATA/i.test(line)) {
          inBody = true;
          socket.write('354 go\r\n');
        } else if (/^QUIT/i.test(line)) socket.end('221 bye\r\n');
        else socket.write('250 ok\r\n');
      }
    });
  });
  await new Promise<void>((done) => mail.listen(0, '127.0.0.1', done));
  const handler = createFeedbackHandler(path.join(dir, 'feedback.xlsx'), createIssueNotifier(envFile(), [50, 50]));
  form = createHttpServer((req, res) => void handler(req, res));
  await new Promise<void>((done) => form.listen(0, '127.0.0.1', done));
  await useMailServer();
});

after(async () => {
  form.close();
  mail.close();
  await rm(dir, { recursive: true, force: true });
});

test('an issue is emailed to support with its details', async () => {
  received = [];
  const { status, body } = await send({
    subject: 'Sync fails', message: 'Line one\nLine two', device: 'Pixel 8', rating: 'Poor', email: 'reader@example.com',
  });
  assert.equal(status, 200);
  await until(() => received.length === 1);
  const [{ to, body: text }] = received;
  assert.match(to, /<support@epaperjournal\.com>/);
  assert.match(text, /^Subject: New issue: Sync fails\r$/m);
  assert.match(text, /^Reply-To: reader@example\.com\r$/m);
  assert.match(text, /^Content-Type: text\/html/m);
  assert.match(text, /^Content-I[Dd]: <logo@epaperjournal\.com>/m);
  for (const part of ['Area: Mood', 'Device: Pixel 8', 'Rating: Poor', 'Line one\r\nLine two', body.id]) {
    assert.ok(text.includes(part), part);
  }
});

test('other types, rejected forms and bots send no email', async () => {
  received = [];
  const before = connections;
  for (const type of ['Suggestion', 'Feedback', 'Concern', 'Other']) assert.equal((await send({ type })).status, 200);
  assert.equal((await send({ subject: '' })).status, 400);
  assert.equal((await send({ website: 'spam' })).status, 200);
  await wait(200);
  assert.equal(connections, before);
});

test('a visitor cannot add headers or recipients', async () => {
  received = [];
  await send({ subject: 'Hi\r\nBcc: victim@example.com', email: 'a,victim@example.com' });
  await until(() => received.length === 1);
  const headers = received[0].body.split('\r\n\r\n')[0];
  assert.doesNotMatch(headers, /^(Bcc|Reply-To):/im);
  assert.match(headers, /^Subject: New issue: Hi Bcc: victim@example\.com\r?$/m);
});

test('the HTML email shows what a visitor wrote only as text', () => {
  const row = {
    ID: 'EPJ-1', Timestamp: '2026-12-31T10:29:06.606Z', Type: 'Issue', Area: '<b>Mood</b>',
    'Short Title': '<script>alert(1)</script>', Details: 'One\nTwo <img src=x onerror=alert(1)> & "more"',
    Device: '"><a href="https://bad.example">x</a>', Rating: 'Poor', Email: 'reader@example.com',
  };
  const { html, text } = issueEmail(row);
  assert.doesNotMatch(html, /<script|<img src=x|bad\.example">x|<b>/);
  assert.match(html, /One<br>Two &#60;img src=x/);
  assert.match(html, /31 December 2026 at 3:59 pm IST/i);
  assert.match(html, /mailto:reader%40example\.com/);
  assert.ok(text.includes(row.Details));
  // Zoho blocks pictures that load from a website.
  assert.doesNotMatch(html, /<img[^>]+src="http/);

  const anonymous = issueEmail({ ...row, Email: 'a,b@example.com' });
  assert.doesNotMatch(anonymous.html, /mailto:(?!support@epaperjournal\.com")/);
  assert.doesNotMatch(anonymous.html + anonymous.text, /entrust-us/);
  assert.equal(anonymous.replyTo, undefined);
});

test('a busy mail server is tried again', async () => {
  received = [];
  refusals = 2;
  await send({ subject: 'Later' });
  await until(() => received.length === 1);
  assert.match(received[0].body, /Later/);
});

test('the issue is saved even when the email cannot be sent', async (t) => {
  t.mock.method(console, 'error', () => {});
  t.mock.method(console, 'warn', () => {});
  const workbook = path.join(dir, 'feedback.xlsx');
  for (const settings of ['', `SMTP_HOST=127.0.0.1\nSMTP_PORT=${port(mail)}\nSMTP_USER=site@example.com\nSMTP_PASSWORD=wrong\n`, 'SMTP_HOST=127.0.0.1\nSMTP_PORT=1\nSMTP_USER=a@b.c\nSMTP_PASSWORD=x\n']) {
    await writeFile(envFile(), settings);
    const { mtimeMs } = await stat(workbook);
    const { status, body } = await send({});
    assert.equal(status, 200);
    assert.equal(body.ok, true);
    assert.ok((await stat(workbook)).mtimeMs > mtimeMs);
  }
  await wait(300);
});
