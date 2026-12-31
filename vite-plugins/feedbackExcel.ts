import fs from 'node:fs/promises';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import ExcelJS from 'exceljs';
import type { Plugin } from 'vite';

const ENDPOINT = '/api/feedback';
const MAX_BODY_BYTES = 32 * 1024;
const SHEET_NAME = 'Feedback';
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_VISITOR = 5;
const MAX_TOTAL = 60;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Must match the choices in src/pages/feedback/feedback.html.
const TYPES = ['Suggestion', 'Feedback', 'Concern', 'Issue', 'Other'];
const RATINGS = ['', 'Great', 'Good', 'Okay', 'Poor'];
const COLUMNS = [
  'ID', 'Timestamp', 'Type', 'Area', 'Short Title', 'Details', 'Device', 'Rating', 'Email',
] as const;

type FeedbackRow = Record<(typeof COLUMNS)[number], string>;

class HttpError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

async function readJson(req: IncomingMessage): Promise<Record<string, unknown>> {
  if (!req.headers['content-type']?.startsWith('application/json')) {
    throw new HttpError(415, 'Expected application/json');
  }
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, 'Feedback is too large');
    chunks.push(chunk);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch {
    // Reported below.
  }
  throw new HttpError(400, 'Invalid JSON');
}

function toRow(data: Record<string, unknown>): FeedbackRow {
  const text = (key: string, max: number) => {
    const value = data[key];
    if (typeof value !== 'string') return '';
    // Control characters are not valid inside .xlsx XML.
    return value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '').trim().slice(0, max);
  };
  const row: FeedbackRow = {
    ID: `EPJ-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`.toUpperCase(),
    Timestamp: new Date().toISOString(),
    Type: text('type', 40),
    Area: text('area', 60),
    'Short Title': text('subject', 100),
    Details: text('message', 2000),
    Device: text('device', 120),
    Rating: text('rating', 20),
    Email: text('email', 254),
  };
  if (!row['Short Title'] || !row.Details) {
    throw new HttpError(400, 'Title and details are required');
  }
  if (!TYPES.includes(row.Type) || !RATINGS.includes(row.Rating)) {
    throw new HttpError(400, 'Unknown feedback type or rating');
  }
  if (row.Email && !EMAIL.test(row.Email)) {
    throw new HttpError(400, 'Email address is not valid');
  }
  return row;
}

function visitorAddress(req: IncomingMessage): string {
  const direct = req.socket.remoteAddress ?? '';
  const isLocalProxy = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(direct);
  // A proxy such as Nginx adds the visitor last. Earlier entries can be faked.
  const forwarded = String(req.headers['x-forwarded-for'] ?? '').split(',').pop()?.trim();
  return (isLocalProxy && forwarded) || direct;
}

/** Limits how many submissions are saved per visitor and in total. */
function createRateLimiter() {
  let recent: Array<{ time: number; visitor: string }> = [];
  return (visitor: string) => {
    const now = Date.now();
    recent = recent.filter((entry) => now - entry.time < WINDOW_MS);
    const fromVisitor = recent.filter((entry) => entry.visitor === visitor).length;
    if (recent.length >= MAX_TOTAL || fromVisitor >= MAX_PER_VISITOR) {
      throw new HttpError(429, 'Too many submissions. Please try again later.');
    }
    recent.push({ time: now, visitor });
  };
}

async function appendRow(file: string, row: FeedbackRow): Promise<void> {
  const workbook = new ExcelJS.Workbook();
  const exists = await fs.access(file).then(() => true, () => false);
  // An unreadable workbook throws here, so existing data is never overwritten.
  if (exists) await workbook.xlsx.readFile(file);

  const sheet =
    workbook.getWorksheet(SHEET_NAME) ?? workbook.worksheets[0] ?? workbook.addWorksheet(SHEET_NAME);
  if (sheet.rowCount === 0) sheet.addRow([...COLUMNS]);
  // exceljs saves a missing default row height as 0, which hides every row in Excel.
  if (!sheet.properties.defaultRowHeight) sheet.properties.defaultRowHeight = 15;

  // Match by header text so columns can be reordered in Excel.
  const positions = new Map<string, number>();
  sheet.getRow(1).eachCell((cell, column) => positions.set(cell.text.trim(), column));
  const target = sheet.getRow(sheet.rowCount + 1);
  for (const column of COLUMNS) {
    let position = positions.get(column);
    if (!position) {
      position = sheet.getRow(1).cellCount + 1;
      sheet.getRow(1).getCell(position).value = column;
    }
    target.getCell(position).value = row[column];
  }

  // Write then rename, so a crash cannot leave a half-written workbook.
  const temp = `${file}.tmp`;
  await workbook.xlsx.writeFile(temp);
  try {
    await fs.rename(temp, file);
  } catch (error) {
    await fs.rm(temp, { force: true });
    throw error;
  }
}

/** Saves feedback form submissions to feedback.xlsx while `vite` or `vite preview` is running. */
export function feedbackExcelPlugin(root: string): Plugin {
  const file = path.resolve(root, 'feedback.xlsx');
  let queue: Promise<void> = Promise.resolve();
  const checkRateLimit = createRateLimiter();

  const handle = async (req: IncomingMessage, res: ServerResponse) => {
    let status = 200;
    let body: Record<string, unknown>;
    try {
      if (req.method !== 'POST') throw new HttpError(405, 'Use POST');
      const data = await readJson(req);
      const row = toRow(data);
      checkRateLimit(visitorAddress(req));
      // Only bots fill in the hidden website field. They are told it worked, but nothing is saved.
      if (!data.website) {
        // One write at a time, so simultaneous submissions are not lost.
        const write = queue.then(() => appendRow(file, row));
        queue = write.catch(() => {});
        await write;
      }
      body = { ok: true, id: row.ID };
    } catch (error) {
      const known = error instanceof HttpError;
      if (!known) console.error('[feedback] Could not update feedback.xlsx (is it open in Excel?)', error);
      status = known ? error.status : 500;
      body = { ok: false, error: known ? error.message : 'Could not save feedback' };
    }
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(body));
  };

  return {
    name: 'feedback-excel',
    config: () => ({
      server: {
        // Vite serves project files in dev; keep submissions private.
        // Setting `deny` replaces Vite's defaults, so they are repeated here.
        fs: {
          deny: [
            '.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**',
            '*feedback.xlsx*', '*.md', '*.backup', '**/docs/**', 'package.json', 'package-lock.json', 'vite.config.ts',
          ],
        },
      },
    }),
    configureServer(server) {
      server.middlewares.use(ENDPOINT, handle);
    },
    configurePreviewServer(server) {
      server.middlewares.use(ENDPOINT, handle);
    },
  };
}
