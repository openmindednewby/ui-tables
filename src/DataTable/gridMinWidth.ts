import { useContext } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { densitySlotStyles } from './density';
import { BORDER_WIDTH, selectionStyles, tableStyles } from './styles';
import { TableDefaultsContext } from './TableDefaults';
import type { TableDensity } from './TableDensity';
import { useTableLook } from './tableLook';
import type { DataTableColumn } from './types';

const FRAME_SIDES = 2;

function px(value: unknown): number {
  return typeof value === 'number' ? value : 0;
}

/**
 * The narrowest frame the desktop grid fits in: every column's `minWidth`, the gaps and padding of `headRowStyle`, the selection gutter and the frame border.
 * @returns 0 when no column sets a `minWidth`, so such a table never stacks on it.
 */
export function gridMinWidth<T>(columns: ReadonlyArray<DataTableColumn<T>>, headRowStyle: StyleProp<ViewStyle>, gutterWidth: number): number {
  const columnsMin = columns.reduce((sum, column) => sum + (column.minWidth ?? 0), 0);
  if (columnsMin === 0) return 0;
  const flat = StyleSheet.flatten(headRowStyle);
  const gap = px(flat.columnGap ?? flat.gap);
  const padX = px(flat.paddingHorizontal ?? flat.padding);
  const start = px(flat.paddingLeft ?? flat.paddingStart) || padX;
  const end = px(flat.paddingRight ?? flat.paddingEnd) || padX;
  const cells = columns.length + (gutterWidth > 0 ? 1 : 0);
  return columnsMin + gutterWidth + gap * Math.max(cells - 1, 0) + start + end + BORDER_WIDTH * FRAME_SIDES;
}

/** The grid's minimum frame width laid out with the same header-row styles `TableHeader` draws: density, table look and the caller's `headRow` override. */
export function useGridMinWidth<T>(columns: ReadonlyArray<DataTableColumn<T>>, density: TableDensity, headRowOverride: StyleProp<ViewStyle>, selectable: boolean): number {
  const look = useTableLook(useContext(TableDefaultsContext).look);
  const headRow = [tableStyles.headRow, densitySlotStyles(density)?.headRow, look?.band, headRowOverride];
  return gridMinWidth(columns, headRow, selectable ? px(StyleSheet.flatten(selectionStyles.selectCell).width) : 0);
}
