import { fireEvent, render, screen } from '@testing-library/react';

import { facetTestIds } from '../testIds';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { AddFilterExtrasProvider } from './AddFilterExtras';
import { FilterChipBar } from './FilterChipBar';

const ids = facetTestIds('t');
const LABELS: FilterChipBarLabels = {
  addFilter: 'Add', addFilterHint: 'Adds', reset: 'Reset', resetHint: 'Resets', remove: () => 'Remove', removeHint: 'Removes',
  editHint: 'Edits', optionHint: 'Toggles', allSelected: 'All', countSelected: () => 'n',
};
const FACETS: FacetDefinition[] = [{ key: 'owner', label: 'Owner', options: [{ value: 'me', label: 'Me' }] }];

function barWith(onOpen?: () => void): React.ReactElement {
  return (
    <AddFilterExtrasProvider value={{ title: 'Quick views', quickViews: [], onQuickView: jest.fn(), onOpen }}>
      <FilterChipBar facets={FACETS} labels={LABELS} onChange={jest.fn()} testIDPrefix="t" values={{}} />
    </AddFilterExtrasProvider>
  );
}

const pressAddFilter = (): void => {
  fireEvent.click(screen.getByTestId(ids.addFilter));
};

describe('FilterChipBar onOpen', () => {
  it('with the Add filter menu still closed, does not call onOpen', () => {
    const onOpen = jest.fn();

    render(barWith(onOpen));

    expect(onOpen).not.toHaveBeenCalled();
  });

  it('with the menu opened and the bar drawn again, calls onOpen once', () => {
    const onOpen = jest.fn();
    const { rerender } = render(barWith(onOpen));

    pressAddFilter();

    rerender(barWith(onOpen));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it('with the menu opened, closed and opened again, calls onOpen once per opening', () => {
    const onOpen = jest.fn();
    render(barWith(onOpen));

    [1, 2, 3].forEach(pressAddFilter);

    expect(onOpen).toHaveBeenCalledTimes(2);
  });

  it('with no onOpen given, still opens the menu', () => {
    render(barWith());

    pressAddFilter();

    expect(screen.getByTestId(ids.addMenu)).toBeInTheDocument();
  });
});
