import { StyleSheet, type TextStyle } from 'react-native';

import { MIN_TARGET_PX } from '../../minTarget';

const PILL_RADIUS = MIN_TARGET_PX / 2;
const SEG_RADIUS = 9;
const SEG_INNER_RADIUS = 6;
const BORDER = 1;
const ON_BORDER = 1.5;
const GAP = 8;
const SMALL_GAP = 6;
const TIGHT_GAP = 4;
const SEG_PAD = 3;
const PAD_H = 14;
const PILL_PAD_V = 8;
const TICK = 12;
const DOT = 8;
const FONT = 14;
const GROUP_FONT = 12;
const TITLE_FONT = 15;
const POP_RADIUS = 12;
const POP_PAD = 14;
const SHEET_PAD = 16;
const SHEET_RADIUS = 16;
const SHADOW_RADIUS = 30;
const SHADOW_OPACITY = 0.3;
const SHADOW_Y = 12;
const SCRIM_OPACITY = 0.42;
const LAYER = 10;
const SHEET_TOP_GAP = 48;
const FOCUS_RING = 3;
const BOLD = '600' as const;
const COMPACT_FONT = 13;
const COMPACT_PAD_H = 11;
const COMPACT_TICK_ROOM = (TICK + SMALL_GAP) / 2;

export const POPOVER_WIDTH = 360;
export const MATRIX_POPOVER_WIDTH = 720;

export const editorStyles = StyleSheet.create({
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  pill: { flexDirection: 'row', alignItems: 'center', gap: SMALL_GAP, maxWidth: '100%', minHeight: MIN_TARGET_PX, paddingHorizontal: PAD_H, paddingVertical: PILL_PAD_V, borderWidth: BORDER, borderRadius: PILL_RADIUS },
  pillOn: { paddingHorizontal: PAD_H - (TICK + SMALL_GAP) / 2 },
  pillCompact: { borderWidth: 0, paddingHorizontal: COMPACT_PAD_H, position: 'relative' },
  pillCompactRoom: { paddingHorizontal: COMPACT_PAD_H + COMPACT_TICK_ROOM },
  pillsCompact: { columnGap: SMALL_GAP, rowGap: 0 },
  pillTextCompact: { fontSize: COMPACT_FONT },
  pillText: { flexShrink: 1, fontSize: FONT },
  pillTextWrap: { minWidth: 0, wordBreak: 'break-word' } as TextStyle,
  pillTextOn: { fontWeight: BOLD },
  tick: { flexShrink: 0, fontSize: FONT, textAlign: 'center', width: TICK },
  dot: { width: DOT, height: DOT, borderRadius: DOT / 2 },
  seg: { flexDirection: 'row', flexWrap: 'wrap', borderWidth: BORDER, borderRadius: SEG_RADIUS, padding: SEG_PAD, gap: SEG_PAD },
  segItem: { flexGrow: 1, minHeight: MIN_TARGET_PX, alignItems: 'center', justifyContent: 'center', paddingHorizontal: PAD_H, borderRadius: SEG_INNER_RADIUS, borderWidth: ON_BORDER, borderColor: 'transparent' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: GAP, minHeight: MIN_TARGET_PX },
  title: { fontSize: TITLE_FONT, fontWeight: BOLD, flexShrink: 1 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: TIGHT_GAP },
  done: { minHeight: MIN_TARGET_PX, justifyContent: 'center', paddingHorizontal: SHEET_PAD, borderRadius: SEG_RADIUS },
  doneText: { fontSize: FONT, fontWeight: BOLD },
  body: { flexShrink: 1, gap: GAP },
  options: { flexGrow: 0, flexShrink: 1, margin: -FOCUS_RING },
  optionsContent: { gap: GAP, padding: FOCUS_RING },
  group: { fontSize: GROUP_FONT, fontWeight: BOLD },
  search: { minHeight: MIN_TARGET_PX, borderWidth: BORDER, borderRadius: SEG_RADIUS, paddingHorizontal: PAD_H, fontSize: FONT },
  popover: { position: 'absolute', zIndex: LAYER, width: POPOVER_WIDTH, maxWidth: '100%', borderWidth: BORDER, borderRadius: POP_RADIUS, padding: POP_PAD, shadowOpacity: SHADOW_OPACITY, shadowRadius: SHADOW_RADIUS, shadowOffset: { width: 0, height: SHADOW_Y } },
  marker: { position: 'absolute', width: 0, height: 0 },
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  modalRoot: { flex: 1 },
  sheetArea: { flex: 1, justifyContent: 'flex-end', paddingTop: SHEET_TOP_GAP },
  scrim: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: SCRIM_OPACITY },
  sheet: { flexShrink: 1, borderTopLeftRadius: SHEET_RADIUS, borderTopRightRadius: SHEET_RADIUS, paddingHorizontal: SHEET_PAD, paddingTop: GAP, paddingBottom: SHEET_PAD },
});
