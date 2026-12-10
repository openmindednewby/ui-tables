import type { FacetMatrix, FacetOption, FacetValues } from '../types';
import { storedText } from './storedText';

const CELL_SEPARATOR = '.';

/** The facet value of one matrix cell. */
export const cellValue = (row: string, column: string): string => `${row}${CELL_SEPARATOR}${column}`;

/** The picked cells after one cell is toggled. */
export function toggleCell(draft: readonly string[], value: string): string[] {
  return draft.includes(value) ? draft.filter((picked) => picked !== value) : [...draft, value];
}

/** The picked columns of one row. */
export function rowPicks(draft: readonly string[], row: string): string[] {
  const prefix = cellValue(row, '');
  return draft.filter((value) => value.startsWith(prefix)).map((value) => value.slice(prefix.length));
}

/** The picked cells with every cell of one row removed (the row back to Any). */
export function clearRow(draft: readonly string[], row: string): string[] {
  const prefix = cellValue(row, '');
  return draft.filter((value) => !value.startsWith(prefix));
}

/** The facet values after Apply: the picked cells under `key` and the mode under `modeKey`; nothing picked removes both. */
export function applyMatrix(values: FacetValues, key: string, modeKey: string | undefined, draft: readonly string[], mode: string): FacetValues {
  const picked = draft.length > 0;
  const next: Record<string, readonly string[] | undefined> = { ...values, [key]: picked ? [...draft] : undefined };
  if (modeKey !== undefined) next[modeKey] = picked && mode !== '' ? [mode] : undefined;
  return Object.fromEntries(Object.entries(next).filter(([, value]) => value !== undefined && value.length > 0));
}

const cellOf = (row: FacetOption, column: FacetOption): FacetOption => ({ value: cellValue(row.value, column.value), label: `${row.label} ${column.label}` });

function goneCell(matrix: FacetMatrix, value: string): FacetOption {
  const [row = '', ...rest] = value.split(CELL_SEPARATOR);
  const column = rest.join(CELL_SEPARATOR);
  const labelIn = (options: readonly FacetOption[], part: string): string => options.find((o) => o.value === part)?.label ?? part;
  return { value, label: storedText(`${labelIn(matrix.rows, row)} ${labelIn(matrix.columns, column)}`.trim()) };
}

/** Every cell as "Row column", then each picked cell the matrix no longer has, named by what is left of it. */
export function matrixCells(matrix: FacetMatrix, picked: readonly string[]): FacetOption[] {
  const cells = matrix.rows.flatMap((row) => matrix.columns.map((column) => cellOf(row, column)));
  const known = new Set(cells.map((cell) => cell.value));
  return [...cells, ...picked.filter((value) => !known.has(value)).map((value) => goneCell(matrix, value))];
}
