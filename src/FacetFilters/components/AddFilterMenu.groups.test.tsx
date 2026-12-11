import { fireEvent, render, screen } from '@testing-library/react';

import { facetTestIds } from '../testIds';
import type { FacetDefinition } from '../types';
import { AddFilterExtrasProvider } from './AddFilterExtras';
import { AddFilterMenu } from './AddFilterMenu';

const ids = facetTestIds('t');
const CASE = { key: 'case', label: 'Case' };
const FACETS: FacetDefinition[] = [
  { key: 'decision', label: 'Decision', options: [], group: CASE },
  { key: 'source', label: 'Source', options: [], group: CASE },
];

describe('AddFilterMenu', () => {
  it('with grouped facets and a search, lists only the matching facet under its group', () => {
    render(<AddFilterMenu facets={FACETS} hint="Adds" ids={ids} onPick={jest.fn()} />);

    fireEvent.change(screen.getByTestId(ids.addSearch), { target: { value: 'sour' } });

    expect([screen.queryByTestId(ids.addFacet('decision')), screen.getByTestId(ids.addGroup('case')).contains(screen.getByTestId(ids.addFacet('source')))]).toEqual([null, true]);
  });

  it('with quick views provided, applies the pressed one by key', () => {
    const onQuickView = jest.fn();
    render(
      <AddFilterExtrasProvider value={{ title: 'Quick views', quickViews: [{ key: 'waiting', label: 'Waiting 3', hint: 'Shows waiting', count: 3 }], onQuickView }}>
        <AddFilterMenu facets={FACETS} hint="Adds" ids={ids} onPick={jest.fn()} />
      </AddFilterExtrasProvider>,
    );

    fireEvent.click(screen.getByTestId(`${ids.quickView('waiting')}-pill`));

    expect([onQuickView.mock.calls, screen.getByTestId(ids.quickView('waiting')).getAttribute('data-count')]).toEqual([[['waiting']], '3']);
  });

  it('with a quick view, which is never ticked, keeps only the compact side padding and no room for a tick', () => {
    render(
      <AddFilterExtrasProvider value={{ title: 'Quick views', quickViews: [{ key: 'waiting', label: 'Waiting', hint: 'Shows waiting' }], onQuickView: jest.fn() }}>
        <AddFilterMenu facets={FACETS} hint="Adds" ids={ids} onPick={jest.fn()} />
      </AddFilterExtrasProvider>,
    );

    const pill = getComputedStyle(screen.getByTestId(`${ids.quickView('waiting')}-pill`));

    expect([pill.paddingLeft, pill.paddingRight]).toEqual(['11px', '11px']);
  });

  it('with Escape pressed while open, closes the menu', () => {
    const onClose = jest.fn();
    render(<AddFilterMenu facets={FACETS} hint="Adds" ids={ids} onClose={onClose} onPick={jest.fn()} />);

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
