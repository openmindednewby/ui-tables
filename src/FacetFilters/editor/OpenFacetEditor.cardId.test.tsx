import { render, screen } from '@testing-library/react';

import { FacetKind } from '../FacetKind';
import { facetTestIds } from '../testIds';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { OpenFacetEditor } from './OpenFacetEditor';

const PHONE = { width: 360, height: 640, scale: 1, fontScale: 1 };
const DESKTOP = { width: 1280, height: 800, scale: 1, fontScale: 1 };
let mockWindow = PHONE;

jest.mock('react-native', () => ({ ...jest.requireActual('react-native-web'), useWindowDimensions: () => mockWindow }));

const LABELS: FilterChipBarLabels = {
  addFilter: 'Add', addFilterHint: 'Adds', reset: 'Reset', resetHint: 'Resets', remove: () => 'Remove', removeHint: 'Removes',
  editHint: 'Edits', optionHint: 'Toggles', allSelected: 'All', countSelected: () => 'n', apply: 'Apply', clear: 'Clear', done: 'Done',
};
const ids = facetTestIds('t');
const CARD = `${ids.editor}-popover`;
const FACET: FacetDefinition = { key: 'status', label: 'Status', kind: FacetKind.Multi, options: [{ value: 'open', label: 'Open' }] };

describe('OpenFacetEditor', () => {
  it.each([
    ['a phone', PHONE],
    ['a desktop', DESKTOP],
  ])('on %s, gives the card its own id holding the one editor body id', (_name, size) => {
    mockWindow = size;

    render(<OpenFacetEditor anchor={{ left: 0, top: 0 }} facet={FACET} labels={LABELS} onChange={jest.fn()} onClose={jest.fn()} testIDPrefix="t" values={{}} />);

    const card = screen.getByTestId(CARD);
    expect(screen.getAllByTestId(ids.editor)).toHaveLength(1);
    expect(card).not.toBe(screen.getByTestId(ids.editor));
    expect(card.contains(screen.getByTestId(ids.editor))).toBe(true);
  });
});
