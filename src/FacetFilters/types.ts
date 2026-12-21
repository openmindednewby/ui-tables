import type { ReactNode } from 'react';
import type { MatrixLook } from './MatrixLook';

import type { FacetKind } from './FacetKind';

export interface FacetOption {
  value: string;
  label: string;
  /** Status dot colour drawn before the label, passed in from the product theme. */
  tone?: string;
}

/** One filterable dimension (status, risk, country) with its already-translated choices. */
export interface FacetDefinition {
  key: string;
  label: string;
  options: readonly FacetOption[];
  /** True when the options leave some rows out, so picking all of them still filters and never reads as "all". */
  allStillFilters?: boolean;
  /** How the open chip edits: many values (default), one value with Any, or many with a search box. */
  kind?: FacetKind | `${FacetKind}`;
  /** The Add filter menu group this facet is listed under. */
  group?: FacetGroup;
  /** A short line shown under the facet in the two-pane Add filter. */
  description?: string;
  /** Rows and columns of a matrix facet; a value is `row.column`. */
  matrix?: FacetMatrix;
  /** Error text of a text facet value, or undefined when it is valid. */
  validate?: (value: string) => string | undefined;
  /** Draws the open chip's editor body in place of the built-in pills; the header with Clear and Done stays. */
  renderEditor?: (slot: FacetEditorSlot) => ReactNode;
}

/** What a facet's own editor body gets: the options, the picked values, a setter and the test ids of the built-in editor. */
export interface FacetEditorSlot {
  options: readonly FacetOption[];
  selected: readonly string[];
  onChange: (values: readonly string[]) => void;
  searchTestID: string;
  optionTestID: (value: string) => string;
}

/** A named group of the Add filter menu; `key` names its test id. */
export interface FacetGroup {
  key: string;
  label: string;
}

/** The rows and columns of a matrix facet, with an optional mode (for example any or all) kept under `modeKey`. */
export interface FacetMatrix {
  rows: readonly FacetOption[];
  columns: readonly FacetOption[];
  modeKey?: string;
  modes?: readonly FacetOption[];
  /** Column values kept on a narrow window; the others stay applied but are not shown. */
  compactColumns?: readonly string[];
  /** One line under the rows on a narrow window, for example where the hidden columns are set. */
  compactHint?: string;
  look?: MatrixLook;
}

export type FacetValues = Readonly<Record<string, readonly string[] | undefined>>;

/** Which date the range applies to (for example updated, created or reviewed) plus the range preset. */
export interface DateFilterValue {
  field: string;
  range: string;
}

/** Everything a filtered, paged list keeps in the URL. */
export interface ListFilterState {
  facets: FacetValues;
  date: DateFilterValue | null;
  page: number;
  size: number;
  columns: readonly string[] | null;
  extras?: Readonly<Record<string, string | undefined>>;
  after?: string | null;
}

/** Already-translated copy for the chip bar and its chips. */
export interface FilterChipBarLabels {
  addFilter: string;
  addFilterHint: string;
  reset: string;
  resetHint: string;
  remove: (facetLabel: string) => string;
  removeHint: string;
  editHint: string;
  optionHint: string;
  allSelected: string;
  /** Value text of a pinned chip with nothing picked; defaults to `allSelected`. */
  noneSelected?: string;
  countSelected: (count: number) => string;
  clear?: string;
  clearHint?: string;
  done?: string;
  doneHint?: string;
  any?: string;
  searchPlaceholder?: string;
  searchHint?: string;
  apply?: string;
  applyHint?: string;
  backHint?: string;
}

/** Already-translated copy for the which-date chip. */
export interface DateFieldChipLabels {
  title: string;
  fieldGroup: string;
  rangeGroup: string;
  fieldHint: string;
  rangeHint: string;
  clear: string;
  clearHint: string;
}

export interface ColumnOption {
  key: string;
  label: string;
  locked?: boolean;
}

export interface ColumnPickerLabels {
  title: string;
  toggleHint: string;
  lockedHint: string;
}

export interface DateFilterChipLabels {
  title: string;
  anyDate: string;
  editHint: string;
}

export interface CursorFooterLabels {
  found: (total: number) => string;
  /** The page-size text, or an app's page-size menu (shown at every width) when it returns an element. */
  pageSize: (size: number) => string | ReactNode;
  prev: string;
  prevHint: string;
  next: string;
  nextHint: string;
  range?: (first: number, last: number) => string;
  foundValue?: (total: number) => string;
}
