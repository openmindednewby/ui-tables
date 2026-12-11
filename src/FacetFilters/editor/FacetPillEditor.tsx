import React from 'react';
import { View } from 'react-native';

import { FacetKind } from '../FacetKind';
import { ToggleRole } from '../ToggleRole';
import { facetTestIds } from '../testIds';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { EditorHeader, type EditorAction } from './EditorHeader';
import { PillGroup } from './PillGroup';
import { SearchPills } from './SearchPills';
import { SegmentedChoice } from './SegmentedChoice';
import { SheetOptions } from './SheetOptions';
import { editorStyles as e } from './editorStyles';

const ANY_VALUE = '';

export interface FacetPillEditorProps {
  facet: FacetDefinition;
  selected: readonly string[];
  onToggle: (value: string) => void;
  onSet: (values: readonly string[]) => void;
  onPickOnly: (value: string | null) => void;
  onClear: () => void;
  onDone: () => void;
  labels: FilterChipBarLabels;
  testIDPrefix?: string;
}

function action(label: string | undefined, hint: string | undefined, onPress: () => void, testID: string): EditorAction | undefined {
  return label === undefined ? undefined : { label, hint: hint ?? label, onPress, testID };
}

/** The open facet chip as toggle pills: many values as pills, one value as a segmented Any/value choice, long lists with a search box. */
export function FacetPillEditor({ facet, selected, onToggle, onSet, onPickOnly, onClear, onDone, labels, testIDPrefix }: FacetPillEditorProps): React.ReactElement {
  const ids = facetTestIds(testIDPrefix);
  const optionID = (value: string): string => (value === ANY_VALUE ? `${ids.editor}-any` : ids.option(facet.key, value));
  const isSelected = (value: string): boolean => selected.includes(value);
  const kind = facet.kind ?? FacetKind.Multi;
  const optionsTestID = `${ids.editor}-options`;
  return (
    <View accessibilityLabel={facet.label} style={e.body} testID={ids.editor}>
      <EditorHeader clear={action(labels.clear, labels.clearHint, onClear, `${ids.editor}-clear`)} done={action(labels.done, labels.doneHint, onDone, `${ids.editor}-done`)} title={facet.label} />
      {facet.renderEditor?.({ options: facet.options, selected, onChange: onSet, searchTestID: `${ids.editor}-search`, optionTestID: optionID })}
      {facet.renderEditor === undefined && kind === FacetKind.Single && (
        <SheetOptions testID={optionsTestID}>
          <SegmentedChoice
            hint={labels.optionHint}
            label={facet.label}
            offValue={ANY_VALUE}
            onPick={(v) => onPickOnly(v === ANY_VALUE ? null : v)}
            options={[{ value: ANY_VALUE, label: labels.any ?? labels.allSelected }, ...facet.options]}
            selected={selected[0] ?? ANY_VALUE}
            testIDOf={optionID}
          />
        </SheetOptions>
      )}
      {facet.renderEditor === undefined && kind === FacetKind.Search && (
        <SearchPills isSelected={isSelected} label={facet.label} onToggle={onToggle} optionHint={labels.optionHint} options={facet.options} optionsTestID={optionsTestID} placeholder={labels.searchPlaceholder ?? facet.label} searchHint={labels.searchHint ?? labels.optionHint} testID={`${ids.editor}-search`} testIDOf={optionID} />
      )}
      {facet.renderEditor === undefined && kind === FacetKind.Multi && (
        <SheetOptions testID={optionsTestID}>
          <PillGroup hint={labels.optionHint} isSelected={isSelected} label={facet.label} onPress={onToggle} options={facet.options} role={ToggleRole.Checkbox} testIDOf={optionID} />
        </SheetOptions>
      )}
    </View>
  );
}
