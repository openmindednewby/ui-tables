import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { FacetKind } from '../FacetFilters/FacetKind';
import { AddFilterExtrasProvider } from '../FacetFilters/components/AddFilterExtras';
import { FilterChipBar } from '../FacetFilters/components/FilterChipBar';
import type { FacetDefinition, FacetValues, FilterChipBarLabels } from '../FacetFilters/types';

const s = StyleSheet.create({ frame: { minHeight: 520 } });
const GROUP_A = { key: 'record', label: 'showcase.grouped.groupRecord' };
const GROUP_B = { key: 'task', label: 'showcase.grouped.groupTask' };
const LABELS: FilterChipBarLabels = {
  addFilter: 'showcase.grouped.addFilter',
  addFilterHint: 'showcase.grouped.addFilterHint',
  reset: 'showcase.grouped.reset',
  resetHint: 'showcase.grouped.resetHint',
  remove: () => 'showcase.grouped.remove',
  removeHint: 'showcase.grouped.removeHint',
  editHint: 'showcase.grouped.editHint',
  optionHint: 'showcase.grouped.optionHint',
  allSelected: 'showcase.grouped.any',
  countSelected: () => 'showcase.grouped.count',
  apply: 'showcase.grouped.apply',
  searchPlaceholder: 'showcase.grouped.search',
};
const FACETS: FacetDefinition[] = [
  { key: 'status', label: 'showcase.grouped.status', options: [{ value: 'open', label: 'showcase.grouped.open' }, { value: 'done', label: 'showcase.grouped.done' }] },
  { key: 'owner', label: 'showcase.grouped.owner', group: GROUP_A, options: [{ value: 'me', label: 'showcase.grouped.me' }] },
  { key: 'note', label: 'showcase.grouped.note', group: GROUP_A, kind: FacetKind.Text, options: [] },
  { key: 'due', label: 'showcase.grouped.due', group: GROUP_B, kind: FacetKind.Single, options: [{ value: 'week', label: 'showcase.grouped.week' }] },
  {
    key: 'step', label: 'showcase.grouped.step', group: GROUP_B, kind: FacetKind.Matrix, options: [],
    matrix: { rows: [{ value: 'a', label: 'showcase.grouped.stepA' }, { value: 'b', label: 'showcase.grouped.stepB' }], columns: [{ value: 'ok', label: 'showcase.grouped.ok' }, { value: 'late', label: 'showcase.grouped.late' }], modeKey: 'stepMode', modes: [{ value: 'any', label: 'showcase.grouped.any' }, { value: 'all', label: 'showcase.grouped.all' }] },
  },
];
const PRESETS: Readonly<Record<string, FacetValues>> = { open: { status: ['open'] }, mine: { owner: ['me'] } };

export interface GroupedAddFilterShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: Add filter with quick views and a searchable grouped list, plus the matrix and text chip editors. */
export function GroupedAddFilterShowcase({ theme }: GroupedAddFilterShowcaseProps): React.ReactElement {
  const [values, setValues] = useState<FacetValues>({});
  const extras = {
    title: 'showcase.grouped.quickViews',
    quickViews: [{ key: 'open', label: 'showcase.grouped.quickOpen', hint: 'showcase.grouped.quickHint', count: 12 }, { key: 'mine', label: 'showcase.grouped.quickMine', hint: 'showcase.grouped.quickHint', count: 3 }],
    onQuickView: (key: string) => setValues(PRESETS[key] ?? {}),
  };
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <AddFilterExtrasProvider value={extras}>
        <View style={s.frame}>
          <FilterChipBar facets={FACETS} labels={LABELS} onChange={setValues} testIDPrefix="showcase-grouped" values={values} />
        </View>
      </AddFilterExtrasProvider>
    </UiProvider>
  );
}
