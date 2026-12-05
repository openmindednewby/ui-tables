import { useCallback, useState } from 'react';
import type { LayoutChangeEvent, ViewStyle } from 'react-native';

export interface ScrollCap {
  slotCap: ViewStyle | undefined;
  onScrollerLayout: (event: LayoutChangeEvent) => void;
}

/** In a sideways-scrolling chip row, caps each chip at the scroller's visible width so a long chip wraps. */
export function useScrollCap(enabled: boolean, onLayout: (event: LayoutChangeEvent) => void): ScrollCap {
  const [width, setWidth] = useState<number | undefined>(undefined);
  const onScrollerLayout = useCallback((event: LayoutChangeEvent): void => {
    onLayout(event);
    setWidth(event.nativeEvent.layout.width);
  }, [onLayout]);
  return { slotCap: enabled && width !== undefined && width > 0 ? { maxWidth: width } : undefined, onScrollerLayout };
}
