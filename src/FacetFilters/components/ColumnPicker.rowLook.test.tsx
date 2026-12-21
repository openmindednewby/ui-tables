import { render, screen } from '@testing-library/react';

import { ColumnRowLook } from '../ColumnRowLook';
import { facetTestIds } from '../testIds';
import { ColumnPicker } from './ColumnPicker';

const ids = facetTestIds('list');
const LABELS = { title: 'Columns', toggleHint: 'Shows or hides this column', lockedHint: 'Always shown' };

function rowBox(rowLook?: ColumnRowLook): Record<string, string> {
  render(<ColumnPicker columns={[{ key: 'status', label: 'Status' }]} labels={LABELS} onChange={jest.fn()} rowLook={rowLook} testIDPrefix="list" visible={['status']} />);
  const row = getComputedStyle(screen.getByTestId(ids.columnToggle('status')));
  return { height: row.minHeight, padding: row.paddingLeft, radius: row.borderTopLeftRadius, gap: getComputedStyle(screen.getByTestId(ids.columnPicker)).gap };
}

describe('ColumnPicker', () => {
  it('with the roomy row look, joins 48 px rows with 12 px padding and 8 px corners', () => {
    const box = rowBox(ColumnRowLook.Roomy);

    expect(box).toEqual({ height: '48px', padding: '12px', radius: '8px', gap: '0px' });
  });

  it('with no row look, keeps the 44 px rows 4 px apart', () => {
    const box = rowBox();

    expect(box).toMatchObject({ height: '44px', padding: '8px', gap: '4px' });
  });

  it('with the plain roomy row look, keeps the 48 px row and draws no tick on a shown column', () => {
    render(<ColumnPicker columns={[{ key: 'status', label: 'Status' }]} labels={LABELS} onChange={jest.fn()} rowLook={ColumnRowLook.RoomyPlain} testIDPrefix="list" visible={['status']} />);

    const row = screen.getByTestId(ids.columnToggle('status'));

    expect({ height: getComputedStyle(row).minHeight, text: row.textContent, checked: row.getAttribute('aria-checked') }).toEqual({ height: '48px', text: 'Status', checked: 'true' });
  });
});
