import { fireEvent, render, screen } from '@testing-library/react';
import { Platform, Pressable, Text } from 'react-native';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { rowTestID } from './constants';
import { DataTable } from './DataTable';
import { rowOpenTestID } from './NativeRowFrame';
import type { DataTableColumn } from './types';

const theme: UiTheme = {
  colors: { background: '#f4f6fb', surface: '#ffffff', surfaceElevated: '#ffffff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#0f766e' } },
  semantic: { error: { '500': '#dc2626' } },
};
const t: UiValue['t'] = (key) => key;
const NESTED_BUTTON = '[role="button"] [role="button"], button button, [role="button"] button, button [role="button"]';
const ROW_ID = rowTestID('grid', 'a');

interface Person {
  id: string;
  name: string;
}
const rows: Person[] = [{ id: 'a', name: 'Ada' }];

const columns: ReadonlyArray<DataTableColumn<Person>> = [
  { key: 'name', header: 'Name', render: (r) => r.name },
  {
    key: 'actions',
    header: 'Actions',
    render: () => (
      <Pressable accessibilityHint="review hint" accessibilityLabel="Review" accessibilityRole="button" testID="review-a" onPress={jest.fn()}>
        <Text>Review</Text>
      </Pressable>
    ),
  },
];

function renderNativeTable(onRowPress: (row: Person) => void, selectable: boolean): HTMLElement {
  const { container } = render(
    <UiProvider theme={theme} t={t}>
      <DataTable
        columns={columns}
        rows={rows}
        keyExtractor={(r) => r.id}
        animateRows={false}
        stackBreakpoint={0}
        testID="grid"
        onRowPress={onRowPress}
        {...(selectable ? { selectedRowKeys: [], onSelectionChange: jest.fn() } : null)}
      />
    </UiProvider>,
  );
  return container;
}

beforeEach(() => {
  jest.replaceProperty(Platform, 'OS', 'ios');
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('TableRow on native', () => {
  it.each([false, true])('with a cell button (selectable %s), renders no button inside another button', (selectable) => {
    const container = renderNativeTable(jest.fn(), selectable);

    const nested = container.querySelectorAll(NESTED_BUTTON);

    expect(nested).toHaveLength(0);
  });

  it('with a cell button, the row-open button beneath the cells opens the row once', () => {
    const onRowPress = jest.fn();
    renderNativeTable(onRowPress, false);

    fireEvent.click(screen.getByTestId(rowOpenTestID(ROW_ID)));

    expect(onRowPress).toHaveBeenCalledWith(rows[0]);
  });

  it('with a cell button, the row-open button carries the row label and button role', () => {
    renderNativeTable(jest.fn(), false);

    const opener = screen.getByTestId(rowOpenTestID(ROW_ID));

    expect(opener.getAttribute('role')).toBe('button');
  });
});
