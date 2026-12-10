import React from 'react';
import { ScrollView, View } from 'react-native';

import { AddFilterMenuLook } from '../AddFilterMenuLook';
import { AddFilterPosition } from '../AddFilterPosition';
import { ChipBarLayout } from '../ChipBarLayout';

import { useChipBarState } from '../hooks/useChipBarState';
import { facetTestIds } from '../testIds';
import type { FacetDefinition, FacetValues, FilterChipBarLabels } from '../types';
import { facetSummary, isSameFacets, removeFacet } from '../utils/facetState';
import { OpenFacetEditor } from '../editor/OpenFacetEditor';
import { useChipAnchors } from '../hooks/useChipAnchors';
import { useScrollCap } from '../hooks/useScrollCap';
import { useAddFilterExtras } from './AddFilterExtras';
import { AddFilterSurface } from './AddFilterSurface';
import { useChipLook } from './ChipLook';
import { FilterChip } from './FilterChip';
import { TextButton } from './TextButton';
import { facetStyles as s } from './styles';

export interface FilterChipBarProps {
  facets: readonly FacetDefinition[];
  values: FacetValues;
  onChange: (values: FacetValues) => void;
  defaultValues?: FacetValues;
  labels: FilterChipBarLabels;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  testID?: string;
  testIDPrefix?: string;
  pinnedKeys?: readonly string[];
  layout?: ChipBarLayout;
  chevron?: boolean;
}

const NO_KEYS: readonly string[] = [];
const NO_VALUES: FacetValues = {};
const ADD_ANCHOR_KEY = '__add-filter__';

/** A row of facet chips with Add filter (after the chips, or first via the chip look) and Reset; `trailing` replaces Reset, `layout` Scroll keeps one sideways-scrolling row. */
export function FilterChipBar({ facets, values, onChange, defaultValues = NO_VALUES, labels, leading, trailing, testID, testIDPrefix, pinnedKeys = NO_KEYS, layout = ChipBarLayout.Wrap, chevron = false }: FilterChipBarProps): React.ReactElement {
  const ids = facetTestIds(testIDPrefix);
  const bar = useChipBarState(facets, values, pinnedKeys);
  const look = useChipLook();
  const extras = useAddFilterExtras();
  const open = bar.openFacet;
  const anchors = useChipAnchors();
  const scrollCap = useScrollCap(layout === ChipBarLayout.Scroll, anchors.onRowLayout);
  const closeAndChange = (next: FacetValues): void => {
    bar.closeEditor();
    onChange(next);
  };
  const pressAddFilter = (): void => {
    if (!bar.adding) extras?.onOpen?.();
    bar.toggleAdding();
  };
  const addAtStart = look.addFilterPosition === AddFilterPosition.Start;
  const twoPane = look.addMenu === AddFilterMenuLook.TwoPane;
  const addPill = bar.addable.length > 0 ? <TextButton expanded={bar.adding} hint={labels.addFilterHint} label={labels.addFilter} onPress={pressAddFilter} testID={ids.addFilter} variant={look.addFilter} /> : null;
  const addButton = twoPane && addPill !== null ? <View onLayout={anchors.onChipLayout(ADD_ANCHOR_KEY)}>{addPill}</View> : addPill;
  const showReset = trailing === undefined && !isSameFacets(values, defaultValues);

  const chips = (
    <>
      {addAtStart ? addButton : null}
      {leading}
      {bar.shown.map((f) => (
        <View key={f.key} onLayout={anchors.onChipLayout(f.key)} style={[s.chipSlot, scrollCap.slotCap]}>
        <FilterChip
          active={bar.active.includes(f.key)}
          chevron={chevron}
          editHint={labels.editHint}
          facetKey={f.key}
          label={f.label}
          onPress={() => bar.toggleOpen(f.key)}
          onRemove={bar.active.includes(f.key) || !pinnedKeys.includes(f.key) ? () => closeAndChange(removeFacet(values, f.key)) : undefined}
          open={bar.openKey === f.key}
          removeHint={labels.removeHint}
          removeLabel={labels.remove(f.label)}
          summary={facetSummary(f, values[f.key] ?? [], labels)}
          testIDPrefix={testIDPrefix}
        />
        </View>
      ))}
      {addAtStart ? null : addButton}
      {showReset && <TextButton hint={labels.resetHint} label={labels.reset} onPress={() => closeAndChange(defaultValues)} testID={ids.reset} />}
      {trailing}
    </>
  );

  return (
    <View style={s.stack} testID={testID ?? ids.bar}>
      {layout === ChipBarLayout.Scroll ? (
        <ScrollView horizontal onLayout={scrollCap.onScrollerLayout} contentContainerStyle={[s.bar, s.barScroll]} showsHorizontalScrollIndicator={false} testID={`${testID ?? ids.bar}-scroll`}>
          {chips}
        </ScrollView>
      ) : (
        <View onLayout={anchors.onRowLayout} style={s.bar}>{chips}</View>
      )}
      {bar.adding && <AddFilterSurface anchor={anchors.anchorFor(ADD_ANCHOR_KEY)} facets={bar.addable} ids={ids} labels={labels} onClose={bar.toggleAdding} onPick={bar.startFacet} twoPane={twoPane} />}
      {open !== undefined && (
        <OpenFacetEditor anchor={anchors.anchorFor(open.key)} facet={open} labels={labels} onChange={onChange} onClose={bar.closeEditor} testIDPrefix={testIDPrefix} values={values} />
      )}
    </View>
  );
}
