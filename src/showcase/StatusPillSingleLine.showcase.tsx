import React from 'react';

import { StyleSheet, View } from 'react-native';

import { StatusPill } from '../StatusLedger/components/StatusPill';
import { PillVariant } from '../StatusLedger/PillVariant';
import { StatusTone } from '../StatusLedger/StatusTone';

const NARROW_CELL = 72;
const GAP = 8;
const s = StyleSheet.create({ cell: { width: NARROW_CELL, gap: GAP } });

export interface StatusPillSingleLineShowcaseProps {
  color: string;
}

/** Showcase story: the same pill in a narrow cell, wrapping by default and kept on one line with singleLine. */
export const StatusPillSingleLineShowcase = ({ color }: StatusPillSingleLineShowcaseProps): React.ReactElement => (
  <View style={s.cell} testID="status-pill-single-line">
    <StatusPill color={color} label="showcase.statusPill.long" testID="status-pill-wraps" tone={StatusTone.Neutral} variant={PillVariant.Filled} />
    <StatusPill singleLine color={color} label="showcase.statusPill.long" testID="status-pill-one-line" tone={StatusTone.Neutral} variant={PillVariant.Filled} />
  </View>
);
