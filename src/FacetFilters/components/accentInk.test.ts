import type { UiTheme } from '@dloizides/ui-feedback';

import { accentInk } from './accentInk';

const TEXT = '#0d1526';
const PALE_500 = '#38bdf8';
const ACCENT_600 = '#0369a1';

function themeWith(primary: { '500': string } & Record<string, string>): Pick<UiTheme, 'colors' | 'palette'> {
  return {
    colors: { background: '#f6f7f9', surface: '#ffffff', surfaceElevated: '#fbfcfd', text: TEXT, textSecondary: '#5b6475', border: '#e6e9f0' },
    palette: { primary },
  };
}

describe('accentInk', () => {
  it('with a 500 step below AA and a 600 step above, returns the 600 step', () => {
    const theme = themeWith({ '500': PALE_500, '600': ACCENT_600 });

    const ink = accentInk(theme);

    expect(ink).toBe(ACCENT_600);
  });

  it('with no brand step at AA, falls back to the text colour', () => {
    const theme = themeWith({ '500': PALE_500, '600': '#7dd3fc', '700': '#bae6fd' });

    const ink = accentInk(theme);

    expect(ink).toBe(TEXT);
  });
});
