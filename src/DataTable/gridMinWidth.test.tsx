import { renderHook } from '@testing-library/react';

import { gridMinWidth } from './gridMinWidth';
import { tableStyles } from './styles';
import type { DataTableColumn } from './types';
import { useStackedLayout } from './useStackedLayout';

import { act } from 'react';
import type { LayoutChangeEvent } from 'react-native';

interface Row { id: string }

const MATCH_MIN_WIDTHS = [96, 72, 72, 56, 80, 64, 160, 128, 60];
const MATCH_GRID_MIN = 946;
const CARD_FRAME = 909;
const WIDE_FRAME = 1100;
const GUTTER = 44;
const BREAKPOINT = 768;

function columnsWith(minWidths: ReadonlyArray<number | undefined>): DataTableColumn<Row>[] {
  return minWidths.map((minWidth, i) => ({ key: `c${String(i)}`, header: `h${String(i)}`, minWidth, render: (r: Row) => r.id }));
}

function layoutEvent(width: number): LayoutChangeEvent {
  return { nativeEvent: { layout: { width, height: 0, x: 0, y: 0 } } } as LayoutChangeEvent;
}

describe('gridMinWidth', () => {
  it('with the nine matched-entity columns on the default head row, sums min widths, gaps, padding and border', () => {
    const columns = columnsWith(MATCH_MIN_WIDTHS);

    const width = gridMinWidth(columns, tableStyles.headRow, 0);

    expect(width).toBe(MATCH_GRID_MIN);
  });

  it('with a selection gutter, adds the gutter and one more gap', () => {
    const columns = columnsWith(MATCH_MIN_WIDTHS);

    const width = gridMinWidth(columns, tableStyles.headRow, GUTTER);

    expect(width).toBe(MATCH_GRID_MIN + GUTTER + 16);
  });

  it('with no column min widths, returns 0', () => {
    const columns = columnsWith([undefined, undefined]);

    const width = gridMinWidth(columns, tableStyles.headRow, GUTTER);

    expect(width).toBe(0);
  });
});

describe('useStackedLayout with a grid min width', () => {
  it('with container stacking and a frame above the breakpoint but below the grid minimum, stacks', () => {
    const { result } = renderHook(() => useStackedLayout(BREAKPOINT, true, MATCH_GRID_MIN));

    act(() => result.current.onLayout?.(layoutEvent(CARD_FRAME)));

    expect(result.current.stacked).toBe(true);
  });

  it('with container stacking and a frame wider than the grid minimum, keeps the grid', () => {
    const { result } = renderHook(() => useStackedLayout(BREAKPOINT, true, MATCH_GRID_MIN));

    act(() => result.current.onLayout?.(layoutEvent(WIDE_FRAME)));

    expect(result.current.stacked).toBe(false);
  });

  it('without container stacking and a 0 breakpoint, ignores the grid minimum', () => {
    const { result } = renderHook(() => useStackedLayout(0, false, WIDE_FRAME * 2));

    const { stacked } = result.current;

    expect(stacked).toBe(false);
  });
});
