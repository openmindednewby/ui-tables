import React from 'react';
import { Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { facetTestIds } from '../testIds';
import type { CursorFooterLabels } from '../types';
import { PageNavButton, FoundCount, NEXT_GLYPH, PREV_GLYPH, RowRange, useCompactFooter } from './CursorFooterParts';
import { FooterNavLook } from '../FooterNavLook';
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
  navLook?: FooterNavLook;
  pageSizeSlot?: React.ReactNode;
}

/** Footer for a cursor-paged list: found count, page size (or the `pageSizeSlot` menu, shown at every width), Previous, the optional row range and Next. */
export function CursorFooter({ total, size, hasPrev, hasNext, onPrev, onNext, labels, testIDPrefix, pageIndex, shown, compactBelow, navLook = FooterNavLook.Icons, pageSizeSlot }: CursorFooterProps): React.ReactElement {
  const { theme } = useUi();
  const compact = useCompactFooter(compactBelow);
  const ids = facetTestIds(testIDPrefix);
  const range = <RowRange format={labels.range} pageIndex={pageIndex} shown={shown} size={size} testID={ids.range} />;
  return (
    <View style={[s.footer, compact && s.footerCompact]} testID={ids.footer}>
      {total !== null && <FoundCount compact={compact} testID={ids.found} text={labels.found(total)} value={labels.foundValue?.(total)} />}
      {pageSizeSlot}
      {pageSizeSlot === undefined && !compact && (
        <Text style={[s.chipText, { color: theme.colors.textSecondary }]} testID={ids.pageSize}>
          {labels.pageSize(size)}
        </Text>
      )}
      <View style={s.footerNav}>
        <PageNavButton compact={compact} disabled={!hasPrev} glyph={PREV_GLYPH} glyphAfter={false} hint={labels.prevHint} label={labels.prev} look={navLook} onPress={onPrev} testID={ids.prev} />
        {range}
        <PageNavButton compact={compact} disabled={!hasNext} glyph={NEXT_GLYPH} glyphAfter hint={labels.nextHint} label={labels.next} look={navLook} onPress={onNext} testID={ids.next} />
      </View>
    </View>
  );
}
