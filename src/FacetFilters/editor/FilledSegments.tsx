import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { MIN_TARGET_PX } from '../../minTarget';
import type { FacetOption } from '../types';
import { spaceKeyProps } from '../utils/spaceKeyProps';
import { strongBrand } from './strongBrand';

const RADIUS = 8;
const PAD_H = 12;
const FONT = 14;

const s = StyleSheet.create({
  bar: { flexDirection: 'row', flexWrap: 'wrap', borderWidth: 1, borderRadius: RADIUS, overflow: 'hidden', alignSelf: 'flex-start' },
  item: { minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX, alignItems: 'center', justifyContent: 'center', paddingHorizontal: PAD_H },
  divider: { borderLeftWidth: 1 },
  text: { fontSize: FONT },
  textOn: { fontWeight: '700' },
});

export interface FilledSegmentsProps {
  label: string;
  options: readonly FacetOption[];
  isOn: (value: string) => boolean;
  onPress: (value: string) => void;
  hint: string;
  multiple?: boolean;
  testIDOf: (value: string) => string;
}

/** A joined row of segments; picked segments are filled with the strong brand step. Multiple makes them checkboxes, else radios. */
export function FilledSegments({ label, options, isOn, onPress, hint, multiple = false, testIDOf }: FilledSegmentsProps): React.ReactElement {
  const { theme } = useUi();
  const fill = strongBrand(theme);
  const role = multiple ? 'checkbox' : 'radio';
  return (
    <View accessibilityLabel={label} accessibilityRole={multiple ? undefined : 'radiogroup'} style={[s.bar, { borderColor: theme.colors.border }]}>
      {options.map((o, i) => {
        const on = isOn(o.value);
        return (
          <Pressable
            {...spaceKeyProps(() => onPress(o.value))}
            accessibilityHint={hint}
            accessibilityLabel={`${label} ${o.label}`}
            accessibilityRole={role}
            accessibilityState={{ checked: on }}
            aria-checked={on}
            key={o.value}
            onPress={() => onPress(o.value)}
            style={[s.item, i > 0 && s.divider, { borderColor: theme.colors.border, backgroundColor: on ? fill : theme.colors.surface }]}
            testID={testIDOf(o.value)}
          >
            <Text numberOfLines={1} style={[s.text, on && s.textOn, { color: on ? theme.colors.surface : theme.colors.text }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
