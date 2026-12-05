import { AA_NORMAL_TEXT_RATIO, contrastRatio } from '@dloizides/design-tokens';

import { readableInk } from '../components/readableInk';

const LIGHT_FILL = '#5eb8ad';
const SURFACE = '#ffffff';
const BACKGROUND = '#f8fafc';

describe('readableInk', () => {
  it('with a light Done fill, falls back to a background ink that fails AA (why the header uses filledInk)', () => {
    const ink = readableInk(SURFACE, [LIGHT_FILL], BACKGROUND);

    expect(contrastRatio(ink, LIGHT_FILL)).toBeLessThan(AA_NORMAL_TEXT_RATIO);
  });
});
