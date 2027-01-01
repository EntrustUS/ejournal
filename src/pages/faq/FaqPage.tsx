import { DOC_CSS, SITE_CSS, SITE_SCRIPTS, withShell } from '../../components/layout/shell';
import { HtmlPageWrapper } from '../../components/layout/HtmlPageWrapper';
import type { PageProps } from '../registry';
import css from './faq.css?raw';
import content from './faq.html?raw';

const HTML = withShell(content);
const CSS = SITE_CSS + DOC_CSS + css;

export function FaqPage({ onNavigate }: PageProps) {
  return <HtmlPageWrapper css={CSS} html={HTML} scripts={SITE_SCRIPTS} onNavigate={onNavigate} />;
}
