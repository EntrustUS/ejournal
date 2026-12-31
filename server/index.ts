// Runs the feedback form and the admin dashboard without Vite. Nginx serves the pages (see README.md).
import { createServer } from 'node:http';
import path from 'node:path';
import { createAdminHandler } from './admin/handler.ts';
import { createIssueNotifier } from './feedback/notify.ts';
import { FEEDBACK_ENDPOINT, createFeedbackHandler } from './feedback/submit.ts';
import { sendJson } from './http.ts';

const root = path.resolve(import.meta.dirname, '..');
const port = Number(process.env.PORT) || 3040;
const feedbackFile = path.join(root, 'feedback.xlsx');
const envFile = path.join(root, '.env');
const feedback = createFeedbackHandler(feedbackFile, createIssueNotifier(envFile));
const admin = createAdminHandler({ feedbackFile, envFile });

createServer((req, res) => {
  if (req.url?.split('?')[0] === FEEDBACK_ENDPOINT) return void feedback(req, res);
  void admin(req, res, () => sendJson(res, 404, { ok: false, error: 'Not found' }));
}).listen(port, '127.0.0.1', () => console.log(`Feedback and admin server: http://127.0.0.1:${port}/admin`));
