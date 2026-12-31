# Admin Dashboard

The admin area at `/admin` shows the submissions stored in `feedback.xlsx`. It is read-only: nothing in it can change or delete a record.

- **Dashboard** (`/admin/dashboard`): totals, today, the last 7 days, a count for every type, area and rating, submissions over time and the latest submissions. The period buttons do not change the four cards at the top. Days follow the time zone of the admin's device.
- **Feedback** (`/admin/feedback`): every submission, with search, filters, sorting, pages and a full view of each one.

## Set the login

Run this in a terminal on every computer or server that runs the site, then follow the questions:

```bash
npm run admin:setup
```

It saves the username and a scrypt hash of the password in `.env`, which Git ignores. Run it again to change the password. That also signs everyone out. There is no default login: until this is done, nobody can sign in.

## How it runs

| How the site runs | What serves `/admin` and `/api/feedback` |
| --- | --- |
| `npm run dev` or `npm run preview` | Vite, through the plugins in `vite-plugins/` |
| `dist/` on Nginx | `npm start`, a small Node server on `127.0.0.1:3040` (set `PORT` to change it). See the Nginx steps in the README |

Run only one of these at a time for the same `feedback.xlsx`. Two could overwrite each other's new submissions.

## Security

- Sessions end after 30 minutes without use, after 8 hours, on sign out, and when the server restarts.
- The session cookie is `HttpOnly`, `SameSite=Strict`, limited to `/admin`, and `Secure` on a real domain. Use HTTPS there, or signing in will not work.
- Five wrong logins from one visitor block that visitor for 15 minutes.
- Every page and data request is checked on the server. Pages are never cached or indexed.
- Do not add `/admin` to `robots.txt` or the sitemap. That would only advertise it.

## Code

- `server/admin/`: login (`auth.ts`), addresses (`handler.ts`), search, sorting and paging (`query.ts`), dashboard numbers (`stats.ts`), and the pages (`ui/`)
- `server/admin/ui/`: `shell.html` is the frame around every page after sign-in. Colours and spacing are set at the top of `admin.css`. Fonts are stored here, so no other website is contacted
- `server/feedback/`: saving and reading the workbook
- `tests/admin.test.ts`: uses a temporary workbook, never the real one
