import React, { useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { CARD_STACK_BREAKPOINT } from '../../DataTable/constants';
import { FILTER_ACTION_COMPACT_PX } from '../../Filters/actionSize';
import { MIN_TARGET_PX } from '../../minTarget';
import { TextButton } from '../components/TextButton';
import { MatrixLook } from '../MatrixLook';
import type { FacetDefinition, FacetMatrix, FacetValues, FilterChipBarLabels } from '../types';
import { applyMatrix, cellValue, clearRow, rowPicks, toggleCell } from '../utils/matrixState';
import { useEditorAction } from './actionPaint';
import { editorStyles as e } from './editorStyles';
import { FilledSegments } from './FilledSegments';
import { SheetOptions, useInSheet } from './SheetOptions';

const NO_VALUES: readonly string[] = [];
const ANY = 'any';
const GAP = 8;
const ROW_PAD = 6;
const APPLY_PAD = 18;
const RADIUS = 8;

const s = StyleSheet.create({
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: GAP },
  title: { fontSize: 15, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: GAP, paddingVertical: ROW_PAD, borderBottomWidth: 1 },
  rowStacked: { flexDirection: 'column', alignItems: 'stretch' },
  rowInline: { flexWrap: 'wrap' },
  rowLabel: { flexShrink: 1, fontSize: 14 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: GAP },
  apply: { minHeight: MIN_TARGET_PX, justifyContent: 'center', paddingHorizontal: APPLY_PAD, borderRadius: RADIUS },
  applyDesktop: { height: FILTER_ACTION_COMPACT_PX, minHeight: FILTER_ACTION_COMPACT_PX },
  applyText: { fontSize: 15, fontWeight: '700' },
  hint: { fontSize: 12 },
});

export interface FacetMatrixEditorProps {
  facet: FacetDefinition;
  values: FacetValues;
  onApply: (values: FacetValues) => void;
  labels: FilterChipBarLabels;
  idOf: (part?: string) => string;
}

/** The columns drawn: only `compactColumns` on a narrow window when set, else every column. */
export function shownColumns(matrix: FacetMatrix, compact: boolean): FacetMatrix['columns'] {
  const kept = matrix.compactColumns;
  return compact && kept !== undefined ? matrix.columns.filter((column) => kept.includes(column.value)) : matrix.columns;
}

const anyFirst = (columns: FacetMatrix['columns'], anyLabel: string): FacetMatrix['columns'] => [{ value: ANY, label: anyLabel }, ...columns];

/** A matrix facet: a title with the mode choice, one row per row option with Any plus a segment per column, then Clear and Apply. */
export function FacetMatrixEditor({ facet, values, onApply, labels, idOf }: FacetMatrixEditorProps): React.ReactElement | null {
  const { theme } = useUi();
  const { width } = useWindowDimensions();
  const inSheet = useInSheet();
  const action = useEditorAction();
  const matrix = facet.matrix;
  const modes = matrix?.modes ?? [];
  const [draft, setDraft] = useState<readonly string[]>(values[facet.key] ?? NO_VALUES);
  const [mode, setMode] = useState<string>(values[matrix?.modeKey ?? '']?.[0] ?? modes[0]?.value ?? '');
  if (matrix === undefined) return null;
  const stacked = width < CARD_STACK_BREAKPOINT;
  const columns = anyFirst(shownColumns(matrix, stacked), labels.any ?? labels.allSelected);
  const hint = stacked ? matrix.compactHint : undefined;
  const roomy = matrix.look === MatrixLook.Roomy;
  const phoneRow = roomy ? s.rowInline : s.rowStacked;
  const lowActions = !stacked && !roomy;
  const actionHeight = lowActions ? FILTER_ACTION_COMPACT_PX : undefined;
  const press = (row: string, column: string): void => setDraft(column === ANY ? clearRow(draft, row) : toggleCell(draft, cellValue(row, column)));
  const applyLabel = labels.apply ?? labels.done ?? labels.editHint;
  const apply = (): void => onApply(applyMatrix(values, facet.key, matrix.modeKey, draft, mode));
  return (
    <View accessibilityLabel={facet.label} style={e.body} testID={idOf('editor')}>
      <View style={s.header}>
        <Text accessibilityRole="header" style={[s.title, { color: theme.colors.text }]}>{facet.label}</Text>
        {modes.length > 0 && <FilledSegments hint={labels.optionHint} isOn={(v) => v === mode} label={facet.label} onPress={setMode} options={modes} testIDOf={(v) => idOf(`mode-${v}`)} />}
      </View>
      <SheetOptions testID={idOf('options')}>
        <View testID={inSheet ? undefined : idOf('options')}>
        {matrix.rows.map((row) => {
          const picks = rowPicks(draft, row.value);
          return (
            <View key={row.value} style={[s.row, stacked && phoneRow, { borderColor: theme.colors.border }]}>
              <Text style={[s.rowLabel, { color: theme.colors.text }]}>{row.label}</Text>
              <FilledSegments multiple hint={labels.optionHint} isOn={(c) => (c === ANY ? picks.length === 0 : picks.includes(c))} label={row.label} onPress={(c) => press(row.value, c)} options={columns} testIDOf={(c) => idOf(`cell-${row.value}-${c}`)} />
            </View>
          );
        })}
        </View>
      </SheetOptions>
      {hint !== undefined && <Text style={[s.hint, { color: theme.colors.textSecondary }]} testID={idOf('compact-hint')}>{hint}</Text>}
      <View style={s.footer}>
        <TextButton height={actionHeight} hint={labels.clearHint ?? labels.resetHint} label={labels.clear ?? labels.reset} onPress={() => setDraft(NO_VALUES)} testID={idOf('clear')} />
        <Pressable accessibilityHint={labels.applyHint ?? labels.editHint} accessibilityLabel={applyLabel} accessibilityRole="button" onPress={apply} style={(state) => [s.apply, lowActions && s.applyDesktop, action.fillStyle(state)]} testID={idOf('apply')}>
          <Text style={[s.applyText, { color: action.isCustom ? action.ink : theme.colors.surface }]}>{applyLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}
