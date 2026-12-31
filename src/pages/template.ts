/** Styling and helpers shared by the pages that are generated from src/content. */
export const SERIF = "font-family:var(--serif);line-height:1.25;overflow-wrap:anywhere";
export const ACCENTS = ['#0E6B5E', '#F08A63', '#7A6FB0', '#C49A2C'];

export const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
