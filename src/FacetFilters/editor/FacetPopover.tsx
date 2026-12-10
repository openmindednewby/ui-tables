import React from 'react';
import { Modal, Pressable, View, useWindowDimensions } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { CARD_STACK_BREAKPOINT } from '../../DataTable/constants';
import { editorStyles as e } from './editorStyles';
import { OverlayPopover } from './OverlayPopover';
import { InSheet } from './SheetOptions';
import { useOnePopover } from '../hooks/useOnePopover';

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
  width?: number;
  children: React.ReactNode;
}

/** The chip editor shell: a popover on wide screens, a bottom sheet kept inside the visible screen on phones. */
export function FacetPopover({ anchor, onClose, closeLabel, closeHint, testID, width: popoverWidth, children }: FacetPopoverProps): React.ReactElement {
  const { theme } = useUi();
  const { height, width } = useWindowDimensions();
  useOnePopover(onClose);
  const surface = { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, shadowColor: theme.colors.text };
  if (width >= CARD_STACK_BREAKPOINT) {
    return <OverlayPopover anchor={anchor} closeHint={closeHint} closeLabel={closeLabel} onClose={onClose} testID={testID} width={popoverWidth}>{children}</OverlayPopover>;
  }
  return (
    <Modal transparent animationType="slide" onRequestClose={onClose} visible>
      <View style={e.modalRoot}>
        <Pressable accessibilityHint={closeHint} accessibilityLabel={closeLabel} accessibilityRole="button" onPress={onClose} style={[e.scrim, { backgroundColor: theme.colors.text }]} testID={`${testID}-scrim`} />
        <View pointerEvents="box-none" style={[e.sheetArea, { maxHeight: height }]} testID={`${testID}-area`}>
          <View style={[e.sheet, surface]} testID={testID}>
            <InSheet>{children}</InSheet>
          </View>
        </View>
      </View>
    </Modal>
  );
}
