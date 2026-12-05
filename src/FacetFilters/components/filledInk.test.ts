import { AA_NORMAL_TEXT_RATIO, contrastRatio } from '@dloizides/design-tokens';

import { filledInk } from './filledInk';

const LIGHT_FILL = '#5eb8ad';
const DARK_FILL = '#1e3a5f';
const SURFACE = '#ffffff';
const TEXT = '#0f172a';

describe('filledInk', () => {
  it('with a light brand fill, picks the dark text and reaches AA', () => {
    const ink = filledInk(LIGHT_FILL, [SURFACE, TEXT]);

    expect([ink, contrastRatio(ink, LIGHT_FILL) >= AA_NORMAL_TEXT_RATIO]).toEqual([TEXT, true]);
  });

  it('with a dark brand fill, picks the surface colour and reaches AA', () => {
    const ink = filledInk(DARK_FILL, [SURFACE, TEXT]);

    expect([ink, contrastRatio(ink, DARK_FILL) >= AA_NORMAL_TEXT_RATIO]).toEqual([SURFACE, true]);
  });

  it('with a fill that is no hex colour, keeps the first candidate', () => {
    const ink = filledInk('rgb(0, 0, 0)', [SURFACE, TEXT]);

    expect(ink).toBe(SURFACE);
  });
});
