import type { PageScript } from '../../hooks/usePageBehaviour';
import DOC_CSS from './doc.css?raw';
import FOOTER from './footer.html?raw';
import HEADER_SCRIPT from './header.client.js?raw';
import HEADER from './header.html?raw';
import SITE_CSS from './site.css?raw';

export { DOC_CSS, FOOTER, HEADER, SITE_CSS };

export const SITE_SCRIPTS: PageScript[] = [{ type: 'inline', value: HEADER_SCRIPT }];

/** Puts a page's own HTML between the shared header and footer. */
export const withShell = (content: string) =>
  `<div><div style="background: var(--bg); color: var(--ink); font-family: var(--sans); font-size: 18px; line-height: 1.6">${HEADER}<main>${content}</main>${FOOTER}</div></div>`;
