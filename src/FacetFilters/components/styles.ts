import { StyleSheet, type TextStyle } from 'react-native';

import { MIN_TARGET_PX } from '../../minTarget';

export const CHIP_RADIUS = MIN_TARGET_PX / 2;
const BORDER = 1;
const PAD_H = 12;
const PAD_V = 8;
const GAP = 8;
const FONT = 14;
const SMALL_FONT = 12;
const WEIGHT = '600' as const;
const PANEL_RADIUS = 8;
const PANEL_PAD = 8;
const HALF_GAP = GAP / 2;
const WIDE_GAP = GAP * 2;
const MARK_WIDTH = FONT + GAP;
const ROOMY_ROW = 48;

export const facetStyles = StyleSheet.create({
  bar: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: GAP },
  barScroll: { flexWrap: 'nowrap' },
  chevron: { fontSize: SMALL_FONT },
  chipSlot: { maxWidth: '100%', minWidth: 0, flexShrink: 1 },
  wrapAnywhere: { wordBreak: 'break-word' } as TextStyle,
  chip: {
    flexDirection: 'row',
    maxWidth: '100%',
    flexShrink: 1,
    alignItems: 'center',
    minHeight: MIN_TARGET_PX,
    borderWidth: BORDER,
    borderRadius: CHIP_RADIUS,
    overflow: 'hidden',
  },
  chipBody: { minHeight: MIN_TARGET_PX, justifyContent: 'center', paddingHorizontal: PAD_H, paddingVertical: PAD_V, flexShrink: 1, minWidth: 0 },
  chipText: { fontSize: FONT },
  chipLabel: { fontWeight: WEIGHT },
  iconButton: { minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  textButton: { minHeight: MIN_TARGET_PX, justifyContent: 'center', paddingHorizontal: PAD_H },
  panel: { borderWidth: BORDER, borderRadius: PANEL_RADIUS, padding: PANEL_PAD, gap: HALF_GAP, width: '100%' },
  panelTitle: { fontSize: SMALL_FONT, fontWeight: WEIGHT },
  option: { flexDirection: 'row', alignItems: 'center', gap: GAP, minHeight: MIN_TARGET_PX, paddingHorizontal: PANEL_PAD },
  panelJoined: { gap: 0 },
  optionRoomy: { gap: PAD_H, minHeight: ROOMY_ROW, paddingHorizontal: PAD_H, borderRadius: PANEL_RADIUS },
  mark: { width: MARK_WIDTH, textAlign: 'center', fontSize: FONT, fontWeight: WEIGHT },
  markRoomy: { width: PAD_H, fontSize: SMALL_FONT },
  stack: { gap: HALF_GAP },
  primary: { fontSize: FONT, fontWeight: WEIGHT },
  secondary: { fontSize: SMALL_FONT },
  footer: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: WIDE_GAP },
  footerNav: { flexDirection: 'row', alignItems: 'center', marginLeft: 'auto', gap: GAP },
  footerRange: { fontVariant: ['tabular-nums'] },
  footerCompact: { flexWrap: 'nowrap', gap: GAP },
  footerCompactWrap: { gap: GAP },
  footerApart: { justifyContent: 'space-between' },
  footerNavWrap: { flexShrink: 1, flexWrap: 'wrap' },
  footerNavJoined: { marginLeft: 0, gap: 0 },
  footerCount: { flexShrink: 1, minWidth: 0 },
  footerChevron: { fontSize: FONT * 2, lineHeight: FONT * 2 },
});
