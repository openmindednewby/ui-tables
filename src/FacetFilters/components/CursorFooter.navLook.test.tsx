import { render, screen } from '@testing-library/react';

import { FooterNavLook } from '../FooterNavLook';
import { facetTestIds } from '../testIds';
import { CursorFooter } from './CursorFooter';

jest.mock('react-native', () => ({ ...jest.requireActual('react-native-web'), useWindowDimensions: () => ({ width: 360, height: 640, scale: 1, fontScale: 1 }) }));

const ids = facetTestIds('list');
const LABELS = { found: () => 'Found', pageSize: () => 'Per page', prev: 'Prev', prevHint: 'Back', next: 'Next', nextHint: 'On' };
const PHONE_BREAKPOINT = 768;

function renderTextNav(): void {
  render(<CursorFooter compactBelow={PHONE_BREAKPOINT} hasNext hasPrev labels={LABELS} navLook={FooterNavLook.Text} onNext={jest.fn()} onPrev={jest.fn()} size={50} testIDPrefix="list" total={10} />);
}

describe('CursorFooter', () => {
  it('with the text nav look on a phone, keeps the glyph and the word on both buttons', () => {
    renderTextNav();

    const texts = [screen.getByTestId(ids.prev).textContent, screen.getByTestId(ids.next).textContent];

    expect(texts).toEqual(['‹ Prev', 'Next ›']);
  });

  it('with the text nav look, keeps the plain word as the accessible name', () => {
    renderTextNav();

    const name = screen.getByTestId(ids.prev).getAttribute('aria-label');

    expect(name).toEqual('Prev');
  });
});
