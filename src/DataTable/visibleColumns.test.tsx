import { render, screen } from '@testing-library/react';
import React from 'react';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { AutoPagedDataTable } from './AutoPagedDataTable';
import { visibleColumns } from './visibleColumns';
import type { DataTableColumn } from './types';

const theme: UiTheme = {
  colors: { background: '#f4f6fb', surface: '#ffffff', surfaceElevated: '#ffffff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#0e5a7e' } },
  semantic: { error: { '500': '#b3261e' } },
};
const t: UiValue['t'] = (key) => key;
const wrap = (node: React.ReactElement): React.ReactElement => <UiProvider t={t} theme={theme}>{node}</UiProvider>;

interface Row { id: string; note: string }
const COLUMNS: ReadonlyArray<DataTableColumn<Row>> = [
  { key: 'id', header: 'Id', render: (r) => r.id },
  { key: 'note', header: 'Note', hideWhenEmpty: (r) => r.note === '', render: (r) => r.note },
];
const keysOf = (columns: ReadonlyArray<DataTableColumn<Row>>): string[] => columns.map((c) => c.key);

describe('visibleColumns', () => {
  it('with every row empty in an opt-in column, drops that column', () => {
    const rows: Row[] = [{ id: 'a', note: '' }, { id: 'b', note: '' }];

    const shown = visibleColumns(COLUMNS, rows);

    expect(keysOf(shown)).toEqual(['id']);
  });

  it('with one row filled, keeps the column', () => {
    const rows: Row[] = [{ id: 'a', note: '' }, { id: 'b', note: 'x' }];

    const shown = visibleColumns(COLUMNS, rows);

    expect(keysOf(shown)).toEqual(['id', 'note']);
  });

  it('with no rows, keeps every column', () => {
    const rows: Row[] = [];

    const shown = visibleColumns(COLUMNS, rows);

    expect(keysOf(shown)).toEqual(['id', 'note']);
  });
});

describe('DataTable hideWhenEmpty', () => {
  it('with an all-empty opt-in column, renders no header for it', () => {
    const rows: Row[] = [{ id: 'a', note: '' }];

    render(wrap(<AutoPagedDataTable columns={COLUMNS} keyExtractor={(r) => r.id} rowAction={{ none: 'static' }} rows={rows} stackBreakpoint={0} testID="t" />));

    expect({ id: screen.queryAllByText('Id').length, note: screen.queryAllByText('Note').length }).toEqual({ id: 1, note: 0 });
  });
});
