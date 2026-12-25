import React from 'react';
import { Pressable } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { ChipSize } from '../ChipSize';
import { TextButtonVariant } from '../TextButtonVariant';
import { accentInk } from './accentInk';
import { ChipBackdrop } from './ChipBackdrop';
import { useChipLook } from './ChipLook';
import { chipSizeStyles as c } from './chipSizeStyles';
import { controlBorderOf } from '@dloizides/design-tokens';
import { facetStyles as s } from './styles';

const DISABLED_OPACITY = 0.5;
const PLUS_GLYPH = '+ ';

export interface TextButtonProps {
  label: string;
  hint: string;
  onPress: () => void;
  expanded?: boolean;
  disabled?: boolean;
  testID: string;
  variant?: TextButtonVariant;
  /** A fixed box height in place of the 44 px floor (a desktop pointer action). */
  height?: number;
}

/** A quiet 44 px accent text action used for Add filter, Reset and Clear; DashedChip draws it as a dashed pill. */
export function TextButton({ label, hint, onPress, expanded, disabled = false, testID, variant = TextButtonVariant.Plain, height }: TextButtonProps): React.ReactElement {
  const { theme } = useUi();
  const compact = useChipLook().size === ChipSize.Compact;
  const dashed = variant === TextButtonVariant.DashedChip;
  const ink = accentInk(theme);
  return (
    <Pressable
      accessibilityHint={hint}
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={expanded === undefined && !disabled ? undefined : { expanded, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[dashed ? [c.shell, c.body] : s.textButton, disabled && { opacity: DISABLED_OPACITY }, height !== undefined && { height, minHeight: height }]}
      testID={testID}
    >
      {dashed && <ChipBackdrop dashed testID={`${testID}-pill`} tone={{ borderColor: controlBorderOf(theme), backgroundColor: theme.colors.surface }} />}
      <Text style={[s.chipText, s.chipLabel, compact && c.text, { color: ink }]}>
        {dashed && <Text aria-hidden>{PLUS_GLYPH}</Text>}
        {label}
      </Text>
    </Pressable>
  );
}
