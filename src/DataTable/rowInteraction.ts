import type { StyleProp, ViewStyle } from 'react-native';

const FOCUS_RING_WIDTH = 2;
const FOCUS_RING_OFFSET = -2;

const POINTER: ViewStyle = { cursor: 'pointer' };

export interface RowInteractionTokens {
  brand: string;
}

/** The brand focus ring while focused, nothing otherwise. */
export function focusRingStyle(focused: boolean | undefined, tokens: RowInteractionTokens): StyleProp<ViewStyle> {
  return focused === true ? { outlineStyle: 'solid', outlineWidth: FOCUS_RING_WIDTH, outlineColor: tokens.brand, outlineOffset: FOCUS_RING_OFFSET } : null;
}

/** Pointer cursor always and the brand focus ring while focused; hover and press are the shared wash layer. */
export function rowInteractionStyle(focused: boolean, tokens: RowInteractionTokens): StyleProp<ViewStyle> {
  return [POINTER, focusRingStyle(focused, tokens)];
}

/** The web-only `focused` flag of a Pressable state; false on native. */
export function webFocused(state: object): boolean {
  return (state as { focused?: boolean }).focused === true;
}
