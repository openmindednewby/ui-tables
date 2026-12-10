import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { CursorFooter } from '../FacetFilters/components/CursorFooter';
import { QuickViewTiles } from '../FacetFilters/components/QuickViewTiles';
import type { CursorFooterLabels } from '../FacetFilters/types';

const MAX_WIDTH = 720;
const PADDING = 16;
const GAP = 16;
const PAGE_SIZE = 50;
const TOTAL = 240;

const VIEWS = [
  { key: 'waiting', label: 'showcase.quickView.waiting', hint: 'showcase.quickView.hint', count: 200, countLabel: '200+' },
  { key: 'open', label: 'showcase.quickView.open', hint: 'showcase.quickView.hint', count: 12 },
];

const LABELS: CursorFooterLabels = {
  found: (n) => `showcase.pager.found ${String(n)}`,
  pageSize: (n) => `showcase.pager.pageSize ${String(n)}`,
  prev: 'showcase.pager.prev',
  prevHint: 'showcase.pager.prevHint',
  next: 'showcase.pager.next',
  nextHint: 'showcase.pager.nextHint',
};

export interface QuickViewPagerShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: quick-view tiles with one picked, over a cursor footer whose page size is an app menu in the slot. */
export function QuickViewPagerShowcase({ theme }: QuickViewPagerShowcaseProps): React.ReactElement {
  const [picked, setPicked] = useState('waiting');
  const views = VIEWS.map((view) => ({ ...view, selected: view.key === picked }));
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <View style={{ maxWidth: MAX_WIDTH, padding: PADDING, gap: GAP }}>
        <QuickViewTiles quickViews={views} testIDPrefix="qv-showcase" onQuickView={(key) => setPicked(key === picked ? '' : key)} />
        <CursorFooter hasNext hasPrev={false} labels={LABELS} pageSizeSlot={<Text testID="qv-showcase-size">{`${String(PAGE_SIZE)} ▾`}</Text>} size={PAGE_SIZE} testIDPrefix="qv-showcase" total={TOTAL} onNext={() => undefined} onPrev={() => undefined} />
      </View>
    </UiProvider>
  );
}
