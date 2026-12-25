import React from 'react';
import { StyleSheet, View } from 'react-native';

import { UiText as Text } from '@dloizides/ui-feedback';

import { cellContent } from './cells';
import type { DataTableColumn, DataTableStyleOverrides } from './types';

const TITLE_FONT = 15;
const SUMMARY_FONT = 13;
const LINE_GAP = 2;
const ACTION_GAP = 8;
const ACTION_TOP = 6;
const LABEL_GAP = 4;
const SUMMARY_SEPARATOR = ' ·​';
const SUMMARY_LABEL_SEPARATOR = ': ';
const LABEL_SEPARATOR = ': ';
const FIRST_COLUMN = 0;

const styles = StyleSheet.create({
  wrap: { gap: LINE_GAP },
  title: { fontSize: TITLE_FONT, fontWeight: '700' },
  titleLabel: { fontWeight: '400' },
  summary: { fontSize: SUMMARY_FONT },
  actions: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: ACTION_GAP, marginTop: ACTION_TOP },
  labelledCell: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: LABEL_GAP, minWidth: 0 },
  cellLabel: { fontSize: SUMMARY_FONT },
});

interface CompactPartProps<T> {
  row: T;
  rowTestID: string;
  textColor: string;
  labelColor: string;
  labelled: boolean;
  styleOverrides?: DataTableStyleOverrides;
}

interface CompactCardLinesProps<T> extends CompactPartProps<T> {
  columns: ReadonlyArray<DataTableColumn<T>>;
}

function LabelledCell<T>({ column, row, testID, textColor, labelColor, labelled, styleOverrides: o }: { column: DataTableColumn<T>; row: T; testID: string; textColor: string; labelColor: string; labelled: boolean; styleOverrides?: DataTableStyleOverrides }): React.ReactElement {
  if (!labelled) return <View testID={testID}>{cellContent(column, row, textColor, o)}</View>;
  return (
    <View style={styles.labelledCell} testID={testID}>
      <Text style={[styles.cellLabel, { color: labelColor }]} testID={`${testID}-label`}>{`${column.header}${LABEL_SEPARATOR}`}</Text>
      {cellContent(column, row, textColor, o)}
    </View>
  );
}

function CompactTitle<T>({ column, ...part }: CompactPartProps<T> & { column: DataTableColumn<T> }): React.ReactElement {
  const testID = `${part.rowTestID}-${column.key}`;
  if (column.summaryText === undefined) return <LabelledCell column={column} testID={testID} {...part} />;
  return (
    <Text style={[styles.title, { color: part.textColor }]} testID={testID}>
      {part.labelled ? <Text style={[styles.titleLabel, { color: part.labelColor }]} testID={`${testID}-label`}>{`${column.header}${LABEL_SEPARATOR}`}</Text> : null}
      {column.summaryText(part.row)}
    </Text>
  );
}

function CompactActions<T>({ columns, ...part }: CompactCardLinesProps<T>): React.ReactElement | null {
  if (columns.length === 0) return null;
  return (
    <View style={styles.actions} testID={`${part.rowTestID}-actions`}>
      {columns.map((col) => <LabelledCell key={col.key} column={col} testID={`${part.rowTestID}-${col.key}`} {...part} />)}
    </View>
  );
}

/** The compact card: the first column as a bold title, every `summaryText` column on one `Label: value · Label: value` line, then every `cardAction` cell on one wrapping action line; with `labelled` (`CardLineLayout.CompactLabelled`) the title and each action cell keep a `Header: ` prefix. */
export function CompactCardLines<T>({ columns, ...part }: CompactCardLinesProps<T>): React.ReactElement | null {
  const { row, rowTestID, textColor, labelColor, styleOverrides: o } = part;
  const title = columns[FIRST_COLUMN];
  if (title === undefined) return null;
  const parts = columns.slice(FIRST_COLUMN + 1).flatMap((col) => (col.summaryText === undefined || col.cardAction === true ? [] : [{ col, value: col.summaryText(row) }]));
  const actions = columns.slice(FIRST_COLUMN + 1).filter((col) => col.cardAction === true);
  return (
    <View style={[styles.wrap, o?.cardLine]}>
      <CompactTitle column={title} {...part} />
      {parts.length === 0 ? null : (
        <Text style={[styles.summary, { color: labelColor }]} testID={`${rowTestID}-summary`}>
          {parts.map(({ col, value }, i) => (
            <Text key={col.key} testID={`${rowTestID}-${col.key}`}>
              {i === FIRST_COLUMN ? '' : SUMMARY_SEPARATOR}
              {`${col.header}${SUMMARY_LABEL_SEPARATOR}`}
              <Text style={{ color: textColor }}>{value}</Text>
            </Text>
          ))}
        </Text>
      )}
      <CompactActions columns={actions} {...part} />
    </View>
  );
}
