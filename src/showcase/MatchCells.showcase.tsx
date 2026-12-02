import React from 'react';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { ExternalLinkCell } from '../Cells/ExternalLinkCell';
import { ScoreBarCell } from '../Cells/ScoreBarCell';
import { StackedCell } from '../Cells/StackedCell';
import { AutoPagedDataTable } from '../DataTable/AutoPagedDataTable';
import type { DataTableColumn } from '../DataTable/types';

interface ShowcaseRow { id: string; name: string; kind: string; place: string; year: string; score: number | null; record: string; note: string }

const ROWS: ShowcaseRow[] = [
  { id: 'r1', name: 'Ada Example', kind: 'Person', place: 'Cyprus', year: '1970', score: 0.92, record: 'https://www.example.org/records/42', note: '' },
  { id: 'r2', name: 'Example Holdings', kind: 'Company', place: '', year: '', score: 0.41, record: 'REC-0042', note: '' },
  { id: 'r4', name: 'Long Site Example', kind: 'Person', place: '', year: '', score: 0.66, record: 'https://records.sanctions.example.org/entries/7', note: '' },
  { id: 'r3', name: 'B. Sample', kind: '', place: '', year: '', score: null, record: '', note: '' },
];

const COLUMNS: DataTableColumn<ShowcaseRow>[] = [
  { key: 'name', header: 'showcase.matchCells.name', weight: 2, render: (r) => <StackedCell meta={[r.kind, r.place, r.year]} testID={'match-cells-name-' + r.id} title={r.name} /> },
  { key: 'score', header: 'showcase.matchCells.score', numeric: true, render: (r) => <ScoreBarCell score={r.score} testID={'match-cells-score-' + r.id} /> },
  { key: 'record', header: 'showcase.matchCells.record', render: (r) => <ExternalLinkCell accessibilityHint="showcase.matchCells.recordHint" accessibilityLabel="showcase.matchCells.recordLabel" testID={'match-cells-record-' + r.id} siteLines={2} value={r.record} onOpen={() => undefined} /> },
  { key: 'note', header: 'showcase.matchCells.note', hideWhenEmpty: (r) => r.note === '', render: (r) => r.note },
];

export interface MatchCellsShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: a table using the stacked two-line cell, the score bar, the external link cell, and a column hidden because every row is empty. */
export const MatchCellsShowcase = ({ theme }: MatchCellsShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <AutoPagedDataTable columns={COLUMNS} keyExtractor={(r) => r.id} rowAction={{ none: 'showcase' }} rows={ROWS} stackBreakpoint={0} testID="match-cells" />
  </UiProvider>
);
