import React from 'react';
import { View } from 'react-native';

import type { ChipTone } from './chipTone';
import { chipSizeStyles as c } from './chipSizeStyles';

export interface ChipBackdropProps {
  tone: ChipTone;
  dashed?: boolean;
  testID?: string;
  /** The hover and press wash, drawn in the pill's exact box and radius. */
  wash?: React.ReactNode;
}

/** The thin pill drawn behind a compact chip; its testID sits on a layer the size of the 44 px tap box, the pill is drawn inset inside it. */
export function ChipBackdrop({ tone, dashed = false, testID, wash }: ChipBackdropProps): React.ReactElement {
  return (
    <View aria-hidden pointerEvents="none" style={c.hitBox} testID={testID}>
      <View style={[c.backdrop, tone, dashed && c.dashed]} />
      {wash !== undefined && <View pointerEvents="none" style={c.washBox}>{wash}</View>}
    </View>
  );
}
