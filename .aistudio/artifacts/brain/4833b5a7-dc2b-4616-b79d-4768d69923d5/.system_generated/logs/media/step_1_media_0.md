# ePaper Journal — Landing Page Plan

> **Purpose:** a single-page marketing site that explains what ePaper Journal is, shows its modules, earns trust on privacy, and sends visitors to Google Play.
> **Based on:** a full review of the current mobile app (`mobile/lib`) on branch `feature/mobile-cloud-sync`, 2026-12-21.
> **Product being marketed:** the Android app (Flutter). Premium is sold through Google Play only; Premium is hidden on iOS/web, so the page should lead with Google Play.

---

## 1. Positioning

### What the app is
ePaper Journal is a calm, paper-feeling **personal organiser for your whole life** — planner, mood journal, notes and reminders for free, plus Premium modules for home inventory, meetings, trips, budgeting, wellness and greetings. Everything lives **only on your phone**, in an encrypted database. No cloud, no ads, no tracking.

### One-line positioning
> **Your whole life, on paper — private by design.**

### Alternative headlines (pick one for A/B)
- "A planner, journal and life organiser that never leaves your phone."
- "Plan your days. Track your moods. Keep it all to yourself."
- "Eleven calm tools. One private journal."

### Core value pillars (use everywhere on the page)
| Pillar | Proof in the app |
| --- | --- |
| **All-in-one** | 11 live modules reachable from one Dashboard; one tap from any card to any section |
| **Private by design** | Local-only, encrypted SQLite (SQLCipher), key in Android Keystore, no cookies/analytics/ad trackers, no server |
| **Feels like paper** | 22 paper styles, paper-turn sound, warm "paper" theme, Leaf Page brand |
| **Gentle motivation** | Streak tree (seed → sprout → young tree → full tree), flower-shower celebrations, kind words on rough days |
| **Fair pricing** | Core free forever; Premium Yearly or once-for-life; 7-day trial with **no card needed** |

### Target audiences
1. **Planners & journalers** who want bullet-journal feel without paper clutter.
2. **Privacy-conscious users** tired of cloud apps reading their diary.
3. **Busy households** (inventory, expiry dates, shopping lists, greetings).
4. **Professionals** (meetings, conferences, action items, trips).
5. **Mindful / wellness seekers** (mood pixels, breathing, sleep, ADHD-friendly yoga).
6. **Budgeters** (Kakeibo-style envelopes, freedom calculator).

---

## 2. Page structure (top to bottom)

| # | Section | Goal |
| --- | --- | --- |
| 0 | Sticky header | Navigation + persistent CTA |
| 1 | Hero | Say what it is, show it, one CTA |
| 2 | Trust strip | Instant credibility (privacy, free, languages) |
| 3 | "One app, your whole life" | Overview of all modules |
| 4 | Free core — feature deep-dives | Planner, Pixel, Reminders, Paper Notes, Dashboard |
| 5 | Premium modules showcase | Inventory, Meetings, Trip, Envelopes, Wellness, Greetings |
| 6 | Privacy & security | The main differentiator |
| 7 | Delight & motivation | Streak tree, celebrations, sounds |
| 8 | Make it yours | Themes, languages, currency, accessibility |
| 9 | How it works | 3 steps from install to first page |
| 10 | Android extras | Home-screen widget, shortcuts, share-to-app |
| 11 | Pricing | Free vs Premium, trial |
| 12 | Testimonials (when real ones exist) | Social proof |
| 13 | FAQ | Remove objections |
| 14 | Final CTA | Last conversion push |
| 15 | Footer | Legal, support, languages |

---

## 3. Section-by-section content

### 0 · Sticky header
- **Left:** Leaf Page logo mark + "ePaper **Journal**" wordmark.
- **Centre links (anchor-scroll):** Features · Premium · Privacy · Pricing · FAQ.
- **Right:** Language switcher (EN / ES / 日本語) + primary button **"Get it on Google Play"**.
- Behaviour: transparent over the hero → solid paper background with soft shadow after 40 px of scroll. On mobile: logo + CTA + hamburger that opens a full-screen sheet.

