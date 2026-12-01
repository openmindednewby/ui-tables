import type { FacetValues } from '../types';

const CELL_SEPARATOR = '.';

/** The facet value of one matrix cell. */
export const cellValue = (row: string, column: string): string => `${row}${CELL_SEPARATOR}${column}`;

/** The picked cells after one cell is toggled. */
export function toggleCell(draft: readonly string[], value: string): string[] {
  return draft.includes(value) ? draft.filter((picked) => picked !== value) : [...draft, value];
}

/** The facet values after Apply: the picked cells under `key` and the mode under `modeKey`; nothing picked removes both. */
export function applyMatrix(values: FacetValues, key: string, modeKey: string | undefined, draft: readonly string[], mode: string): FacetValues {
  const picked = draft.length > 0;
  const next: Record<string, readonly string[] | undefined> = { ...values, [key]: picked ? [...draft] : undefined };
  if (modeKey !== undefined) next[modeKey] = picked && mode !== '' ? [mode] : undefined;
  return Object.fromEntries(Object.entries(next).filter(([, value]) => value !== undefined && value.length > 0));
}
