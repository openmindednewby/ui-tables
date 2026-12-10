import React from 'react';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { DataTable } from '../DataTable/DataTable';
import type { DataTableColumn } from '../DataTable/types';

interface ShowcaseRow { id: string; status: string }

const COLUMNS: DataTableColumn<ShowcaseRow>[] = [
  { key: 'name', header: 'showcase.rowHoverWash.name', render: (r) => r.id, weight: 2 },
  { key: 'status', header: 'showcase.rowHoverWash.status', render: (r) => r.status },
];
const ROWS: ShowcaseRow[] = [
  { id: 'showcase.rowHoverWash.rowA', status: 'showcase.rowHoverWash.statusA' },
  { id: 'showcase.rowHoverWash.rowB', status: 'showcase.rowHoverWash.statusB' },
];

export interface RowHoverWashShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: interactive rows take the shared ui-motion hover and press wash (D-MC-1101). */
export const RowHoverWashShowcase = ({ theme }: RowHoverWashShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <DataTable columns={COLUMNS} keyExtractor={(r) => r.id} rows={ROWS} testID="table-row-hover-wash" onRowPress={() => undefined} />
  </UiProvider>
);
