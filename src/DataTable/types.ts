/**
 * The DataTable contract — a `columns + rows` grid (the shape proven in the POC and
 * carried over unchanged; it is the right API). Every user-facing string is either
 * caller-supplied (already translated by the app's FM) or routed through the
 * UiProvider `t` inside the components — no literals baked into the render.
 */
import type React from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

import type { CardLineLayout } from './CardLineLayout';
import type { TableDensity } from './TableDensity';
import type { DataTableRowAction } from './rowAction';

/**
 * Per-slot style overrides for the DataTable, merged **LAST** into each slot's style
 * array so the consumer always wins — over the base StyleSheet AND over the inline
 * colour the component applies from `useUi().theme` (the kit keeps colours out of the
 * StyleSheet, so an override that only beat the base would still lose to the theme).
 *
 * The shared defaults are opinionated but never mandatory: omit `styleOverrides` and
 * the table renders exactly as it always has.
 */
export interface DataTableStyleOverrides {
  /** The bordered, rounded table frame (border radius / border colour / surface). */
  wrap?: StyleProp<ViewStyle>;
  /** The desktop header row (its background comes from `theme.colors.background`). */
  headRow?: StyleProp<ViewStyle>;
  /** A desktop header cell. */
  headCell?: StyleProp<TextStyle>;
  /** A desktop body row. */
  row?: StyleProp<ViewStyle>;
  /**
   * The wrapping `View` of a desktop cell. Unlike `cell` (a TextStyle, which only
   * reaches cells rendering a string/number), this reaches EVERY cell — including
   * ones rendering a custom node (badge, link, action menu) — so it is the slot to
   * use for cell padding/alignment when you need true pixel-parity.
   */
  cellWrap?: StyleProp<ViewStyle>;
  /** The `<Text>` of a cell whose column renders a string/number (both branches). */
  cell?: StyleProp<TextStyle>;
  /** Extra layer applied to numeric cells, after `cell`. */
  numCell?: StyleProp<TextStyle>;
  /** The loading / empty state container. */
  state?: StyleProp<ViewStyle>;
  /** The loading / empty state text. */
  stateText?: StyleProp<TextStyle>;
  /** The full-width detail panel under an expanded row. */
  rowDetail?: StyleProp<ViewStyle>;
  /** The fixed-width checkbox gutter, in the header and in every row. */
  selectCell?: StyleProp<ViewStyle>;
  /** The select-all-matching banner above the header. */
  selectBanner?: StyleProp<ViewStyle>;
  /** A card in the responsive card-stack (below `stackBreakpoint`). */
  card?: StyleProp<ViewStyle>;
  /** One label:value line inside a card. */
  cardLine?: StyleProp<ViewStyle>;
  /** The label of a card line. */
  cardLabel?: StyleProp<TextStyle>;
  /** The value container of a card line. */
  cardValue?: StyleProp<ViewStyle>;
}

export interface DataTableColumn<T> {
  /** Stable column id (used for React keys + per-cell test ids). */
  key: string;
  /** Column header text. Also the `label` in the mobile label:value card-stack. */
  header: string;
  /** Right-align + tabular figures for numeric columns (GRID.md `.num`). */
  numeric?: boolean;
  /** Flex weight on desktop. Default 1. */
  weight?: number;
  /** Desktop width floor (px): the column never shrinks below it, so a button or pill in it is not clipped. */
  minWidth?: number;
  /** Keep a string cell to one line with an ellipsis; on web the full text shows as the cell's title. */
  truncate?: boolean;
  /** Keep the cell on one line without a cut: on web the column grows to its text, so a date, an email or a name never wraps. */
  noWrap?: boolean;
  /** Clamp the cell to this many lines with an ellipsis; on web the full text shows as the cell's title. Custom cells opt in through `CellText`. */
  maxLines?: number;
  /** Vertical padding (px) of this column's cell in the dense and compact densities, in place of the row padding, so an inline button does not make the row taller than its frame. The cell keeps its own height, so the hit area is unchanged. Default: the row padding. */
  cellPaddingY?: number;
  /** Plain text of the cell for the `CardLineLayout.Compact` card; the first column is its bold title, the rest join its summary line. */
  summaryText?: (row: T) => string;
  /** Opt-in: in the `CardLineLayout.Compact` card this column's cell (a control or button) renders on the card's action line instead of being left out; `CompactLabelled` prefixes it with the column header. */
  cardAction?: boolean;
  /** Opt-in: hide this column when this returns true for every row (a table with no rows keeps it). */
  hideWhenEmpty?: (row: T) => boolean;
  render: (row: T) => React.ReactNode;
}

