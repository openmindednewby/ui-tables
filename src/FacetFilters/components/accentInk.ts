import { readableScaleInk } from '@dloizides/design-tokens';
import type { UiTheme } from '@dloizides/ui-feedback';

import { readableInk } from './readableInk';

const LIGHT_STEPS = ['500', '600', '700'];
const DARK_STEPS = ['300', '200', '400', '100', '500'];

/** The accent ink for a quiet action: the first brand step at AA on the page and surface, else the theme text colour. */
export function accentInk(theme: Pick<UiTheme, 'colors' | 'palette'>): string {
  const { background, surface, text } = theme.colors;
  const step = readableScaleInk(theme.palette.primary, surface, LIGHT_STEPS, DARK_STEPS);
  return readableInk(step, [background, surface], text);
}
