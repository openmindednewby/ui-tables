import { useEffect, useState } from 'react';

export const REFRESH_SHOW_DELAY_MS = 150;
export const REFRESH_DIM_OPACITY = 0.5;
export const REFRESH_BAR_FRACTION = 0.3;
const FULL_OPACITY = 1;

/** The rows' opacity: dimmed while a refresh is shown, full otherwise. */
export const refreshDimOpacity = (shown: boolean): number => (shown ? REFRESH_DIM_OPACITY : FULL_OPACITY);

/** True once `on` has stayed true for `delayMs`; false at once when `on` turns false, so a fast reload never flashes. */
export function useDelayedFlag(on: boolean, delayMs: number): boolean {
  const [shown, setShown] = useState(on && delayMs <= 0);
  useEffect(() => {
    if (!on) {
      setShown(false);
      return undefined;
    }
    if (delayMs <= 0) {
      setShown(true);
      return undefined;
    }
    const timer = setTimeout(() => setShown(true), delayMs);
    return () => clearTimeout(timer);
  }, [on, delayMs]);
  return shown;
}
