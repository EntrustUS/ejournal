import path from 'node:path';
import type { Plugin } from 'vite';
import { createAdminHandler } from '../server/admin/handler.ts';

/** Serves the admin dashboard at /admin while `vite` or `vite preview` is running. It is never part of dist/. */
export function adminDashboardPlugin(root: string): Plugin {
  const handle = createAdminHandler({
    feedbackFile: path.resolve(root, 'feedback.xlsx'),
    envFile: path.resolve(root, '.env'),
  });
  return {
    name: 'admin-dashboard',
    configureServer(server) {
      server.middlewares.use(handle);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handle);
    },
  };
}
