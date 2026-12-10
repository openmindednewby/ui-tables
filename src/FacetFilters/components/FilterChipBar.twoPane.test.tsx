import { fireEvent, render, screen } from '@testing-library/react';

import { AddFilterMenuLook } from '../AddFilterMenuLook';
import { facetTestIds } from '../testIds';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { ChipLookProvider } from './ChipLook';
import { FilterChipBar } from './FilterChipBar';

const ids = facetTestIds('t');
const LABELS: FilterChipBarLabels = { addFilter: 'Add filter', addFilterHint: 'Adds', reset: 'Reset', resetHint: 'Resets', remove: () => 'Remove', removeHint: 'Removes', editHint: 'Edits', optionHint: 'Toggles', allSelected: 'All', countSelected: () => 'n' };
const FACETS: FacetDefinition[] = [{ key: 'risk', label: 'Risk', options: [], group: { key: 'case', label: 'Case' } }];

describe('FilterChipBar', () => {
  it('with the two-pane Add filter look, opens the panes in a popover', () => {
    render(
      <ChipLookProvider look={{ addMenu: AddFilterMenuLook.TwoPane }}>
        <FilterChipBar facets={FACETS} labels={LABELS} onChange={jest.fn()} testIDPrefix="t" values={{}} />
      </ChipLookProvider>,
    );

    fireEvent.click(screen.getByTestId(ids.addFilter));

    expect([screen.getByTestId(`${ids.addMenu}-popover`) !== null, screen.getByTestId(`${ids.addMenu}-tab-case`) !== null]).toEqual([true, true]);
  });
});
