import { HELP_CSS, HelpCentre } from '../../components/HelpCentre';
import { SitePage } from '../../components/layout/SitePage';
import type { PageProps } from '../registry';

export function HelpPage({ onNavigate }: PageProps) {
  return (
    <SitePage css={HELP_CSS} onNavigate={onNavigate}>
      <HelpCentre />
    </SitePage>
  );
}
