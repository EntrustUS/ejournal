# ePaper Journal — Landing Page

Official marketing, product showcase, and legal documentation website for **ePaper Journal** ([epaperjournal.com](https://epaperjournal.com)).

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** one `.html` and optional `.css` file per page, plus shared styles in `src/components/layout/site.css`
- **Spreadsheet:** `exceljs`, used by the feedback form and admin dashboard
- **SEO & Static Prerendering:** Custom Vite plugin (`vite-plugins/seoPrerender.ts`) that writes complete HTML for every page. Titles and descriptions live in `src/seo/metadata.ts`, translations in `src/i18n/translations/*.json` (keyed by the English text) and feature-page text in `src/content/features.ts`. `sitemap.xml` is generated automatically

## Features

- **Multi-language Support:** Localized routes for English (`/`), Spanish (`/es/`), and Japanese (`/ja/`)
- **Feature Pages:** One page per tool under `/features/`, such as `/features/planner/`
- **Language Menu:** Six more languages are applied in the browser on the English pages
- **Feedback Form:** Saves to `feedback.xlsx` while Vite or `npm start` is running (see [docs/feedback-form.md](docs/feedback-form.md))
- **Issue Emails:** Each reported issue is also emailed to `support@epaperjournal.com`
- **Admin Dashboard:** Password-protected feedback statistics and list at `/admin` (see [docs/admin-dashboard.md](docs/admin-dashboard.md))

## Prerequisites

- **Node.js** (v22.12 or later)
- **npm**

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port `3000` |
| `npm run build` | Build the production bundle and prerender static SEO routes into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm start` | Run the feedback form and admin dashboard behind Nginx |
| `npm run admin:setup` | Set or change the admin username and password |
| `npm run email:setup` | Set the mailbox that emails new issues to support, and send a test |
| `npm run typecheck` | Check types and unused code |
| `npm test` | Check the admin dashboard and the built pages in `dist/` (run a build first) |
| `npm run check` | Type check, build and test. Run this before every deploy |
| `npm run clean` | Remove `dist` |

## Project Structure

```text
├── docs/                 # Feedback form, SEO keywords, project status, draft legal text
├── public/               # Files served as they are: images, icons, robots.txt, llms.txt
├── server/               # Feedback storage and admin dashboard, separate from the public site
├── src/
│   ├── components/       # Interactive components
│   │   └── layout/       # Header, footer, styles and scripts shared by every page
│   ├── content/          # Text for the feature pages and guides
│   ├── hooks/            # React hooks
│   ├── i18n/             # Language handling, with one file per language in translations/
│   ├── navigation/       # Address bar masking
│   ├── pages/            # One folder per page, and registry.ts, which maps URLs to pages
│   ├── seo/              # URLs, redirects, titles, descriptions and HTML generation
│   ├── App.tsx           # Navigation and language state
│   ├── config.ts         # Site name and links
│   └── main.tsx          # Application entry point
├── tests/                # Checks on the built site and admin dashboard
├── vite-plugins/         # Page generation, and server/ connected to Vite
├── index.html            # HTML template
└── vite.config.ts        # Vite and build configuration
```

### Editing and adding pages

- **Edit a page:** change `src/pages/<page>/<page>.html`. Translations are matched by the English text, so update the same text in every file in `src/i18n/translations/`.
- **Header, footer or shared styles:** edit the files in `src/components/layout/` once. Every page uses them.
- **Files ending in `.client.js`** run in the visitor's browser after the page appears.
- **Add a page:** add its URL, title and description to `src/seo/metadata.ts`, create its folder in `src/pages/`, and add it to `src/pages/registry.ts`. Name the component after the URL, so `/cookie-policy/` is `CookiePolicyPage`.

## Address bar masking

While visitors browse, the address bar shows only the domain. Links, the sitemap, canonical tags and the server still use each page's real URL. Masking starts at the visitor's first action (mouse, touch or key), so search engines see the real URLs. To turn it off, set `MASK_URLS` to `false` in `src/config.ts` and rebuild.

If you add Analytics, page changes inside the site need a manual `page_view` event with `currentUrl()`, because the address bar no longer changes.

## Search Console and Analytics

Copy `.env.example` to `.env`, fill in the values and rebuild. Until then the site contains no Google tags.

1. **Search Console:** set `SEO_GOOGLE_VERIFICATION`, deploy, press Verify, then submit `https://epaperjournal.com/sitemap.xml`. A domain property verified by DNS needs no tag.
2. **Bing (optional):** set `SEO_BING_VERIFICATION`, or import the site from Search Console in Bing Webmaster Tools.
3. **Analytics:** set `SEO_GA_MEASUREMENT_ID`. Cookies stay off until a consent banner calls `gtag('consent', 'update', { analytics_storage: 'granted' })`. The site has no banner yet, and the Cookie Policy says no analytics are used, so change both first.

## Deploying with Nginx

1. **Build the production bundle:**

   ```bash
   npm install
   npm run build
   ```

   This generates the static site and prerendered routes in `dist/`.

2. **Copy `dist/` to your server:**

   ```bash
   sudo mkdir -p /var/www/epaperjournal
   sudo cp -r dist/* /var/www/epaperjournal/
   ```

3. **Create an Nginx server block** (e.g., `/etc/nginx/sites-available/epaperjournal`):

   ```nginx
   # Send HTTP and www to one HTTPS address
   server {
       listen 80;
       server_name epaperjournal.com www.epaperjournal.com;
       return 301 https://epaperjournal.com$request_uri;
   }

   server {
       listen 443 ssl;
       server_name www.epaperjournal.com;
       ssl_certificate     /etc/letsencrypt/live/epaperjournal.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/epaperjournal.com/privkey.pem;
       return 301 https://epaperjournal.com$request_uri;
   }

   server {
       listen 443 ssl;
       http2 on;
       server_name epaperjournal.com;
       ssl_certificate     /etc/letsencrypt/live/epaperjournal.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/epaperjournal.com/privkey.pem;

       root /var/www/epaperjournal;
       index index.html;

       # Keep add_header out of the location blocks below, or these stop applying there
       add_header Strict-Transport-Security "max-age=31536000" always;
       add_header X-Content-Type-Options "nosniff" always;
       add_header X-Frame-Options "SAMEORIGIN" always;
       add_header Referrer-Policy "strict-origin-when-cross-origin" always;
       add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

       # One URL per page: send older .html links to the clean address
       rewrite ^/index\.html$ / permanent;
       rewrite ^/(features|highlights|privacy|pricing|faq|feedback)\.html$ /$1/ permanent;

       # Send old addresses to the pages that replaced them (same list as MOVED in src/seo/routes.ts)
       rewrite ^(/es|/ja)?/modules/reminder/?$ $1/features/reminders/ permanent;
       rewrite ^(/es|/ja)?/modules/trip/?$ $1/features/trips/ permanent;
       rewrite ^(/es|/ja)?/modules/envelopes/?$ $1/features/budget-envelopes/ permanent;
       rewrite ^(/es|/ja)?/modules/(dashboard|planner|mood|paper-notes|inventory|meetings|wellness|greetings)/?$ $1/features/$2/ permanent;
       rewrite ^(/es|/ja)?/modules/?$ $1/features/ permanent;
       rewrite ^(/es|/ja)?/security(\.html|/)?$ $1/privacy/ permanent;
       rewrite ^(/es|/ja)?/delete-account/?$ $1/account-deletion/ permanent;

       # Serve prerendered pages, with a real 404 for unknown URLs
       location / {
           try_files $uri $uri/ =404;
       }
       error_page 404 /404.html;

       # Feedback form and admin dashboard (npm start)
       location ~ ^/(admin(/|$)|api/feedback$) {
           proxy_pass http://127.0.0.1:3040;
           proxy_set_header Host $host;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }

       # File names in /assets change with every build, so cache them for a year
       location /assets/ {
           expires 1y;
       }
       location /images/ {
           expires 7d;
       }

       gzip on;
       gzip_types text/plain text/css text/javascript application/javascript application/json application/xml image/svg+xml;
   }
   ```

   Adjust the certificate paths if yours differ. [Certbot](https://certbot.eff.org/) can create free certificates.

4. **Enable the site, test, and reload Nginx:**

   ```bash
   sudo ln -s /etc/nginx/sites-available/epaperjournal /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

5. **Keep the feedback and admin server running.** In the project folder on the server, run `npm run admin:setup` once, then start `npm start` with a process manager such as systemd or PM2, so it restarts after a reboot:

   ```bash
   pm2 start server/index.ts --name epaper-admin --interpreter node --node-args="--experimental-strip-types"
   pm2 save
   ```

   Keep `feedback.xlsx` and `.env` in the project folder, never in `/var/www/epaperjournal`, where Nginx would publish them.
