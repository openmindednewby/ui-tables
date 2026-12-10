import type { UiTheme } from '@dloizides/ui-feedback';

import { chipTone } from './chipTone';

const BORDER = '#e6e9f0';
const CONTROL = '#c9d0db';
const themeWith = (palette: Record<string, Record<string, string>>): UiTheme => ({ colors: { border: BORDER, surface: '#ffffff' }, palette: { primary: { '500': '#0ea5e9' }, ...palette } }) as unknown as UiTheme;

describe('chipTone', () => {
  it('with a control border slot in the theme, borders an unset chip with it', () => {
    const theme = themeWith({ controlBorder: { '500': CONTROL } });

    const tone = chipTone(theme, false);

    expect(tone.borderColor).toEqual(CONTROL);
  });

  it('with no control border slot, borders an unset chip with the theme border', () => {
    const theme = themeWith({});

    const tone = chipTone(theme, false);

    expect(tone.borderColor).toEqual(BORDER);
  });
});
