import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { ToggleRole } from '../ToggleRole';
import { TextButton } from '../components/TextButton';
import type { FacetDefinition, FacetValues, FilterChipBarLabels } from '../types';
import { applyMatrix, cellValue, toggleCell } from '../utils/matrixState';
import { SegmentedChoice } from './SegmentedChoice';
import { SheetOptions } from './SheetOptions';
import { TogglePill } from './TogglePill';
import { editorStyles as e } from './editorStyles';

const NO_VALUES: readonly string[] = [];

const s = StyleSheet.create({
  cells: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  row: { gap: 4 },
  rowLabel: { fontSize: 13, fontWeight: '600' },
});

export interface FacetMatrixEditorProps {
  facet: FacetDefinition;
  values: FacetValues;
  onApply: (values: FacetValues) => void;
  labels: FilterChipBarLabels;
  idOf: (part?: string) => string;
}

/** A matrix facet: one row of column pills per row option, an optional mode choice and Apply; values already picked stay picked. */
export function FacetMatrixEditor({ facet, values, onApply, labels, idOf }: FacetMatrixEditorProps): React.ReactElement | null {
  const { theme } = useUi();
  const matrix = facet.matrix;
  const modes = matrix?.modes ?? [];
  const [draft, setDraft] = useState<readonly string[]>(values[facet.key] ?? NO_VALUES);
  const [mode, setMode] = useState<string>(values[matrix?.modeKey ?? '']?.[0] ?? modes[0]?.value ?? '');
  if (matrix === undefined) return null;
  return (
    <View accessibilityLabel={facet.label} style={e.body} testID={idOf('editor')}>
      <SheetOptions testID={idOf('options')}>
        {matrix.rows.map((row) => (
          <View key={row.value} style={s.row}>
            <Text style={[s.rowLabel, { color: theme.colors.text }]}>{row.label}</Text>
            <View style={s.cells}>
              {matrix.columns.map((column) => {
                const value = cellValue(row.value, column.value);
                return <TogglePill hint={labels.optionHint} key={value} label={column.label} onPress={() => setDraft(toggleCell(draft, value))} role={ToggleRole.Checkbox} selected={draft.includes(value)} testID={idOf(`cell-${row.value}-${column.value}`)} />;
              })}
            </View>
          </View>
        ))}
      </SheetOptions>
      {modes.length > 0 && <SegmentedChoice hint={labels.optionHint} label={facet.label} onPick={setMode} options={modes} selected={mode} testIDOf={(value) => idOf(`mode-${value}`)} />}
      <TextButton hint={labels.applyHint ?? labels.editHint} label={labels.apply ?? labels.done ?? labels.editHint} onPress={() => onApply(applyMatrix(values, facet.key, matrix.modeKey, draft, mode))} testID={idOf('apply')} />
    </View>
  );
}
