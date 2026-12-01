/**
 * Shared StyleSheet for the DataTable family. All colours are applied inline from
 * `useUi().theme` at render time — nothing here carries a colour literal.
 */
import { Z_INDEX } from '@dloizides/design-tokens';
import { Platform, StyleSheet, type ViewStyle } from 'react-native';

import { MIN_TARGET_PX } from '../minTarget';

export const BORDER_WIDTH = 1;
export const BORDER_RADIUS = 12;
export const COLUMN_GAP = 16;
export const ROW_PAD_H = 14;
const ROW_PAD_V = 12;
const HEAD_PAD_V = 11;
const STATE_PAD_V = 34;
const HEAD_FONT = 12;
const CELL_FONT = 14;
const STATE_FONT = 14;
const CARD_LINE_PAD_V = 5;
/** Gap between a card line's label and the value stacked beneath it. */
const CARD_LABEL_GAP = 3;
const PILL_RADIUS = 999;
const PAGER_GAP = 8;
const PAGER_SIZE_GAP = 6;
const CONTROL_PAD_H = 12;
const CONTROL_PAD_V = 6;
const CONTROL_FONT = 13;
const CHEVRON_FONT = 10;
const MENU_TOP_GAP = 4;
const MENU_PAD_V = 4;
const MENU_MIN_WIDTH = 80;
const MENU_OPT_PAD_V = 7;
/** Body-portalled on web, so it must clear an open RN-web Modal (9999): the shared popover layer. */
const MENU_Z_INDEX = Z_INDEX.popover;
const MENU_ELEVATION = 8;
/** Soft drop shadow so the rows-per-page popover reads as floating above the page (mirrors ui-layout's InlineMenu). */
const MENU_BOX_SHADOW = '0px 2px 8px rgba(0, 0, 0, 0.15)';
const RESULTS_FONT = 13;
const HEAD_LETTER_SPACING = 0.4;
const LABEL_LETTER_SPACING = 0.3;
const STICKY_Z = Z_INDEX.sticky;
const FULL_WIDTH = '100%' as const;
/** The checkbox column's width — a fixed gutter, so header and rows line up exactly. */
const SELECT_COL_WIDTH = MIN_TARGET_PX;
const CHECKBOX_SIZE = 18;
const CHECKBOX_RADIUS = 4;
const CHECKBOX_GLYPH_FONT = 11;
const CHECKBOX_GLYPH_LINE = 13;
const BANNER_PAD_V = 8;
const BANNER_FONT = 13;
const BANNER_GAP = 6;

/**
 * `position: 'sticky'` is a react-native-web-only value that RN's `ViewStyle`
 * type does not enumerate. Cast through `unknown` (never `any`) so the sticky
 * header stays typed without an eslint `no-explicit-any` violation.
 *
 * This is a KNOWN, deliberate web-only escape hatch — but it must never reach a
 * native renderer: RN's style parser maps `position` onto a Yoga enum and an
 * unrecognised value is a hard error on the native side (it is NOT silently
 * ignored the way an unknown web CSS value is). So we emit it on web ONLY and
 * degrade to a normal, non-sticky header on iOS/Android.
 */
const STICKY_WEB_STYLE = {
  position: 'sticky',
  top: 0,
  zIndex: STICKY_Z,
} as unknown as ViewStyle;

/**
 * The sticky-header style for a platform: the web-only `position: 'sticky'`
 * block on web, `null` (no sticky, no invalid enum) everywhere else.
 * `platformOs` is injectable purely so both branches are unit-testable — the
 * Jest suite runs on react-native-web, where `Platform.OS` is always `'web'`.
 */
export function resolveStickyHeaderStyle(platformOs: string): ViewStyle | null {
  return platformOs === 'web' ? STICKY_WEB_STYLE : null;
}

export const STICKY_HEADER_STYLE: ViewStyle | null = resolveStickyHeaderStyle(Platform.OS);

