import type { UiTheme } from '@dloizides/ui-feedback';

const STRONG_STEP = '700';

/** The deep brand step used for picked outlines and the Done fill; falls back to the text colour. */
export function strongBrand(theme: UiTheme): string {
  return theme.palette.primary[STRONG_STEP] ?? theme.colors.text;
}
