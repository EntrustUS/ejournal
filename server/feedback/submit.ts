import type { IncomingMessage, ServerResponse } from 'node:http';
import { HttpError, readJson, sendJson, visitorAddress } from '../http.ts';
import { saveFeedback, type FeedbackRow } from './store.ts';

export const FEEDBACK_ENDPOINT = '/api/feedback';
const MAX_BODY_BYTES = 32 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_VISITOR = 5;
const MAX_TOTAL = 60;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Must match the choices in src/pages/feedback/feedback.html.
export const TYPES = ['Suggestion', 'Feedback', 'Concern', 'Issue', 'Other'];
const RATINGS = ['', 'Great', 'Good', 'Okay', 'Poor'];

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

/** Answers the feedback form by adding a row to the workbook. `onSaved` runs after each saved row. */
export function createFeedbackHandler(file: string, onSaved?: (row: FeedbackRow) => void) {
  const checkRateLimit = createRateLimiter();

  return async (req: IncomingMessage, res: ServerResponse) => {
    let status = 200;
    let body: Record<string, unknown>;
    try {
      if (req.method !== 'POST') throw new HttpError(405, 'Use POST');
      const data = await readJson(req, MAX_BODY_BYTES, 'Feedback is too large');
      const row = toRow(data);
      checkRateLimit(visitorAddress(req));
      // Only bots fill in the hidden website field. They are told it worked, but nothing is saved.
      if (!data.website) {
        await saveFeedback(file, row);
        onSaved?.(row);
      }
      body = { ok: true, id: row.ID };
    } catch (error) {
      const known = error instanceof HttpError;
      if (!known) console.error('[feedback] Could not update feedback.xlsx (is it open in Excel?)', error);
      status = known ? error.status : 500;
      body = { ok: false, error: known ? error.message : 'Could not save feedback' };
    }
    sendJson(res, status, body);
  };
}
