import React from 'react';
import { Pressable, Text, useWindowDimensions } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { facetStyles as s } from './styles';

const DISABLED_OPACITY = 0.5;
export const PREV_GLYPH = '‹';
export const NEXT_GLYPH = '›';

/** True when the window is narrower than `compactBelow`; false when no breakpoint is given. */
export function useCompactFooter(compactBelow?: number): boolean {
  const { width } = useWindowDimensions();
  return compactBelow !== undefined && width < compactBelow;
}

interface FoundCountProps {
  text: string;
  value?: string;
  compact: boolean;
  testID: string;
}

/** The found count; when `value` occurs in `text` only that part is bold, otherwise the whole text is. */
export function FoundCount({ text, value, compact, testID }: FoundCountProps): React.ReactElement {
  const { theme } = useUi();
  const at = value === undefined || value === '' ? -1 : text.indexOf(value);
  const lines = compact ? 1 : undefined;
  if (value === undefined || at < 0) {
    return (
      <Text numberOfLines={lines} style={[s.chipText, s.chipLabel, s.footerCount, { color: theme.colors.text }]} testID={testID}>
        {text}
      </Text>
    );
  }
  return (
    <Text numberOfLines={lines} style={[s.chipText, s.footerCount, { color: theme.colors.text }]} testID={testID}>
      {text.slice(0, at)}
      <Text style={[s.chipLabel, s.footerRange]} testID={`${testID}-value`}>
        {value}
      </Text>
      {text.slice(at + value.length)}
    </Text>
  );
}

interface RowRangeProps {
  pageIndex?: number;
  shown?: number;
  size: number;
  format?: (first: number, last: number) => string;
  testID: string;
}

/** The "first-last" row range of the current page; nothing when the page is empty or unformatted. */
export function RowRange({ pageIndex, shown, size, format, testID }: RowRangeProps): React.ReactElement | null {
  const { theme } = useUi();
  if (pageIndex === undefined || shown === undefined || shown <= 0 || format === undefined) return null;
  const first = pageIndex * size + 1;
  return (
    <Text style={[s.chipText, s.footerRange, { color: theme.colors.textSecondary }]} testID={testID}>
      {format(first, first + shown - 1)}
    </Text>
  );
}

interface ChevronButtonProps {
  glyph: string;
  label: string;
  hint: string;
  disabled: boolean;
  onPress: () => void;
  testID: string;
}

/** A 44 px chevron-only page button; the translated label stays its accessible name. */
export function ChevronButton({ glyph, label, hint, disabled, onPress, testID }: ChevronButtonProps): React.ReactElement {
  const { theme } = useUi();
  return (
    <Pressable
      accessibilityHint={hint}
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={disabled ? { disabled } : undefined}
      disabled={disabled}
      onPress={onPress}
      style={[s.iconButton, disabled && { opacity: DISABLED_OPACITY }]}
      testID={testID}
    >
      <Text aria-hidden style={[s.footerChevron, { color: theme.colors.text }]}>
        {glyph}
      </Text>
    </Pressable>
  );
}
