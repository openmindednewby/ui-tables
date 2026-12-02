import { render } from '@testing-library/react';

import { AddFilterPosition } from '../AddFilterPosition';
import { FACET_TEST_IDS, facetChipTestID } from '../constants';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { ChipLookProvider } from './ChipLook';
import { FilterChipBar } from './FilterChipBar';

const FACETS: FacetDefinition[] = [
  { key: 'risk', label: 'Risk', options: [{ value: 'high', label: 'High' }] },
  { key: 'band', label: 'Band', options: [{ value: 'a', label: 'A' }] },
];
const LABELS: FilterChipBarLabels = {
  addFilter: 'Add filter',
  addFilterHint: 'Adds a filter',
  reset: 'Reset',
  resetHint: 'Resets filters',
  remove: (l) => `Remove ${l}`,
  removeHint: 'Removes this filter',
  editHint: 'Edits this filter',
  optionHint: 'Toggles this value',
  allSelected: 'All',
  countSelected: (n) => `${String(n)} selected`,
};
const VALUES = { risk: ['high'] };

const orderOf = (): string[] =>
  Array.from(document.querySelectorAll('[data-testid]'))
    .map((el) => el.getAttribute('data-testid') ?? '')
    .filter((id) => id === FACET_TEST_IDS.addFilter || id === facetChipTestID('risk'));

describe('FilterChipBar addFilterPosition', () => {
  it('with no position, puts Add filter after the chips', () => {
    const values = VALUES;

    render(<FilterChipBar facets={FACETS} labels={LABELS} onChange={jest.fn()} values={values} />);

    expect(orderOf()).toEqual([facetChipTestID('risk'), FACET_TEST_IDS.addFilter]);
  });

  it('with the Start position, puts Add filter before the chips', () => {
    const look = { addFilterPosition: AddFilterPosition.Start };

    render(<ChipLookProvider look={look}><FilterChipBar facets={FACETS} labels={LABELS} onChange={jest.fn()} values={VALUES} /></ChipLookProvider>);

    expect(orderOf()).toEqual([FACET_TEST_IDS.addFilter, facetChipTestID('risk')]);
  });
});

describe('FilterChipBar addFilterPosition with leading', () => {
  it('with the Start position and a leading node, puts Add filter first in the row', () => {
    const look = { addFilterPosition: AddFilterPosition.Start };

    render(<ChipLookProvider look={look}><FilterChipBar facets={FACETS} labels={LABELS} leading={<span data-testid="lead" />} onChange={jest.fn()} values={VALUES} /></ChipLookProvider>);

    expect(Array.from(document.querySelectorAll('[data-testid]')).map((el) => el.getAttribute('data-testid')).filter((id) => id === 'lead' || id === FACET_TEST_IDS.addFilter)).toEqual([FACET_TEST_IDS.addFilter, 'lead']);
  });
});
