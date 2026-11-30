import { POPOVER_WIDTH } from './editorStyles';
import { clampToWindow } from './OverlayPopover';

describe('clampToWindow', () => {
  it('with a point near the right edge, pulls the popover back inside the window', () => {
    const windowWidth = 1280;

    const at = clampToWindow({ left: 1200, top: 300 }, windowWidth);

    expect(at).toEqual({ left: windowWidth - POPOVER_WIDTH - 8, top: 300 });
  });

  it('with a negative point, keeps the popover at the left edge', () => {
    const at = clampToWindow({ left: -20, top: 10 }, 1280);

    expect(at).toEqual({ left: 0, top: 10 });
  });
});
