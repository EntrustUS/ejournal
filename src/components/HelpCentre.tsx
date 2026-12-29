import React, { useState } from 'react';
import { useTranslate } from '../i18n/useTranslate';

const ICONS = {
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z',
  export: 'M12 15V4M8 8l4-4 4 4M5 14v6h14v-6',
  restore: 'M4 12a8 8 0 1 0 3-6M7 2v4h4',
  card: 'M3 6h18v12H3zM3 10h18',
};

interface Tutorial {
  icon: keyof typeof ICONS;
  title: string;
  steps: string[];
}

const TUTORIALS: Tutorial[] = [
  { icon: 'lock', title: 'Lock your journal', steps: ['Open Settings.', 'Choose Security.', 'Set a PIN, fingerprint or face unlock.'] },
  { icon: 'export', title: 'Export your journal', steps: ['Open Settings, then Export.', 'Pick a summary or full history, then modules and dates.', 'Add a password if you wish.'] },
  { icon: 'restore', title: 'Move to a new phone', steps: ['Back up or export on your old phone first.', 'Install the app on the new phone.', 'Restore the backup or import your export file.'] },
  { icon: 'card', title: 'Cancel your subscription', steps: ['Open Google Play.', 'Go to Payments & subscriptions, then Subscriptions.', 'Choose ePaper Journal, then Cancel.'] },
];

const FIXES: Array<[problem: string, answer: string]> = [
  ['I paid, but Premium is locked', 'Open Settings, then Restore Purchases, using the Google account that paid. If it continues, email us your Google order ID.'],
  ['My entries are missing', 'Restore from your backup or import an export file. Without either, local data can’t be recovered after uninstalling.'],
  ['I was charged after the trial', 'The Yearly plan starts automatically unless cancelled at least 24 hours before the trial ends. Refunds follow Google Play’s policy. Contact us if it was a mistake.'],
  ['I uninstalled, but still pay', 'Uninstalling doesn’t cancel. Cancel the subscription in Google Play.'],
];

export const HELP_CSS = `
.help{max-width:900px;margin:0 auto;padding:56px 24px 80px}
.help h1,.help h2,.help h3{font-family:var(--serif);line-height:1.25}
.help h1{font-size:clamp(34px,5vw,44px);margin:0 0 8px}
.help h2{font-size:26px;margin:40px 0 16px}
.help h3{font-size:22px;margin:8px 0}
.help input{width:100%;min-height:44px;font:inherit;padding:12px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink)}
.help input:focus-visible,.help summary:focus-visible{outline:3px solid #F08A63;outline-offset:3px}
.help .guides{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:16px}
.help article,.help details{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:18px 22px}
.help article svg{stroke:var(--link)}
.help ol{margin:0;padding-left:22px}
.help details{margin-bottom:10px}
.help summary{cursor:pointer;font-weight:600;min-height:28px}
.help details p{margin:10px 0 0}
`;

/** Ignores case and Latin accents, so "suscripcion" finds "suscripción". Indic vowel signs must stay. */
const normalise = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function HelpCentre() {
  const t = useTranslate();
  const [query, setQuery] = useState('');
  const matches = (...texts: string[]) => normalise(texts.map((text) => t(text)).join(' ')).includes(normalise(query));
  const guides = TUTORIALS.filter(({ title, steps }) => matches(title, ...steps));
  const fixes = FIXES.filter(([problem, answer]) => matches(problem, answer));

  return (
    <section className="help">
      <h1>{t('Help Centre')}</h1>
      <p>{t('Illustrated tutorials and troubleshooting.')}</p>
      <input
        type="search"
        aria-label={t('Search help')}
        placeholder={t('Search help…')}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {guides.length > 0 && (
        <>
          <h2>{t('Tutorials')}</h2>
          <section className="guides">
            {guides.map(({ icon, title, steps }) => (
              <article key={title}>
                <svg viewBox="0 0 24 24" width="56" height="56" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={ICONS[icon]} />
                </svg>
                <h3>{t(title)}</h3>
                <ol>{steps.map((step) => <li key={step}>{t(step)}</li>)}</ol>
              </article>
            ))}
          </section>
        </>
      )}
      {fixes.length > 0 && <h2>{t('Troubleshooting')}</h2>}
      {fixes.map(([problem, answer]) => (
        <details key={problem}>
          <summary>{t(problem)}</summary>
          <p>{t(answer)}</p>
        </details>
      ))}
      <p role="status">{!guides.length && !fixes.length && t('Nothing matched. Try another word.')}</p>
      <p>
        {t('Still stuck? Email us:')} <a href="mailto:admin@epaperjournal.com">admin@epaperjournal.com</a>
      </p>
    </section>
  );
}
