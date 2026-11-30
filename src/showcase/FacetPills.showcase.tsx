import React, { useState } from 'react';
import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { FacetKind } from '../FacetFilters/FacetKind';
import { FilterChipBar } from '../FacetFilters/components/FilterChipBar';
import type { FacetDefinition, FacetValues, FilterChipBarLabels } from '../FacetFilters/types';

const MIN_HEIGHT = 420;

const LABELS: FilterChipBarLabels = {
  addFilter: 'showcase.facetPills.addFilter',
  addFilterHint: 'showcase.facetPills.addFilterHint',
  reset: 'showcase.facetPills.reset',
  resetHint: 'showcase.facetPills.resetHint',
  remove: () => 'showcase.facetPills.remove',
  removeHint: 'showcase.facetPills.removeHint',
  editHint: 'showcase.facetPills.editHint',
  optionHint: 'showcase.facetPills.optionHint',
  allSelected: 'showcase.facetPills.any',
  countSelected: () => 'showcase.facetPills.count',
  clear: 'showcase.facetPills.clear',
  done: 'showcase.facetPills.done',
  any: 'showcase.facetPills.any',
  searchPlaceholder: 'showcase.facetPills.search',
};

export interface FacetPillsShowcaseProps {
  theme: UiTheme;
}

function facetsFor(theme: UiTheme): FacetDefinition[] {
  return [
    { key: 'vs', label: 'showcase.facetPills.status', options: [{ value: 'ok', label: 'showcase.facetPills.ok', tone: theme.semantic.success?.['500'] }, { value: 'review', label: 'showcase.facetPills.review', tone: theme.semantic.warning?.['500'] }, { value: 'fail', label: 'showcase.facetPills.fail', tone: theme.semantic.error['500'] }] },
    { key: 'mon', label: 'showcase.facetPills.monitoring', kind: FacetKind.Single, options: [{ value: 'on', label: 'showcase.facetPills.on' }, { value: 'off', label: 'showcase.facetPills.off' }] },
    { key: 'cc', label: 'showcase.facetPills.country', kind: FacetKind.Search, options: [{ value: 'CY', label: 'showcase.facetPills.cy' }, { value: 'GR', label: 'showcase.facetPills.gr' }] },
  ];
}

/** Showcase story: the toggle-pill chip editor (multi with status dots, single with Any, search list); popover on wide, sheet on phone. */
export function FacetPillsShowcase({ theme }: FacetPillsShowcaseProps): React.ReactElement {
  const [values, setValues] = useState<FacetValues>({ vs: ['review'] });
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <View style={{ minHeight: MIN_HEIGHT }}>
        <FacetFiltersBar facets={facetsFor(theme)} onChange={setValues} values={values} />
      </View>
    </UiProvider>
  );
}

function FacetFiltersBar({ facets, values, onChange }: { facets: FacetDefinition[]; values: FacetValues; onChange: (v: FacetValues) => void }): React.ReactElement {
  return <FilterChipBar facets={facets} labels={LABELS} onChange={onChange} pinnedKeys={['vs', 'mon']} testID="facet-pills-showcase" values={values} />;
}
