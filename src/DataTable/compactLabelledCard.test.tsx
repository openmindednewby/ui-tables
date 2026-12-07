import { render, screen } from '@testing-library/react';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { CardLineLayout } from './CardLineLayout';
import { DataTable } from './DataTable';
import type { DataTableColumn } from './types';

const theme: UiTheme = {
  colors: { background: '#f4f6fb', surface: '#ffffff', surfaceElevated: '#ffffff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#1f6feb' } },
  semantic: { error: { '500': '#dc2626' } },
};
const t: UiValue['t'] = (key) => key;
const ALWAYS_STACKED = 100000;

interface Item {
  id: string;
  name: string;
  status: string;
}

const TITLE: DataTableColumn<Item> = { key: 'name', header: 'Name', render: (r) => r.name, summaryText: (r) => r.name };
const STATUS: DataTableColumn<Item> = { key: 'status', header: 'Status', render: (r) => r.status, summaryText: (r) => r.status };
const OPEN: DataTableColumn<Item> = { key: 'open', header: 'Record', cardAction: true, render: () => <button type="button">Open</button> };
const ROWS: readonly Item[] = [{ id: 'i1', name: 'Item one', status: 'Open' }];

function renderCard(layout: CardLineLayout, columns: ReadonlyArray<DataTableColumn<Item>> = [TITLE, STATUS, OPEN]): void {
  render(
    <UiProvider t={t} theme={theme}>
      <DataTable cardLineLayout={layout} columns={columns} keyExtractor={(r) => r.id} rowAction={{ none: 'test table' }} rows={ROWS} stackBreakpoint={ALWAYS_STACKED} testID="items" />
    </UiProvider>,
  );
}

describe('CardLineLayout.CompactLabelled', () => {
  it('with a summaryText title, prefixes the title with its column header', () => {
    renderCard(CardLineLayout.CompactLabelled);

    const title = screen.getByTestId('items-row-i1-name');

    expect(title.textContent).toBe('Name: Item one');
    expect(screen.getByTestId('items-row-i1-name-label').textContent).toBe('Name: ');
  });

  it('with a custom-cell title, keeps the column header beside the cell', () => {
    const custom: DataTableColumn<Item> = { key: 'name', header: 'Name', render: (r) => <span>{r.name}</span> };
    renderCard(CardLineLayout.CompactLabelled, [custom, STATUS]);

    const title = screen.getByTestId('items-row-i1-name');

    expect(title.textContent).toBe('Name: Item one');
  });

  it('with a cardAction column, prefixes the action cell with its column header', () => {
    renderCard(CardLineLayout.CompactLabelled);

    const action = screen.getByTestId('items-row-i1-open');

    expect(screen.getByTestId('items-row-i1-open-label').textContent).toBe('Record: ');
    expect(action.querySelector('button')?.textContent).toBe('Open');
  });

  it('with summary columns, keeps the same summary line as Compact', () => {
    renderCard(CardLineLayout.CompactLabelled);

    const summary = screen.getByTestId('items-row-i1-summary').textContent;

    expect(summary).toBe('Status: Open');
  });

  it('with the default Compact layout, renders no title or action labels', () => {
    renderCard(CardLineLayout.Compact);

    const labels = [screen.queryByTestId('items-row-i1-name-label'), screen.queryByTestId('items-row-i1-open-label')];

    expect(labels).toEqual([null, null]);
    expect(screen.getByTestId('items-row-i1-name').textContent).toBe('Item one');
  });
});
