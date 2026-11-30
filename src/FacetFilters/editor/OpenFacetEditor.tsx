import React from 'react';

import { FacetEditorLook } from '../FacetEditorLook';
import { FacetChipEditor } from '../components/FacetChipEditor';
import { useChipLook } from '../components/ChipLook';
import { facetTestIds } from '../testIds';
import type { FacetDefinition, FacetValues, FilterChipBarLabels } from '../types';
import { removeFacet, toggleFacetValue } from '../utils/facetState';
import { setSingleFacetValue } from '../utils/facetKinds';
import { FacetPillEditor } from './FacetPillEditor';
import { FacetPopover, type EditorAnchor } from './FacetPopover';

export interface OpenFacetEditorProps {
  facet: FacetDefinition;
  values: FacetValues;
  onChange: (values: FacetValues) => void;
  onClose: () => void;
  labels: FilterChipBarLabels;
  anchor: EditorAnchor;
  testIDPrefix?: string;
}

/** The open chip's editor in the look in effect: toggle pills in a popover or sheet, or the classic checkbox rows. */
export function OpenFacetEditor({ facet, values, onChange, onClose, labels, anchor, testIDPrefix }: OpenFacetEditorProps): React.ReactElement {
  const look = useChipLook().editor;
  const selected = values[facet.key] ?? [];
  const toggle = (v: string): void => onChange(toggleFacetValue(values, facet.key, v));
  if (look === FacetEditorLook.Rows) {
    return <FacetChipEditor facet={facet} onToggle={toggle} optionHint={labels.optionHint} selected={selected} testIDPrefix={testIDPrefix} />;
  }
  const closeLabel = labels.done ?? labels.editHint;
  return (
    <FacetPopover anchor={anchor} closeHint={labels.doneHint ?? closeLabel} closeLabel={closeLabel} onClose={onClose} testID={`${facetTestIds(testIDPrefix).editor}-popover`}>
      <FacetPillEditor
        facet={facet}
        labels={labels}
        onClear={() => onChange(removeFacet(values, facet.key))}
        onDone={onClose}
        onPickOnly={(v) => onChange(setSingleFacetValue(values, facet.key, v))}
        onToggle={toggle}
        selected={selected}
        testIDPrefix={testIDPrefix}
      />
    </FacetPopover>
  );
}
