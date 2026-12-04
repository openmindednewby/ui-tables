import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { FacetKind } from '../FacetFilters/FacetKind';
import { AddFilterExtrasProvider } from '../FacetFilters/components/AddFilterExtras';
import { FilterChipBar } from '../FacetFilters/components/FilterChipBar';
import type { FacetDefinition, FacetValues, FilterChipBarLabels } from '../FacetFilters/types';

const LONG_COUNT = 250;
const SHORT_COUNT = 3;
const s = StyleSheet.create({ frame: { minHeight: 520 } });
const LABELS: FilterChipBarLabels = {
  addFilter: 'showcase.longFilter.addFilter',
  addFilterHint: 'showcase.longFilter.addFilterHint',
  reset: 'showcase.longFilter.reset',
  resetHint: 'showcase.longFilter.resetHint',
  remove: () => 'showcase.longFilter.remove',
  removeHint: 'showcase.longFilter.removeHint',
  editHint: 'showcase.longFilter.editHint',
  optionHint: 'showcase.longFilter.optionHint',
  allSelected: 'showcase.longFilter.any',
  countSelected: (count) => String(count),
  clear: 'showcase.longFilter.clear',
  done: 'showcase.longFilter.done',
  searchPlaceholder: 'showcase.longFilter.search',
};

const searchFacet = (key: string, count: number): FacetDefinition => ({
  key,
  label: `showcase.longFilter.${key}`,
  kind: FacetKind.Search,
  options: Array.from({ length: count }, (_, i) => ({ value: `${key}${String(i)}`, label: `${key} ${String(i + 1)}` })),
});

const FACETS: FacetDefinition[] = [
  searchFacet('long', LONG_COUNT),
  searchFacet('short', SHORT_COUNT),
  { key: 'owner', label: 'showcase.longFilter.owner', options: [{ value: 'me', label: 'showcase.longFilter.me' }] },
];

export interface LongFilterSheetShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: long and short search filters in the phone sheet, and a count of the Add filter openings. */
export function LongFilterSheetShowcase({ theme }: LongFilterSheetShowcaseProps): React.ReactElement {
  const [values, setValues] = useState<FacetValues>({});
  const [opened, setOpened] = useState(0);
  const extras = {
    title: 'showcase.longFilter.quick',
    quickViews: [{ key: 'opened', label: `showcase.longFilter.opened ${String(opened)}`, hint: 'showcase.longFilter.quickHint', count: opened }],
    onQuickView: () => setValues({}),
    onOpen: () => setOpened((count) => count + 1),
  };
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <View style={s.frame}>
        <AddFilterExtrasProvider value={extras}>
          <FilterChipBar facets={FACETS} labels={LABELS} onChange={setValues} pinnedKeys={['long', 'short']} testID="long-filter-showcase" values={values} />
        </AddFilterExtrasProvider>
      </View>
    </UiProvider>
  );
}