/** Alpha suffix (~12%) for the soft brand row-hover tint, mirroring the v1 `--brand-soft` fill. */
const HOVER_TINT_ALPHA = '1f';
const HEX_RGB = /^#[0-9a-f]{6}$/i;

/**
 * The soft brand tint used for the web row-hover highlight on clickable rows — the
 * theme's `palette.primary['500']` at low alpha, so it re-themes per tenant (v1's
 * `.ui-table--zebra tbody tr.clickable:hover` used `--brand-soft`). Returns `undefined`
 * when `primary` is not a plain `#rrggbb` so the caller can fall back to a surface tint.
 */
export function softBrandTint(primary: string): string | undefined {
  return HEX_RGB.test(primary) ? `${primary}${HOVER_TINT_ALPHA}` : undefined;
}

export const tableStyles = StyleSheet.create({
  wrap: { borderWidth: BORDER_WIDTH, borderRadius: BORDER_RADIUS, overflow: 'hidden' },
  headRow: { flexDirection: 'row', columnGap: COLUMN_GAP, paddingHorizontal: ROW_PAD_H, paddingVertical: HEAD_PAD_V },
  headCell: { fontSize: HEAD_FONT, fontWeight: '600', letterSpacing: HEAD_LETTER_SPACING, textTransform: 'uppercase' },
  row: { flexDirection: 'row', columnGap: COLUMN_GAP, alignItems: 'center', paddingHorizontal: ROW_PAD_H, paddingVertical: ROW_PAD_V, borderTopWidth: BORDER_WIDTH },
  cell: { fontSize: CELL_FONT, fontWeight: '400' },
  desktopCellContent: { maxWidth: FULL_WIDTH },
  numCell: { fontVariant: ['tabular-nums'], textAlign: 'right' },
  state: { paddingVertical: STATE_PAD_V, alignItems: 'center' },
  stateText: { fontSize: STATE_FONT },
  /** Full-width panel under an expanded row — spans every column (the wrap is a column flexbox). */
  rowDetail: { width: FULL_WIDTH, paddingHorizontal: ROW_PAD_H, paddingVertical: ROW_PAD_V, borderTopWidth: BORDER_WIDTH },
  card: { paddingHorizontal: ROW_PAD_H, paddingVertical: ROW_PAD_V, borderTopWidth: BORDER_WIDTH },
  /**
   * A card line is a VERTICAL label:value pair — the header sits ABOVE its value, both
   * left-aligned, so a narrow phone column never cramps the value against the label the
   * way the old `space-between` row did (an Actions cell of buttons or a long text value
   * now gets the full card width). `paddingVertical` gives the stacked lines their rhythm.
   */
  cardLine: { flexDirection: 'column', alignItems: 'stretch', paddingVertical: CARD_LINE_PAD_V, gap: CARD_LABEL_GAP },
  cardLabel: { fontSize: HEAD_FONT, fontWeight: '600', textTransform: 'uppercase', letterSpacing: LABEL_LETTER_SPACING },
  cardValue: { alignItems: 'flex-start' },
  cardValueBound: { maxWidth: FULL_WIDTH, minWidth: 0, flexShrink: 1 },
  cardLineInline: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: CARD_LINE_PAD_V, gap: COLUMN_GAP },
  cardLineWrap: { flexWrap: 'wrap' },
  cardValueWhole: { flexShrink: 0, maxWidth: FULL_WIDTH },
  cardLabelInline: { flexShrink: 0, fontWeight: '400', letterSpacing: 0, textTransform: 'none' },
  cardValueInline: { alignItems: 'flex-end', flexShrink: 1, minWidth: 0 },
  /**
   * A zero-footprint carrier for the `ui-data-table-head` test id in the card-stack layout
   * (which has no visible header row). `display: 'none'` keeps it out of layout AND the
   * accessibility tree, while the `data-testid` stays queryable — so an E2E selector that
   * targets the head survives at every viewport width.
   */
  headSentinel: { display: 'none' },
});