### 1 · Hero
- **Eyebrow:** "Planner · Journal · Life organiser"
- **H1:** "Your whole life, on paper — private by design."
- **Sub-headline:** "Plan your day, log your mood, keep notes and never miss a reminder. Everything stays encrypted on your phone. No cloud. No ads. No tracking."
- **Primary CTA:** official **Google Play badge**.
- **Secondary CTA:** "See all features ↓" (ghost button, scrolls to section 3).
- **Micro-copy under CTA:** "Free forever core · Premium free for 7 days, no card needed"
- **Visual:** a tilted phone mockup showing the **Dashboard** (module cards with coral counts), with 2–3 floating "paper" cards behind it (a Pixel mood ring, a Paper Note on Cornell paper, a reminder chip). Optional subtle leaf / petal drift animation (respect `prefers-reduced-motion`).
- **Background:** deep forest (`#0B3F38`) to forest (`#0E6B5E`) gradient with a faint paper grain, echoing the app's launch splash — *or* warm paper (`#FFF6EA`) for a lighter feel. Recommend the **dark-green hero**, because it matches the app's first impression.

### 2 · Trust strip (thin band under the hero)
Five icon + label items, one row on desktop and scrollable chips on mobile:
- 🔒 **Encrypted on your phone**
- ☁️❌ **No cloud, no account server**
- 🚫 **No ads, no trackers**
- 🌐 **English · Español · 日本語**
- 💚 **Free core, forever**

> Do not show download counts or star ratings until real Play Store numbers exist.

### 3 · "One app, your whole life" — module overview
- **H2:** "Eleven calm tools, one tap apart."
- **Intro:** "Your Dashboard shows every module at a glance: what's due, what needs attention and how your streak is growing. Tap any card to jump straight in."
- **Layout:** a bento grid of module tiles. Each tile has an icon (Lucide, same as the app), a name, a one-line benefit and a **Free** or **Premium** pill.

| Module | One-liner | Tier |
| --- | --- | --- |
| Dashboard | Every module at a glance, with search and a growing streak tree | Free |
| Planner | Day, week, month and year on one page: tasks, goals, meals, water, reflection | Free |
| Pixel | Your inner weather: 53 moods, morning & evening pages, even haiku | Free |
| Reminder | By time or by place, with snooze, priorities and a 30-day bin | Free |
| Paper Notes | 22 paper styles, inks, fonts and sticker packs | Free |
| Inventory | Everything you own, where it is and when it expires | Premium |
| Meetings | Agendas, notes, decisions and action items | Premium |
| Conferences | Sessions, your plan, people met and follow-ups | Premium |
| Trip | Day plans, packing lists, budgets and bookings | Premium |
| Envelopes | Budget envelopes for every part of the month | Premium |
| Wellness | Breathing, sleep, movement and calm sounds | Premium |
| Greetings | Birthdays, cards and gift ideas, never forgotten | Premium |

