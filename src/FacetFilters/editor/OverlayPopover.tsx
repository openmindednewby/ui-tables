import React, { useRef, useState } from 'react';
import { Modal, Pressable, View, useWindowDimensions } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { POPOVER_WIDTH, editorStyles as e } from './editorStyles';
import type { FacetPopoverProps, EditorAnchor } from './FacetPopover';

const EDGE = 8;

/** Keeps a popover at a window point inside the window's width. */
export function clampToWindow(point: EditorAnchor, windowWidth: number): EditorAnchor {
  const maxLeft = Math.max(0, windowWidth - POPOVER_WIDTH - EDGE);
  return { left: Math.min(Math.max(0, point.left), maxLeft), top: point.top };
}

/** The wide-screen popover on the overlay layer, placed at the window point of a marker left at the anchor. */
export function OverlayPopover({ anchor, onClose, closeLabel, closeHint, testID, children }: FacetPopoverProps): React.ReactElement {
  const { theme } = useUi();
  const { width } = useWindowDimensions();
  const marker = useRef<View>(null);
  const [point, setPoint] = useState<EditorAnchor>(anchor);
  const measure = (): void => {
    marker.current?.measureInWindow((left, top) => setPoint({ left, top }));
  };
  const at = clampToWindow(point, width);
  const surface = { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, shadowColor: theme.colors.text };
  return (
    <>
      <View onLayout={measure} pointerEvents="none" ref={marker} style={[e.marker, { left: anchor.left, top: anchor.top }]} testID={`${testID}-anchor`} />
      <Modal transparent animationType="none" onRequestClose={onClose} visible>
        <Pressable accessibilityHint={closeHint} accessibilityLabel={closeLabel} accessibilityRole="button" onPress={onClose} style={e.backdrop} testID={`${testID}-backdrop`} />
        <View style={[e.popover, surface, { left: at.left, top: at.top }]} testID={testID}>
          {children}
        </View>
      </Modal>
    </>
  );
}