export interface DataTableBaseProps<T> {
  columns: ReadonlyArray<DataTableColumn<T>>;
  rows: readonly T[];
  keyExtractor: (row: T) => string;
  /** Optional per-row background tint (e.g. gap rows). Wins over `zebra`. */
  rowTint?: (row: T) => string | undefined;
  /** Even-row striping (GRID.md `.ui-table--zebra`). Ignored on rows that have a `rowTint`. */
  zebra?: boolean;
  /** Keep the header pinned while the body scrolls (web `position: sticky`). */
  stickyHeader?: boolean;
  /** Per-row accessibility label. Falls back to the kit's `rowLabel` translation. */
  getRowAccessibilityLabel?: (row: T) => string;
  /**
   * Render a full-width detail panel beneath a row (spanning every column), for
   * expandable-row surfaces (e.g. an audit log's before/after snapshots). The
   * panel renders only for rows whose `keyExtractor` key is in `expandedRowKeys`,
   * and sits between that row and the next — in the card-stack mode too.
   * Omit for a plain table (nothing about the row rendering changes).
   */
  renderRowDetail?: (row: T) => React.ReactNode;
  /** Accessible name of a row's detail panel; defaults to the generic `uiTables.rowDetail`. */
  getRowDetailAccessibilityLabel?: (row: T) => string;
  /**
   * Keys (as produced by `keyExtractor`) of the rows currently expanded. Expansion
   * is CONTROLLED by the caller: own the state, toggle it from `onRowPress`. The
   * table adds no chevron and keeps no internal expand state.
   */
  expandedRowKeys?: readonly string[];
  /**
   * Keys (as produced by `keyExtractor`) of the rows currently selected. Selection is
   * CONTROLLED by the caller — the same contract as `expandedRowKeys`: own the state,
   * update it from `onSelectionChange`. The table keeps no internal selection state.
   *
   * Keys the table cannot see (rows on other pages) are preserved, never dropped: the
   * header checkbox only ever adds or removes keys belonging to the CURRENT page.
   */
  selectedRowKeys?: readonly string[];
  /**
   * **Enables bulk-select** (the way `renderRowDetail` enables expansion): a checkbox
   * gutter appears in the header and in every row. Emits the NEXT selection whenever a row
   * or the header checkbox is toggled. Omit and nothing about the table changes.
   */
  onSelectionChange?: (selectedRowKeys: readonly string[]) => void;
  /**
   * Total rows matching the CURRENT filter across EVERY page, as reported by the server
   * (the same number the `Pager`'s `total` shows). Enables the "select all N matching this
   * filter" affordance once the whole page is selected and more rows match than fit on it.
   *
   * Omit and bulk-select stays page-scoped.
   */
  matchingCount?: number;
  /**
   * Whether "every row matching the filter" is selected — **a FLAG, not a set of ids.**
   * CONTROLLED, like `selectedRowKeys`.
   *
   * While set, every row reads as selected without the caller enumerating anything.
   */
  allMatchingSelected?: boolean;
  /**
   * Emits the select-all-matching **FLAG** (`true` to select all matching, `false` to
   * clear). Enables the banner, together with `matchingCount`.
   *
   * 🔴 The table will NEVER hand you an id list for this. It cannot — the matching rows are
   * on pages it never fetched — and it must not: the ZY-02 spike measured this grid at
   * ~2–3 ms and ~16 DOM nodes per row, so materialising 5,000 selected rows is
   * indistinguishable from an outage. Resolve the flag server-side against the same filter
   * your list endpoint took; the work then survives the operator closing the tab.
   */
  onSelectAllMatchingChange?: (allMatching: boolean) => void;
  /**
   * Enables keyboard navigation across rows (the ARIA grid roving-tabindex pattern):
   * ArrowUp/ArrowDown move the focused row (clamped — never wrapping), Home/End jump to the
   * first/last row on the page, Space toggles selection (when selectable), and Enter
   * activates the row via the existing `onRowPress`.
   *
   * Default **off**: switching it on gives rows a `tabIndex`, which changes a page's tab
   * order — so an existing table must opt in rather than silently shift under its users.
   *
   * Web-only in effect (focus movement and key events are DOM concerns); inert on native.
   */
  keyboardNavigation?: boolean;
  /**
   * Fade each row in (with a small upward translate) as the row SET mounts — the
   * Ant-design-like list entrance, via `@dloizides/ui-motion`'s `<FadeIn>`. The first
   * few rows stagger; every row past the cap shares one capped delay, so a full page
   * never animates row-by-row (see `ROW_ENTRANCE_STAGGER_CAP`).
   *
   * The entrance plays when a row's key first appears — i.e. on first load and whenever
   * the row set changes (sort / filter / page) — and **NOT** on unrelated re-renders
   * (hover, a re-fetch that resolves to the same keys), because each row's `<FadeIn>` is
   * keyed by its row key and so keeps its identity across those renders.
   *
   * Honours reduced-motion: the rows render instantly, with no wrapper and no delay.
   * Default **on**; pass `animateRows={false}` to opt out — rows then render exactly as
   * they did before this prop existed (no wrapper node, unchanged DOM).
   */
  animateRows?: boolean;
  loading?: boolean;
  /** Loading text (already translated). Falls back to the kit's `loading` translation. */
  loadingLabel?: string;
  /** While loading with no rows yet, draw this many placeholder rows under the real header. Falls back to TableDefaults; 0 keeps the loading text. */
  loadingSkeletonRows?: number;
  /** Empty text (already translated). Falls back to the kit's `empty` translation. */
  emptyLabel?: string;
  /**
   * Below this width (px) rows collapse to a stacked label:value card (each column's
   * header sits above its value). Default 768 — the kit-wide narrow-viewport threshold,
   * aligned with `@dloizides/ui-layout`'s `MENU_BREAKPOINT` (`CARD_STACK_BREAKPOINT`).
   *
   * **Opt out of the card-stack entirely with `stackBreakpoint={0}`**: the stack is
   * chosen by `width < stackBreakpoint`, which is never true for 0, so the desktop
   * grid renders at every width. Use it when your surface never had a card-stack.
   */
  stackBreakpoint?: number;
  /** Choose the card-stack by the table's own measured width instead of the window's, so a grid in a narrow column stacks. Default false. */
  containerStackEnabled?: boolean;
  /** Set `false` when the caller pages the rows itself, so the `TableDefaults` auto pager never adds a second one. */
  autoPage?: boolean;
  /** Card-stack line layout; `CardLineLayout.Inline` puts the label left and the value right. Default stacked. */
  cardLineLayout?: CardLineLayout;
  /** Desktop row density; `TableDensity.Dense` gives 36 px rows and a 34 px header band. Default: the nearest `TableDefaultsProvider` density, else comfortable. */
  density?: TableDensity;
  /** Extra tap area in px above and below each pressable row, so a short row still gets a 44 px tap target without changing its drawn height. Default none. */
  rowHitSlop?: number;
  /**
   * Per-slot style overrides, merged LAST so the consumer always wins — including over
   * the inline colours taken from `useUi().theme`. Omit for the shared defaults.
   */
  styleOverrides?: DataTableStyleOverrides;
  testID?: string;
}

export type DataTableProps<T> = DataTableBaseProps<T> & DataTableRowAction<T>;
