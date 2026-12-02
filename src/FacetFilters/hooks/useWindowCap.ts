import { useLayoutEffect, useRef, useState } from 'react';
import type React from 'react';
import { useWindowDimensions } from 'react-native';
import type { View } from 'react-native';

const EDGE = 8;
export const MIN_PANEL_HEIGHT = 132;

export interface WindowCap {
  ref: React.RefObject<View | null>;
  maxHeight: number;
}

/** The height a panel whose top sits at `top` may take before it runs past the window bottom, never below a usable minimum. */
export function windowCap(top: number, windowHeight: number): number {
  return Math.max(MIN_PANEL_HEIGHT, windowHeight - top - EDGE);
}

/** Measures where the referenced panel starts in the window and returns the height cap that keeps its bottom inside the window. */
export function useWindowCap(): WindowCap {
  const ref = useRef<View>(null);
  const { height } = useWindowDimensions();
  const [top, setTop] = useState(EDGE);
  useLayoutEffect(() => {
    ref.current?.measureInWindow((_left, measuredTop) => setTop(measuredTop));
  }, [height]);
  return { ref, maxHeight: windowCap(top, height) };
}
