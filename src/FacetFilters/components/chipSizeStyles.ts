import { StyleSheet } from 'react-native';

import { MIN_TARGET_PX } from '../../minTarget';

export const COMPACT_PILL_PX = 32;
const PILL_INSET = (MIN_TARGET_PX - COMPACT_PILL_PX) / 2;
export const COMPACT_PILL_RADIUS = MIN_TARGET_PX / 2;
const BORDER = 1;
const PAD_H = 10;
const PAD_V = 10;
const FONT = 13;

export const chipSizeStyles = StyleSheet.create({
  shell: { flexDirection: 'row', alignItems: 'center', minHeight: MIN_TARGET_PX, position: 'relative', maxWidth: '100%', flexShrink: 1 },
  hitBox: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  backdrop: { position: 'absolute', left: 0, right: 0, top: PILL_INSET, bottom: PILL_INSET, borderWidth: BORDER, borderRadius: COMPACT_PILL_RADIUS },
  washBox: { position: 'absolute', left: 0, right: 0, top: PILL_INSET, bottom: PILL_INSET, borderRadius: COMPACT_PILL_RADIUS, overflow: 'hidden' },
  dashed: { borderStyle: 'dashed' },
  body: { minHeight: MIN_TARGET_PX, justifyContent: 'center', paddingHorizontal: PAD_H, paddingVertical: PAD_V, flexShrink: 1, minWidth: 0 },
  text: { fontSize: FONT },
});
