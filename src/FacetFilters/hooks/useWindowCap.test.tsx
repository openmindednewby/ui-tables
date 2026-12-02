import { render, screen, waitFor } from '@testing-library/react';

import { facetTestIds } from '../testIds';
import type { FacetDefinition } from '../types';
import { AddFilterMenu } from '../components/AddFilterMenu';
import { windowCap } from './useWindowCap';

const ids = facetTestIds('t');
const FACETS: FacetDefinition[] = [{ key: 'risk', label: 'Risk', options: [] }];
const EDGE = 8;

describe('windowCap', () => {
  it('with a panel top inside the window, caps the height at the space left below it', () => {
    const top = 221;

    const cap = windowCap(top, 800);

    expect(cap).toBe(800 - top - EDGE);
  });

  it('with a panel top near the bottom edge, keeps a usable minimum height', () => {
    const top = 790;

    const cap = windowCap(top, 800);

    expect(cap).toBe(132);
  });
});

describe('AddFilterMenu window cap', () => {
  it('with the menu opened 300 px down an 800 px window, caps its height at the space below and scrolls inside', async () => {
    Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, value: 800 });
    window.dispatchEvent(new Event('resize'));
    jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ top: 300, left: 0, right: 0, bottom: 0, width: 0, height: 0, x: 0, y: 0, toJSON: () => ({}) });

    render(<AddFilterMenu facets={FACETS} hint="Adds" ids={ids} onPick={jest.fn()} />);

    await waitFor(() => expect(getComputedStyle(screen.getByTestId(ids.addMenu)).maxHeight).toBe(`${String(800 - 300 - EDGE)}px`));
    expect(screen.getByTestId(`${ids.addMenu}-scroll`)).toBeTruthy();
  });
});
