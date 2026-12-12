import { render, screen } from '@testing-library/react';

import { FacetKind } from '../FacetKind';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { FacetMatrixEditor } from './FacetMatrixEditor';

const DESKTOP_WIDTH = 1280;
const PHONE_WIDTH = 360;
let windowWidth = DESKTOP_WIDTH;

jest.mock('react-native', () => ({ ...jest.requireActual('react-native-web'), useWindowDimensions: () => ({ width: windowWidth, height: 800, scale: 1, fontScale: 1 }) }));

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
  clear: 'Clear',
};

const CHECK: FacetDefinition = {
  key: 'check',
  label: 'Checks',
  kind: FacetKind.Matrix,
  options: [],
  matrix: { rows: [{ value: 'aml', label: 'AML screening' }], columns: [{ value: 'passed', label: 'Pass' }, { value: 'failed', label: 'Fail' }] },
};

function actionBoxes(width: number): Record<string, { height: string; minHeight: string }> {
  windowWidth = width;
  render(<FacetMatrixEditor facet={CHECK} idOf={(part) => `m-${part ?? ''}`} labels={LABELS} values={{}} onApply={jest.fn()} />);
  const box = (id: string): { height: string; minHeight: string } => {
    const style = getComputedStyle(screen.getByTestId(id));
    return { height: style.height, minHeight: style.minHeight };
  };
  return { apply: box('m-apply'), clear: box('m-clear') };
}

describe('FacetMatrixEditor actions', () => {
  it('on a desktop window, draws Apply and Clear at the 36 px filter action height', () => {
    const width = DESKTOP_WIDTH;

    const boxes = actionBoxes(width);

    expect(boxes).toEqual({ apply: { height: '36px', minHeight: '36px' }, clear: { height: '36px', minHeight: '36px' } });
  });

  it('on a 360 px window, keeps Apply and Clear at the 44 px touch floor', () => {
    const width = PHONE_WIDTH;

    const boxes = actionBoxes(width);

    expect(boxes).toEqual({ apply: { height: '', minHeight: '44px' }, clear: { height: '', minHeight: '44px' } });
  });
});
