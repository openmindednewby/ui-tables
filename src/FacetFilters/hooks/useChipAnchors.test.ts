import { popoverAnchor } from './useChipAnchors';

describe('popoverAnchor', () => {
  it('with a chip near the right edge, keeps the popover inside the row', () => {
    const row = { y: 0, height: 44, width: 500 };

    const anchor = popoverAnchor(400, row);

    expect(anchor).toEqual({ left: 140, top: 50 });
  });

  it('with a row narrower than the popover, pins it to the left edge', () => {
    const row = { y: 10, height: 44, width: 300 };

    const anchor = popoverAnchor(120, row);

    expect(anchor).toEqual({ left: 0, top: 60 });
  });
});