*(The Premium one-liners reuse the app's own paywall copy, so the page and the app stay consistent.)*

### 4 · Free core — feature deep-dives
Alternate left/right rows: phone screenshot on one side, copy + 3–5 bullets on the other. Add a small **"Free"** badge to each row.

**4a · Planner: "Day, week, month, year — one page."**
- Tasks, goals, meals with calories and a water tracker (8 glasses)
- Notes, a daily reflection and "Highlights"
- Rate your day from *Rough* to *Great*. Good days get a flower shower, and rough ones get "Tomorrow is a fresh page."
- Categories, priorities and tags
- One floating **+** button to add anything

**4b · Pixel: "Track your inner weather."**
- Choose from ~53 moods and set the strength on an ensō ring
- Morning and evening pages, in prose or as a **haiku**
- Calendar, Reflection wave chart, Tree and World views
- Optional weather soundscape
- Log a mood straight from a reminder or the home-screen widget

**4c · Reminders: "Reminders that know where you are."**
- Time-based, place-based (Home, Work, Gym, Supermarket) or no alert
- Alert strength from a quiet banner to full screen until you act
- Snooze for 5, 10, 15 or 30 minutes, and mark items as important
- Deleted reminders wait 30 days in the bin

**4d · Paper Notes: "Write on the paper you love."**
- 22 paper styles: College Ruled, Cornell, Dot Journal, Grid, Legal Pad, Blueprint, Chalkboard, Kraft, Parchment and more
- Fonts, 21 sizes, ink colours and rich formatting with undo/redo
- Sticker and emoji packs (Cute, Flowers, Animals, Food, Aesthetic and more)
- Autosave. Share text from any app straight into a new note.

**4e · Dashboard: "Your day, at a glance."**
- A live status line and attention count on every card
- Search across every module and section
- Today's checklist ends with "All tasks done today 🎉"

> **Visual idea:** for Paper Notes, use a horizontal "paper swatch" carousel where hovering or tapping a swatch changes the preview paper.

### 5 · Premium modules showcase
- **H2:** "Go further with Premium."
- **Sub:** "Six more modules for home, work, travel, money and wellbeing. Try them all free for 7 days, no card needed."
- **Layout:** tabbed showcase with a phone on the left that changes per tab and copy on the right. On mobile, use a swipeable card carousel.

| Tab | Headline | Highlights |
| --- | --- | --- |
| **Inventory** | "Know what you own, and where." | 12 sections (warranty & documents, maintenance, borrowed & lent, valuables). Expiry and warranty alerts. Stock that refills a shopping list. Place-by-place map. |
| **Meetings & Conferences** | "Run meetings that end in action." | Agenda, notes, decisions, action items, people. Full-screen meeting mode and templates. Conferences: sessions, your plan, people met, takeaways. |
| **Trip** | "Pack light. Plan right." | Day-by-day itinerary, Packwise packing list, budget, bookings, photos. |
| **Envelopes** | "Mindful money, the Japanese way." | Income split into 8 envelopes (4 spend, 4 save & grow). Kakeibo, Arigato, Kaizen, Mottainai and Dan-sha-ri pillars. "Allocation bloom" charts. **Freedom calculator** based on the 4% rule. |
| **Wellness** | "A calmer day, one breath at a time." | Seven pillars, including ADHD-friendly yoga and sleep & recovery. Breathing patterns (Calm 4·6, Box, 4·7·8). Birdsong, river and night sound blends. Weekly report. |
| **Greetings** | "Never miss a birthday again." | Designed cards (Confetti, Bloom, Starry, Lights, Ribbon…). Message ideas: warm, funny, short or formal. Share via WhatsApp, email, SMS or Telegram, or schedule with time zones. |

Also list **Custom theme**: "Your own colours, fonts and textures."

### 6 · Privacy & security (the key differentiator)
- **H2:** "Your journal never leaves your phone."
- **Sub:** "There's no ePaper Journal server holding your life. Your entries are encrypted on your device, and only you hold the keys."
- **Layout:** dark section (night `#0C2925`) for contrast, with a 3×2 grid of feature cards and a simple diagram: *Phone (encrypted vault) → no arrow to any cloud.*

| Card | Copy |
| --- | --- |
| **Encrypted database** | Your entries live in an encrypted database. The key stays in your phone's secure hardware storage. |
| **App lock** | 4-digit PIN, fingerprint, face or phone lock, with auto-lock from immediately up to 15 minutes. |
| **Recovery key** | A personal recovery key opens your journal on a new phone. Nobody else has it, including us. |
| **Daily encrypted backups** | Seven days of automatic encrypted backups on your phone, plus export and restore whenever you want. |
| **Hidden in app switcher** | Your journal is blurred when you switch apps. With a PIN, the widget shows only counts. |
| **No tracking** | No cookies, no analytics, no ad trackers. Crash reports never include your content, email or IP. |

- **Honesty line (builds trust):** "Because there's no server, we can't recover a lost journal without your recovery key, so keep it safe."
- Link to the **Privacy Policy**.

> ⚠️ Keep every claim in this section matched to the in-app Privacy Policy (`features/legal/legal_i18n.dart`). Do not write "zero data collection": crash reports go to Sentry, and a no-personal-data trial marker is stored in Google Block Store.

### 7 · Delight & motivation
- **H2:** "Small joys that keep you coming back."
- Three animated cards:
  1. **Streak tree.** A seed becomes a sprout, then a young tree, then a full tree as your streak grows (1, 3 and 7 days). Show it as a 4-frame illustration.
  2. **Flower shower.** Petals fall when you record a joyful day. Use a short looping Lottie or CSS animation.
  3. **Sounds of calm.** Paper-turn sounds, Pixel's weather soundscape, and Wellness bells, birds and rivers. Add a 🔊 "tap to listen" control that never autoplays.

### 8 · Make it yours
- **H2:** "Made to fit you."
- **Theme carousel:** 10 preset themes (Light, Dark, Sepia, High Contrast, Slate Blue, Forest, Glassmorphic, Surface, Aurora, Ember) plus **Custom** (Premium). Show one phone that recolours as the visitor clicks theme dots, a strong interactive moment.
- **Languages:** English, Español, 日本語. The whole app follows your choice.
- **47 currencies:** the default comes from your region, and changing it can convert or relabel your amounts.
- **Accessibility:** High Contrast theme with the Atkinson Hyperlegible font, adjustable text size, and Reduce Motion support.
- **Your menu, your way:** hide the modules you don't use from the menu and bottom bar.

### 9 · How it works (3 steps)
1. **Install & create your account.** Set your password and PIN. It takes a minute.
2. **Save your recovery key.** It's the only way to open your journal on a new phone.
3. **Start your first page.** Sample data shows how each module works, and you can clear it any time.

Use numbered paper-tab illustrations connected by a dotted line.

### 10 · Android extras
- **"Today" home-screen widget:** today's tasks and one-tap mood buttons.
- **App-icon shortcuts:** "Write a note" and other quick actions.
- **Share to ePaper Journal:** send text from any app into a new Paper Note.
- **Smart notifications:** task due reminders, a daily planner nudge and an evening mood check-in.

### 11 · Pricing
- **H2:** "Free to start. Fair to upgrade."
- Three cards side by side, stacked on mobile:

| | **Free** | **Premium Yearly** | **Premium Lifetime** ⭐ |
| --- | --- | --- | --- |
| Price | $0, forever | *{Play price}* / year | *{Play price}* once |
| Includes | Dashboard, Planner, Pixel, Reminders, Paper Notes, 10 themes, backups & export | Everything in Free + all 6 Premium modules + Custom theme | Same as Yearly, paid once, never renews |
| CTA | Download free | Start 7-day free trial | Start 7-day free trial |

- **Under the cards:** "7-day free trial, no card needed, nothing renews. Premium covers every account on your phone. Purchases are handled by Google Play, so we never see your card."
- Highlight **Lifetime** as "Best value" (coral ribbon).
- **Prices:** the app reads them from Google Play at runtime. Hard-code the launch prices here and update them by hand, or show "See price on Google Play".

### 12 · Testimonials (add only when real)
- 3 quote cards with name, role and avatar, or Play Store review excerpts with permission.
- Until then, **leave this section out**. Never use placeholder or invented quotes.

### 13 · FAQ (accordion)
1. **Is my data stored in the cloud?** No. Everything is in an encrypted database on your phone. You can export a copy or use Android's own backup.
2. **What happens if I lose my phone?** Restore on your new phone with your recovery key and a backup. Without the recovery key, nobody can open it, including us.
3. **Is it really free?** Yes. Dashboard, Planner, Pixel, Reminders, Paper Notes, backups and export are free forever.
4. **Does the free trial need a card?** No. Premium unlocks for 7 days with nothing charged and nothing renewing. The trial can be used once per Google account.
5. **What's the difference between Yearly and Lifetime?** Yearly renews each year and can be cancelled in Google Play any time. Lifetime is paid once and stays on your Google account for good.
6. **Can more than one person use it on the same phone?** Yes. Each account is separate and protected, and Premium covers every account on the phone.
7. **Which languages are supported?** English, Spanish and Japanese.
8. **Is it on iPhone?** *(Answer to match the release plan. Currently Android / Google Play.)*
9. **Can I export my data?** Yes, at any time, as a JSON file. Exports are unencrypted, so store them carefully.
10. **Do you show ads or track me?** No ads, no analytics, no trackers.

### 14 · Final CTA
- Full-width forest band with the leaf illustration.
- **H2:** "Start your first page today."
- **Sub:** "Free forever core. Premium free for 7 days."
- Google Play badge + an optional QR code on desktop that opens the Play listing on a phone.

### 15 · Footer
- Logo + tagline "Private by design."
- Columns:
  - **Product:** Features, Premium, Pricing, FAQ
  - **Legal:** Privacy Policy, Terms, Cookie Policy, Account deletion
  - **Support:** support@epaperjournal.com, Help
- Language switcher, © year, "Made with 🍃".

---

## 4. Design system

### Brand colours (from `mobile/lib/core/brand/brand.dart`)
| Token | Hex | Use on the page |
| --- | --- | --- |
| Forest | `#0E6B5E` | Primary buttons, links, headings accents |
| Deep | `#0B3F38` | Hero / final CTA backgrounds |
| Night | `#0C2925` | Privacy section, dark mode background |
| Mint | `#8FE0C0` | Highlights, "Free" pills, icons on dark |
| Coral | `#F2845C` | Accent only: "Premium" pills, "Best value" ribbon, attention dots |
| Paper | `#FFF6EA` | Light page background |
| Ink | `#12332E` | Body text |

- Keep coral rare (≤ 5 % of the page) so it stays a signal, as it is in the app.
- Check contrast: ink on paper and paper on forest both pass AA. Mint text on paper does **not**, so use mint only on dark backgrounds.

### Typography
- **Nunito** (the app's brand font) for headings and body, from Google Fonts.
  - H1: 56/64 desktop, 36/44 mobile, weight 800
  - H2: 40/48 desktop, 28/36 mobile, weight 800
  - Body: 18/28, weight 400–500
- Optional: **Atkinson Hyperlegible** in the accessibility section, to show the High Contrast theme.

### Visual language
- **Paper metaphor everywhere:** soft grain texture, folded-corner cards (the Leaf Page mark's mint fold), gentle drop shadows like paper on a desk.
- **Rounded corners** (16–24 px) to match the app.
- **Icons:** Lucide, the same set the app uses, so the site and app feel identical.
- **Illustrations:** leaf, streak tree stages, petals, ensō ring.
- **Phone mockups:** real screenshots of the light theme, plus one dark-theme shot for the privacy section.

### Motion
- Scroll-reveal fades and slide-ups (150–300 ms, ease-out).
- Signature moments: the hero leaf drift, the flower shower in section 7, and the theme recolouring in section 8.
- Turn all of it off under `prefers-reduced-motion`, as the app does.
- Sounds never autoplay.

### Light / dark mode
- Follow `prefers-color-scheme`. Dark mode uses Night as the background, Paper for text and Mint for accents, mirroring the app's dark theme.

---

## 5. UX & technical requirements

### Responsiveness
- Mobile-first. Breakpoints at 640 / 1024 / 1280 px.
- Most visitors will be on phones, so the Play badge must be visible without scrolling at 375 px width.
- No horizontal scroll. Carousels use scroll-snap.

### Performance (targets)
- Lighthouse ≥ 95 on Performance, Accessibility, Best Practices and SEO.
- LCP < 2.0 s: preload the hero image and serve screenshots as AVIF/WebP with `srcset`.
- Lazy-load everything below the fold. Use Lottie or CSS for animations, not video.
- No third-party trackers, **so the site practises the app's privacy promise**. If analytics are needed, use a cookieless, self-hosted tool (e.g. Plausible or Umami) and say so in the footer.

### Accessibility
- WCAG 2.2 AA. Semantic landmarks (`header`, `main`, `section`, `footer`).
- Keyboard-friendly accordion and tabs (ARIA `tablist` / `tab` / `tabpanel`).
- Alt text for every screenshot that describes what it shows.
- Focus rings in Forest / Mint.

### Internationalisation
- EN / ES / JA versions of the page (`/`, `/es/`, `/ja/`), with `hreflang` tags.
- Reuse the app's existing translations (`*_i18n.dart`) for module names and paywall copy, so terms stay consistent.
- Use a Japanese-friendly font fallback (e.g. Noto Sans JP) on `/ja/`.

### SEO
- **Title:** "ePaper Journal: Private Planner, Mood Journal & Life Organiser"
- **Meta description:** "Plan your day, track your mood, keep paper-style notes and reminders. Encrypted on your phone, with no cloud and no ads. Free, with optional Premium."
- **Keywords to cover:** private journal app, encrypted diary, offline planner, mood tracker, bullet journal app, home inventory app, kakeibo budget app.
- Open Graph / Twitter card image (1200×630) showing the hero phone on forest.
- Schema.org: `SoftwareApplication` (operatingSystem: Android, offers: free + Premium) and `FAQPage`.
- Add `MobileApplication`/`aggregateRating` only once real ratings exist.

### Conversion tracking (privacy-safe)
- Count clicks on the Play badge using UTM parameters on the Play URL (`utm_source=landing&utm_medium=hero|pricing|footer`), with no cookies.
- Measure success by Play Console install conversion per UTM source.

---

## 6. Assets checklist

| Asset | Source / notes |
| --- | --- |
| Logo mark + wordmark (SVG) | Export from `paintLeafPage` / brand kit in repo `icons/` |
| App screenshots (light) | Dashboard, Planner, Pixel, Reminders, Paper Notes, and each Premium module, captured with sample data |
| App screenshots (dark) | Dashboard and a security screen |
| Theme screenshots | One per preset theme (same screen) for the recolour carousel |
| Paper swatches | From `assets/paper-notes` |
| Streak tree stages | 4 illustrations: seed, sprout, young tree, full tree |
| Flower-shower animation | Lottie / CSS, matching `core/widgets/flower_shower.dart` |
| Short audio clips | Paper turn, Wellness bell, birdsong (from `assets/sounds`) |
| Google Play badge | Official badge in each language (follow Google's brand rules) |
| OG image | 1200×630 |
| Favicon / touch icons | Generated brand icons |

---

## 7. Don'ts: content to keep off the page

The app has changed a lot, so avoid promising things it no longer does:

- ❌ **Cloud sync / web access / "use on any device".** The app is local-only. The cloud sync server was removed.
- ❌ **Old modules** (Goals, To-Do List, Trips list, Meeting Notes, Calendar, Projects, Insights, Daily Inspiration). Their routes now redirect, and the new modules cover these jobs.
- ❌ **E-paper / PDF layout export and templates** (`/export/gallery`, `/export/editor`). The editor exists but no live screen links to it. Add it to the page **only if it is wired back in**, because it would then be a striking feature (Kindle, Kobo, reMarkable and Waveshare presets).
- ❌ **iPhone purchase / Premium on iOS.** Premium is Google Play only.
- ❌ **Invented** testimonials, ratings, download counts or "as seen in" logos.
- ❌ "**We collect no data at all.**" Crash reports exist. Say "no ads, no analytics, no trackers" instead.

---

## 8. Open decisions for the team

1. **Launch prices** for Yearly and Lifetime (needed for the pricing cards).
2. **Platforms at launch.** Android only, or also an iOS (free-only) build? This changes the hero CTA and FAQ #8.
3. **Domain & hosting** (e.g. `epaperjournal.com`, which matches the support email).
4. **Re-enable the layout / e-paper export?** It would be a unique headline feature if it ships.
5. **Analytics.** None at all, or a cookieless tool.
6. **Brand name styling** on the page: "ePaper Journal" (wordmark "ePaper JOURNAL").

---

## 9. Suggested build stack (when you implement)

- **Static site** (Astro or plain HTML + Tailwind) for the fastest load and no tracking surface. Host on Netlify, Vercel or Cloudflare Pages.
- One component per section above, with i18n JSON per language.
- Keep it **one page** with anchor navigation. The legal pages (`/privacy`, `/terms`, `/cookies`) can reuse the in-app legal text.
