import React from 'react';
import { StyleSheet, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { ToggleRole } from '../ToggleRole';
import { TogglePill } from '../editor/TogglePill';
import type { FacetTestIds } from '../testIds';
import type { AddFilterExtras } from './AddFilterExtras';

const s = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  stack: { gap: 6, paddingBottom: 8 },
  view: { maxWidth: '100%', minWidth: 0 },
  title: { fontSize: 13, fontWeight: '600' },
});

const countText = (count: number | null | undefined): string => (count === undefined || count === null ? '' : String(count));

export interface QuickViewChipsProps {
  extras: AddFilterExtras;
  ids: FacetTestIds;
}

/** The quick views above the Add filter list, each a toggle pill carrying its count in `data-count`. */
export function QuickViewChips({ extras, ids }: QuickViewChipsProps): React.ReactElement {
  const { theme } = useUi();
  return (
    <View style={s.stack}>
      <Text style={[s.title, { color: theme.colors.textSecondary }]}>{extras.title}</Text>
      <View style={s.row}>
        {extras.quickViews.map((view) => (
          <View key={view.key} style={s.view} testID={ids.quickView(view.key)} {...{ dataSet: { count: countText(view.count) } }}>
            <TogglePill canTick={false} hint={view.hint} label={view.label} onPress={() => extras.onQuickView(view.key)} role={ToggleRole.Checkbox} selected={false} testID={`${ids.quickView(view.key)}-pill`} />
          </View>
        ))}
      </View>
    </View>
  );
}
