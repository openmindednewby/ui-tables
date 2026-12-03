/**
 * DataTable — the shared, tokenized RN-web grid for every dloizides.com surface
 * (and the future AML v2 portal). Promoted from the POC draft; completes the
 * `wwwroot/shared/GRID.md` behavioural contract in the RN idiom:
 *
 * - columns + rows API (unchanged from the POC — it is the right shape).
 * - sticky header (`stickyHeader`), zebra striping (`zebra`), per-row tint.
 * - a responsive label:value **card-stack** below `stackBreakpoint` via
 *   `useWindowDimensions` (the CSS `data-label` card-stack does not port).
 *   Pass `stackBreakpoint={0}` to keep the desktop grid at every width.
 * - per-row `testID` + `accessibilityLabel`/`accessibilityHint` (kit standard).
 * - optional CONTROLLED expandable rows: `renderRowDetail` + `expandedRowKeys`.
 * - optional CONTROLLED **bulk-select**: `selectedRowKeys` + `onSelectionChange` add a
 *   checkbox gutter; `matchingCount` + `onSelectAllMatchingChange` add the "select all N
 *   matching this filter" banner, which emits a **FLAG, never an id list**.
 * - optional **keyboard navigation** (`keyboardNavigation`): the ARIA grid roving-tabindex
 *   pattern — one tab stop for the whole grid, arrows to move, Space to select, Enter to
 *   activate. Off by default: giving rows a `tabIndex` changes a page's tab order.
 * - optional per-slot `styleOverrides`, merged LAST so a consumer that needs to be
 *   pixel-perfect beats both the base StyleSheet and the inline theme colour.
 * - every colour from `useUi().theme`; every component-authored string via `t`.
 *
 * **Omit the optional props and the table renders exactly as it always has** — that is the
 * contract every feature here is built to, and what keeps this a MINOR bump.
 *
 * **No virtualization, deliberately** (`zygos/docs/03-zy02-grid-spike.md`): this is a
 * server-paged table — that is what `Pager` and `FilterBar` are for — and paging already
 * buys everything virtualization would, without the surface area.
 *
 * This component is the ORCHESTRATOR: the frame, the state views, the header and the two
 * layout branches. A row's own behaviour lives in `DataTableRow`.
 */
