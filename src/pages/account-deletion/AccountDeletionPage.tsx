import { DOC_CSS, SITE_CSS, SITE_SCRIPTS, withShell } from '../../components/layout/shell';
import { HtmlPageWrapper } from '../../components/layout/HtmlPageWrapper';
import type { PageProps } from '../registry';
import content from './account-deletion.html?raw';

const HTML = withShell(content);

export function AccountDeletionPage({ onNavigate }: PageProps) {
  return <HtmlPageWrapper css={SITE_CSS + DOC_CSS} html={HTML} scripts={SITE_SCRIPTS} onNavigate={onNavigate} />;
}
