import type { DataTableColumn } from './types';

/** The columns left after dropping each one whose `hideWhenEmpty` is true for every row; with no rows every column stays. */
export function visibleColumns<T>(columns: ReadonlyArray<DataTableColumn<T>>, rows: readonly T[]): ReadonlyArray<DataTableColumn<T>> {
  if (rows.length === 0) return columns;
  return columns.filter((column) => column.hideWhenEmpty === undefined || !rows.every((row) => column.hideWhenEmpty?.(row) === true));
}