/**
 * Bulk-select slots. Separate from `tableStyles` so a consumer that never selects anything
 * pays for none of it, and so the checkbox gutter's width lives in exactly one place —
 * header and body read the SAME `selectCell`, which is what keeps the columns aligned.
 */
export const selectionStyles = StyleSheet.create({
  /** The fixed-width gutter holding the checkbox, in both the header and every row. */
  selectCell: { width: SELECT_COL_WIDTH, alignItems: 'flex-start', justifyContent: 'center' },
  /** The header gutter keeps its 44px hit box but adds no height, so the header band stays one text line. */
  headSelectCell: { alignSelf: 'center', height: MIN_TARGET_PX, marginVertical: -MIN_TARGET_PX / 2 },
  /** The checkbox's pressable area — a full 44x44 box around the 18px visual square. */
  checkboxHit: { minWidth: MIN_TARGET_PX, minHeight: MIN_TARGET_PX, alignItems: 'center', justifyContent: 'center' },
  checkbox: {
    width: CHECKBOX_SIZE,
    height: CHECKBOX_SIZE,
    borderRadius: CHECKBOX_RADIUS,
    borderWidth: BORDER_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxGlyph: { fontSize: CHECKBOX_GLYPH_FONT, lineHeight: CHECKBOX_GLYPH_LINE, fontWeight: '700' },
  /**
   * The cells of a SELECTABLE row, wrapped so the checkbox can sit OUTSIDE the pressable
   * area. `flex: 1` so the cells still claim the row minus the checkbox gutter.
   */
  rowContent: { flex: 1, flexDirection: 'row', columnGap: COLUMN_GAP, alignItems: 'center' },
  /** The same, for the card-stack: a card's lines are a column, not a row. */
  cardContent: { flex: 1 },
  /** The select-all-matching banner, spanning the table above the header. */
  banner: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: BANNER_GAP,
    paddingHorizontal: ROW_PAD_H,
    paddingVertical: BANNER_PAD_V,
  },
  bannerText: { fontSize: BANNER_FONT },
  bannerHit: { minHeight: MIN_TARGET_PX, justifyContent: 'center' },
  bannerAction: { fontSize: BANNER_FONT, fontWeight: '700', textDecorationLine: 'underline' },
});

