import React, { useState } from 'react';
import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { ToggleRole } from '../FacetFilters/ToggleRole';
import { FilterChip } from '../FacetFilters/components/FilterChip';
import { QueueSegments } from '../FacetFilters/components/QueueSegments';
import { PillGroup } from '../FacetFilters/editor/PillGroup';

const ALL = 'all';
const QUEUES = [
  { key: ALL, label: 'showcase.compactFilters.all', count: '4,347' },
  { key: 'new', label: 'showcase.compactFilters.new', count: '3,787' },
  { key: 'review', label: 'showcase.compactFilters.review', count: '13' },
];
const OPTIONS = [
  { value: 'review', label: 'showcase.compactFilters.review' },
  { value: 'pending', label: 'showcase.compactFilters.pending' },
  { value: 'approved', label: 'showcase.compactFilters.approved' },
];
const HINT = 'showcase.compactFilters.hint';

export interface CompactFiltersShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: the default compact filter set (D-MC-1141), segmented queues, 32 px chips and the same 32 px editor pills. */
export const CompactFiltersShowcase = ({ theme }: CompactFiltersShowcaseProps): React.ReactElement => {
  const [queue, setQueue] = useState(ALL);
  const [picked, setPicked] = useState<readonly string[]>(['review']);
  const toggle = (value: string): void => setPicked((now) => (now.includes(value) ? now.filter((v) => v !== value) : [...now, value]));
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <View style={{ gap: 12 }} testID="compact-filters">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 6 }}>
          <QueueSegments hint={HINT} label="showcase.compactFilters.queues" offKey={ALL} onSelect={setQueue} segments={QUEUES} selected={queue} testIDPrefix="compact" />
          <FilterChip active={picked.length > 0} chevron editHint={HINT} facetKey="status" label="showcase.compactFilters.status" open={false} removeHint={HINT} removeLabel={HINT} summary={String(picked.length)} onPress={() => setPicked([])} />
        </View>
        <PillGroup hint={HINT} isSelected={(v) => picked.includes(v)} label="showcase.compactFilters.status" onPress={toggle} options={OPTIONS} role={ToggleRole.Checkbox} testIDOf={(v) => `compact-option-${v}`} />
      </View>
    </UiProvider>
  );
};
