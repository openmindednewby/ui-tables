import { render, screen } from '@testing-library/react';

import { ChipSize } from '../ChipSize';
import { facetTestIds } from '../testIds';
import { TextButtonVariant } from '../TextButtonVariant';
import type { FilterChipBarLabels } from '../types';
import { ChipLookProvider } from './ChipLook';
import { FilterChipBar } from './FilterChipBar';

const PREFIX = 'list';
const ids = facetTestIds(PREFIX);
const FACETS = [
  { key: 'risk', label: 'Risk', options: [{ value: 'high', label: 'High' }] },
  { key: 'mon', label: 'Monitoring', options: [{ value: 'on', label: 'On' }] },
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

function renderBar(look?: { size?: ChipSize; addFilter?: TextButtonVariant }): void {
  const bar = <FilterChipBar facets={FACETS} labels={LABELS} onChange={jest.fn()} pinnedKeys={['risk']} testIDPrefix={PREFIX} values={{}} />;
  render(look === undefined ? bar : <ChipLookProvider look={look}>{bar}</ChipLookProvider>);
}

const rgbOf = (css: string): string => css.replace(/\s/g, '').replace(/^rgba?\(/, '').replace(/(,1(\.0+)?)?\)$/, '');

describe('TextButton DashedChip', () => {
  it('with the dashed add-filter look, draws the pill border in the control tone, not the label ink', () => {
    renderBar({ size: ChipSize.Compact, addFilter: TextButtonVariant.DashedChip });

    const pill = screen.getByTestId(`${ids.addFilter}-pill`).firstElementChild as HTMLElement;
    const label = screen.getByTestId(ids.addFilter).querySelector('div[dir="auto"]') as HTMLElement;

    expect(rgbOf(pill.style.borderTopColor)).not.toBe(rgbOf(label.style.color));
  });
});
