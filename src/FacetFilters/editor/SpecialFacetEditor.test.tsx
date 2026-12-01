import { fireEvent, render, screen } from '@testing-library/react';

import { FacetKind } from '../FacetKind';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { SpecialFacetEditor } from './SpecialFacetEditor';

const LABELS: FilterChipBarLabels = {
  addFilter: 'Add', addFilterHint: 'Adds', reset: 'Reset', resetHint: 'Resets', remove: () => 'Remove', removeHint: 'Removes',
  editHint: 'Edits', optionHint: 'Toggles', allSelected: 'All', countSelected: () => 'n', apply: 'Apply',
};
const MATRIX: FacetDefinition = {
  key: 'check', label: 'Check', kind: FacetKind.Matrix, options: [],
  matrix: { rows: [{ value: 'aml', label: 'AML' }, { value: 'liveness', label: 'Liveness' }], columns: [{ value: 'failed', label: 'Failed' }, { value: 'review', label: 'Review' }], modeKey: 'checkMode', modes: [{ value: 'any', label: 'Any' }, { value: 'all', label: 'All' }] },
};
const TEXT: FacetDefinition = { key: 'rid', label: 'Request id', kind: FacetKind.Text, options: [], validate: (v) => (v.length === 3 ? undefined : 'Bad id') };

describe('SpecialFacetEditor', () => {
  it('with two matrix cells and mode all picked, applies them together and closes', () => {
    const onChange = jest.fn();
    const onClose = jest.fn();
    render(<SpecialFacetEditor facet={MATRIX} labels={LABELS} onChange={onChange} onClose={onClose} testIDPrefix="t" values={{}} />);
    fireEvent.click(screen.getByTestId('t-check-cell-aml-failed'));
    fireEvent.click(screen.getByTestId('t-check-cell-liveness-review'));
    fireEvent.click(screen.getByTestId('t-check-mode-all'));

    fireEvent.click(screen.getByTestId('t-check-apply'));

    expect([onChange.mock.calls, onClose.mock.calls.length]).toEqual([[[{ check: ['aml.failed', 'liveness.review'], checkMode: ['all'] }]], 1]);
  });

  it('with an invalid text value, shows the error and does not apply', () => {
    const onChange = jest.fn();
    render(<SpecialFacetEditor facet={TEXT} labels={LABELS} onChange={onChange} onClose={jest.fn()} testIDPrefix="t" values={{}} />);

    fireEvent.change(screen.getByTestId('t-rid'), { target: { value: 'abcd' } });

    fireEvent.click(screen.getByTestId('t-rid-apply'));
    expect([screen.getByTestId('t-rid-error').textContent, onChange.mock.calls.length]).toEqual(['Bad id', 0]);
  });
});
