import { HtmlPageWrapper } from '../../components/layout/HtmlPageWrapper';
import type { PageScript } from '../../hooks/usePageBehaviour';
import type { PageProps } from '../registry';
import css from './not-found.css?raw';
import html from './not-found.html?raw';

const SCRIPTS: PageScript[] = [];

export function NotFoundPage({ onNavigate }: PageProps) {
  return <HtmlPageWrapper css={css} html={html} scripts={SCRIPTS} onNavigate={onNavigate} />;
}
