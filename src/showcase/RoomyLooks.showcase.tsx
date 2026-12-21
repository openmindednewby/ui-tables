import React, { useState } from 'react';
import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { AddFilterMenuLook } from '../FacetFilters/AddFilterMenuLook';
import { AddFilterTitleSize } from '../FacetFilters/AddFilterTitleSize';
import { ColumnRowLook } from '../FacetFilters/ColumnRowLook';
import { FacetKind } from '../FacetFilters/FacetKind';
import { FooterNavLook } from '../FacetFilters/FooterNavLook';
import { MatrixLook } from '../FacetFilters/MatrixLook';
import { ChipLookProvider } from '../FacetFilters/components/ChipLook';
import { ColumnPicker } from '../FacetFilters/components/ColumnPicker';
import { CursorFooter } from '../FacetFilters/components/CursorFooter';
import { FilterChipBar } from '../FacetFilters/components/FilterChipBar';
import type { CursorFooterLabels, FacetDefinition, FacetValues, FilterChipBarLabels } from '../FacetFilters/types';

const NARROW_WIDTH = 336;
const GAP = 16;
const PAGE_SIZE = 50;
const SHOWN = 12;
const COMPACT_BELOW = 768;
const noop = (): void => undefined;

const COLUMNS = [
  { key: 'name', label: 'showcase.roomy.name', locked: true },
  { key: 'status', label: 'showcase.roomy.status' },
];
const COLUMN_LABELS = { title: 'showcase.roomy.columns', toggleHint: 'showcase.roomy.toggleHint', lockedHint: 'showcase.roomy.lockedHint' };
const FOOTER_LABELS: CursorFooterLabels = {
  found: String,
  pageSize: String,
  prev: 'showcase.roomy.prev',
  prevHint: 'showcase.roomy.prevHint',
  next: 'showcase.roomy.next',
  nextHint: 'showcase.roomy.nextHint',
  range: (first, last) => `${String(first)}-${String(last)}`,
};
const BAR_LABELS: FilterChipBarLabels = {
  addFilter: 'showcase.roomy.addFilter',
  addFilterHint: 'showcase.roomy.addFilterHint',
  reset: 'showcase.roomy.reset',
  resetHint: 'showcase.roomy.resetHint',
  remove: () => 'showcase.roomy.remove',
  removeHint: 'showcase.roomy.removeHint',
  editHint: 'showcase.roomy.editHint',
  optionHint: 'showcase.roomy.optionHint',
  allSelected: 'showcase.roomy.any',
  countSelected: String,
};
const CHECKS: FacetDefinition = {
  key: 'check',
  label: 'showcase.roomy.check',
  kind: FacetKind.Matrix,
  options: [],
  matrix: {
    rows: [{ value: 'face', label: 'showcase.roomy.face' }],
    columns: [{ value: 'passed', label: 'showcase.roomy.passed' }],
    look: MatrixLook.Roomy,
  },
};
const NOTE: FacetDefinition = { key: 'note', label: 'showcase.roomy.note', options: [] };

export interface RoomyLooksShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: roomy column rows, the 15 px Add filter title, the roomy matrix editor and the footer whose text buttons wrap on a phone. */
export function RoomyLooksShowcase({ theme }: RoomyLooksShowcaseProps): React.ReactElement {
  const [visible, setVisible] = useState(['name', 'status']);
  const [values, setValues] = useState<FacetValues>({});
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <View style={{ maxWidth: NARROW_WIDTH, gap: GAP }}>
        <ColumnPicker columns={COLUMNS} labels={COLUMN_LABELS} rowLook={ColumnRowLook.Roomy} testIDPrefix="roomy-showcase" visible={visible} onChange={setVisible} />
        <ColumnPicker columns={COLUMNS} labels={COLUMN_LABELS} rowLook={ColumnRowLook.RoomyPlain} testIDPrefix="roomy-plain-showcase" visible={visible} onChange={setVisible} />
        <ChipLookProvider look={{ addMenu: AddFilterMenuLook.TwoPane, addMenuTitle: AddFilterTitleSize.Editor }}>
          <FilterChipBar facets={[CHECKS, NOTE]} labels={BAR_LABELS} pinnedKeys={[CHECKS.key]} testIDPrefix="roomy-showcase" values={values} onChange={setValues} />
        </ChipLookProvider>
        <CursorFooter compactBelow={COMPACT_BELOW} hasNext hasPrev={false} labels={FOOTER_LABELS} navLook={FooterNavLook.TextWrap} pageIndex={0} shown={SHOWN} size={PAGE_SIZE} testIDPrefix="roomy-showcase" total={null} onNext={noop} onPrev={noop} />
      </View>
    </UiProvider>
  );
}
