# ePaper Journal — Landing Page

Official marketing, product showcase, and legal documentation website for **ePaper Journal** ([epaperjournal.com](https://epaperjournal.com)).

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **SEO & Static Prerendering:** Custom Vite plugin (`src/seo/viteSeoPlugin.ts`) generating localized static HTML routes, `sitemap.xml`, `robots.txt`, and `llms.txt` / `llms-full.txt`

## Features

- **Multi-language Support:** Localized routes for English (`/`), Spanish (`/es/`), and Japanese (`/ja/`)
- **Interactive Product Showcase:** Module overview modals (Dashboard, Planner, Paper Notes, Mood, Wellness, Trip, Meetings, Inventory, Reminder, Envelopes, Greetings), pricing, and FAQ sections
- **Legal & Compliance Pages:** Dedicated routes for Privacy Policy, Data Security, Google Play Data Safety, Account Deletion, and Subscription Terms
- **Feedback Integration:** User feedback form (see [FEEDBACK_SETUP.md](FEEDBACK_SETUP.md) for configuration)

## Prerequisites

- **Node.js** (v18+ recommended)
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
├── public/               # Static assets, icons, fonts, and webmanifest
├── src/
│   ├── assets/           # Unbundled images copied to dist/ on build
│   ├── components/       # UI sections, modals, and legal page components
│   ├── config/           # Feedback configuration
│   ├── data/             # Localized content and asset mappings
│   ├── seo/              # SEO metadata, head hook, and Vite prerender plugin
│   ├── services/         # API clients (feedback submission)
│   ├── utils/            # Focus trap and sound utilities
│   ├── App.tsx           # Root application component
│   └── main.tsx          # Application entry point
├── FEEDBACK_SETUP.md     # Feedback form setup instructions
├── index.html            # HTML entry template
├── package.json          # Dependencies and scripts
└── vite.config.ts        # Vite and build configuration
```