import React, { useCallback, useContext, useMemo, useState } from 'react';
import { Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';
import { FadeIn, useReducedMotion } from '@dloizides/ui-motion';

import {
  CARD_STACK_BREAKPOINT,
  TABLE_I18N,
  TABLE_TEST_IDS,
  rowEntranceDelayMs,
  rowFadeTestID,
  selectAllTestID,
} from './constants';
import { DataTableRow } from './DataTableRow';
import { JoinedFrameContext } from './joinedFrameContext';
import { LoadingTable } from './LoadingTable';
import { SelectAllBanner } from './SelectAllBanner';
import { selectionStyles as sel, softBrandTint, tableStyles as s } from './styles';
import { CardLineLayout, CardLineLayoutContext } from './CardLineLayout';
import { densitySlotStyles, rowPaddingToCells, TableDensityContext, withDensityCell } from './density';
import { TableDefaultsContext } from './TableDefaults';
import { TableHeader } from './TableHeader';
import { useRovingFocus } from './useRovingFocus';
import { useGridMinWidth, useStackedLayout } from './useStackedLayout';
import { useTableSelection } from './useTableSelection';
import type { DataTableProps } from './types';

const FIRST_ROW_INDEX = 0;
const EVEN = 0;
const ZEBRA_MODULUS = 2;

export function DataTable<T>(props: DataTableProps<T>): React.ReactElement {
  const {
    columns, rows, keyExtractor, rowTint, zebra, stickyHeader, onRowPress,
    getRowAccessibilityLabel, loading, loadingLabel, emptyLabel, loadingSkeletonRows,
    renderRowDetail, getRowDetailAccessibilityLabel, expandedRowKeys, styleOverrides: callerOverrides,
    selectedRowKeys, onSelectionChange, matchingCount, allMatchingSelected, onSelectAllMatchingChange,
    keyboardNavigation = false, animateRows = true, density: densityProp,
    stackBreakpoint = CARD_STACK_BREAKPOINT, cardLineLayout = CardLineLayout.Stacked, containerStackEnabled = false, testID = TABLE_TEST_IDS.root,
  } = props;

  const { theme, t } = useUi();
  const defaults = useContext(TableDefaultsContext);
  const density = densityProp ?? defaults.density;
  // Row entrance: on by default, but collapse to instant (no wrapper, no delay) under
  // reduced-motion — the FadeIn gates too, but skipping the wrapper entirely keeps the
  // reduced-motion DOM byte-for-byte identical to the un-animated table.
  const reducedMotion = useReducedMotion();
  const animateRowEntrance = animateRows && !reducedMotion;
  const { colors } = theme;
  const { stacked, onLayout } = useStackedLayout(stackBreakpoint, containerStackEnabled, useGridMinWidth(columns, density, callerOverrides?.headRow, onSelectionChange !== undefined));
  const frame = { backgroundColor: colors.surface, borderColor: colors.border };
  const joined = useContext(JoinedFrameContext);
  const dense = densitySlotStyles(density);
  const o = withDensityCell(callerOverrides, dense);

  // Web row-hover highlight (v1 `.ui-table tr.clickable:hover`): only interactive rows
  // (those with `onRowPress`) tint on hover, so static rows never light up. The tint is
  // the theme's soft brand fill (re-themes per tenant), falling back to a subtle surface
  // tint. `onHoverIn`/`onHoverOut` are no-ops on native, so this is native-safe.
  const interactive = onRowPress !== undefined;
  const [hoveredKey, setHoveredKey] = useState<string | undefined>(undefined);
  const hoverTint = softBrandTint(theme.palette.primary['500']) ?? colors.background;

  // Computed ONCE per render and indexed into by both branches: `keyExtractor` is the
  // caller's function, and calling it twice per row (once for the key, once for selection
  // or focus) would double a cost the spike measured as linear in the row count.
  const rowKeys = useMemo(() => rows.map(keyExtractor), [rows, keyExtractor]);

  const selection = useTableSelection({
    pageKeys: rowKeys,
    selectedRowKeys,
    onSelectionChange,
    matchingCount,
    allMatchingSelected,
    onSelectAllMatchingChange,
  });

  const activateKey = useCallback(
    (key: string): void => {
      const row = rows[rowKeys.indexOf(key)];
      if (row !== undefined) onRowPress?.(row);
    },
    [rowKeys, rows, onRowPress],
  );

  const roving = useRovingFocus({
    rowKeys,
    enabled: keyboardNavigation,
    onToggleKey: selection.selectable ? selection.toggleRow : undefined,
    onActivateKey: interactive ? activateKey : undefined,
  });

  const rowBackground = useCallback(
    (row: T, index: number): string | undefined => {
      const tint = rowTint?.(row);
      if (tint) return tint;
      return zebra && index % ZEBRA_MODULUS !== EVEN ? colors.background : undefined;
    },
    [rowTint, zebra, colors.background],
  );

  /**
   * A row's background: the hover tint when this interactive row is hovered (wins over
   * zebra/rowTint, matching v1's `:hover td { background }`), otherwise the base tint.
   */
  const rowBg = (row: T, index: number, key: string): string | undefined =>
    interactive && hoveredKey === key ? hoverTint : rowBackground(row, index);

  /** Loading / empty share the frame + centred state block. */
  const stateView = (label: string): React.ReactElement => (
    <View style={[s.wrap, frame, joined?.wrap, o?.wrap]} testID={testID}>
      <View style={[s.state, o?.state]}>
        <Text style={[s.stateText, { color: colors.textSecondary }, o?.stateText]}>{label}</Text>
      </View>
    </View>
  );

  /**
   * A REFETCH MUST NOT BLANK THE GRID.
   *
   * This used to be an unconditional `if (loading) return stateView(...)`, which threw away the
   * rows the user was already looking at for the duration of every re-fetch. On a server-paged
   * grid that is not a cosmetic flicker — it is the paging bug: clicking "Next" replaced the table
   * with "Loading…", so the grid visibly EMPTIED and only later refilled..
   *
   * So the full-bleed state view is now reserved for when there is genuinely NOTHING to show:
   * the first load (loading, no rows yet) and a resolved empty result (not loading, no rows).
   * Once rows exist they stay on screen — stale for a moment — and swap when the new page
   * resolves. `aria-busy` below carries the in-flight fetch to assistive tech, which
   * the discarded-rows approach communicated only by destroying the content.
   */
  const skeletonRows = loadingSkeletonRows ?? defaults.loadingSkeletonRows ?? 0;
  if (rows.length === 0 && loading === true && skeletonRows > 0) {
    return <LoadingTable columns={columns} density={density} frameStyle={[s.wrap, frame, joined?.wrap, o?.wrap]} label={loadingLabel ?? t(TABLE_I18N.loading)} rows={skeletonRows} stacked={stacked} stickyHeader={stickyHeader} styleOverrides={o} testID={testID} />;
  }
  if (rows.length === 0) {
    return stateView(loading ? loadingLabel ?? t(TABLE_I18N.loading) : emptyLabel ?? t(TABLE_I18N.empty));
  }

  /**
   * One row, in whichever layout — `DataTableRow` owns everything below the frame style.
   *
   * When `animateRowEntrance` is on, the row (and its expanded detail panel, if any) is
   * wrapped in a `<FadeIn>` **keyed by the row key**. That key is what keeps the entrance
   * honest: React reuses the same `<FadeIn>` instance across unrelated parent re-renders
   * (hover, a re-fetch that resolves to the SAME keys), so it fades exactly once — on the
   * mount of that key. Only a real change to the row set (sort / filter / page) mounts new
   * keys, which is the one time a re-fade is wanted. The stagger delay is capped, so a long
   * page settles in a fixed time rather than animating row-by-row.
   *
   * When off (opt-out or reduced-motion), the row renders with no wrapper node at all — a
   * keyed `Fragment` adds nothing to the DOM — so the un-animated table is unchanged.
   */
  const renderRow = (
    row: T,
    key: string,
    index: number,
    style: React.ComponentProps<typeof DataTableRow>['style'],
  ): React.ReactElement => {
    const node = (
      <DataTableRow
        columns={columns}
        expanded={expandedRowKeys?.includes(key) ?? false}
        getRowAccessibilityLabel={getRowAccessibilityLabel}
        getRowDetailAccessibilityLabel={getRowDetailAccessibilityLabel}
        keyboardNavigation={keyboardNavigation}
        renderRowDetail={renderRowDetail}
        roving={roving}
        row={row}
        rowKey={key}
        selection={selection}
        stacked={stacked}
        style={style}
        styleOverrides={o}
        tableTestID={testID}
        onHoverIn={() => setHoveredKey(key)}
        onHoverOut={() => setHoveredKey((current) => (current === key ? undefined : current))}
        onRowPress={onRowPress}
      />
    );
    const detachedFromFrame = <JoinedFrameContext.Provider value={null}>{node}</JoinedFrameContext.Provider>;
    if (!animateRowEntrance) return <React.Fragment key={key}>{detachedFromFrame}</React.Fragment>;
    return (
      <FadeIn key={key} delay={rowEntranceDelayMs(index)} testID={rowFadeTestID(testID, key)}>
        {detachedFromFrame}
      </FadeIn>
    );
  };

  /** The select-all-matching banner. Renders nothing unless the consumer opted in. */
  const banner = (
    <SelectAllBanner
      actionTestID={`${testID}-${TABLE_TEST_IDS.selectBannerActionSuffix}`}
      matchingCount={selection.matchingCount}
      mode={selection.bannerMode}
      pageCount={rows.length}
      styleOverride={o?.selectBanner}
      testID={`${testID}-${TABLE_TEST_IDS.selectBannerSuffix}`}
      onAction={selection.toggleAllMatching}
    />
  );

  // --- mobile: label:value card-stack (GRID.md). Disabled by `stackBreakpoint={0}`. ---
  if (stacked) {
    return (
      <View style={[s.wrap, frame, joined?.wrap, o?.wrap]} testID={testID} aria-busy={loading} onLayout={onLayout}>
        {banner}
        {/* The card-stack has no visible header, but E2E selectors that target the head must
            still resolve at phone width — a hidden, a11y-inert carrier keeps `ui-data-table-head`
            queryable in BOTH layouts (see `headSentinel` in styles.ts). */}
        <View style={s.headSentinel} testID={TABLE_TEST_IDS.head} aria-hidden />
        <CardLineLayoutContext.Provider value={cardLineLayout}>
        {rows.map((row, i) => {
          const key = rowKeys[i] ?? keyExtractor(row);
          const bg = rowBg(row, i, key);
          return renderRow(row, key, i, [
            s.card,
            { borderTopColor: colors.border },
            i === FIRST_ROW_INDEX ? { borderTopWidth: 0 } : null,
            // A selectable card puts the checkbox beside its lines, so the card becomes a row.
            selection.selectable ? sel.rowContent : null,
            bg ? { backgroundColor: bg } : null,
            o?.card,
          ]);
        })}
        </CardLineLayoutContext.Provider>
      </View>
    );
  }

  // --- desktop: header + rows ---
  return (
    <View
      style={[s.wrap, frame, joined?.wrap, o?.wrap]}
      testID={testID} onLayout={onLayout}
      // Rows now survive a re-fetch (see the `rows.length === 0` guard above), so the in-flight
      // state has to be announced rather than implied by the content vanishing.
      aria-busy={loading}
      // A navigable table is a real ARIA grid; a plain one keeps the roles it always had.
      {...(keyboardNavigation ? { role: 'grid' as const } : null)}
    >
      {banner}
      <TableHeader
        columns={columns}
        density={density}
        inGrid={keyboardNavigation}
        selection={
          selection.selectable
            ? { state: selection.headerState, onToggleAll: selection.toggleAll, testID: selectAllTestID(testID) }
            : undefined
        }
        stickyHeader={stickyHeader}
        styleOverrides={o}
      />
      <TableDensityContext.Provider value={density}>
      {rows.map((row, i) => {
        const key = rowKeys[i] ?? keyExtractor(row);
        const bg = rowBg(row, i, key);
        return renderRow(row, key, i, [s.row, dense?.row, rowPaddingToCells(dense), { borderTopColor: colors.border }, bg ? { backgroundColor: bg } : null, o?.row]);
      })}
      </TableDensityContext.Provider>
    </View>
  );
}

export default DataTable;
