import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import ExcelJS from 'exceljs';
import { hashPassword } from '../server/admin/auth.ts';
import { createAdminHandler } from '../server/admin/handler.ts';
import { queryFeedback } from '../server/admin/query.ts';
import { summariseFeedback } from '../server/admin/stats.ts';
import { createFeedbackHandler } from '../server/feedback/submit.ts';

// Everything here runs on a temporary workbook, never on the real feedback.xlsx.
const COLUMNS = ['ID', 'Timestamp', 'Type', 'Area', 'Short Title', 'Details', 'Device', 'Rating', 'Email'];
const PASSWORD = 'correct horse battery';
let dir: string;
let feedbackFile: string;
let envFile: string;
const closers: Array<() => void> = [];

/** Starts a server with its own sessions and login limits. */
async function start() {
  const admin = createAdminHandler({ feedbackFile, envFile });
  const feedback = createFeedbackHandler(feedbackFile);
  const server = createServer((req, res) => {
    if (req.url === '/api/feedback') return void feedback(req, res);
    void admin(req, res, () => res.writeHead(404).end('public site'));
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  closers.push(() => server.close());
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const request = (url: string, init: RequestInit = {}) => fetch(base + url, { redirect: 'manual', ...init });
  const post = (url: string, body: unknown, headers = {}) =>
    request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  const signIn = async () => {
    const response = await post('/admin/api/login', { username: 'admin', password: PASSWORD });
    assert.equal(response.status, 200);
    return { cookie: response.headers.get('set-cookie')!.split(';')[0] };
  };
  const list = async (headers: Record<string, string>, query = '') => {
    const response = await request(`/admin/api/feedback?${query}`, { headers });
    assert.equal(response.status, 200);
    return response.json();
  };
  return { request, post, signIn, list };
}

before(async () => {
  dir = await mkdtemp(path.join(os.tmpdir(), 'epj-admin-'));
  feedbackFile = path.join(dir, 'feedback.xlsx');
  envFile = path.join(dir, '.env');
  await writeFile(envFile, `ADMIN_USERNAME=admin\nADMIN_PASSWORD_HASH=${await hashPassword(PASSWORD)}\n`);

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Feedback');
  sheet.addRow(COLUMNS);
  // Row 1 is the oldest. The last row has no date.
  for (let i = 1; i <= 60; i++) {
    const time = i === 60 ? '' : new Date(Date.UTC(2026, 0, i)).toISOString();
    sheet.addRow([`ID-${i}`, time, i % 2 ? 'Issue' : 'Feedback', 'Planner', `Title ${i}`, i === 7 ? '<b>Needle</b>' : 'Text', '', 'Good', `p${i}@example.com`]);
  }
  await workbook.xlsx.writeFile(feedbackFile);
});

after(async () => {
  closers.forEach((close) => close());
  await rm(dir, { recursive: true, force: true });
});

test('feedback cannot be read without signing in', async () => {
  const { request } = await start();
  for (const headers of [{}, { cookie: 'epj_admin=made-up' }] as Array<Record<string, string>>) {
    for (const url of ['/admin/api/feedback', '/admin/api/feedback/', '/admin/api/stats', '/admin/api/other', '/admin//api/feedback']) {
      const response = await request(url, { headers });
      assert.equal(response.status, 401, url);
      assert.doesNotMatch(await response.text(), /example\.com/);
    }
    for (const url of ['/admin/dashboard', '/admin/feedback']) {
      const page = await request(url, { headers });
      assert.equal(page.status, 302);
      assert.equal(page.headers.get('location'), '/admin');
    }
  }
  const login = await request('/admin/');
  assert.equal(login.status, 200);
  assert.match(login.headers.get('x-robots-tag')!, /noindex/);
  assert.match(login.headers.get('content-security-policy')!, /script-src 'self'/);
  assert.equal(login.headers.get('cache-control'), 'no-store');
  assert.equal(await (await request('/administrator')).text(), 'public site');
});

test('wrong logins are refused, then blocked', async () => {
  const { post } = await start();
  const messages = new Set<string>();
  for (const body of [
    { username: 'admin', password: 'wrong' },
    { username: 'nobody', password: PASSWORD },
    { username: 'admin', password: '' },
    { username: ['admin'], password: { $ne: '' } },
    { username: 'ADMIN', password: PASSWORD },
    { username: 'admin', password: `${PASSWORD} ` },
    { username: 'admin', password: PASSWORD.toUpperCase() },
  ]) {
    const response = await post('/admin/api/login', body);
    assert.equal(response.headers.get('set-cookie'), null);
    if (response.status === 401) messages.add((await response.json()).error);
    else assert.equal(response.status, 400);
  }
  assert.equal(messages.size, 1, 'the message must not reveal which part was wrong');
  // Five failures so far, so even the right password has to wait.
  assert.equal((await post('/admin/api/login', { username: 'admin', password: PASSWORD })).status, 429);
});

test('many guesses at once do not get around the limit', async () => {
  const { post } = await start();
  const results = await Promise.all(
    Array.from({ length: 12 }, () => post('/admin/api/login', { username: 'admin', password: 'wrong' }))
  );
  assert.equal(results.filter((response) => response.status === 401).length, 5);
  assert.equal(results.filter((response) => response.status === 429).length, 7);
});

test('the session cookie is protected and stops working after signing out', async () => {
  const { request, post, signIn, list } = await start();
  const headers = await signIn();
  assert.equal((await request('/admin', { headers })).headers.get('location'), '/admin/dashboard');
  assert.equal((await request('/admin/dashboard', { headers })).status, 200);
  await list(headers);

  assert.equal((await post('/admin/api/logout', {}, { ...headers, 'Sec-Fetch-Site': 'cross-site' })).status, 403);
  await list(headers);
  const logout = await post('/admin/api/logout', {}, headers);
  assert.match(logout.headers.get('set-cookie')!, /Max-Age=0/);
  assert.equal((await request('/admin/api/feedback', { headers })).status, 401);

  const live = await post('/admin/api/login', { username: 'admin', password: PASSWORD }, { 'X-Forwarded-Proto': 'https' });
  assert.match(live.headers.get('set-cookie')!, /Path=\/admin; .*HttpOnly; SameSite=Strict; Secure$/);
});

test('sessions expire, and a new password signs everyone out', async (t) => {
  const { request, signIn, list } = await start();
  const realNow = Date.now;
  let skipped = 0;
  t.mock.method(Date, 'now', () => realNow() + skipped);

  let headers = await signIn();
  skipped = 29 * 60 * 1000;
  await list(headers);
  skipped += 31 * 60 * 1000;
  assert.equal((await request('/admin/api/feedback', { headers })).status, 401, 'after 30 idle minutes');

  headers = await signIn();
  for (let i = 0; i < 19; i++) {
    skipped += 25 * 60 * 1000;
    await list(headers);
  }
  skipped += 25 * 60 * 1000;
  assert.equal((await request('/admin/api/feedback', { headers })).status, 401, 'after 8 hours, even when active');

  headers = await signIn();
  const saved = readFileSync(envFile);
  await writeFile(envFile, `ADMIN_USERNAME=admin\nADMIN_PASSWORD_HASH=${await hashPassword('another password')}\n`);
  assert.equal((await request('/admin/api/feedback', { headers })).status, 401);
  await writeFile(envFile, '');
  assert.equal((await request('/admin/api/feedback', { headers })).status, 401);
  await writeFile(envFile, saved);
});

test('lists, sorts, searches, filters and pages without changing the workbook', async () => {
  const { signIn, list } = await start();
  const original = readFileSync(feedbackFile);
  const headers = await signIn();
  const ids = (data: { rows: string[][] }) => data.rows.map((row) => row[0]);

  const first = await list(headers);
  assert.deepEqual(first.columns, COLUMNS);
  assert.deepEqual([first.total, first.matching, first.pages, first.rows.length], [60, 60, 3, 25]);
  assert.deepEqual(ids(first).slice(0, 2), ['ID-59', 'ID-58']);

  const everyId = [...ids(first), ...ids(await list(headers, 'page=2')), ...ids(await list(headers, 'page=3'))];
  assert.equal(new Set(everyId).size, 60, 'every record appears once');
  assert.equal(everyId.at(-1), 'ID-60', 'a record without a date is still listed, last');
  assert.equal((await list(headers, 'page=999&size=10')).page, 6);
  assert.equal((await list(headers, 'page=-1&size=999999')).rows.length, 25);

  assert.deepEqual(ids(await list(headers, 'q=needle')), ['ID-7']);
  assert.deepEqual(ids(await list(headers, 'q=issue+P7@EXAMPLE')), ['ID-7']);
  assert.equal((await list(headers, 'type=Issue')).matching, 30);
  assert.equal((await list(headers, 'type=Issue&rating=Poor')).matching, 0);
  assert.deepEqual(first.filters[0], { key: 'type', column: 'Type', options: ['Feedback', 'Issue'] });
  assert.deepEqual(ids(await list(headers, 'from=2026-01-02T00:00:00Z&to=2026-01-04T00:00:00Z')), ['ID-3', 'ID-2']);

  assert.ok(readFileSync(feedbackFile).equals(original));
});

test('sorts by any column, with empty values last', async () => {
  const table = {
    columns: COLUMNS,
    rows: [
      ['A', '2026-01-01T00:00:00Z', 'Issue', '', 'b', '', '', 'Poor', ''],
      ['B', '2026-01-03T00:00:00Z', 'Issue', '', 'C', '', '', 'Great', 'z@x.com'],
      ['C', '', 'Other', '', 'a10', '', '', '', 'a@x.com'],
      ['D', '2026-01-02T00:00:00Z', 'Other', '', 'a2', '', '', 'Good', ''],
    ],
  };
  const order = (query: string) => queryFeedback(table, new URLSearchParams(query)).rows.map((row) => row[0]).join('');
  assert.equal(order(''), 'BDAC');
  assert.equal(order('dir=asc'), 'ADBC');
  assert.equal(order('sort=title&dir=asc'), 'DCAB');
  assert.equal(order('sort=title&dir=desc'), 'BACD');
  assert.equal(order('sort=rating&dir=desc'), 'BDAC');
  assert.equal(order('sort=rating&dir=asc'), 'ADBC');
  assert.equal(order('sort=email&dir=asc'), 'CBDA');
  assert.equal(order('sort=constructor'), 'BDAC');
});

test('dashboard numbers are right in the admin time zone', () => {
  const now = Date.parse('2026-03-10T20:00:00Z'); // Already March 11 in India
  const row = (time: string, type = 'Issue', rating = '') => ['x', time, type, 'Mood', 't', 'd', '', rating, ''];
  const table = {
    columns: COLUMNS,
    rows: [
      row('2026-03-10T19:00:00Z', 'Issue', 'Great'),
      row('2026-03-10T10:00:00Z', 'Issue', 'Good'),
      row('2026-03-02T10:00:00Z', 'Other', 'Poor'),
      row('2025-01-15T10:00:00Z', 'Other'),
      row('not a date', 'Concern'),
    ],
  };
  const stats = (query: string) => summariseFeedback(table, new URLSearchParams(query), now);

  const india = stats('tz=Asia/Kolkata&range=7');
  assert.deepEqual([india.total, india.today, india.yesterday, india.week, india.previousWeek], [5, 1, 1, 2, 1]);
  assert.deepEqual([india.rated, india.positive, india.firstDay], [3, 2, '2025-01-15']);
  assert.deepEqual(india.range.types.slice(0, 2), [{ name: 'Issue', count: 2 }, { name: 'Suggestion', count: 0 }]);
  assert.deepEqual(india.range.areas[0], { name: 'Mood', count: 2 });

  // Every choice on the form is counted, even when nobody has picked it.
  const form = readFileSync(new URL('../src/pages/feedback/feedback.html', import.meta.url), 'utf8');
  const areas = [...form.matchAll(/<option\s+value="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(india.range.areas.map(({ name }) => name).sort(), areas.sort());
  assert.equal(india.range.types.length, 5);
  assert.equal(india.range.buckets.length, 7);
  assert.deepEqual(india.range.buckets.at(-1), { date: '2026-03-11', count: 1 });

  const utc = stats('tz=Not/AZone');
  assert.deepEqual([utc.today, utc.yesterday, utc.range.buckets.length, utc.range.count], [2, 0, 30, 3]);

  const all = stats('range=all').range;
  assert.deepEqual([all.unit, all.count, all.undated, all.buckets.length], ['month', 5, 1, 15]);
  assert.equal(all.buckets.reduce((sum, bucket) => sum + bucket.count, 0), 4);
  assert.deepEqual(all.ratings.map(({ count }) => count), [1, 1, 0, 1]);

  const none = summariseFeedback({ columns: COLUMNS, rows: [] }, new URLSearchParams('range=all'), now);
  assert.deepEqual([none.total, none.firstDay, none.range.buckets.length, none.recent.length], [0, null, 1, 0]);
});

test('new form submissions are saved and appear first', async () => {
  const { post, signIn, list } = await start();
  const headers = await signIn();
  await list(headers);
  const sent = await Promise.all(
    [1, 2, 3].map((n) =>
      post('/api/feedback', { type: 'Issue', area: 'Mood', subject: `New ${n}`, message: 'Hello', rating: 'Poor', email: '' })
    )
  );
  assert.deepEqual(sent.map((response) => response.status), [200, 200, 200]);
  const data = await list(headers);
  assert.equal(data.total, 63);
  assert.deepEqual(data.rows.slice(0, 3).map((row: string[]) => row[4]).sort(), ['New 1', 'New 2', 'New 3']);
});
