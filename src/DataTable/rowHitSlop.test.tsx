import { fireEvent, render, screen } from '@testing-library/react';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { rowTestID } from './constants';
import { DataTable } from './DataTable';
import { rowHitTestID } from './RowHitArea';
import type { DataTableColumn } from './types';

const theme: UiTheme = {
  colors: { background: '#f4f6fb', surface: '#ffffff', surfaceElevated: '#ffffff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#1a7f5a' } },
  semantic: { error: { '500': '#dc2626' } },
};
const t: UiValue['t'] = (key) => key;
const SLOP = 5;

interface Coin {
  id: string;
  name: string;
}
const columns: ReadonlyArray<DataTableColumn<Coin>> = [{ key: 'name', header: 'Name', render: (r) => r.name }];
const rows: Coin[] = [{ id: 'a', name: 'Ada' }];

function renderTable(extra: { rowHitSlop?: number; onRowPress?: (row: Coin) => void }): void {
  render(
    <UiProvider t={t} theme={theme}>
      <DataTable columns={columns} keyExtractor={(r) => r.id} rowAction={{ none: 'test table' }} rows={rows} stackBreakpoint={0} testID="grid" {...extra} />
    </UiProvider>,
  );
}

function hitBox(): { top: string; bottom: string } {
  const style = window.getComputedStyle(screen.getByTestId(rowHitTestID(rowTestID('grid', 'a'))));
  return { top: style.top, bottom: style.bottom };
}

describe('DataTable rowHitSlop', () => {
  it('with a row hit slop, extends the tap area above and below the drawn row', () => {
    renderTable({ rowHitSlop: SLOP, onRowPress: jest.fn() });

    const box = hitBox();

    expect(box).toEqual({ top: `-${SLOP}px`, bottom: `-${SLOP}px` });
  });

  it('with a press on the extended tap area, opens the row', () => {
    const onRowPress = jest.fn();
    renderTable({ rowHitSlop: SLOP, onRowPress });

    fireEvent.click(screen.getByTestId(rowHitTestID(rowTestID('grid', 'a'))));

    expect(onRowPress).toHaveBeenCalledWith(rows[0]);
  });

  it('without a row hit slop, adds no tap area node', () => {
    renderTable({ onRowPress: jest.fn() });

    const node = screen.queryByTestId(rowHitTestID(rowTestID('grid', 'a')));

    expect(node).toBeNull();
  });
});
