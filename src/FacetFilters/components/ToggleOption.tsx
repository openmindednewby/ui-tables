import React from 'react';
import { Pressable } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { ToggleRole } from '../ToggleRole';
import { spaceKeyProps } from '../utils/spaceKeyProps';
import { facetStyles as s } from './styles';

const CHECK_MARK = '✓';
const RADIO_ON = '●';
const RADIO_OFF = '○';
const DISABLED_OPACITY = 0.6;

export interface ToggleOptionProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  hint: string;
  role: ToggleRole | `${ToggleRole}`;
  disabled?: boolean;
  roomy?: boolean;
  markEnabled?: boolean;
  testID: string;
}

function markFor(role: ToggleOptionProps['role'], selected: boolean): string {
  if (role === ToggleRole.Radio) return selected ? RADIO_ON : RADIO_OFF;
  return selected ? CHECK_MARK : '';
}

/** One pickable row with a mark, so the picked state never relies on colour alone. */
export function ToggleOption({ label, selected, onPress, hint, role, disabled = false, roomy = false, markEnabled = true, testID }: ToggleOptionProps): React.ReactElement {
  const { theme } = useUi();
  const brand = theme.palette.primary['500'];
  return (
    <Pressable
      {...spaceKeyProps(onPress, disabled)}
      accessibilityHint={hint}
      accessibilityLabel={label}
      accessibilityRole={role}
      accessibilityState={{ checked: selected, disabled }}
      aria-checked={selected}
      disabled={disabled}
      onPress={onPress}
      style={[s.option, roomy && s.optionRoomy, disabled && { opacity: DISABLED_OPACITY }]}
      testID={testID}
    >
      {markEnabled ? (
        <Text aria-hidden style={[s.mark, roomy && s.markRoomy, { color: brand }]}>
          {markFor(role, selected)}
        </Text>
      ) : null}
      <Text style={[s.chipText, { color: theme.colors.text }]}>{label}</Text>
    </Pressable>
  );
}
