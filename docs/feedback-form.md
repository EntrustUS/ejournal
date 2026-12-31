# Feedback Form

The form at `/feedback/` saves each submission as a new row in `feedback.xlsx` in the project folder. `server/feedback/` does this with the `exceljs` library, and needs no setup. Read the submissions at `/admin` (see [admin-dashboard.md](admin-dashboard.md)).

## When it works

| How the site runs | What happens |
| --- | --- |
| `npm run dev` or `npm run preview` | Saved to `feedback.xlsx` |
| `dist/` on Nginx, with `npm start` running behind it | Saved to `feedback.xlsx` |
| Static files only | The visitor's email app opens with the message filled in |

A web page cannot write to a file on the server by itself, so static hosting needs `npm start` running as well. Do not use the Vite dev server as a public website: it exposes source files.

## The spreadsheet

- Columns: ID, Timestamp, Type, Area, Short Title, Details, Device, Rating, Email.
- A missing file is created automatically. You can reorder columns.
- Close the file in Excel before testing. Submissions fail while it is locked.
- Git ignores it because it contains visitors' email addresses. Back it up yourself.

## Email for new issues

When someone chooses **Issue** and sends the form, the details are also emailed to `support@epaperjournal.com`. Other types send no email.

1. Run `npm run email:setup` in a terminal, on every computer or server that runs the site. It sends a test email and saves the mailbox settings in `.env`, which Git ignores.
2. The mailbox is on Zoho (India), so the suggested server is `smtppro.zoho.in`, or `smtp.zoho.in` for a free account. With two-factor sign-in, create an app-specific password in Zoho and use that.

The row is saved first. If the email fails, the visitor does not notice, the reason is logged, and it is tried again after 30 seconds and 5 minutes unless the login is wrong. Waiting emails are lost if the server restarts, but the issue is still in the admin panel. Sending is in `server/feedback/notify.ts`, and the design of the email is in `server/feedback/issueEmail.ts`.

## Spam protection

- Each visitor can send 5 messages in 10 minutes, with a limit of 60 in total. Change these at the top of `server/feedback/submit.ts`.
- Unknown types or ratings, invalid emails and oversized messages are rejected.
- Bots that fill in the hidden field are ignored.
- Behind a proxy, pass the visitor's address: `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`
