import React from 'react';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { DataTable } from '../DataTable/DataTable';
import { PagedTableLayout } from '../DataTable/PagedTableLayout';
import { Pager } from '../DataTable/Pager';
import type { DataTableColumn } from '../DataTable/types';

interface ShowcaseRow { id: string; status: string }

const COLUMNS: DataTableColumn<ShowcaseRow>[] = [
  { key: 'name', header: 'showcase.tableThemeLook.name', render: (r) => r.id, weight: 2 },
  { key: 'status', header: 'showcase.tableThemeLook.status', render: (r) => r.status },
];
const ROWS: ShowcaseRow[] = [
  { id: 'showcase.tableThemeLook.rowA', status: 'showcase.tableThemeLook.statusA' },
  { id: 'showcase.tableThemeLook.rowB', status: 'showcase.tableThemeLook.statusB' },
];
const PAGE_SIZE = 25;
const TOTAL = 100;
const LOOK: Pick<UiTheme, 'radii' | 'typography'> = { radii: { card: 18, control: 99, panel: 16 }, typography: { textFont: 'Georgia, serif' } };
const noop = (): void => undefined;

export interface TableThemeLookShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: a table and its pager that take round corners and the text font from the theme. */
export const TableThemeLookShowcase = ({ theme }: TableThemeLookShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={{ ...theme, ...LOOK }}>
    <PagedTableLayout
      pager={<Pager page={2} pageSize={PAGE_SIZE} total={TOTAL} onPageChange={noop} onPageSizeChange={noop} />}
      table={<DataTable columns={COLUMNS} keyExtractor={(r) => r.id} rowAction={{ none: 'showcase' }} rows={ROWS} testID="table-theme-look" />}
    />
  </UiProvider>
);
