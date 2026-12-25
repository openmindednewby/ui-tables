import React from 'react';
import { Pressable, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import type { FacetOption } from '../types';
import { spaceKeyProps } from '../utils/spaceKeyProps';
import { editorStyles as e } from './editorStyles';
import { strongBrand } from './strongBrand';

export interface SegmentedChoiceProps {
  label: string;
  options: readonly FacetOption[];
  selected: string | null;
  onPick: (value: string) => void;
  hint: string;
  testIDOf: (value: string) => string;
  /** When set, pressing the picked segment picks this value instead, so a second click clears the choice. */
  offValue?: string;
}

/** One-of-many choice drawn as a segmented control; the picked segment is raised and outlined. */
export function SegmentedChoice({ label, options, selected, onPick, hint, testIDOf, offValue }: SegmentedChoiceProps): React.ReactElement {
  const { theme } = useUi();
  const picked = { backgroundColor: theme.colors.surface, borderColor: strongBrand(theme) };
  return (
    <View accessibilityLabel={label} accessibilityRole="radiogroup" style={[e.seg, { borderColor: theme.colors.textSecondary, backgroundColor: theme.colors.background }]}>
      {options.map((o) => {
        const on = o.value === selected;
        const pick = (): void => onPick(on && offValue !== undefined ? offValue : o.value);
        return (
          <Pressable
            {...spaceKeyProps(pick)}
            accessibilityHint={hint}
            accessibilityLabel={o.label}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            aria-checked={on}
            key={o.value}
            onPress={pick}
            style={[e.segItem, on && picked]}
            testID={testIDOf(o.value)}
          >
            <Text numberOfLines={1} style={[e.pillText, on && e.pillTextOn, { color: theme.colors.text }]}>
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
