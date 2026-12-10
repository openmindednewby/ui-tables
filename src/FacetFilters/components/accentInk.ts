import { isHexColor, relativeLuminance, type ColorStepScale } from '@dloizides/design-tokens';
import type { UiTheme } from '@dloizides/ui-feedback';

import { readableInk } from './readableInk';

const LIGHT_STEPS = ['500', '600', '700'];
const DARK_STEPS = ['300', '200', '400', '100', '500'];
const DARK_GROUND_LUMINANCE = 0.179;

function stepsFor(surface: string): readonly string[] {
  return isHexColor(surface) && relativeLuminance(surface) < DARK_GROUND_LUMINANCE ? DARK_STEPS : LIGHT_STEPS;
}

/** The accent ink for a quiet action: the first brand step at AA on both the page and the surface, else the theme text colour. */
export function accentInk(theme: Pick<UiTheme, 'colors' | 'palette'>): string {
  const { background, surface, text } = theme.colors;
  const scale: ColorStepScale = theme.palette.primary;
  const inks = stepsFor(surface).map((step) => scale[step]).filter((ink): ink is string => ink !== undefined);
  return inks.find((ink) => readableInk(ink, [background, surface], text) === ink) ?? text;
}
