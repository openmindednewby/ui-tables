import React, { useRef, useState } from 'react';
import { Modal, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { POPOVER_WIDTH, editorStyles as e } from './editorStyles';
import type { FacetPopoverProps, EditorAnchor } from './FacetPopover';
import { revealStyle } from './popoverReveal';

const EDGE = 8;
const FRAME = 2 * (e.popover.padding as number) + 2 * (e.popover.borderWidth as number);

export interface WindowBox {
  width: number;
  height: number;
}

export interface PopoverPlacement extends EditorAnchor {
  maxHeight: number;
}

/** Keeps a popover at a window point inside the window's width. */
export function clampToWindow(point: EditorAnchor, windowWidth: number, width = POPOVER_WIDTH): EditorAnchor {
  const maxLeft = Math.max(0, windowWidth - width - EDGE);
  return { left: Math.min(Math.max(0, point.left), maxLeft), top: point.top };
}

/** Places a popover of the given height inside the window: moved up when it would run past the bottom, capped so a taller one scrolls inside. */
export function placePopover(point: EditorAnchor, window: WindowBox, contentHeight: number, width = POPOVER_WIDTH): PopoverPlacement {
  const maxHeight = Math.max(0, window.height - EDGE * 2);
  const lowestTop = window.height - EDGE - Math.min(contentHeight, maxHeight);
  return { left: clampToWindow(point, window.width, width).left, top: Math.max(EDGE, Math.min(point.top, lowestTop)), maxHeight };
}

/** The wide-screen popover on the overlay layer, placed at the window point of a marker left at the anchor, kept inside the window and hidden until placed. */
export function OverlayPopover({ anchor, onClose, closeLabel, closeHint, testID, width = POPOVER_WIDTH, children }: FacetPopoverProps): React.ReactElement {
  const { theme } = useUi();
  const window = useWindowDimensions();
  const marker = useRef<View>(null);
  const [point, setPoint] = useState<EditorAnchor | null>(null);
  const [contentHeight, setContentHeight] = useState<number | null>(null);
  const measure = (): void => {
    marker.current?.measureInWindow((left, top) => setPoint({ left, top }));
  };
  const at = placePopover(point ?? anchor, window, (contentHeight ?? 0) + FRAME, width);
  const hidden = revealStyle(point, contentHeight);
  const surface = { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, shadowColor: theme.colors.text };
  return (
    <>
      <View onLayout={measure} pointerEvents="none" ref={marker} style={[e.marker, { left: anchor.left, top: anchor.top }]} testID={`${testID}-anchor`} />
      <Modal transparent animationType="none" onRequestClose={onClose} visible>
        <Pressable accessibilityHint={closeHint} accessibilityLabel={closeLabel} accessibilityRole="button" onPress={onClose} style={e.backdrop} testID={`${testID}-backdrop`} />
        <View pointerEvents={hidden === null ? 'auto' : 'none'} style={[e.popover, surface, at, { width }, hidden]} testID={testID}>
          <ScrollView onContentSizeChange={(_w, h) => setContentHeight(h)} testID={`${testID}-scroll`}>{children}</ScrollView>
        </View>
      </Modal>
    </>
  );
}
