import React from 'react';
import { StyleSheet, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { scoreFraction, scoreText } from './cellParts';

const DEFAULT_MAX = 1;
const DEFAULT_DECIMALS = 2;
const EMPTY_SCORE = '—';
const BAR_HEIGHT = 4;
const BAR_WIDTH = 56;
const GAP = 4;
const PERCENT = 100;

const styles = StyleSheet.create({
  wrap: { alignItems: 'flex-end', gap: GAP },
  figure: { fontVariant: ['tabular-nums'] },
  track: { width: BAR_WIDTH, height: BAR_HEIGHT, borderRadius: BAR_HEIGHT / 2, overflow: 'hidden' },
  fill: { height: BAR_HEIGHT },
});

export interface ScoreBarCellProps {
  score: number | null | undefined;
  max?: number;
  decimals?: number;
  emptyText?: string;
  testID?: string;
}

/** A score in tabular figures over a thin bar filled to its share of `max`; no bar when there is no score. */
export function ScoreBarCell({ score, max = DEFAULT_MAX, decimals = DEFAULT_DECIMALS, emptyText = EMPTY_SCORE, testID }: ScoreBarCellProps): React.ReactElement {
  const { theme } = useUi();
  const text = scoreText(score, decimals, emptyText);
  const hasScore = typeof score === 'number' && Number.isFinite(score);
  const width: `${number}%` = `${scoreFraction(score, max) * PERCENT}%`;
  return (
    <View style={styles.wrap} testID={testID}>
      <Text style={[styles.figure, { color: theme.colors.text }]}>{text}</Text>
      {!hasScore ? null : (
        <View aria-hidden style={[styles.track, { backgroundColor: theme.colors.border }]}>
          <View style={[styles.fill, { width, backgroundColor: theme.palette.primary['500'] }]} testID={testID === undefined ? undefined : `${testID}-fill`} />
        </View>
      )}
    </View>
  );
}
