import { MASK_URLS } from '../config';

/**
 * Shows only the domain in the address bar. Every page keeps its real URL for links, search
 * engines and the server; the real address of a masked history entry is kept in its state.
 */
interface EntryState {
  entry?: string;
  /** The real address. Only set while the address bar is masked. */
  path?: string;
}

const ACTIVE = 'mask-urls';
/** Where the visitor was when they left, and whether index.html then reopened that page. */
const LEFT_AT = 'left-at';
const REOPENED = 'reopened';
const FIRST_ACTIONS = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown'];

let masked = false;

const entryState = (): EntryState => window.history.state ?? {};

/** The real address of the current page, whatever the address bar shows. */
export const currentUrl = () => new URL(entryState().path ?? window.location.href, window.location.origin);

export const currentEntryId = () => entryState().entry ?? '';

/** True while index.html is reopening the real address of a masked page after a refresh. */
export const isReopening = () => currentUrl().pathname !== window.location.pathname;

/** Adds or replaces a history entry. */
export function writeEntry(url: string, replace = false) {
  const { pathname, search, hash } = new URL(url, window.location.origin);
  const path = pathname + search + hash;
  const state: EntryState = { entry: `${Date.now()}-${Math.random()}`, ...(masked && { path }) };
  window.history[replace ? 'replaceState' : 'pushState'](state, '', masked ? '/' : path);
}

/** Hides the path of the current entry. Does nothing until the visitor has used the page. */
export function maskCurrentEntry() {
  if (!masked) return;
  const { pathname, search, hash } = currentUrl();
  window.history.replaceState({ ...entryState(), path: pathname + search + hash }, '', '/');
}

/**
 * Starts masking at the visitor's first action. Search engines never act on a page, so they
 * always see its real address. Later page loads in the same tab are masked straight away.
 */
export function startMasking(): () => void {
  if (!MASK_URLS) return () => {};
  const stopWaiting = () => FIRST_ACTIONS.forEach((name) => window.removeEventListener(name, start));
  function start() {
    stopWaiting();
    masked = true;
    maskCurrentEntry();
    try {
      sessionStorage.setItem(ACTIVE, '1');
    } catch {
      // Storage can be blocked. Masking then waits for an action on each page load.
    }
  }
  const saveScroll = () => {
    if (!masked) return;
    try {
      sessionStorage.setItem(LEFT_AT, JSON.stringify({ path: entryState().path, y: window.scrollY }));
    } catch {
      // The page then reopens at the top.
    }
  };
  window.addEventListener('pagehide', saveScroll);

  let active = false;
  try {
    active = sessionStorage.getItem(ACTIVE) === '1';
  } catch {
    // See above.
  }
  if (active) start();
  else FIRST_ACTIONS.forEach((name) => window.addEventListener(name, start, { passive: true }));
  return () => {
    stopWaiting();
    window.removeEventListener('pagehide', saveScroll);
  };
}

/** The scroll position to return to when a refresh reopened this page. Null for a normal visit. */
export function takeResumeScroll(): number | null {
  try {
    const reopened = sessionStorage.getItem(REOPENED);
    const { path, y } = JSON.parse(sessionStorage.getItem(LEFT_AT) ?? '{}') as { path?: string; y?: number };
    sessionStorage.removeItem(REOPENED);
    sessionStorage.removeItem(LEFT_AT);
    const { pathname, search, hash } = currentUrl();
    return reopened && y && path === pathname + search + hash ? y : null;
  } catch {
    return null;
  }
}
