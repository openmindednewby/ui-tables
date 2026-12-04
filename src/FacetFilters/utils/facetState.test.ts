import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { activeFacetKeys, facetSummary, isSameFacets, removeFacet, toggleFacetValue } from './facetState';

const STATUS: FacetDefinition = {
  key: 'vs',
  label: 'Status',
  options: [
    { value: 'review', label: 'Review' },
    { value: 'correction', label: 'Correction' },
    { value: 'approved', label: 'Approved' },
    { value: 'declined', label: 'Declined' },
  ],
};
const RISK: FacetDefinition = { key: 'risk', label: 'Risk', options: [{ value: 'high', label: 'High' }] };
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

describe('toggleFacetValue', () => {
  it('with an absent value, adds it', () => {
    const values = { vs: ['review'] };

    const result = toggleFacetValue(values, 'vs', 'correction');

    expect(result).toEqual({ vs: ['review', 'correction'] });
  });

  it('with the last value of a facet, removes the facet', () => {
    const values = { vs: ['review'], risk: ['high'] };

    const result = toggleFacetValue(values, 'vs', 'review');

    expect(result).toEqual({ risk: ['high'] });
  });
});

describe('removeFacet', () => {
  it('with an active facet, drops only that facet', () => {
    const values = { vs: ['review'], risk: ['high'] };

    const result = removeFacet(values, 'risk');

    expect(result).toEqual({ vs: ['review'] });
  });
});

describe('activeFacetKeys', () => {
  it('with values out of order, returns keys in definition order', () => {
    const values = { risk: ['high'], vs: ['review'] };

    const result = activeFacetKeys([STATUS, RISK], values);

    expect(result).toEqual(['vs', 'risk']);
  });
});

describe('isSameFacets', () => {
  it('with the same values in another order, returns true', () => {
    const a = { vs: ['review', 'correction'] };
    const b = { vs: ['correction', 'review'] };

    const result = isSameFacets(a, b);

    expect(result).toBe(true);
  });

  it('with an extra facet on one side, returns false', () => {
    const a = { vs: ['review'] };
    const b = { vs: ['review'], risk: ['high'] };

    const result = isSameFacets(a, b);

    expect(result).toBe(false);
  });
});

describe('facetSummary', () => {
  it('with two picked values, returns their labels', () => {
    const picked = ['correction', 'review'];

    const result = facetSummary(STATUS, picked, LABELS);

    expect(result).toBe('Review, Correction');
  });

  it('with three of four picked, returns the count', () => {
    const picked = ['review', 'correction', 'approved'];

    const result = facetSummary(STATUS, picked, LABELS);

    expect(result).toBe('3 selected');
  });

  it('with every one of several options picked, returns the all label', () => {
    const picked = STATUS.options.map((option) => option.value);

    const result = facetSummary(STATUS, picked, LABELS);

    expect(result).toBe('All');
  });

  it('with the only option picked, returns its label because it still filters', () => {
    const picked = ['high'];

    const result = facetSummary(RISK, picked, LABELS);

    expect(result).toBe('High');
  });

  it('with every option picked of a filter whose options leave rows out, returns the count', () => {
    const picked = STATUS.options.map((option) => option.value);

    const result = facetSummary({ ...STATUS, allStillFilters: true }, picked, LABELS);

    expect(result).toBe('4 selected');
  });

  it('with a saved value that is no longer an option, returns the value instead of nothing or all', () => {
    const picked = ['old'];

    const result = facetSummary(RISK, picked, LABELS);

    expect(result).toBe('old');
  });

  it('with nothing picked and no none label, returns the all label', () => {
    const picked: string[] = [];

    const result = facetSummary(STATUS, picked, LABELS);

    expect(result).toBe('All');
  });

  it('with nothing picked and a none label, returns the none label', () => {
    const labels: FilterChipBarLabels = { ...LABELS, noneSelected: 'Any' };

    const result = facetSummary(STATUS, [], labels);

    expect(result).toBe('Any');
  });
});

const CHECK: FacetDefinition = {
  key: 'check',
  label: 'Check',
  kind: 'matrix',
  options: [],
  matrix: {
    rows: [{ value: 'face', label: 'Face' }, { value: 'paper', label: 'Paper' }],
    columns: [{ value: 'ok', label: 'passed' }, { value: 'bad', label: 'failed' }],
  },
};

describe('facetSummary of a matrix filter', () => {
  it.each([
    ['one cell', ['face.bad'], 'Face failed'],
    ['two cells', ['paper.ok', 'face.bad'], 'Face failed, Paper passed'],
    ['three cells', ['face.ok', 'face.bad', 'paper.ok'], '3 selected'],
    ['every cell', ['face.ok', 'face.bad', 'paper.ok', 'paper.bad'], '4 selected'],
    ['a row that no longer exists', ['voice.bad'], 'voice failed'],
    ['a column that no longer exists', ['face.late'], 'Face late'],
    ['a value that is not a cell', ['old'], 'old'],
    ['a very long value that is not a cell', ['y'.repeat(80)], `${'y'.repeat(59)}…`],
    ['nothing', [], 'All'],
  ])('with %s picked, returns its text', (_name, picked, expected) => {
    const result = facetSummary(CHECK, picked, LABELS);

    expect(result).toBe(expected);
  });

  it('with a saved cell while the rows and columns are still empty, names the cell instead of all', () => {
    const loading: FacetDefinition = { ...CHECK, matrix: { rows: [], columns: [] } };

    const result = facetSummary(loading, ['face.bad'], LABELS);

    expect(result).toBe('face bad');
  });

  it('with one real cell and only a gone cell picked, names the gone cell instead of all', () => {
    const single: FacetDefinition = { ...CHECK, matrix: { rows: [{ value: 'face', label: 'Face' }], columns: [{ value: 'ok', label: 'passed' }] } };

    const result = facetSummary(single, ['face.bad'], LABELS);

    expect(result).toBe('Face bad');
  });
});