export const chromeStyles = StyleSheet.create({
  filters: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', columnGap: COLUMN_GAP, rowGap: PAGER_GAP, borderWidth: BORDER_WIDTH, borderRadius: BORDER_RADIUS, paddingHorizontal: ROW_PAD_H, paddingVertical: ROW_PAD_V },
  filtersSpacer: { flexGrow: 1 },
  results: { fontSize: RESULTS_FONT },
  /**
   * The actions cluster WRAPS and is capped at the bar's width (TABLES-MOBILE-1 "Filter bar and
   * pager overflow at 360"). A nowrap row is one unbreakable flex item: at 360 on aml-v2 Leaders
   * it measured 431px inside a 255px bar and pushed Apply off-screen. `maxWidth: 100%` +
   * `flexShrink` fit the cluster to its line; its own `flexWrap` then breaks the buttons onto
   * further lines instead of overflowing (flex-shrink alone cannot: it never wraps a line).
   */
  filtersActions: { flexDirection: 'row', flexWrap: 'wrap', flexShrink: 1, maxWidth: '100%', rowGap: PAGER_GAP, columnGap: PAGER_SIZE_GAP, alignItems: 'center' },
  /**
   * The pager and its nav may SHRINK to their container (TABLES-MOBILE-1). Placed beside a title
   * in a wrapping row (aml-v2 /app/cases), a `flex-shrink: 0` pager measured 328px in a 255px slot
   * and Next was clipped. `minWidth: 0` + `maxWidth: 100%` let the line fit, then `flexWrap`
   * breaks the info / nav / buttons onto further lines instead of overflowing.
   */
  pager: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: PAGER_GAP, flexShrink: 1, minWidth: 0, maxWidth: '100%' },
  pagerInfo: { fontSize: CONTROL_FONT, fontVariant: ['tabular-nums'] },
  pagerNav: { flexDirection: 'row', alignItems: 'center', gap: PAGER_SIZE_GAP, flexWrap: 'wrap', flexShrink: 1, minWidth: 0, maxWidth: '100%' },
  pagerRowsLabel: { fontSize: HEAD_FONT, textTransform: 'uppercase', letterSpacing: LABEL_LETTER_SPACING },
  /** Mixed-case "Rows" caption for the dropdown variant (v1's muted `.hint` label — no uppercase transform). */
  pagerRowsLabelPlain: { fontSize: HEAD_FONT, letterSpacing: LABEL_LETTER_SPACING },
  sizeGroup: { flexDirection: 'row', gap: PAGER_SIZE_GAP, alignItems: 'center' },
  control: { minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX, alignItems: 'center', justifyContent: 'center', paddingHorizontal: CONTROL_PAD_H, paddingVertical: CONTROL_PAD_V, borderRadius: BORDER_RADIUS, borderWidth: BORDER_WIDTH },
  controlText: { fontSize: CONTROL_FONT, fontWeight: '600' },
  sizePill: { minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX, alignItems: 'center', justifyContent: 'center', paddingHorizontal: CONTROL_PAD_H, paddingVertical: CONTROL_PAD_V, borderRadius: PILL_RADIUS, borderWidth: BORDER_WIDTH },
  sizePillText: { fontSize: HEAD_FONT, fontWeight: '600', fontVariant: ['tabular-nums'] },
  /** Dropdown variant: relatively-positioned wrapper holding the trigger + the anchored popover. */
  sizeAnchor: { position: 'relative' },
  /** Dropdown variant: the compact `<select>`-like trigger (bordered ghost look, height-matched to Prev/Next) + chevron. */
  sizeTrigger: { minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: PAGER_SIZE_GAP, paddingHorizontal: CONTROL_PAD_H, paddingVertical: CONTROL_PAD_V, borderRadius: BORDER_RADIUS, borderWidth: BORDER_WIDTH },
  sizeTriggerText: { fontSize: CONTROL_FONT, fontWeight: '600', fontVariant: ['tabular-nums'] },
  sizeChevron: { fontSize: CHEVRON_FONT },
  /** Dropdown variant: the anchored popover listing the rows-per-page options. */
  sizeMenu: { position: 'absolute', top: '100%', right: 0, marginTop: MENU_TOP_GAP, minWidth: MENU_MIN_WIDTH, borderWidth: BORDER_WIDTH, borderRadius: BORDER_RADIUS, paddingVertical: MENU_PAD_V, zIndex: MENU_Z_INDEX, boxShadow: MENU_BOX_SHADOW, elevation: MENU_ELEVATION },
  sizeOption: { minHeight: MIN_TARGET_PX, justifyContent: 'center', paddingHorizontal: CONTROL_PAD_H, paddingVertical: MENU_OPT_PAD_V },
  sizeOptionText: { fontSize: CONTROL_FONT, fontVariant: ['tabular-nums'] },
});

const ROWS_LINE_GAP = 10;
const ROWS_RESULTS_FONT = 12;

/** The `FilterBarLayout.Rows` slots: a column of the fields line over the actions-and-count line. */
export const filterRowsStyles = StyleSheet.create({
  shell: { flexDirection: 'column', alignItems: 'stretch', rowGap: ROWS_LINE_GAP },
  fields: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', columnGap: COLUMN_GAP, rowGap: PAGER_GAP },
  foot: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: PAGER_GAP, rowGap: PAGER_GAP },
  results: { fontSize: ROWS_RESULTS_FONT },
});
