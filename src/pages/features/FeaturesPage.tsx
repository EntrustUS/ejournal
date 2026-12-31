import { SITE_CSS, SITE_SCRIPTS, withShell } from '../../components/layout/shell';
import { HtmlPageWrapper } from '../../components/layout/HtmlPageWrapper';
import type { PageProps } from '../registry';
import content from './features.html?raw';

const HTML = withShell(content);

export function FeaturesPage({ onNavigate }: PageProps) {
  return <HtmlPageWrapper css={SITE_CSS} html={HTML} scripts={SITE_SCRIPTS} onNavigate={onNavigate} />;
}
