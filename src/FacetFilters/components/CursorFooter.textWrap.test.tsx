import { render, screen } from '@testing-library/react';

import { FooterNavLook } from '../FooterNavLook';
import { facetTestIds } from '../testIds';
import { CursorFooter } from './CursorFooter';

const PHONE = { width: 360, height: 640, scale: 1, fontScale: 1 };
const WIDE = { ...PHONE, width: 1280 };
let mockWindow = PHONE;

jest.mock('react-native', () => ({ ...jest.requireActual('react-native-web'), useWindowDimensions: () => mockWindow }));

const ids = facetTestIds('list');
const LABELS = { found: () => 'Found', pageSize: () => 'Per page', prev: 'Prev', prevHint: 'Back', next: 'Next', nextHint: 'On' };
const PHONE_BREAKPOINT = 768;

function footerBox(navLook: FooterNavLook, total: number | null = null): Record<string, string | null> {
  render(<CursorFooter compactBelow={PHONE_BREAKPOINT} hasNext hasPrev labels={LABELS} navLook={navLook} onNext={jest.fn()} onPrev={jest.fn()} size={50} testIDPrefix="list" total={total} />);
  const prev = screen.getByTestId(ids.prev);
  return { wrap: getComputedStyle(screen.getByTestId(ids.footer)).flexWrap, navGap: getComputedStyle(prev.parentElement as Element).gap, prev: prev.textContent };
}

describe('CursorFooter', () => {
  beforeEach(() => {
    mockWindow = PHONE;
  });

  it('with the text-wrap look on a phone, wraps and joins the page buttons with no gap', () => {
    const box = footerBox(FooterNavLook.TextWrap);

    expect(box).toEqual({ wrap: 'wrap', navGap: '0px', prev: '‹ Prev' });
  });

  it('with the text-wrap look on a wide screen, keeps the 8 px gap', () => {
    mockWindow = WIDE;

    const box = footerBox(FooterNavLook.TextWrap);

    expect(box).toEqual({ wrap: 'wrap', navGap: '8px', prev: '‹ Prev' });
  });

  it('with the text look and a found count on a phone, stays one row with the 8 px gap', () => {
    const box = footerBox(FooterNavLook.Text, 10);

    expect(box).toEqual({ wrap: 'nowrap', navGap: '8px', prev: '‹ Prev' });
  });

  it.each([
    [FooterNavLook.Icons, '‹'],
    [FooterNavLook.Text, '‹ Prev'],
  ])('with the %s look and no found count on a phone, wraps instead of cutting Next off', (navLook, prev) => {
    const box = footerBox(navLook);

    expect(box).toEqual({ wrap: 'wrap', navGap: '8px', prev });
  });
});
