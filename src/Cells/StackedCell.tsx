import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { CellText } from '../DataTable/CellText';
import { joinMeta } from './cellParts';

const META_FONT = 12;
const LINE_GAP = 2;

const styles = StyleSheet.create({
  wrap: { gap: LINE_GAP },
  title: { fontWeight: '600' },
  meta: { fontSize: META_FONT },
});

export interface StackedCellProps {
  title: string;
  meta: ReadonlyArray<string | null | undefined>;
  separator?: string;
  testID?: string;
}

/** A two-line cell: the title, then the non-blank meta parts on one smaller line; no second line when every part is blank. */
export function StackedCell({ title, meta, separator, testID }: StackedCellProps): React.ReactElement {
  const { theme } = useUi();
  const line = joinMeta(meta, separator);
  return (
    <View style={styles.wrap} testID={testID}>
      <CellText style={[styles.title, { color: theme.colors.text }]}>{title}</CellText>
      {line === '' ? null : <CellText style={[styles.meta, { color: theme.colors.textSecondary }]} testID={testID === undefined ? undefined : `${testID}-meta`}>{line}</CellText>}
    </View>
  );
}
