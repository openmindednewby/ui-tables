import React from 'react';
import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { CardLineLayout } from '../DataTable/CardLineLayout';
import { DataTable } from '../DataTable/DataTable';
import type { DataTableColumn } from '../DataTable/types';

interface ShowcaseRow { id: string; score: string; list: string; record: string }

const COLUMNS: DataTableColumn<ShowcaseRow>[] = [
  { key: 'name', header: 'showcase.containerStack.name', render: (r) => r.id, weight: 2 },
  { key: 'score', header: 'showcase.containerStack.score', render: (r) => r.score, numeric: true },
  { key: 'list', header: 'showcase.containerStack.list', render: (r) => r.list },
  { key: 'record', header: 'showcase.containerStack.record', render: (r) => r.record },
];
const ROWS: ShowcaseRow[] = [
  { id: 'showcase.containerStack.rowA', score: '0.92', list: 'showcase.containerStack.listA', record: 'showcase.containerStack.recordA' },
  { id: 'showcase.containerStack.rowB', score: '0.71', list: 'showcase.containerStack.listB', record: 'showcase.containerStack.recordB' },
];
const NARROW_COLUMN = 550;
const WIDE_COLUMN = 1000;
const SECTION_GAP = 24;

export interface ContainerStackShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: `containerStackEnabled` stacks a table inside a 550 px column and keeps the grid in a 1000 px one, at the same window width. */
export const ContainerStackShowcase = ({ theme }: ContainerStackShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: SECTION_GAP }}>
      <View style={{ width: NARROW_COLUMN }}>
        <DataTable containerStackEnabled cardLineLayout={CardLineLayout.Inline} columns={COLUMNS} keyExtractor={(r) => r.id} rowAction={{ none: 'showcase' }} rows={ROWS} testID="table-container-stack-narrow" />
      </View>
      <View style={{ width: WIDE_COLUMN }}>
        <DataTable containerStackEnabled cardLineLayout={CardLineLayout.Inline} columns={COLUMNS} keyExtractor={(r) => r.id} rowAction={{ none: 'showcase' }} rows={ROWS} testID="table-container-stack-wide" />
      </View>
    </View>
  </UiProvider>
);
