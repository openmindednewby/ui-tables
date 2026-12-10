import { fireEvent, render, screen } from '@testing-library/react';

import { facetTestIds } from '../testIds';
import type { FacetDefinition } from '../types';
import { AddFilterExtrasProvider } from './AddFilterExtras';
import { AddFilterMenu } from './AddFilterMenu';
import { AddFilterPanes } from './AddFilterPanes';

const PHONE = { width: 360, height: 640, scale: 1, fontScale: 1 };
const WIDE = { width: 1280, height: 800, scale: 1, fontScale: 1 };
let mockWindow = WIDE;

jest.mock('react-native', () => ({ ...jest.requireActual('react-native-web'), useWindowDimensions: () => mockWindow }));

const ids = facetTestIds('t');
const PERSON = { key: 'person', label: 'Applicant' };
const CASE = { key: 'case', label: 'AML case' };
const FACETS: FacetDefinition[] = [
  { key: 'monitoring', label: 'Monitoring', options: [], group: PERSON },
  { key: 'external', label: 'No external id', options: [], group: PERSON },
  { key: 'checks', label: 'Checks', options: [], group: CASE, description: 'Any of 7 checks x 5 results' },
];
const LABELS = { addFilter: 'Add filter', addFilterHint: 'Adds', done: 'Close', doneHint: 'Closes' };
const tab = (key: string): string => `${ids.addMenu}-tab-${key}`;

function renderPanes(onPick = jest.fn(), onClose = jest.fn()): void {
  render(<AddFilterPanes anchor={{ left: 0, top: 0 }} facets={FACETS} ids={ids} labels={LABELS} onClose={onClose} onPick={onPick} />);
}

describe('AddFilterPanes', () => {
  beforeEach(() => {
    mockWindow = WIDE;
  });

  it('on a wide screen, lists each group with its field count', () => {
    renderPanes();

    const counts = [screen.getByTestId(tab('person')).getAttribute('data-count'), screen.getByTestId(tab('case')).getAttribute('data-count')];

    expect(counts).toEqual(['2', '1']);
  });

  it('on a wide screen with a group picked, lists its fields with their sub-line', () => {
    renderPanes();

    fireEvent.click(screen.getByTestId(tab('case')));

    expect([screen.queryByTestId(ids.addFacet('monitoring')), screen.getByText('Any of 7 checks x 5 results').textContent]).toEqual([null, 'Any of 7 checks x 5 results']);
  });

  it('with a field pressed, picks its facet', () => {
    const onPick = jest.fn();
    renderPanes(onPick);

    fireEvent.click(screen.getByTestId(ids.addFacet('external')));

    expect(onPick.mock.calls).toEqual([['external']]);
  });

  it('on a phone, opens on the group list and steps into a group under a back header', () => {
    mockWindow = PHONE;
    renderPanes();
    const before = screen.queryByTestId(ids.addFacet('monitoring'));

    fireEvent.click(screen.getByTestId(tab('person')));

    expect([before, screen.getByTestId(`${ids.addMenu}-back`).textContent, screen.getByTestId(ids.addFacet('monitoring')) !== null]).toEqual([null, '‹ Applicant', true]);
  });

  it('on a phone with back pressed, returns to the group list', () => {
    mockWindow = PHONE;
    renderPanes();
    fireEvent.click(screen.getByTestId(tab('person')));

    fireEvent.click(screen.getByTestId(`${ids.addMenu}-back`));

    expect([screen.queryByTestId(ids.addFacet('monitoring')), screen.getByTestId(tab('case')) !== null]).toEqual([null, true]);
  });

  it('with Close pressed, closes the panes', () => {
    const onClose = jest.fn();
    renderPanes(jest.fn(), onClose);

    fireEvent.click(screen.getByTestId(`${ids.addMenu}-close`));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('AddFilterMenu', () => {
  it('with quick views turned off for the menu, leaves them out of the menu', () => {
    render(
      <AddFilterExtrasProvider value={{ title: 'Quick views', quickViews: [{ key: 'waiting', label: 'Waiting', hint: 'Shows' }], onQuickView: jest.fn(), menuQuickViewsEnabled: false }}>
        <AddFilterMenu facets={FACETS} hint="Adds" ids={ids} onPick={jest.fn()} />
      </AddFilterExtrasProvider>,
    );

    const view = screen.queryByTestId(ids.quickView('waiting'));

    expect(view).toBeNull();
  });
});
