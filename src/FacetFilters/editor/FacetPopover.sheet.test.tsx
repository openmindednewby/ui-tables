import { render, screen } from '@testing-library/react';

import { FacetKind } from '../FacetKind';
import { facetTestIds } from '../testIds';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { OpenFacetEditor } from './OpenFacetEditor';

const PHONE = { width: 360, height: 640, scale: 1, fontScale: 1 };
const PHONE_WITH_KEYBOARD_HEIGHT = 340;
const WIDE = 1280;
let mockWindow = PHONE;

jest.mock('react-native', () => ({ ...jest.requireActual('react-native-web'), useWindowDimensions: () => mockWindow }));

const LABELS: FilterChipBarLabels = {
  addFilter: 'Add', addFilterHint: 'Adds', reset: 'Reset', resetHint: 'Resets', remove: () => 'Remove', removeHint: 'Removes',
  editHint: 'Edits', optionHint: 'Toggles', allSelected: 'All', countSelected: () => 'n', apply: 'Apply', clear: 'Clear', done: 'Done', searchPlaceholder: 'Search',
};
const ids = facetTestIds('t');
const SHEET = `${ids.editor}-popover`;
const OPTIONS = `${ids.editor}-options`;
const SEARCH = `${ids.editor}-search`;
const DONE = `${ids.editor}-done`;

const listOf = (count: number): FacetDefinition => ({ key: 'place', label: 'Place', kind: FacetKind.Search, options: Array.from({ length: count }, (_, i) => ({ value: `p${String(i)}`, label: `Place ${String(i)}` })) });
const MATRIX: FacetDefinition = {
  key: 'step', label: 'Step', kind: FacetKind.Matrix, options: [],
  matrix: { rows: [{ value: 'a', label: 'A' }], columns: [{ value: 'ok', label: 'Ok' }] },
};

function openEditor(facet: FacetDefinition): void {
  render(<OpenFacetEditor anchor={{ left: 0, top: 0 }} facet={facet} labels={LABELS} onChange={jest.fn()} onClose={jest.fn()} testIDPrefix="t" values={{}} />);
}

describe('FacetPopover on a phone', () => {
  beforeEach(() => {
    mockWindow = PHONE;
  });

  it.each([250, 3])('at 360x640 with %i options, scrolls every option and keeps title, search and Done outside the scroll', (count) => {
    openEditor(listOf(count));

    const scroll = screen.getByTestId(OPTIONS);

    expect(scroll.querySelectorAll('[role="checkbox"]')).toHaveLength(count);
    expect([screen.getByRole('heading', { name: 'Place' }), screen.getByTestId(SEARCH), screen.getByTestId(DONE)].map((el) => scroll.contains(el))).toEqual([false, false, false]);
  });

  it('with the keyboard taking part of the screen, caps the sheet area to the height left', () => {
    mockWindow = { ...PHONE, height: PHONE_WITH_KEYBOARD_HEIGHT };

    openEditor(listOf(250));

    expect(screen.getByTestId(`${SHEET}-area`)).toHaveStyle({ maxHeight: `${String(PHONE_WITH_KEYBOARD_HEIGHT)}px` });
  });

  it('with the sheet open, reads the title, Done, the search box and then the options', () => {
    openEditor(listOf(3));

    const order = [screen.getByRole('heading', { name: 'Place' }), screen.getByTestId(DONE), screen.getByTestId(SEARCH), screen.getByTestId(ids.option('place', 'p0'))];

    expect(order.slice(1).map((el, i) => order[i].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)).toEqual(Array(3).fill(Node.DOCUMENT_POSITION_FOLLOWING));
  });

  it('with a matrix filter, scrolls its rows and keeps Apply outside the scroll', () => {
    openEditor(MATRIX);

    const scroll = screen.getByTestId('t-step-options');

    expect([scroll.contains(screen.getByTestId('t-step-cell-a-ok')), scroll.contains(screen.getByTestId('t-step-apply'))]).toEqual([true, false]);
  });

  it('at 360x640 with a matrix filter, makes its rows the scroll and lets the editor shrink so Apply stays in view', () => {
    openEditor(MATRIX);

    const sizing = [getComputedStyle(screen.getByTestId('t-step-options')).overflowY, getComputedStyle(screen.getByTestId('t-step-editor')).flexShrink];

    expect(sizing).toEqual(['auto', '1']);
  });

  it('on a wide window, adds no second scroll inside the popover', () => {
    mockWindow = { ...PHONE, width: WIDE };

    openEditor(listOf(3));

    expect([screen.queryByTestId(OPTIONS), screen.queryByTestId(`${SHEET}-scroll`) !== null]).toEqual([null, true]);
  });
});
