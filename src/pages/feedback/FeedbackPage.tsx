import { DOC_CSS, SITE_CSS, SITE_SCRIPTS, withShell } from '../../components/layout/shell';
import { HtmlPageWrapper } from '../../components/layout/HtmlPageWrapper';
import type { PageProps } from '../registry';
import css from './feedback.css?raw';
import script from './feedback.client.js?raw';
import content from './feedback.html?raw';

const HTML = withShell(content);
const CSS = SITE_CSS + DOC_CSS + css;
const SCRIPTS = [...SITE_SCRIPTS, { type: 'inline' as const, value: script }];

export function FeedbackPage({ onNavigate }: PageProps) {
  return <HtmlPageWrapper css={CSS} html={HTML} scripts={SCRIPTS} onNavigate={onNavigate} />;
}
