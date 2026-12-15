import React from 'react';
import { Platform, StyleSheet, View, type Insets } from 'react-native';

const ROW_HIT_SUFFIX = '-hit';
const NO_SLOP = 0;

const styles = StyleSheet.create({
  area: { position: 'absolute', left: 0, right: 0 },
});

/** The test id of a row's extended tap area. */
export function rowHitTestID(rowTestID: string): string {
  return `${rowTestID}${ROW_HIT_SUFFIX}`;
}

/** The native `hitSlop` for a row; undefined when the row has no slop. */
export function rowHitSlopInsets(slop: number | undefined): Insets | undefined {
  if (slop === undefined || slop <= NO_SLOP) return undefined;
  return { top: slop, bottom: slop };
}

export interface RowHitAreaProps {
  slop: number | undefined;
  testID?: string;
}

/** An invisible layer that grows a row's web tap area above and below its drawn box. */
export function RowHitArea({ slop, testID }: RowHitAreaProps): React.ReactElement | null {
  if (Platform.OS !== 'web' || slop === undefined || slop <= NO_SLOP) return null;
  return <View style={[styles.area, { top: -slop, bottom: -slop }]} testID={testID === undefined ? undefined : rowHitTestID(testID)} />;
}
