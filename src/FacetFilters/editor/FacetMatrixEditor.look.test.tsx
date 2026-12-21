import { render, screen } from '@testing-library/react';

import { FacetKind } from '../FacetKind';
import { MatrixLook } from '../MatrixLook';
import type { FilterChipBarLabels } from '../types';
import { FacetMatrixEditor } from './FacetMatrixEditor';

const PHONE = { width: 360, height: 640, scale: 1, fontScale: 1 };
const WIDE = { ...PHONE, width: 1280 };
let mockWindow = PHONE;

jest.mock('react-native', () => ({ ...jest.requireActual('react-native-web'), useWindowDimensions: () => mockWindow }));

const LABELS: FilterChipBarLabels = { addFilter: 'Add', addFilterHint: 'Adds', reset: 'Reset', resetHint: 'Resets', remove: (l) => l, removeHint: 'Removes', editHint: 'Edits', optionHint: 'Toggles', allSelected: 'All', countSelected: String };

function renderEditor(look?: MatrixLook): void {
  const matrix = { rows: [{ value: 'aml', label: 'AML' }], columns: [{ value: 'passed', label: 'Passed' }], look };
  render(<FacetMatrixEditor facet={{ key: 'check', label: 'Checks', kind: FacetKind.Matrix, options: [], matrix }} idOf={(part) => `m-${part ?? ''}`} labels={LABELS} onApply={jest.fn()} values={{}} />);
}

const rowDirection = (): string => getComputedStyle(screen.getByText('AML').parentElement as Element).flexDirection;
const actionHeights = (): string[] => ['m-apply', 'm-clear'].map((id) => getComputedStyle(screen.getByTestId(id)).minHeight);

describe('FacetMatrixEditor', () => {
  it('with the roomy look on a phone, keeps the label and its results on one line', () => {
    mockWindow = PHONE;
    renderEditor(MatrixLook.Roomy);

    const direction = rowDirection();

    expect(direction).toBe('row');
  });

  it('with no look on a phone, stacks the results under the label', () => {
    mockWindow = PHONE;
    renderEditor();

    const direction = rowDirection();

    expect(direction).toBe('column');
  });

  it('with the roomy look on a wide screen, draws Clear and Apply 44 px high', () => {
    mockWindow = WIDE;
    renderEditor(MatrixLook.Roomy);

    const heights = actionHeights();

    expect(heights).toEqual(['44px', '44px']);
  });

  it('with no look on a wide screen, keeps Clear and Apply 36 px high', () => {
    mockWindow = WIDE;
    renderEditor();

    const heights = actionHeights();

    expect(heights).toEqual(['36px', '36px']);
  });
});
