import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { MIN_TARGET_PX } from '../../minTarget';
import { facetTestIds } from '../testIds';
import type { QuickView } from './AddFilterExtras';
import { controlBorderOf } from './controlBorder';
import type { UiTheme } from '@dloizides/ui-feedback';

const TILE_RADIUS = 8;
const TILE_MIN_WIDTH = 124;
const GAP = 8;
const PAD_H = 12;
const PAD_V = 6;
const FONT = 14;
const SMALL_FONT = 12;
const BOLD = '700' as const;

const s = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  tile: { minWidth: TILE_MIN_WIDTH, minHeight: MIN_TARGET_PX, maxWidth: '100%', justifyContent: 'center', paddingHorizontal: PAD_H, paddingVertical: PAD_V, borderWidth: 1, borderRadius: TILE_RADIUS },
  label: { fontSize: FONT, fontWeight: BOLD },
  count: { fontSize: SMALL_FONT },
});

export interface QuickViewTilesProps {
  quickViews: readonly QuickView[];
  onQuickView: (key: string) => void;
  testIDPrefix?: string;
}

const PICKED_FILL_STEP = '50';
const PICKED_LINE_STEP = '500';

/** The tile box: the brand-tinted fill and brand outline when picked, else the plain control box. */
export function tileBoxOf(theme: UiTheme, selected: boolean): { borderColor: string; backgroundColor: string } {
  if (!selected) return { borderColor: controlBorderOf(theme), backgroundColor: theme.colors.surface };
  return { borderColor: theme.palette.primary[PICKED_LINE_STEP] ?? theme.colors.text, backgroundColor: theme.palette.primary[PICKED_FILL_STEP] ?? theme.colors.surface };
}

const countLine = (view: QuickView): string => view.countLabel ?? (view.count === undefined || view.count === null ? '' : String(view.count));

/** Quick views as preset tiles on the page: the bold label with its count on a small line under it; a selected view draws picked. */
export function QuickViewTiles({ quickViews, onQuickView, testIDPrefix }: QuickViewTilesProps): React.ReactElement {
  const { theme } = useUi();
  const ids = facetTestIds(testIDPrefix);
  return (
    <View style={s.row}>
      {quickViews.map((view) => {
        const id = ids.quickView(view.key);
        const count = countLine(view);
        const selected = view.selected === true;
        return (
          <Pressable accessibilityHint={view.hint} accessibilityLabel={count === '' ? view.label : `${view.label} ${count}`} accessibilityRole="button" accessibilityState={{ selected }} key={view.key} onPress={() => onQuickView(view.key)} style={[s.tile, tileBoxOf(theme, selected)]} testID={`${id}-tile`} {...{ dataSet: { count, selected: String(selected) } }}>
            <Text style={[s.label, { color: theme.colors.text }]}>{view.label}</Text>
            {count !== '' && <Text style={[s.count, { color: selected ? theme.colors.text : theme.colors.textSecondary }]} testID={`${id}-count`}>{count}</Text>}
          </Pressable>
        );
      })}
    </View>
  );
}
