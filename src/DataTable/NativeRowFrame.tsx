import React from 'react';
import { Pressable, StyleSheet, type Insets, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import type { RowA11y } from './TableRow';

const ROW_OPEN_SUFFIX = '-open';

type FrameA11y = Pick<RowA11y, 'aria-expanded' | 'aria-selected' | 'role'>;
type OpenerA11y = Omit<RowA11y, 'aria-expanded' | 'aria-selected' | 'role'>;

/** A row's a11y split into what its native frame keeps and what its row-open button carries. */
export interface NativeRowA11y {
  frame: FrameA11y;
  opener: OpenerA11y;
}

type PressHandlers = Pick<PressableProps, 'onHoverIn' | 'onHoverOut' | 'onPressIn' | 'onPressOut'>;

export interface NativeRowFrameProps {
  testID?: string;
  openTestID: string;
  style: StyleProp<ViewStyle>;
  opener: OpenerA11y;
  onPress: () => void;
  handlers: PressHandlers | null;
  layer: React.ReactNode;
  children: React.ReactNode;
  hitSlop?: Insets;
}

/** The test id of a native row's row-open button. */
export function rowOpenTestID(rowTestID: string): string {
  return `${rowTestID}${ROW_OPEN_SUFFIX}`;
}

/** Splits a row's a11y so the native frame is never a button around its cells. */
export function splitRowA11y(a11y: RowA11y): NativeRowA11y {
  const { 'aria-expanded': ariaExpanded, 'aria-selected': ariaSelected, role, ...opener } = a11y;
  return { frame: { 'aria-expanded': ariaExpanded, 'aria-selected': ariaSelected, role }, opener };
}

/** A native interactive row: a non-accessible touch frame with the row-open button beneath its cells. */
export function NativeRowFrame({ testID, openTestID, style, opener, onPress, handlers, layer, children, hitSlop }: NativeRowFrameProps): React.ReactElement {
  return (
    <Pressable accessible={false} focusable={false} hitSlop={hitSlop} style={style} testID={testID} onPress={onPress} {...handlers}>
      {layer}
      <Pressable style={StyleSheet.absoluteFill} testID={openTestID} onPress={onPress} {...opener} />
      {children}
    </Pressable>
  );
}
