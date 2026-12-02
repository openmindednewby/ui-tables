import { POPOVER_WIDTH } from './editorStyles';
import { placePopover } from './OverlayPopover';

const WINDOW = { width: 1280, height: 720 };
const EDGE = 8;

describe('placePopover', () => {
  it('with room below the anchor, keeps the anchor point and caps the height at the window', () => {
    const point = { left: 100, top: 200 };

    const at = placePopover(point, WINDOW, 300);

    expect(at).toEqual({ left: 100, top: 200, maxHeight: WINDOW.height - EDGE * 2 });
  });

  it('with content running past the bottom edge, moves the popover up so its bottom stays inside', () => {
    const contentHeight = 400;

    const at = placePopover({ left: 100, top: 600 }, WINDOW, contentHeight);

    expect(at.top + contentHeight).toBe(WINDOW.height - EDGE);
  });

  it('with content taller than the window, pins the top to the edge so the inside scrolls', () => {
    const contentHeight = 2000;

    const at = placePopover({ left: 100, top: 600 }, WINDOW, contentHeight);

    expect([at.top, at.maxHeight]).toEqual([EDGE, WINDOW.height - EDGE * 2]);
  });

  it('with a point near the right edge, pulls the popover back inside the width', () => {
    const point = { left: 1200, top: 100 };

    const at = placePopover(point, WINDOW, 100);

    expect(at.left).toBe(WINDOW.width - POPOVER_WIDTH - EDGE);
  });
});
