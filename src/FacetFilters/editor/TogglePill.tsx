import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { titleRef } from '../../shared/titleRef';
import { ToggleRole } from '../ToggleRole';
import { readableInk } from '../components/readableInk';
import { spaceKeyProps } from '../utils/spaceKeyProps';
import { editorStyles as e } from './editorStyles';
import { strongBrand } from './strongBrand';

const CHECK = '\u2713';

export interface TogglePillProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  hint: string;
  role: ToggleRole | `${ToggleRole}`;
  testID: string;
  tone?: string;
  canTick?: boolean;
  oneLine?: boolean;
}

/** One rounded on/off pill, as wide ticked as not; `canTick={false}` drops the tick's room, `oneLine` cuts a long label with an ellipsis. */
export function TogglePill({ label, selected, onPress, hint, role, testID, tone, canTick = true, oneLine = false }: TogglePillProps): React.ReactElement {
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
      ref={oneLine ? titleRef(label) : undefined}
      style={[e.pill, canTick && !selected && e.pillOff, look]}
      testID={testID}
    >
      {tone !== undefined && <View aria-hidden style={[e.dot, { backgroundColor: tone }]} testID={`${testID}-dot`} />}
      {selected && <Text aria-hidden style={[e.tick, { color: ink }]} testID={`${testID}-tick`}>{CHECK}</Text>}
      <Text numberOfLines={oneLine ? 1 : undefined} style={[e.pillText, oneLine && e.pillTextOneLine, { color: ink }]}>{label}</Text>
    </Pressable>
  );
}
