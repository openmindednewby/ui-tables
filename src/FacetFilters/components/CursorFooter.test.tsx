import { fireEvent, render, screen } from '@testing-library/react';

import { facetTestIds } from '../testIds';
import type { CursorFooterLabels } from '../types';
import { CursorFooter, type CursorFooterProps } from './CursorFooter';

const ids = facetTestIds('list');
const LABELS: CursorFooterLabels = {
  found: (n) => `Found ${String(n)}`,
  pageSize: (n) => `${String(n)} per page`,
  prev: 'Previous',
  prevHint: 'Shows the previous page',
  next: 'Next',
  nextHint: 'Shows the next page',
  range: (first, last) => `${String(first)}-${String(last)}`,
};

function renderFooter(extra: Partial<CursorFooterProps> = {}): { onNext: jest.Mock; onPrev: jest.Mock } {
  const onNext = jest.fn();
  const onPrev = jest.fn();
  render(<CursorFooter hasNext hasPrev={false} labels={LABELS} onNext={onNext} onPrev={onPrev} size={25} testIDPrefix="list" total={57} {...extra} />);
  return { onNext, onPrev };
}

describe('CursorFooter', () => {
  it('with a page size label that returns an element, shows it in place of the page size text', () => {
    renderFooter({ labels: { ...LABELS, pageSize: () => <button data-testid="size-menu">50 per page</button> } });

    const shown = [screen.queryByTestId('size-menu') !== null, screen.queryByTestId(ids.pageSize) !== null];

    expect(shown).toEqual([true, false]);
  });

  it('with a total and size, shows the found count and page size', () => {
    renderFooter();

    const texts = [screen.getByTestId(ids.found).textContent, screen.getByTestId(ids.pageSize).textContent];

    expect(texts).toEqual(['Found 57', '25 per page']);
  });

  it('with a next page, Next calls onNext', () => {
    const { onNext } = renderFooter();

    fireEvent.click(screen.getByTestId(ids.next));

    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it('with no previous page, Prev is disabled and does not call onPrev', () => {
    const { onPrev } = renderFooter();

    fireEvent.click(screen.getByTestId(ids.prev));

    expect(onPrev).not.toHaveBeenCalled();
  });

  it('with no total, leaves the found count out', () => {
    renderFooter({ total: null });

    const found = screen.queryByTestId(ids.found);

    expect(found).toBeNull();
  });

  it('with a page index and rows shown, shows the row range between Previous and Next', () => {
    renderFooter({ pageIndex: 2, shown: 7 });

    const range = screen.getByTestId(ids.range).textContent;

    expect(range).toBe('51-57');
  });

  it('with no rows shown, leaves the row range out', () => {
    renderFooter({ pageIndex: 0, shown: 0 });

    const range = screen.queryByTestId(ids.range);

    expect(range).toBeNull();
  });
});

describe('CursorFooter count value', () => {
  it('with a found value inside the found text, bolds only that value', () => {
    renderFooter({ total: 1284, labels: { ...LABELS, found: () => '1,284 applicants match', foundValue: () => '1,284' } });

    const parts = [screen.getByTestId(ids.found).textContent, screen.getByTestId(`${ids.found}-value`).textContent];

    expect(parts).toEqual(['1,284 applicants match', '1,284']);
  });

  it('with a found value missing from the found text, keeps the whole text as one label', () => {
    renderFooter({ labels: { ...LABELS, foundValue: () => '999' } });

    const value = screen.queryByTestId(`${ids.found}-value`);

    expect(value).toBeNull();
  });
});

describe('CursorFooter compact', () => {
  const BELOW_ANY_WINDOW = 100000;

  it('below the compact breakpoint, hides the page size', () => {
    renderFooter({ compactBelow: BELOW_ANY_WINDOW });

    const pageSize = screen.queryByTestId(ids.pageSize);

    expect(pageSize).toBeNull();
  });

  it('below the compact breakpoint, draws chevrons named by the translated labels', () => {
    renderFooter({ compactBelow: BELOW_ANY_WINDOW });

    const names = [screen.getByTestId(ids.prev).getAttribute('aria-label'), screen.getByTestId(ids.next).textContent];

    expect(names).toEqual(['Previous', '›']);
  });

  it('below the compact breakpoint, Next calls onNext', () => {
    const { onNext } = renderFooter({ compactBelow: BELOW_ANY_WINDOW });

    fireEvent.click(screen.getByTestId(ids.next));

    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it('below the compact breakpoint with no previous page, Prev does not call onPrev', () => {
    const { onPrev } = renderFooter({ compactBelow: BELOW_ANY_WINDOW });

    fireEvent.click(screen.getByTestId(ids.prev));

    expect(onPrev).not.toHaveBeenCalled();
  });

  it('with a zero compact breakpoint, keeps the page size', () => {
    renderFooter({ compactBelow: 0 });

    const pageSize = screen.getByTestId(ids.pageSize).textContent;

    expect(pageSize).toBe('25 per page');
  });
});
