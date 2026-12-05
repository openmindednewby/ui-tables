import { act, renderHook } from '@testing-library/react';
import type { LayoutChangeEvent } from 'react-native';

import { useScrollCap } from './useScrollCap';

const layoutOf = (width: number): LayoutChangeEvent => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 44 } } }) as LayoutChangeEvent;

describe('useScrollCap', () => {
  it('in a scrolling row, caps each chip at the visible width of the scroller', () => {
    const { result } = renderHook(() => useScrollCap(true, jest.fn()));

    act(() => result.current.onScrollerLayout(layoutOf(328)));

    expect(result.current.slotCap).toEqual({ maxWidth: 328 });
  });

  it('in a wrapping row, sets no cap', () => {
    const { result } = renderHook(() => useScrollCap(false, jest.fn()));

    act(() => result.current.onScrollerLayout(layoutOf(328)));

    expect(result.current.slotCap).toBeUndefined();
  });

  it('on a layout, still passes the event to the anchors', () => {
    const onLayout = jest.fn();
    const { result } = renderHook(() => useScrollCap(true, onLayout));
    const event = layoutOf(328);

    act(() => result.current.onScrollerLayout(event));

    expect(onLayout).toHaveBeenCalledWith(event);
  });
});
