import { fireEvent, render, screen } from '@testing-library/react';

import { FacetKind } from '../FacetKind';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { FacetMatrixEditor } from './FacetMatrixEditor';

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
  clear: 'Clear',
  done: 'Done',
  any: 'Any',
  apply: 'Apply',
};

const CHECK: FacetDefinition = {
  key: 'check',
  label: 'Checks',
  kind: FacetKind.Matrix,
  options: [],
  matrix: {
    rows: [{ value: 'aml', label: 'AML screening' }, { value: 'face', label: 'Face match' }],
    columns: [{ value: 'passed', label: 'Passed' }, { value: 'failed', label: 'Failed' }],
    modeKey: 'checkMode',
    modes: [{ value: 'any', label: 'Match any' }, { value: 'all', label: 'Match all' }],
  },
};

const id = (part?: string): string => `m-${part ?? ''}`;

function renderEditor(values: Record<string, readonly string[]>): jest.Mock {
  const onApply = jest.fn();
  render(<FacetMatrixEditor facet={CHECK} idOf={id} labels={LABELS} onApply={onApply} values={values} />);
  return onApply;
}

describe('FacetMatrixEditor', () => {
  it('with a row cell picked and Any pressed on that row, applies without that row', () => {
    const onApply = renderEditor({ check: ['aml.failed', 'face.passed'], checkMode: ['any'] });
    fireEvent.click(screen.getByTestId('m-cell-aml-any'));

    fireEvent.click(screen.getByTestId('m-apply'));

    expect(onApply).toHaveBeenCalledWith({ check: ['face.passed'], checkMode: ['any'] });
  });

  it('with cells picked and Clear pressed, applies nothing picked', () => {
    const onApply = renderEditor({ check: ['aml.failed'], checkMode: ['all'] });
    fireEvent.click(screen.getByTestId('m-clear'));

    fireEvent.click(screen.getByTestId('m-apply'));

    expect(onApply).toHaveBeenCalledWith({});
  });

  it('with no cell picked in a row, marks that row Any as checked', () => {
    renderEditor({ check: ['face.passed'] });

    const any = screen.getByTestId('m-cell-aml-any');

    expect(any.getAttribute('aria-checked')).toBe('true');
  });
});
