import { SITE_CSS, SITE_SCRIPTS, withShell } from '../../components/layout/shell';
import { HtmlPageWrapper } from '../../components/layout/HtmlPageWrapper';
import type { PageProps } from '../registry';
import css from './home.css?raw';
import script from './home.client.js?raw';
import content from './home.html?raw';

const HTML = withShell(content);
const CSS = SITE_CSS + css;
const SCRIPTS = [...SITE_SCRIPTS, { type: 'inline' as const, value: script }];

export function HomePage({ onNavigate }: PageProps) {
  return <HtmlPageWrapper css={CSS} html={HTML} scripts={SCRIPTS} onNavigate={onNavigate} />;
}
