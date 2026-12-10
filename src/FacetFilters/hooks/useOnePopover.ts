import { useEffect, useRef } from 'react';

const ESCAPE = 'Escape';

interface OpenPopover {
  close: () => void;
}

const openPopovers: OpenPopover[] = [];

/** Keeps one chip popover open on the page: opening one closes the others, and Escape closes the one on top (web). */
export function useOnePopover(onClose: () => void): void {
  const latest = useRef(onClose);
  useEffect(() => {
    latest.current = onClose;
  }, [onClose]);
  useEffect(() => {
    const entry: OpenPopover = { close: () => latest.current() };
    openPopovers.splice(0).forEach((other) => other.close());
    openPopovers.push(entry);
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === ESCAPE && openPopovers[openPopovers.length - 1] === entry) entry.close();
    };
    const doc = typeof document === 'undefined' ? null : document;
    doc?.addEventListener('keydown', onKey);
    return () => {
      doc?.removeEventListener('keydown', onKey);
      const at = openPopovers.indexOf(entry);
      if (at >= 0) openPopovers.splice(at, 1);
    };
  }, []);
}
