import { render, screen } from '@testing-library/react';

import { FacetKind } from '../FacetKind';
import type { FacetDefinition, FacetMatrix, FilterChipBarLabels } from '../types';
import { FacetMatrixEditor, shownColumns } from './FacetMatrixEditor';

jest.mock('react-native', () => ({ ...jest.requireActual('react-native-web'), useWindowDimensions: () => ({ width: 360, height: 640, scale: 1, fontScale: 1 }) }));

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
  any: 'Any',
  apply: 'Apply',
};

const MATRIX: FacetMatrix = {
  rows: [{ value: 'aml', label: 'AML screening' }],
  columns: [{ value: 'passed', label: 'Pass' }, { value: 'review', label: 'Review' }, { value: 'failed', label: 'Fail' }],
  compactColumns: ['passed', 'failed'],
  compactHint: 'Review is set on a computer',
};

const CHECK: FacetDefinition = { key: 'check', label: 'Checks', kind: FacetKind.Matrix, options: [], matrix: MATRIX };

describe('shownColumns', () => {
  it('with a compact window and kept columns, returns only the kept columns', () => {
    const values = shownColumns(MATRIX, true).map((column) => column.value);

    expect(values).toEqual(['passed', 'failed']);
  });

  it('with a wide window, returns every column', () => {
    const values = shownColumns(MATRIX, false).map((column) => column.value);

    expect(values).toEqual(['passed', 'review', 'failed']);
  });

  it('with a compact window and no kept columns, returns every column', () => {
    const values = shownColumns({ ...MATRIX, compactColumns: undefined }, true).map((column) => column.value);

    expect(values).toEqual(['passed', 'review', 'failed']);
  });
});

describe('FacetMatrixEditor', () => {
  it('on a 360 px window, draws Any plus the kept columns and the compact hint', () => {
    render(<FacetMatrixEditor facet={CHECK} idOf={(part) => `m-${part ?? ''}`} labels={LABELS} values={{ check: ['aml.review'] }} onApply={jest.fn()} />);

    const shown = ['any', 'passed', 'review', 'failed'].map((c) => screen.queryByTestId(`m-cell-aml-${c}`) !== null);

    expect({ shown, hint: screen.getByTestId('m-compact-hint').textContent }).toEqual({ shown: [true, true, false, true], hint: 'Review is set on a computer' });
  });
});
