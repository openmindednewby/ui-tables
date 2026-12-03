import { useCallback, useState } from 'react';
import { useWindowDimensions, type LayoutChangeEvent } from 'react-native';

export { useGridMinWidth } from './gridMinWidth';

export interface StackedLayout {
  stacked: boolean;
  onLayout: ((event: LayoutChangeEvent) => void) | undefined;
}

/** Whether the table draws its card-stack: below `breakpoint` by window width, or by its own measured width when `byContainer`, which also stacks below `minGridWidth`. */
export function useStackedLayout(breakpoint: number, byContainer: boolean, minGridWidth = 0): StackedLayout {
  const { width: windowWidth } = useWindowDimensions();
  const [frameWidth, setFrameWidth] = useState<number | undefined>(undefined);
  const onLayout = useCallback((event: LayoutChangeEvent): void => setFrameWidth(event.nativeEvent.layout.width), []);
  const measured = byContainer && frameWidth !== undefined;
  const width = measured ? frameWidth : windowWidth;
  const tooNarrowForColumns = measured && frameWidth < minGridWidth;
  return { stacked: width < breakpoint || tooNarrowForColumns, onLayout: byContainer ? onLayout : undefined };
}
