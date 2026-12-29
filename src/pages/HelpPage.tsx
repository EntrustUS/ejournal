import React from 'react';
import { HELP_CSS, HelpCentre } from '../components/HelpCentre';
import { SitePage } from '../components/SitePage';

export function HelpPage({ onNavigate }: { onNavigate: (url: string) => void }) {
  return (
    <SitePage css={HELP_CSS} onNavigate={onNavigate}>
      <HelpCentre />
    </SitePage>
  );
}
