import type React from 'react';
import { Platform, type PressableProps } from 'react-native';

const SPACE = ' ';

/** Web only: Space presses the focused checkbox or radio instead of scrolling; holding it presses once. */
export function spaceKeyProps(onPress: () => void, disabled = false): PressableProps {
  if (disabled || Platform.OS !== 'web') return {};
  const onKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key !== SPACE || event.target !== event.currentTarget) return;
    event.preventDefault();
    if (!event.repeat) onPress();
  };
  return { onKeyDown } as unknown as PressableProps;
}
