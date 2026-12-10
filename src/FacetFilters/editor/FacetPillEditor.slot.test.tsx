import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import { FacetKind } from '../FacetKind';
import type { FacetDefinition, FacetEditorSlot, FilterChipBarLabels } from '../types';
import { FacetPillEditor } from './FacetPillEditor';

const LABELS = { optionHint: 'Toggles', clear: 'Clear', done: 'Done', searchPlaceholder: 'Search' } as FilterChipBarLabels;

const SlotBody = ({ slot }: { slot: FacetEditorSlot }): React.ReactElement => (
  <button data-testid={slot.optionTestID('GR')} type="button" onClick={() => slot.onChange([...slot.selected, 'GR'])}>{slot.searchTestID}</button>
);

const CC: FacetDefinition = { key: 'cc', label: 'Country', kind: FacetKind.Search, options: [{ value: 'GR', label: 'Greece' }], renderEditor: (slot) => <SlotBody slot={slot} /> };

describe('FacetPillEditor renderEditor', () => {
  it('with a facet editor slot, draws it with the built-in ids and passes the picked values to onSet', () => {
    const onSet = jest.fn();
    render(<FacetPillEditor facet={CC} labels={LABELS} selected={['CY']} testIDPrefix="p" onClear={jest.fn()} onDone={jest.fn()} onPickOnly={jest.fn()} onSet={onSet} onToggle={jest.fn()} />);

    fireEvent.click(screen.getByTestId('p-filter-option-GR'));

    expect([onSet.mock.calls[0]?.[0], screen.getByTestId('p-filter-option-GR').textContent, screen.queryByTestId('p-filter-editor-clear') !== null]).toEqual([['CY', 'GR'], 'p-filter-editor-search', true]);
  });
});
