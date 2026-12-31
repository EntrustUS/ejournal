# Feedback Form

The form at `/feedback/` saves each submission as a new row in `feedback.xlsx` in the project folder. `vite-plugins/feedbackExcel.ts` does this with the `exceljs` library, and needs no setup.

## When it works

| How the site runs | What happens |
| --- | --- |
| `npm run dev` or `npm run preview` | Saved to `feedback.xlsx` |
| Static files, such as `dist/` on Nginx | The visitor's email app opens with the message filled in |

A web page cannot write to a file on the server by itself, so static hosting needs a separate service to collect submissions. Do not use the Vite dev server as a public website: it exposes source files.

## The spreadsheet

- Columns: ID, Timestamp, Type, Area, Short Title, Details, Device, Rating, Email.
- A missing file is created automatically. You can reorder columns.
- Close the file in Excel before testing. Submissions fail while it is locked.
- Git ignores it because it contains visitors' email addresses. Back it up yourself.

## Spam protection

- Each visitor can send 5 messages in 10 minutes, with a limit of 60 in total. Change these at the top of the plugin.
- Unknown types or ratings, invalid emails and oversized messages are rejected.
- Bots that fill in the hidden field are ignored.
- Behind a proxy, pass the visitor's address: `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`
