import React, { useState } from 'react';
import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { FilterChip } from '../FacetFilters/components/FilterChip';

const QUEUES = ['showcase.chipToggle.all', 'showcase.chipToggle.mine', 'showcase.chipToggle.unassigned'];
const ALL = QUEUES[0] ?? '';

export interface ChipToggleShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: filter chips take the shared ui-motion hover and press wash; a second click on the active chip clears it (D-MC-1137). */
export const ChipToggleShowcase = ({ theme }: ChipToggleShowcaseProps): React.ReactElement => {
  const [active, setActive] = useState(ALL);
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} testID="chip-toggle">
        {QUEUES.map((q) => (
          <FilterChip key={q} active={q === active} editHint={q} facetKey={q} label={q} open={false} removeHint={q} removeLabel={q} summary="" testID={`chip-toggle-${q}`} onPress={() => setActive(q)} onToggleOff={() => setActive(ALL)} />
        ))}
      </View>
    </UiProvider>
  );
};
