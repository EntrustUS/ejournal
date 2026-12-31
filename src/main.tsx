import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { loadDictionary } from './i18n/languages';
import { isReopening } from './navigation/addressBar';
import { loadPage } from './pages/registry';
import { applyHead } from './seo/applyHead';
import { matchUrl, urlFor } from './seo/routes';

const root = document.getElementById('root')!;
const { locale, route } = matchUrl(window.location.pathname);

Promise.all([loadPage(route), loadDictionary(locale)]).then(([Page, dictionary]) => {
  if (isReopening()) return;
  const app = <App initialView={{ route, locale, language: locale, Page, dictionary }} />;
  if (root.dataset.page === (route === '404' ? route : urlFor(locale, route))) {
    hydrateRoot(root, app);
  } else {
    // The host served another page's HTML, such as an SPA fallback.
    applyHead(route, locale, locale, dictionary);
    root.replaceChildren();
    createRoot(root).render(app);
  }
});
