import React from 'react';
import { Platform, Pressable, Text, View, type PressableProps } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { ToggleRole } from '../ToggleRole';
import { readableInk } from '../components/readableInk';
import { editorStyles as e } from './editorStyles';
import { strongBrand } from './strongBrand';

const CHECK = '\u2713';
const SPACE = ' ';

export interface TogglePillProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  hint: string;
  role: ToggleRole | `${ToggleRole}`;
  testID: string;
  tone?: string;
}

function spaceKeyProps(onPress: () => void): PressableProps {
  if (Platform.OS !== 'web') return {};
  const onKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key !== SPACE || event.target !== event.currentTarget) return;
    event.preventDefault();
    if (!event.repeat) onPress();
  };
  return { onKeyDown } as unknown as PressableProps;
}

/** One rounded on/off pill, the same width in both states; a picked one is brand-filled and has a check mark. */
export function TogglePill({ label, selected, onPress, hint, role, testID, tone }: TogglePillProps): React.ReactElement {
  const { theme } = useUi();
  const brand = theme.palette.primary['500'];
  const ink = selected ? readableInk(theme.colors.text, [brand], theme.colors.surface) : theme.colors.text;
  const look = selected ? { backgroundColor: brand, borderColor: strongBrand(theme) } : { backgroundColor: theme.colors.surface, borderColor: theme.colors.textSecondary };
  return (
    <Pressable
      {...spaceKeyProps(onPress)}
      accessibilityHint={hint}
      accessibilityLabel={label}
      accessibilityRole={role}
      accessibilityState={{ checked: selected }}
      aria-checked={selected}
      onPress={onPress}
      style={[e.pill, !selected && e.pillOff, look]}
      testID={testID}
    >
      {tone !== undefined && <View aria-hidden style={[e.dot, { backgroundColor: tone }]} testID={`${testID}-dot`} />}
      {selected && <Text aria-hidden style={[e.tick, { color: ink }]} testID={`${testID}-tick`}>{CHECK}</Text>}
      <Text style={[e.pillText, { color: ink }]}>{label}</Text>
    </Pressable>
  );
}
