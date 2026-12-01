import { useEffect } from 'react';

import { nextMenuIndex } from '../utils/menuKeys';

const ESCAPE = 'Escape';

/** Web only: Up and Down move focus through the menu items whose test id starts with `itemPrefix`; Escape calls `onClose`. */
export function useMenuKeys(menuTestID: string, itemPrefix: string, onClose?: () => void): void {
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const onKey = (event: KeyboardEvent): void => {
      const menu = document.querySelector(`[data-testid="${menuTestID}"]`);
      if (menu === null) return;
      if (event.key === ESCAPE) {
        onClose?.();
        return;
      }
      const items = Array.from(menu.querySelectorAll<HTMLElement>(`[data-testid^="${itemPrefix}"][tabindex="0"]`));
      const next = nextMenuIndex(items.findIndex((item) => item === document.activeElement), items.length, event.key);
      if (next === null) return;
      event.preventDefault();
      items[next]?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuTestID, itemPrefix, onClose]);
}
