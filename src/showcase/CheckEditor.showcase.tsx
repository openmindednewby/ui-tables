import React, { useState } from 'react';
import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { ChipLookProvider } from '../FacetFilters/components/ChipLook';
import { FacetKind } from '../FacetFilters/FacetKind';
import { FacetMatrixEditor } from '../FacetFilters/editor/FacetMatrixEditor';
import type { FacetDefinition, FacetValues, FilterChipBarLabels } from '../FacetFilters/types';

const MAX_WIDTH = 720;
const PADDING = 16;

const LABELS: FilterChipBarLabels = {
  addFilter: 'showcase.checkEditor.addFilter',
  addFilterHint: 'showcase.checkEditor.addFilterHint',
  reset: 'showcase.checkEditor.reset',
  resetHint: 'showcase.checkEditor.resetHint',
  remove: () => 'showcase.checkEditor.remove',
  removeHint: 'showcase.checkEditor.removeHint',
  editHint: 'showcase.checkEditor.editHint',
  optionHint: 'showcase.checkEditor.optionHint',
  allSelected: 'showcase.checkEditor.any',
  countSelected: () => 'showcase.checkEditor.count',
  clear: 'showcase.checkEditor.clear',
  done: 'showcase.checkEditor.done',
  any: 'showcase.checkEditor.any',
  apply: 'showcase.checkEditor.apply',
};

const CHECKS: FacetDefinition = {
  key: 'check',
  label: 'showcase.checkEditor.title',
  kind: FacetKind.Matrix,
  options: [],
  matrix: {
    rows: [
      { value: 'aml', label: 'showcase.checkEditor.aml' },
      { value: 'face', label: 'showcase.checkEditor.face' },
      { value: 'doc', label: 'showcase.checkEditor.document' },
    ],
    columns: [
      { value: 'passed', label: 'showcase.checkEditor.passed' },
      { value: 'review', label: 'showcase.checkEditor.review' },
      { value: 'failed', label: 'showcase.checkEditor.failed' },
    ],
    modeKey: 'checkMode',
    modes: [{ value: 'any', label: 'showcase.checkEditor.matchAny' }, { value: 'all', label: 'showcase.checkEditor.matchAll' }],
    compactColumns: ['passed', 'failed'],
    compactHint: 'showcase.checkEditor.compactHint',
  },
};

export interface CheckEditorShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: the matrix Check editor, one row per check with Any plus a result strip, Match any/all, Clear and Apply; narrow windows keep Any / Passed / Failed plus a hint. Below it, the same editor with Apply in the theme's main brand step. */
export function CheckEditorShowcase({ theme }: CheckEditorShowcaseProps): React.ReactElement {
  const [values, setValues] = useState<FacetValues>({ check: ['aml.failed'], checkMode: ['any'] });
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <View style={{ maxWidth: MAX_WIDTH, padding: PADDING }}>
        <FacetMatrixEditor facet={CHECKS} idOf={(part) => `check-editor-showcase-${part ?? ''}`} labels={LABELS} values={values} onApply={setValues} />
        <ChipLookProvider look={{ action: { fill: theme.palette.primary['500'] } }}>
          <FacetMatrixEditor facet={CHECKS} idOf={(part) => `check-editor-action-${part ?? ''}`} labels={LABELS} values={values} onApply={setValues} />
        </ChipLookProvider>
      </View>
    </UiProvider>
  );
}
