import path from 'node:path';
import type { Plugin } from 'vite';
import { createIssueNotifier } from '../server/feedback/notify.ts';
import { FEEDBACK_ENDPOINT, createFeedbackHandler } from '../server/feedback/submit.ts';

/** Saves feedback form submissions to feedback.xlsx while `vite` or `vite preview` is running. */
export function feedbackExcelPlugin(root: string): Plugin {
  const handle = createFeedbackHandler(
    path.resolve(root, 'feedback.xlsx'),
    createIssueNotifier(path.resolve(root, '.env'))
  );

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
      server.middlewares.use(FEEDBACK_ENDPOINT, handle);
    },
    configurePreviewServer(server) {
      server.middlewares.use(FEEDBACK_ENDPOINT, handle);
    },
  };
}
