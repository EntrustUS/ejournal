import { HELP_CSS, HelpCentre } from '../../components/HelpCentre';
import { DOC_CSS } from '../../components/layout/shell';
import { SitePage } from '../../components/layout/SitePage';
import type { PageProps } from '../registry';

export function HelpPage({ onNavigate }: PageProps) {
  return (
    <SitePage css={DOC_CSS + HELP_CSS} onNavigate={onNavigate}>
      <HelpCentre />
    </SitePage>
  );
}
