import React from 'react';
import { Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { facetTestIds } from '../testIds';
import type { CursorFooterLabels } from '../types';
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
}

interface RowRangeProps {
  pageIndex?: number;
  shown?: number;
  size: number;
  format?: (first: number, last: number) => string;
  testID: string;
}

function RowRange({ pageIndex, shown, size, format, testID }: RowRangeProps): React.ReactElement | null {
  const { theme } = useUi();
  if (pageIndex === undefined || shown === undefined || shown <= 0 || format === undefined) return null;
  const first = pageIndex * size + 1;
  return (
    <Text style={[s.chipText, s.footerRange, { color: theme.colors.textSecondary }]} testID={testID}>
      {format(first, first + shown - 1)}
    </Text>
  );
}

/** Footer for a cursor-paged list: found count, page size, Previous, the optional row range and Next. */
export function CursorFooter({ total, size, hasPrev, hasNext, onPrev, onNext, labels, testIDPrefix, pageIndex, shown }: CursorFooterProps): React.ReactElement {
  const { theme } = useUi();
  const ids = facetTestIds(testIDPrefix);
  return (
    <View style={s.footer} testID={ids.footer}>
      {total !== null && (
        <Text style={[s.chipText, s.chipLabel, { color: theme.colors.text }]} testID={ids.found}>
          {labels.found(total)}
        </Text>
      )}
      <Text style={[s.chipText, { color: theme.colors.textSecondary }]} testID={ids.pageSize}>
        {labels.pageSize(size)}
      </Text>
      <View style={s.footerNav}>
        <TextButton disabled={!hasPrev} hint={labels.prevHint} label={labels.prev} onPress={onPrev} testID={ids.prev} />
        <RowRange format={labels.range} pageIndex={pageIndex} shown={shown} size={size} testID={ids.range} />
        <TextButton disabled={!hasNext} hint={labels.nextHint} label={labels.next} onPress={onNext} testID={ids.next} />
      </View>
    </View>
  );
}
