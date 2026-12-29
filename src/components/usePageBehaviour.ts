import { useContext, useEffect, useRef, type RefObject } from 'react';
import { LanguageContext } from '../i18n/LanguageContext';
import { isLanguage } from '../i18n/languages';
import { matchUrl } from '../seo/routes';

export interface PageScript {
  type: 'src' | 'inline';
  value: string;
}

type SavedField = { name: string; value: string; checked: boolean };

const formFields = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLInputElement>('form input, form textarea, form select')];

/** Runs the header's language menu, in-app links and page scripts. Restarts when the HTML changes. */
export function usePageBehaviour(
  containerRef: RefObject<HTMLDivElement | null>,
  html: string,
  scripts: PageScript[],
  onNavigate: (url: string) => void
) {
  const savedFields = useRef<SavedField[]>([]);
  const { language, dictionary, onLanguageChange } = useContext(LanguageContext);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Show the current language in the menu.
    const buttons = [...container.querySelectorAll<HTMLButtonElement>('.lang')];
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.l === language));
    const current = buttons.find((button) => button.dataset.l === language);
    const flag = container.querySelector('#cur');
    const summary = container.querySelector<HTMLElement>('.langs summary');
    if (current && flag && summary) {
      flag.innerHTML = current.querySelector('svg')?.outerHTML ?? '';
      summary.title = `${dictionary?.Language ?? 'Language'}: ${current.textContent?.trim()}`;
      summary.setAttribute('aria-label', summary.title);
    }

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const chosen = target?.closest<HTMLElement>('.lang')?.dataset.l;
      if (chosen && isLanguage(chosen)) {
        container.querySelector('.langs')?.removeAttribute('open');
        // Changing language replaces the HTML, so keep what the visitor typed.
        savedFields.current = formFields(container).map(({ name, value, checked }) => ({ name, value, checked }));
        onLanguageChange(chosen);
        return;
      }
      // Let the browser handle new-tab clicks.
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = target?.closest('a');
      if (!link || link.target || link.getAttribute('href')?.startsWith('#')) return;
      if (link.origin !== window.location.origin || matchUrl(link.pathname).route === '404') return;
      e.preventDefault();
      onNavigate(link.href);
    };

    container.addEventListener('click', handleClick);

    const injectedScripts: HTMLScriptElement[] = [];
    let cancelled = false;

    // Page scripts use tr() for any text they show.
    Object.assign(window, { tr: (text: string) => dictionary?.[text] ?? text });

    const runScripts = async () => {
      for (const s of scripts) {
        if (cancelled) break;
        const el = document.createElement('script');
        if (s.type === 'src') {
          await new Promise<void>((resolve) => {
            el.src = s.value.startsWith('/') || s.value.startsWith('http') ? s.value : `/${s.value}`;
            el.onload = () => resolve();
            el.onerror = () => resolve();
            document.body.appendChild(el);
            injectedScripts.push(el);
          });
        } else {
          el.textContent = s.value;
          document.body.appendChild(el);
          injectedScripts.push(el);
        }
      }
    };

    runScripts();

    if (savedFields.current.length) {
      const fields = formFields(container);
      savedFields.current.forEach(({ name, value, checked }, i) => {
        if (fields[i]?.name !== name) return;
        fields[i].value = value;
        fields[i].checked = checked;
      });
      savedFields.current = [];
      container.querySelector('form')?.dispatchEvent(new Event('change'));
    }

    return () => {
      cancelled = true;
      container.removeEventListener('click', handleClick);
      for (const el of injectedScripts) {
        el.remove();
      }
    };
  }, [containerRef, html, scripts, onNavigate, onLanguageChange, language, dictionary]);
}
