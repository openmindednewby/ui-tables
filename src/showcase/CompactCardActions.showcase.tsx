import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { CardLineLayout } from '../DataTable/CardLineLayout';
import { DataTable } from '../DataTable/DataTable';
import type { DataTableColumn } from '../DataTable/types';

interface ShowcaseRow { id: string; score: string; list: string; record: string }

const PHONE_COLUMN = 336;
const ALWAYS_STACKED = 100000;
const ACTION_PADDING = 6;

const judge = (label: string): React.ReactElement => (
  <Pressable accessibilityHint={label} accessibilityLabel={label} accessibilityRole="button" style={{ padding: ACTION_PADDING }} testID={`showcase-compact-action-${label}`}>
    <Text>{label}</Text>
  </Pressable>
);

const COLUMNS: DataTableColumn<ShowcaseRow>[] = [
  { key: 'name', header: 'showcase.compactActions.name', render: (r) => r.id, summaryText: (r) => r.id },
  { key: 'score', header: 'showcase.compactActions.score', render: (r) => r.score, summaryText: (r) => r.score, numeric: true },
  { key: 'list', header: 'showcase.compactActions.list', render: (r) => r.list, summaryText: (r) => r.list },
  { key: 'judge', header: 'showcase.compactActions.judge', cardAction: true, render: () => <View style={{ flexDirection: 'row' }}>{judge('showcase.compactActions.dismiss')}{judge('showcase.compactActions.confirm')}</View> },
];
const ROWS: ShowcaseRow[] = [
  { id: 'showcase.compactActions.rowA', score: '0.70', list: 'showcase.compactActions.listA', record: 'a' },
  { id: 'showcase.compactActions.rowB', score: '0.77', list: 'showcase.compactActions.listB', record: 'b' },
];

export interface CompactCardActionsShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: a phone-width `CardLineLayout.Compact` table whose judge column is a `cardAction`, so each card is title, one summary line and one action line. */
export const CompactCardActionsShowcase = ({ theme }: CompactCardActionsShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ width: PHONE_COLUMN }}>
      <DataTable cardLineLayout={CardLineLayout.Compact} columns={COLUMNS} keyExtractor={(r) => r.id} rowAction={{ none: 'showcase' }} rows={ROWS} stackBreakpoint={ALWAYS_STACKED} testID="table-compact-actions" />
    </View>
  </UiProvider>
);
