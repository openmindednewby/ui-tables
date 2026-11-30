import { useCallback, useState } from 'react';
import { useWindowDimensions, type LayoutChangeEvent } from 'react-native';

export interface StackedLayout {
  stacked: boolean;
  onLayout: ((event: LayoutChangeEvent) => void) | undefined;
}

/** Whether the table draws its card-stack: below `breakpoint` by window width, or by its own measured width when `byContainer`. */
export function useStackedLayout(breakpoint: number, byContainer: boolean): StackedLayout {
  const { width: windowWidth } = useWindowDimensions();
  const [frameWidth, setFrameWidth] = useState<number | undefined>(undefined);
  const onLayout = useCallback((event: LayoutChangeEvent): void => setFrameWidth(event.nativeEvent.layout.width), []);
  const width = byContainer && frameWidth !== undefined ? frameWidth : windowWidth;
  return { stacked: width < breakpoint, onLayout: byContainer ? onLayout : undefined };
}
