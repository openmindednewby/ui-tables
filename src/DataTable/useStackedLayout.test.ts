import { act, renderHook } from '@testing-library/react';

import type { LayoutChangeEvent } from 'react-native';

let mockWindowWidth = 1280;
jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native-web');
  return {
    ...actual,
    useWindowDimensions: (): { width: number; height: number; scale: number; fontScale: number } => ({ width: mockWindowWidth, height: 800, scale: 1, fontScale: 1 }),
  };
});

// eslint-disable-next-line import/first
import { CARD_STACK_BREAKPOINT } from './constants';
// eslint-disable-next-line import/first
import { useStackedLayout } from './useStackedLayout';

const DESKTOP_WINDOW = 1280;
const PHONE_WINDOW = 390;
const NARROW_COLUMN = 550;
const WIDE_COLUMN = 900;

function layoutEvent(width: number): LayoutChangeEvent {
  return { nativeEvent: { layout: { width, height: 0, x: 0, y: 0 } } } as LayoutChangeEvent;
}

describe('useStackedLayout', () => {
  afterEach(() => {
    mockWindowWidth = DESKTOP_WINDOW;
  });

  it('with container stacking and a 550 px frame in a 1280 window, stacks', () => {
    const { result } = renderHook(() => useStackedLayout(CARD_STACK_BREAKPOINT, true));

    act(() => result.current.onLayout?.(layoutEvent(NARROW_COLUMN)));

    expect(result.current.stacked).toBe(true);
  });

  it('with container stacking and a 900 px frame, keeps the grid', () => {
    const { result } = renderHook(() => useStackedLayout(CARD_STACK_BREAKPOINT, true));

    act(() => result.current.onLayout?.(layoutEvent(WIDE_COLUMN)));

    expect(result.current.stacked).toBe(false);
  });

  it('with container stacking before the first layout, follows the window', () => {
    mockWindowWidth = PHONE_WINDOW;

    const { result } = renderHook(() => useStackedLayout(CARD_STACK_BREAKPOINT, true));

    expect(result.current.stacked).toBe(true);
  });

  it('without container stacking in a 1280 window, keeps the grid and measures nothing', () => {
    const { result } = renderHook(() => useStackedLayout(CARD_STACK_BREAKPOINT, false));

    expect(result.current).toEqual({ stacked: false, onLayout: undefined });
  });

  it('without container stacking in a phone window, stacks', () => {
    mockWindowWidth = PHONE_WINDOW;

    const { result } = renderHook(() => useStackedLayout(CARD_STACK_BREAKPOINT, false));

    expect(result.current.stacked).toBe(true);
  });
});
