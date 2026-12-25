import React from 'react';
import { Pressable, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { ChipSize } from '../ChipSize';
import { ToggleRole } from '../ToggleRole';
import { ChipBackdrop } from '../components/ChipBackdrop';
import { useChipLook } from '../components/ChipLook';
import { filledInk } from '../components/filledInk';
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
  /** Deprecated since 3.40.1 and ignored: every label wraps. Kept so 3.40.0 callers still compile. */
  oneLine?: boolean;
}

/** One rounded on/off pill, as wide ticked as not; `canTick={false}` drops the tick's room; the Compact look draws a 32 px pill inside a 44 px tap box. */
export function TogglePill({ label, selected, onPress, hint, role, testID, tone, canTick = true }: TogglePillProps): React.ReactElement {
  const { theme } = useUi();
  const brand = theme.palette.primary['500'];
  const ink = selected ? filledInk(brand, [theme.colors.text, theme.colors.surface]) : theme.colors.text;
  const look = selected ? { backgroundColor: brand, borderColor: strongBrand(theme) } : { backgroundColor: theme.colors.surface, borderColor: theme.colors.textSecondary };
  const compact = useChipLook().size === ChipSize.Compact;
  const box = compact ? [e.pill, e.pillCompact, canTick && !selected && e.pillCompactRoom] : [e.pill, canTick && selected && e.pillOn, look];
  return (
    <Pressable
      {...spaceKeyProps(onPress)}
      accessibilityHint={hint}
      accessibilityLabel={label}
      accessibilityRole={role}
      accessibilityState={{ checked: selected }}
      aria-checked={selected}
      onPress={onPress}
      style={box}
      testID={testID}
    >
      {compact && <ChipBackdrop testID={`${testID}-pill`} tone={look} />}
      {tone !== undefined && <View aria-hidden style={[e.dot, { backgroundColor: tone }]} testID={`${testID}-dot`} />}
      {selected && <Text aria-hidden style={[e.tick, { color: ink }]} testID={`${testID}-tick`}>{CHECK}</Text>}
      <Text style={[e.pillText, e.pillTextWrap, compact && e.pillTextCompact, { color: ink }]}>{label}</Text>
    </Pressable>
  );
}
