import React from 'react';
import { Modal, Pressable, View, useWindowDimensions } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { CARD_STACK_BREAKPOINT } from '../../DataTable/constants';
import { editorStyles as e } from './editorStyles';
import { OverlayPopover } from './OverlayPopover';

export interface EditorAnchor {
  left: number;
  top: number;
}

export interface FacetPopoverProps {
  anchor: EditorAnchor;
  onClose: () => void;
  closeLabel: string;
  closeHint: string;
  testID: string;
  children: React.ReactNode;
}

/** The chip editor shell: an overlay-layer popover under the chip on wide screens, a bottom sheet over a scrim on phones. */
export function FacetPopover({ anchor, onClose, closeLabel, closeHint, testID, children }: FacetPopoverProps): React.ReactElement {
  const { theme } = useUi();
  const { width } = useWindowDimensions();
  const surface = { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, shadowColor: theme.colors.text };
  if (width >= CARD_STACK_BREAKPOINT) {
    return <OverlayPopover anchor={anchor} closeHint={closeHint} closeLabel={closeLabel} onClose={onClose} testID={testID}>{children}</OverlayPopover>;
  }
  return (
    <Modal transparent animationType="slide" onRequestClose={onClose} visible>
      <View style={e.modalRoot}>
        <Pressable accessibilityHint={closeHint} accessibilityLabel={closeLabel} accessibilityRole="button" onPress={onClose} style={[e.scrim, { backgroundColor: theme.colors.text }]} testID={`${testID}-scrim`} />
        <View style={[e.sheet, surface]} testID={testID}>
          {children}
        </View>
      </View>
    </Modal>
  );
}
