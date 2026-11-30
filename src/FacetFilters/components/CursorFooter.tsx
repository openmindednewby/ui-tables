import React from 'react';
import { Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { facetTestIds } from '../testIds';
import type { CursorFooterLabels } from '../types';
import { ChevronButton, FoundCount, NEXT_GLYPH, PREV_GLYPH, RowRange, useCompactFooter } from './CursorFooterParts';
import { TextButton } from './TextButton';
import { facetStyles as s } from './styles';

export interface CursorFooterProps {
  total: number | null;
  size: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  labels: CursorFooterLabels;
  testIDPrefix?: string;
  pageIndex?: number;
  shown?: number;
  compactBelow?: number;
}

/** Footer for a cursor-paged list: found count, page size, Previous, the optional row range and Next. */
export function CursorFooter({ total, size, hasPrev, hasNext, onPrev, onNext, labels, testIDPrefix, pageIndex, shown, compactBelow }: CursorFooterProps): React.ReactElement {
  const { theme } = useUi();
  const compact = useCompactFooter(compactBelow);
  const ids = facetTestIds(testIDPrefix);
  const range = <RowRange format={labels.range} pageIndex={pageIndex} shown={shown} size={size} testID={ids.range} />;
  return (
    <View style={[s.footer, compact && s.footerCompact]} testID={ids.footer}>
      {total !== null && <FoundCount compact={compact} testID={ids.found} text={labels.found(total)} value={labels.foundValue?.(total)} />}
      {!compact && (
        <Text style={[s.chipText, { color: theme.colors.textSecondary }]} testID={ids.pageSize}>
          {labels.pageSize(size)}
        </Text>
      )}
      {compact ? (
        <View style={s.footerNav}>
          <ChevronButton disabled={!hasPrev} glyph={PREV_GLYPH} hint={labels.prevHint} label={labels.prev} onPress={onPrev} testID={ids.prev} />
          {range}
          <ChevronButton disabled={!hasNext} glyph={NEXT_GLYPH} hint={labels.nextHint} label={labels.next} onPress={onNext} testID={ids.next} />
        </View>
      ) : (
        <View style={s.footerNav}>
          <TextButton disabled={!hasPrev} hint={labels.prevHint} label={labels.prev} onPress={onPrev} testID={ids.prev} />
          {range}
          <TextButton disabled={!hasNext} hint={labels.nextHint} label={labels.next} onPress={onNext} testID={ids.next} />
        </View>
      )}
    </View>
  );
}
