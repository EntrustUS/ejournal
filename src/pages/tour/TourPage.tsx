import { TOUR_CSS, ProductTour } from '../../components/ProductTour';
import { SitePage } from '../../components/layout/SitePage';
import type { PageProps } from '../registry';

export function TourPage({ onNavigate }: PageProps) {
  return (
    <SitePage css={TOUR_CSS} onNavigate={onNavigate}>
      <ProductTour />
    </SitePage>
  );
}
