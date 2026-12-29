# ePaper Journal — Landing Page

Official marketing, product showcase, and legal documentation website for **ePaper Journal** ([epaperjournal.com](https://epaperjournal.com)).

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** CSS and HTML stored in each page component
- **Spreadsheet:** `exceljs`, used by the feedback form
- **SEO & Static Prerendering:** Custom Vite plugin (`vite-plugins/seoPrerender.ts`) that writes complete HTML for every page. Titles and descriptions live in `src/seo/routes.ts`, translations in `src/i18n/*.json` (keyed by the English text) and feature-page text in `src/modules/content.ts`. `sitemap.xml` is generated automatically

## Features

- **Multi-language Support:** Localized routes for English (`/`), Spanish (`/es/`), and Japanese (`/ja/`)
- **Feature Pages:** One page per tool under `/features/`, such as `/features/planner/`
- **Language Menu:** Six more languages are applied in the browser on the English pages
- **Feedback Form:** Saves to `feedback.xlsx` while Vite is running (see [FEEDBACK_SETUP.md](FEEDBACK_SETUP.md))

## Prerequisites

- **Node.js** (v22 or later)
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
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Remove `dist` and `server.js` |

## Project Structure

```text
├── docs/archive/         # Old content, not published
├── public/               # Images, icons, robots.txt, llms.txt and webmanifest
├── src/
│   ├── components/       # Page wrappers, Help Centre and Product Tour
│   ├── i18n/             # Translations and language handling
│   ├── modules/          # Text for the feature pages
│   ├── pages/            # One component per page
│   ├── seo/              # URLs, titles, descriptions and HTML generation
│   ├── App.tsx           # Navigation and language state
│   └── main.tsx          # Application entry point
├── vite-plugins/         # Feedback spreadsheet and SEO page generation
├── index.html            # HTML template
└── vite.config.ts        # Vite and build configuration
```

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
       rewrite ^/(features|highlights|security|pricing|faq|feedback)\.html$ /$1/ permanent;

       # Serve prerendered pages, with a real 404 for unknown URLs
       location / {
           try_files $uri $uri/ =404;
       }
       error_page 404 /404.html;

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

