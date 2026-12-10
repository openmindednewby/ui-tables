import { fireEvent, render, screen } from '@testing-library/react';

import { FacetKind } from '../FacetKind';
import { facetOptionTestID } from '../constants';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { FacetPillEditor } from './FacetPillEditor';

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
  searchPlaceholder: 'Search countries',
};

interface Spies {
  onToggle: jest.Mock;
  onPickOnly: jest.Mock;
  onClear: jest.Mock;
  onDone: jest.Mock;
  onSet: jest.Mock;
}

function renderEditor(facet: FacetDefinition, selected: readonly string[]): Spies {
  const spies = { onToggle: jest.fn(), onPickOnly: jest.fn(), onClear: jest.fn(), onDone: jest.fn(), onSet: jest.fn() };
  render(<FacetPillEditor facet={facet} labels={LABELS} selected={selected} {...spies} />);
  return spies;
}

const MON: FacetDefinition = { key: 'mon', label: 'Monitoring', kind: FacetKind.Single, options: [{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }] };
const CC: FacetDefinition = { key: 'cc', label: 'Country', kind: FacetKind.Search, options: [{ value: 'CY', label: 'Cyprus (CY)' }, { value: 'GR', label: 'Greece (GR)' }] };
const VS: FacetDefinition = { key: 'vs', label: 'Verification', options: [{ value: 'review', label: 'Review', tone: '#000000' }] };

describe('FacetPillEditor', () => {
  it('with a multi facet, pressing a pill toggles its value', () => {
    const spies = renderEditor(VS, []);

    fireEvent.click(screen.getByTestId(facetOptionTestID('vs', 'review')));

    expect(spies.onToggle).toHaveBeenCalledWith('review');
  });

  it('with a single facet, pressing Any picks null', () => {
    const spies = renderEditor(MON, ['on']);

    fireEvent.click(screen.getByTestId('facet-chip-editor-any'));

    expect(spies.onPickOnly).toHaveBeenCalledWith(null);
  });

  it('with a single facet, pressing a value picks only that value', () => {
    const spies = renderEditor(MON, []);

    fireEvent.click(screen.getByTestId(facetOptionTestID('mon', 'off')));

    expect(spies.onPickOnly).toHaveBeenCalledWith('off');
  });

  it('with a search facet and a query, shows only matching pills', () => {
    renderEditor(CC, []);

    fireEvent.change(screen.getByTestId('facet-chip-editor-search'), { target: { value: 'gre' } });

    expect([screen.queryByTestId(facetOptionTestID('cc', 'CY')), screen.queryByTestId(facetOptionTestID('cc', 'GR'))].map((n) => n !== null)).toEqual([false, true]);
  });

  it('with Clear and Done labels, the header buttons call clear and done', () => {
    const spies = renderEditor(VS, ['review']);

    fireEvent.click(screen.getByTestId('facet-chip-editor-clear'));
    fireEvent.click(screen.getByTestId('facet-chip-editor-done'));

    expect([spies.onClear.mock.calls.length, spies.onDone.mock.calls.length]).toEqual([1, 1]);
  });
  it('with a multi facet, each pill exposes its checked state', () => {
    renderEditor(CC, ['GR']);

    const states = [facetOptionTestID('cc', 'CY'), facetOptionTestID('cc', 'GR')].map((id) => screen.getByTestId(id).getAttribute('aria-checked'));

    expect(states).toEqual(['false', 'true']);
  });

  it('with a single facet, each segment is a radio exposing its checked state', () => {
    renderEditor(MON, ['off']);

    const nodes = [screen.getByTestId('facet-chip-editor-any'), screen.getByTestId(facetOptionTestID('mon', 'off'))];

    expect(nodes.map((n) => [n.getAttribute('role'), n.getAttribute('aria-checked')])).toEqual([['radio', 'false'], ['radio', 'true']]);
  });
});
