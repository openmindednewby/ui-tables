import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { ToggleRole } from '../ToggleRole';
import { readableInk } from '../components/readableInk';
import { editorStyles as e } from './editorStyles';
import { strongBrand } from './strongBrand';

const CHECK = '\u2713 ';

export interface TogglePillProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  hint: string;
  role: ToggleRole | `${ToggleRole}`;
  testID: string;
  tone?: string;
}

/** One rounded on/off pill; a picked pill is brand-filled and carries a check mark, so state never relies on colour alone. */
export function TogglePill({ label, selected, onPress, hint, role, testID, tone }: TogglePillProps): React.ReactElement {
  const { theme } = useUi();
  const brand = theme.palette.primary['500'];
  const ink = selected ? readableInk(theme.colors.text, [brand], theme.colors.surface) : theme.colors.text;
  const look = selected ? { backgroundColor: brand, borderColor: strongBrand(theme) } : { backgroundColor: theme.colors.surface, borderColor: theme.colors.textSecondary };
  return (
    <Pressable
      accessibilityHint={hint}
      accessibilityLabel={label}
      accessibilityRole={role}
      accessibilityState={{ checked: selected }}
      aria-checked={selected}
      onPress={onPress}
      style={[e.pill, look]}
      testID={testID}
    >
      {tone !== undefined && <View aria-hidden style={[e.dot, { backgroundColor: tone }]} testID={`${testID}-dot`} />}
      <Text numberOfLines={1} style={[e.pillText, selected && e.pillTextOn, { color: ink }]}>
        {selected && <Text aria-hidden>{CHECK}</Text>}
        {label}
      </Text>
    </Pressable>
  );
}
