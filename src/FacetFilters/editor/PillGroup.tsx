import React from 'react';
import { View } from 'react-native';

import { ChipSize } from '../ChipSize';
import { useChipLook } from '../components/ChipLook';
import { ToggleRole } from '../ToggleRole';
import type { FacetOption } from '../types';
import { TogglePill } from './TogglePill';
import { editorStyles as e } from './editorStyles';

export interface PillGroupProps {
  label: string;
  options: readonly FacetOption[];
  isSelected: (value: string) => boolean;
  onPress: (value: string) => void;
  hint: string;
  role: ToggleRole | `${ToggleRole}`;
  testIDOf: (value: string) => string;
}

/** A wrapping row of toggle pills, one per option. */
export function PillGroup({ label, options, isSelected, onPress, hint, role, testIDOf }: PillGroupProps): React.ReactElement {
  const compact = useChipLook().size === ChipSize.Compact;
  return (
    <View accessibilityLabel={label} accessibilityRole={role === ToggleRole.Radio ? 'radiogroup' : 'list'} style={[e.pills, compact && e.pillsCompact]}>
      {options.map((o) => (
        <TogglePill hint={hint} key={o.value} label={o.label} onPress={() => onPress(o.value)} role={role} selected={isSelected(o.value)} testID={testIDOf(o.value)} tone={o.tone} />
      ))}
    </View>
  );
}
