import { StyleSheet } from 'react-native';

import { MIN_TARGET_PX } from '../../minTarget';

export const QUEUE_SEGMENT_PX = 28;
const FRAME_PAD = 2;
const FRAME_INSET = (MIN_TARGET_PX - QUEUE_SEGMENT_PX) / 2 - FRAME_PAD;
const FRAME_RADIUS = 9;
export const QUEUE_SEGMENT_RADIUS = 7;
const PAD_H = 9;
const UNDERLINE = 2;
const FONT = 13;
const GAP = 4;

export const queueStyles = StyleSheet.create({
  group: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', alignSelf: 'flex-start', maxWidth: '100%', columnGap: FRAME_PAD, paddingHorizontal: FRAME_PAD, position: 'relative' },
  frame: { position: 'absolute', left: 0, right: 0, top: FRAME_INSET, bottom: FRAME_INSET, borderWidth: 1, borderRadius: FRAME_RADIUS },
  hit: { minHeight: MIN_TARGET_PX, justifyContent: 'center', maxWidth: '100%' },
  seg: { height: QUEUE_SEGMENT_PX, flexDirection: 'row', alignItems: 'center', gap: GAP, paddingHorizontal: PAD_H, borderRadius: QUEUE_SEGMENT_RADIUS, overflow: 'hidden', borderBottomWidth: UNDERLINE, borderBottomColor: 'transparent' },
  label: { fontSize: FONT, fontWeight: '600' },
  count: { fontSize: FONT, fontVariant: ['tabular-nums'] },
});
