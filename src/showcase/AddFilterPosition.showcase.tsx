import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { AddFilterPosition } from '../FacetFilters/AddFilterPosition';
import { ChipSize } from '../FacetFilters/ChipSize';
import { TextButtonVariant } from '../FacetFilters/TextButtonVariant';
import { ChipLookProvider } from '../FacetFilters/components/ChipLook';
import { FilterChipBar } from '../FacetFilters/components/FilterChipBar';
import type { FacetDefinition, FacetValues, FilterChipBarLabels } from '../FacetFilters/types';

const s = StyleSheet.create({ frame: { minHeight: 420, gap: 24 } });
const LABELS: FilterChipBarLabels = {
  addFilter: 'showcase.position.addFilter',
  addFilterHint: 'showcase.position.addFilterHint',
  reset: 'showcase.position.reset',
  resetHint: 'showcase.position.resetHint',
  remove: () => 'showcase.position.remove',
  removeHint: 'showcase.position.removeHint',
  editHint: 'showcase.position.editHint',
  optionHint: 'showcase.position.optionHint',
  allSelected: 'showcase.position.any',
  countSelected: () => 'showcase.position.count',
};
const FACETS: FacetDefinition[] = [
  { key: 'status', label: 'showcase.position.status', options: [{ value: 'open', label: 'showcase.position.open' }, { value: 'done', label: 'showcase.position.done' }] },
  { key: 'risk', label: 'showcase.position.risk', options: [{ value: 'high', label: 'showcase.position.high' }, { value: 'low', label: 'showcase.position.low' }] },
  { key: 'owner', label: 'showcase.position.owner', options: [{ value: 'me', label: 'showcase.position.me' }] },
];
const START: FacetValues = { status: ['open'], risk: ['high'] };

export interface AddFilterPositionShowcaseProps {
  theme: UiTheme;
  position: AddFilterPosition;
}

/** Showcase story: the compact chip row with Add filter after the chips (End, default) or first (Start). */
export function AddFilterPositionShowcase({ theme, position }: AddFilterPositionShowcaseProps): React.ReactElement {
  const [values, setValues] = useState<FacetValues>(START);
  const look = { size: ChipSize.Compact, addFilter: TextButtonVariant.DashedChip, addFilterPosition: position };
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <ChipLookProvider look={look}>
        <View style={s.frame}>
          <FilterChipBar facets={FACETS} labels={LABELS} onChange={setValues} testIDPrefix={`showcase-position-${position}`} values={values} />
        </View>
      </ChipLookProvider>
    </UiProvider>
  );
}
