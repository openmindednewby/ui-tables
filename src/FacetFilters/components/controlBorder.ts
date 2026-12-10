import type { UiTheme } from '@dloizides/ui-feedback';

const CONTROL_BORDER_SCALE = 'controlBorder';
const MAIN_STEP = '500';

/** The border of a control: the theme's control-border palette slot, else its plain border colour. */
export function controlBorderOf(theme: Pick<UiTheme, 'colors' | 'palette'>): string {
  const scale: Partial<Record<string, string>> | undefined = theme.palette[CONTROL_BORDER_SCALE];
  return scale?.[MAIN_STEP] ?? theme.colors.border;
}
