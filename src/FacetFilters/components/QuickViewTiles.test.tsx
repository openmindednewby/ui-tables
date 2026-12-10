import { fireEvent, render, screen } from '@testing-library/react';

import { ChipBarLayout } from '../ChipBarLayout';
import { facetTestIds } from '../testIds';
import { QuickViewTiles } from './QuickViewTiles';

const ids = facetTestIds('t');
const VIEWS = [
  { key: 'waiting', label: 'Waiting', hint: 'Shows waiting', count: 200, countLabel: '200+' },
  { key: 'open', label: 'Open case', hint: 'Shows open', count: 12 },
];

describe('QuickViewTiles', () => {
  it('with a tile pressed, applies its quick view by key', () => {
    const onQuickView = jest.fn();
    render(<QuickViewTiles onQuickView={onQuickView} quickViews={VIEWS} testIDPrefix="t" />);

    fireEvent.click(screen.getByTestId(`${ids.quickView('open')}-tile`));

    expect(onQuickView.mock.calls).toEqual([['open']]);
  });

  it('with a count label, shows it on the line under the label, else the count', () => {
    render(<QuickViewTiles onQuickView={jest.fn()} quickViews={VIEWS} testIDPrefix="t" />);

    const lines = [screen.getByTestId(`${ids.quickView('waiting')}-count`).textContent, screen.getByTestId(`${ids.quickView('open')}-count`).textContent];

    expect(lines).toEqual(['200+', '12']);
  });

  it('with any tile, draws an 8 px radius box at least 124 px wide', () => {
    render(<QuickViewTiles onQuickView={jest.fn()} quickViews={VIEWS} testIDPrefix="t" />);

    const tile = screen.getByTestId(`${ids.quickView('open')}-tile`);

    expect(tile).toHaveStyle({ borderTopLeftRadius: '8px', minWidth: '124px' });
  });

  it('with one view selected, marks only that tile selected', () => {
    const views = [{ ...VIEWS[0], selected: true }, VIEWS[1]];
    render(<QuickViewTiles onQuickView={jest.fn()} quickViews={views} testIDPrefix="t" />);

    const marks = ['waiting', 'open'].map((key) => screen.getByTestId(`${ids.quickView(key)}-tile`).getAttribute('data-selected'));

    expect(marks).toEqual(['true', 'false']);
  });

  it('with layout Scroll, keeps every tile in one sideways-scrolling row', () => {
    render(<QuickViewTiles layout={ChipBarLayout.Scroll} onQuickView={jest.fn()} quickViews={VIEWS} testIDPrefix="t" />);

    const row = screen.getByTestId(`${ids.quickView('row')}-scroll`);

    expect(row.querySelectorAll('[data-testid$="-tile"]').length).toBe(VIEWS.length);
  });
});
