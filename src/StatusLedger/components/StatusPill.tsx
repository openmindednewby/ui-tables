import React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { UiText as Text } from '@dloizides/ui-feedback';

import { TONE_GLYPH } from '../constants';
import { softBrandTint } from '../../DataTable/styles';
import { PillVariant } from '../PillVariant';
import type { StatusTone } from '../StatusTone';

const PILL_RADIUS = 999;
const PILL_BORDER = 1;
const PILL_PAD_H = 8;
const PILL_PAD_V = 2;
const PILL_GAP = 6;
const PILL_FONT = 13;
const PILL_WEIGHT = '600' as const;

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: PILL_GAP,
    borderWidth: PILL_BORDER,
    borderRadius: PILL_RADIUS,
    paddingHorizontal: PILL_PAD_H,
    paddingVertical: PILL_PAD_V,
  },
  text: { fontSize: PILL_FONT, fontWeight: PILL_WEIGHT },
  filled: { borderWidth: 0, paddingHorizontal: PILL_PAD_H + PILL_BORDER, paddingVertical: PILL_PAD_V + PILL_BORDER },
});

/** The pill box for a variant: Filled is a borderless tint of the colour, falling back to Outline for a non-hex colour. */
export function pillBox(color: string, variant: PillVariant): ViewStyle {
  const tint = variant === PillVariant.Filled ? softBrandTint(color) : undefined;
  if (tint === undefined) return { borderColor: color };
  return { ...styles.filled, backgroundColor: tint };
}

export interface StatusPillProps {
  label: string;
  tone: StatusTone;
  color: string;
  testID?: string;
  variant?: PillVariant;
  singleLine?: boolean;
}

/** A status label with a tone glyph, so the tone never relies on colour alone; singleLine keeps the label on one line, cut with an ellipsis. */
export function StatusPill({ label, tone, color, testID, variant = PillVariant.Outline, singleLine = false }: StatusPillProps): React.ReactElement {
  return (
    <View accessibilityLabel={label} accessibilityRole="text" style={[styles.pill, pillBox(color, variant)]} testID={testID}>
      <Text aria-hidden style={[styles.text, { color }]}>
        {TONE_GLYPH[tone]}
      </Text>
      <Text numberOfLines={singleLine ? 1 : undefined} style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}
