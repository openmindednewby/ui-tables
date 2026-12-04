import { render, screen } from '@testing-library/react';

import { facetTestIds } from '../testIds';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { FilterChipBar } from './FilterChipBar';

const LABELS: FilterChipBarLabels = {
  addFilter: 'Add', addFilterHint: 'Adds', reset: 'Reset', resetHint: 'Resets', remove: () => 'Remove', removeHint: 'Removes',
  editHint: 'Edits', optionHint: 'Toggles', allSelected: 'All', countSelected: () => 'n',
};
const CHECK: FacetDefinition = {
  key: 'check', label: 'Check', kind: 'matrix', options: [],
  matrix: { rows: [{ value: 'face', label: 'Face' }], columns: [{ value: 'ok', label: 'passed' }, { value: 'bad', label: 'failed' }] },
};

describe('FilterChipBar with an active matrix filter', () => {
  it('with one cell picked, shows and announces the same row and column text', () => {
    render(<FilterChipBar facets={[CHECK]} labels={LABELS} onChange={jest.fn()} testIDPrefix="t" values={{ check: ['face.bad'] }} />);

    const chip = screen.getByTestId(facetTestIds('t').chip('check'));

    expect([chip.textContent, chip.getAttribute('aria-label')]).toEqual(['Check: Face failed', 'Check: Face failed']);
  });
});
