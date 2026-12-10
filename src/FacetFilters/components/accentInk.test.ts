import type { UiTheme } from '@dloizides/ui-feedback';

import { accentInk } from './accentInk';

const TEXT = '#0d1526';
const PALE_500 = '#38bdf8';
const ACCENT_600 = '#0369a1';
const BRAND_500 = '#0A7AAC';

function themeWith(primary: { '500': string } & Record<string, string>): Pick<UiTheme, 'colors' | 'palette'> {
  return {
    colors: { background: '#f6f7f9', surface: '#ffffff', surfaceElevated: '#fbfcfd', text: TEXT, textSecondary: '#5b6475', border: '#e6e9f0' },
    palette: { primary },
  };
}

function themeWithGrounds(background: string, primary: { '500': string } & Record<string, string>): Pick<UiTheme, 'colors' | 'palette'> {
  const theme = themeWith(primary);
  return { ...theme, colors: { ...theme.colors, background } };
}

describe('accentInk', () => {
  it('with a 500 step below AA and a 600 step above, returns the 600 step', () => {
    const theme = themeWith({ '500': PALE_500, '600': ACCENT_600 });

    const ink = accentInk(theme);

    expect(ink).toBe(ACCENT_600);
  });

  it('with a 500 step at AA on the surface but not on the page and a 600 step at AA on both, returns the 600 step', () => {
    const theme = themeWithGrounds('#f4f6fa', { '500': BRAND_500, '600': ACCENT_600, '700': ACCENT_600 });

    const ink = accentInk(theme);

    expect(ink).toBe(ACCENT_600);
  });

  it('with a dark surface, returns the first dark step at AA', () => {
    const theme = { colors: { background: '#0b1220', surface: '#111a2c', surfaceElevated: '#111a2c', text: '#e8edf6', textSecondary: '#95a3bb', border: '#1e293b' }, palette: { primary: { '500': ACCENT_600, '300': PALE_500 } } };

    const ink = accentInk(theme);

    expect(ink).toBe(PALE_500);
  });

  it('with no brand step at AA, falls back to the text colour', () => {
    const theme = themeWith({ '500': PALE_500, '600': '#7dd3fc', '700': '#bae6fd' });

    const ink = accentInk(theme);

    expect(ink).toBe(TEXT);
  });
});
