import type { PressableStateCallbackType, ViewStyle } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { useChipLook } from '../components/ChipLook';
import { filledInk } from '../components/filledInk';
import { strongBrand } from './strongBrand';

/** Colours of the filled editor buttons (Apply, Done); a state left out keeps `fill`, and no `ink` picks a readable one. */
export interface ActionPaint {
  fill: string;
  hover?: string;
  pressed?: string;
  ink?: string;
}

export interface ActionState {
  hovered?: boolean;
  pressed?: boolean;
}

/** The fill for a pointer state; pressed wins over hovered. */
export function actionFillOf(paint: ActionPaint, { hovered = false, pressed = false }: ActionState): string {
  if (pressed) return paint.pressed ?? paint.hover ?? paint.fill;
  return hovered ? paint.hover ?? paint.fill : paint.fill;
}

export interface EditorActionLook {
  ink: string;
  isCustom: boolean;
  fillStyle: (state: PressableStateCallbackType & ActionState) => ViewStyle;
}

/** The look of a filled editor button: the chip look's `action` when given, else the strong brand step. */
export function useEditorAction(): EditorActionLook {
  const { theme } = useUi();
  const { action } = useChipLook();
  const paint: ActionPaint = action ?? { fill: strongBrand(theme) };
  return {
    isCustom: action !== undefined,
    ink: paint.ink ?? filledInk(paint.fill, [theme.colors.surface, theme.colors.text]),
    fillStyle: (state) => ({ backgroundColor: actionFillOf(paint, state) }),
  };
}
