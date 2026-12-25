/**
 * ActionButton — the themed Apply / Clear button the declarative bar renders in its actions
 * slot. A bordered pill (primary = brand fill, ghost = bordered) kept in-tree so ui-tables
 * needs no ui-buttons dependency; richer buttons (Export with a spinner) go in the caller's
 * own `actions` slot.
 */
import React, { useContext } from 'react';
import { Pressable } from 'react-native';

import { resolveOnBrand } from '@dloizides/design-tokens';
import { useSelectLookMetrics } from '@dloizides/ui-forms';
import { cornerStyle, UiText as Text, useUi } from '@dloizides/ui-feedback';

import { FiltersCompactActionsContext, FiltersStretchActionsContext } from '../actionSize';
import { filterStyles as s } from '../styles';

const DISABLED_OPACITY = 0.4;
const FULL_OPACITY = 1;
const TRANSPARENT = 'transparent';

export interface ActionButtonProps {
  label: string;
  hint: string;
  tone: 'primary' | 'ghost';
  disabled?: boolean;
  onPress: () => void;
  testID: string;
}

export function ActionButton({ label, hint, tone, disabled = false, onPress, testID }: ActionButtonProps): React.ReactElement {
  const { theme } = useUi();
  const { colors, palette } = theme;
  const isPrimary = tone === 'primary';
  const brand = palette.primary['500'];
  const compact = useContext(FiltersCompactActionsContext);
  const stretch = useContext(FiltersStretchActionsContext);
  const look = useSelectLookMetrics();
  const lookBox = look === undefined || compact ? null : { height: look.height, minHeight: look.height, paddingVertical: 0 };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        s.action,
        compact ? s.actionCompact : null,
        stretch ? s.actionStretch : null,
        lookBox,
        cornerStyle(theme, 'control'),
        {
          borderColor: isPrimary ? brand : colors.border,
          backgroundColor: isPrimary ? brand : TRANSPARENT,
          opacity: disabled ? DISABLED_OPACITY : FULL_OPACITY,
        },
      ]}
      testID={testID}
    >
      <Text style={[s.actionText, compact ? s.actionTextCompact : null, { color: isPrimary ? resolveOnBrand(brand) : colors.text }]}>{label}</Text>
    </Pressable>
  );
}

export default ActionButton;
