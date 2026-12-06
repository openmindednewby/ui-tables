const NAVIGATION_EVENT = 'ui-tables:navigation';
const PATCHED = Symbol.for('ui-tables.historyPatched');

type HistoryMethod = 'pushState' | 'replaceState';
type PatchedHistory = History & { [PATCHED]?: true };

function announceAfter(history: PatchedHistory, method: HistoryMethod): void {
  const original = history[method];
  history[method] = function announced(this: History, ...args: Parameters<History['pushState']>): void {
    original.apply(this, args);
    window.dispatchEvent(new Event(NAVIGATION_EVENT));
  };
}

function ensureHistoryAnnounces(): void {
  const history = window.history as PatchedHistory;
  if (history[PATCHED] === true) return;
  announceAfter(history, 'pushState');
  announceAfter(history, 'replaceState');
  history[PATCHED] = true;
}

/** Calls onChange when the query string changes through back/forward or a router's pushState/replaceState. */
export function subscribeToQueryChanges(onChange: () => void): () => void {
  ensureHistoryAnnounces();
  let lastSearch = window.location.search;
  const onNavigation = (): void => {
    if (window.location.search === lastSearch) return;
    lastSearch = window.location.search;
    onChange();
  };
  const onPopState = (): void => {
    lastSearch = window.location.search;
    onChange();
  };
  window.addEventListener(NAVIGATION_EVENT, onNavigation);
  window.addEventListener('popstate', onPopState);
  return () => {
    window.removeEventListener(NAVIGATION_EVENT, onNavigation);
    window.removeEventListener('popstate', onPopState);
  };
}
