import { useUi } from '@dloizides/ui-feedback';
import { useInteractionWash, type InteractionWash } from '@dloizides/ui-motion';

import { CHIP_RADIUS } from './styles';

export interface ChipWash {
  handlers: Pick<InteractionWash, 'onHoverIn' | 'onHoverOut' | 'onPressIn' | 'onPressOut'>;
  layer: InteractionWash['layer'];
}

/** The house ui-motion hover and press wash for a chip, tinted with the theme text ink, rounded to the radius of the box it fills. */
export function useChipWash(radius: number = CHIP_RADIUS): ChipWash {
  const { theme } = useUi();
  const wash = useInteractionWash({ tint: theme.colors.text, radius });
  return {
    handlers: { onHoverIn: wash.onHoverIn, onHoverOut: wash.onHoverOut, onPressIn: wash.onPressIn, onPressOut: wash.onPressOut },
    layer: wash.layer,
  };
}
