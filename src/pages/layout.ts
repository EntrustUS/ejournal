import { PAGE_HTML as FEATURES_HTML } from './FeaturesPage';

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=app.epaperjournal.mobile';
export const SERIF = "font-family:var(--serif);line-height:1.25;overflow-wrap:anywhere";
export const ACCENTS = ['#0E6B5E', '#F08A63', '#7A6FB0', '#C49A2C'];

// The header and footer are shared with the Features page.
export const HEADER = FEATURES_HTML.slice(0, FEATURES_HTML.indexOf('</header>') + '</header>'.length);
export const FOOTER = FEATURES_HTML.slice(FEATURES_HTML.indexOf('<footer'));

export const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
