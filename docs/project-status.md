# ePaper Journal Landing Page: Project Status

Updated 2026-12-29. Replaces the first analysis from the same day.

## Overview

A React 19, TypeScript and Vite 8 marketing site with 18 pages in English, Spanish and Japanese (54 URLs). The build writes complete HTML for every page. There is no separate backend. See [README.md](../README.md) for the folder structure and hosting, and [feedback-form.md](feedback-form.md) for the feedback form.

## Fixed

- Page metadata, canonical and language links, structured data, sitemap and 404 page
- Pre-rendered pages, smaller scripts and images, and unused files and packages removed
- Feedback form saving to `feedback.xlsx`, with spam limits and server-side checks
- Dark-mode link hover, form text lost on language change, and Back button scrolling
- Duplicate `server` block in `vite.config.ts`, so `npm run lint` passes
- `node_modules` and `dist` no longer tracked in Git

## Open: needs a decision or information

1. Privacy Policy and account deletion pages. Links on FAQ, Security and Feedback go nowhere.
2. Backup wording. English Home says mandatory, then off by default. Spanish and Japanese say cloud backup is optional.
3. Launch status. "App yet to be launched" appears beside "Get the app".
4. Android certificate fingerprint for `public/.well-known/assetlinks.json`.
5. Live hosting. Static hosting cannot write to `feedback.xlsx`, and the Vite dev server should not be public.
6. Final prices, if they should appear on the site.

## Known limitations

- `npm audit` reports 3 issues through `exceljs`. The high-severity one is in a streaming reader this project does not use.
- The automated tests check the built pages. They do not cover the design or browser behaviour.
