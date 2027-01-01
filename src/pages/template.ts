/** Styling and helpers shared by the pages that are generated from src/content. */
export const SERIF = "font-family:var(--serif);line-height:1.25;overflow-wrap:anywhere";
export const ACCENTS = ['#0E6B5E', '#F08A63', '#7A6FB0', '#C49A2C'];

/** Visible path to a page, matching the BreadcrumbList in its structured data. Names are translated by HtmlPageWrapper. */
export const breadcrumb = (parent: { href: string; name: string }, name: string) =>
  `<nav aria-label="Breadcrumb" style="margin:0 0 24px;font-size:15px">${[{ href: '/', name: 'Home' }, parent]
    .map((crumb) => `<a href="${crumb.href}" style="display:inline-block;padding:10px 0">${crumb.name}</a> <span aria-hidden="true">›</span> `)
    .join('')}<span aria-current="page">${name}</span></nav>`;

export const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
