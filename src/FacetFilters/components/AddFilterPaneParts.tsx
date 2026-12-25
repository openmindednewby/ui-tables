import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { MIN_TARGET_PX } from '../../minTarget';
import { AddFilterTitleSize } from '../AddFilterTitleSize';
import { useChipLook } from './ChipLook';
import { PREV_GLYPH } from './CursorFooterParts';
import { TextButton } from './TextButton';

const PAD = 8;
const RADIUS = 8;
const FONT = 14;
const SMALL_FONT = 12;
const EDITOR_TITLE_FONT = 15;
const BOLD = '600' as const;

const s = StyleSheet.create({
  row: { minHeight: MIN_TARGET_PX, justifyContent: 'center', paddingHorizontal: PAD, paddingVertical: PAD / 2, borderRadius: RADIUS },
  tab: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: PAD },
  label: { fontSize: FONT, flexShrink: 1 },
  bold: { fontWeight: BOLD },
  editorTitle: { fontSize: EDITOR_TITLE_FONT },
  sub: { fontSize: SMALL_FONT },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: PAD, minHeight: MIN_TARGET_PX },
  back: { minHeight: MIN_TARGET_PX, justifyContent: 'center', flexShrink: 1 },
});

interface GroupTabProps {
  label: string;
  count: number;
  hint: string;
  selected: boolean;
  onPress: () => void;
  testID: string;
}

/** One group of the Add filter panes with its field count in `data-count`. */
export function GroupTab({ label, count, hint, selected, onPress, testID }: GroupTabProps): React.ReactElement {
  const { theme } = useUi();
  return (
    <Pressable accessibilityHint={hint} accessibilityLabel={label} accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress} style={[s.row, s.tab, selected && { backgroundColor: theme.colors.background }]} testID={testID} {...{ dataSet: { count: String(count) } }}>
      <Text style={[s.label, selected && s.bold, { color: theme.colors.text }]}>{label}</Text>
      <Text style={[s.sub, { color: theme.colors.textSecondary }]}>{String(count)}</Text>
    </Pressable>
  );
}

interface FieldRowProps {
  label: string;
  description?: string;
  hint: string;
  onPress: () => void;
  testID: string;
}

/** One field of the Add filter panes: its label with an optional sub-line under it. */
export function FieldRow({ label, description, hint, onPress, testID }: FieldRowProps): React.ReactElement {
  const { theme } = useUi();
  return (
    <Pressable accessibilityHint={hint} accessibilityLabel={label} accessibilityRole="button" onPress={onPress} style={s.row} testID={testID}>
      <Text style={[s.label, s.bold, { color: theme.colors.text }]}>{label}</Text>
      {description !== undefined && description !== '' && <Text style={[s.sub, { color: theme.colors.textSecondary }]}>{description}</Text>}
    </Pressable>
  );
}

interface PaneHeaderProps {
  title: string;
  backLabel?: string;
  backHint: string;
  onBack: () => void;
  closeLabel: string;
  closeHint: string;
  onClose: () => void;
  testIDPrefix: string;
}

/** The panes' header: the title, or a back button naming the open group, then Close. */
export function PaneHeader({ title, backLabel, backHint, onBack, closeLabel, closeHint, onClose, testIDPrefix }: PaneHeaderProps): React.ReactElement {
  const { theme } = useUi();
  const titleSize = useChipLook().addMenuTitle === AddFilterTitleSize.Editor ? s.editorTitle : null;
  return (
    <View style={s.header}>
      {backLabel === undefined ? (
        <Text accessibilityRole="header" style={[s.label, s.bold, titleSize, { color: theme.colors.text }]}>{title}</Text>
      ) : (
        <Pressable accessibilityHint={backHint} accessibilityLabel={backLabel} accessibilityRole="button" onPress={onBack} style={s.back} testID={`${testIDPrefix}-back`}>
          <Text style={[s.label, s.bold, { color: theme.colors.text }]}>
            <Text aria-hidden>{`${PREV_GLYPH} `}</Text>
            {backLabel}
          </Text>
        </Pressable>
      )}
      <TextButton hint={closeHint} label={closeLabel} onPress={onClose} testID={`${testIDPrefix}-close`} />
    </View>
  );
}
