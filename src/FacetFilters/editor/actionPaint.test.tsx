import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';
import { fireEvent, render, screen } from '@testing-library/react';

import { ChipLookProvider } from '../components/ChipLook';
import { FacetKind } from '../FacetKind';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import type { ActionPaint } from './actionPaint';
import { actionFillOf } from './actionPaint';
import { EditorHeader } from './EditorHeader';
import { FacetMatrixEditor } from './FacetMatrixEditor';

const FILL = 'rgb(1, 2, 3)';
const HOVER = 'rgb(4, 5, 6)';
const PRESSED = 'rgb(7, 8, 9)';
const PAINT: ActionPaint = { fill: FILL, hover: HOVER, pressed: PRESSED, ink: 'rgb(250, 251, 252)' };
const LABELS: FilterChipBarLabels = {
  addFilter: 'Add', addFilterHint: 'Adds', reset: 'Reset', resetHint: 'Resets', remove: (l) => l, removeHint: 'Removes', editHint: 'Edits', optionHint: 'Toggles', allSelected: 'All', countSelected: String, any: 'Any', apply: 'Apply', clear: 'Clear',
};
const CHECK: FacetDefinition = { key: 'check', label: 'Checks', kind: FacetKind.Matrix, options: [], matrix: { rows: [{ value: 'aml', label: 'AML' }], columns: [{ value: 'passed', label: 'Pass' }] } };

const matrix = <FacetMatrixEditor facet={CHECK} idOf={(part) => part ?? 'root'} labels={LABELS} values={{}} onApply={jest.fn()} />;
const header = <EditorHeader done={{ label: 'Done', hint: 'Closes', onPress: jest.fn(), testID: 'done' }} title="Country" />;
const PALE: UiTheme = {
  colors: { background: '#ffffff', surface: '#ffffff', surfaceElevated: '#ffffff', text: '#111111', textSecondary: '#666666', border: '#dddddd' },
  palette: { primary: { '500': '#99ccff', '700': '#99ccff' } },
  semantic: { error: { '500': '#ae2012' } },
};
const BUTTONS = [['Apply', 'apply', matrix], ['Done', 'done', header]] as const;

const fillOf = (testID: string): string => getComputedStyle(screen.getByTestId(testID)).backgroundColor;

describe('actionFillOf', () => {
  it.each([
    [{}, FILL],
    [{ hovered: true }, HOVER],
    [{ hovered: true, pressed: true }, PRESSED],
  ])('in the state %j, takes the fill given for it', (state, expected) => {
    const fill = actionFillOf(PAINT, state);

    expect(fill).toBe(expected);
  });

  it('with only a fill, keeps it when hovered and pressed', () => {
    const fill = actionFillOf({ fill: FILL }, { hovered: true, pressed: true });

    expect(fill).toBe(FILL);
  });
});

describe('editor action paint', () => {
  it.each(BUTTONS)('with an action look, fills %s with it, its ink on the words and its hover under the pointer', (label, testID, editor) => {
    render(<ChipLookProvider look={{ action: PAINT }}>{editor}</ChipLookProvider>);
    const atRest = fillOf(testID);

    fireEvent.mouseEnter(screen.getByTestId(testID));

    expect([atRest, getComputedStyle(screen.getByText(label)).color, fillOf(testID)]).toEqual([FILL, PAINT.ink, HOVER]);
  });

  it.each(BUTTONS)('without an action look, keeps the strong brand step on %s, hovered or not', (_label, testID, editor) => {
    render(<><span data-testid="plain" />{editor}</>);
    const atRest = fillOf(testID);

    fireEvent.mouseEnter(screen.getByTestId(testID));

    expect(atRest).not.toBe('');
    expect(fillOf(testID)).toBe(atRest);
  });

  it('without an action look and with a pale brand step, keeps the surface colour on the Apply words', () => {
    render(<UiProvider t={(key) => key} theme={PALE}>{matrix}</UiProvider>);

    const { color } = getComputedStyle(screen.getByText('Apply'));

    expect(color).toBe('rgb(255, 255, 255)');
  });
});
