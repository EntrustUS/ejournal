import React from 'react';
import { TOUR_CSS, ProductTour } from '../components/ProductTour';
import { SitePage } from '../components/SitePage';

export function TourPage({ onNavigate }: { onNavigate: (url: string) => void }) {
  return (
    <SitePage css={TOUR_CSS} onNavigate={onNavigate}>
      <ProductTour />
    </SitePage>
  );
}
