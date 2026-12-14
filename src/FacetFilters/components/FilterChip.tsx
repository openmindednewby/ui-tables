import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { facetTestIds } from '../testIds';
import { ChipSize } from '../ChipSize';
import { activeDataSet } from './activeDataSet';
import { ChipBackdrop } from './ChipBackdrop';
import { ChipChevron } from './ChipChevron';
import { useChipLook } from './ChipLook';
import { COMPACT_PILL_RADIUS, chipSizeStyles as c } from './chipSizeStyles';
import { chipTone } from './chipTone';
import { facetStyles as s } from './styles';
import { useChipWash } from './useChipWash';

const REMOVE_GLYPH = '×';
const LABEL_SEPARATOR = ': ';

export interface FilterChipProps {
  facetKey: string;
  label: string;
  summary: string;
  open: boolean;
  onPress: () => void;
  onRemove?: () => void;
  editHint: string;
  removeLabel: string;
  removeHint: string;
  active?: boolean;
  testIDPrefix?: string;
  chevron?: boolean;
  /** Overrides the chip button's testID (`<prefix>-chip-<facetKey>` by default). */
  testID?: string;
  /** Runs instead of onPress when the chip is active, so a second click clears a single-select chip. */
  onToggleOff?: () => void;
}

/** An active filter: "Label: values" opens its editor, the cross removes the filter. */
export function FilterChip({ facetKey, label, summary, open, onPress, onRemove, editHint, removeLabel, removeHint, active = true, testIDPrefix, chevron = false, testID, onToggleOff }: FilterChipProps): React.ReactElement {
  const { theme } = useUi();
  const ids = facetTestIds(testIDPrefix);
  const text = `${label}${LABEL_SEPARATOR}${summary}`;
  const compact = useChipLook().size === ChipSize.Compact;
  const tone = chipTone(theme, active);
  const chipID = testID ?? ids.chip(facetKey);
  const wash = useChipWash(compact ? COMPACT_PILL_RADIUS : undefined);
  const press = active && onToggleOff !== undefined ? onToggleOff : onPress;
  return (
    <View style={compact ? c.shell : [s.chip, tone]}>
      {compact && <ChipBackdrop testID={`${chipID}-pill`} tone={tone} wash={wash.layer} />}
      <Pressable
        accessibilityHint={editHint}
        accessibilityLabel={text}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        {...activeDataSet(active)}
        {...wash.handlers}
        onPress={press}
        style={compact ? c.body : s.chipBody}
        testID={chipID}
      >
        {!compact && wash.layer}
        <Text style={[s.chipText, s.wrapAnywhere, compact && c.text, { color: theme.colors.text }]}>
          <Text style={s.chipLabel}>{`${label}${LABEL_SEPARATOR}`}</Text>
          {compact ? <Text style={{ color: theme.colors.textSecondary }}>{summary}</Text> : summary}
          {chevron && <ChipChevron color={theme.colors.textSecondary} />}
        </Text>
      </Pressable>
      {onRemove !== undefined && (
      <Pressable
        accessibilityHint={removeHint}
        accessibilityLabel={removeLabel}
        accessibilityRole="button"
        onPress={onRemove}
        style={s.iconButton}
        testID={ids.chipRemove(facetKey)}
      >
        <Text aria-hidden style={[s.chipText, compact && c.text, { color: theme.colors.textSecondary }]}>
          {REMOVE_GLYPH}
        </Text>
      </Pressable>
      )}
    </View>
  );
}
