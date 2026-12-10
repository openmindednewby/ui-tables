import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { CARD_STACK_BREAKPOINT } from '../../DataTable/constants';
import type { EditorAnchor } from '../editor/FacetPopover';
import { FacetPopover } from '../editor/FacetPopover';
import { useMenuKeys } from '../hooks/useMenuKeys';
import type { FacetTestIds } from '../testIds';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { groupFacets, type FacetSection } from '../utils/groupFacets';
import { FieldRow, GroupTab, PaneHeader } from './AddFilterPaneParts';
import { ListSearchField } from './ListSearchField';

export const TWO_PANE_WIDTH = 600;
const GROUP_COLUMN = 200;
const GAP = 8;

const s = StyleSheet.create({
  stack: { gap: GAP },
  panes: { flexDirection: 'row', minHeight: 0 },
  groups: { width: GROUP_COLUMN, borderRightWidth: 1, paddingRight: GAP },
  fields: { flex: 1, paddingLeft: GAP },
});

export type AddFilterPanesLabels = Pick<FilterChipBarLabels, 'addFilter' | 'addFilterHint' | 'done' | 'doneHint' | 'backHint' | 'searchPlaceholder' | 'searchHint'>;

export interface AddFilterPanesProps {
  anchor: EditorAnchor;
  facets: readonly FacetDefinition[];
  ids: FacetTestIds;
  labels: AddFilterPanesLabels;
  onPick: (key: string) => void;
  onClose: () => void;
}

const sectionLabel = (section: FacetSection, labels: AddFilterPanesLabels): string => (section.label === '' ? labels.addFilter : section.label);

/** Add filter as a two-pane popover of groups and fields; on a phone a sheet that steps into one group. */
export function AddFilterPanes({ anchor, facets, ids, labels, onPick, onClose }: AddFilterPanesProps): React.ReactElement {
  const { theme } = useUi();
  const wide = useWindowDimensions().width >= CARD_STACK_BREAKPOINT;
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<string | null>(null);
  const sections = groupFacets(facets, query);
  useMenuKeys(ids.addMenu, ids.addFacet(''), onClose);
  const activeKey = picked ?? (wide ? sections[0]?.key ?? null : null);
  const active = sections.find((section) => section.key === activeKey);
  const closeLabel = labels.done ?? labels.addFilter;
  const closeHint = labels.doneHint ?? labels.addFilterHint;
  const placeholder = labels.searchPlaceholder ?? labels.addFilterHint;
  const groupList = sections.map((section) => (
    <GroupTab count={section.facets.length} hint={labels.addFilterHint} key={section.key} label={sectionLabel(section, labels)} onPress={() => setPicked(section.key)} selected={wide && section.key === activeKey} testID={`${ids.addMenu}-tab-${section.key}`} />
  ));
  const fieldList = active?.facets.map((f) => <FieldRow description={f.description} hint={labels.addFilterHint} key={f.key} label={f.label} onPress={() => onPick(f.key)} testID={ids.addFacet(f.key)} />);
  const stepped = !wide && active !== undefined;
  return (
    <FacetPopover anchor={anchor} closeHint={closeHint} closeLabel={closeLabel} onClose={onClose} testID={`${ids.addMenu}-popover`} width={TWO_PANE_WIDTH}>
      <View style={s.stack} testID={ids.addMenu}>
        <PaneHeader backHint={labels.backHint ?? labels.addFilterHint} backLabel={stepped ? sectionLabel(active, labels) : undefined} closeHint={closeHint} closeLabel={closeLabel} onBack={() => setPicked(null)} onClose={onClose} testIDPrefix={ids.addMenu} title={labels.addFilter} />
        {!stepped && <ListSearchField hint={labels.searchHint ?? labels.addFilterHint} label={placeholder} onChangeText={setQuery} onSubmit={() => setPicked(sections[0]?.key ?? null)} placeholder={placeholder} testID={ids.addSearch} value={query} />}
        {wide ? (
          <View style={s.panes}>
            <ScrollView style={[s.groups, { borderColor: theme.colors.border }]}>{groupList}</ScrollView>
            <ScrollView style={s.fields}>{fieldList}</ScrollView>
          </View>
        ) : (
          <ScrollView>{stepped ? fieldList : groupList}</ScrollView>
        )}
      </View>
    </FacetPopover>
  );
}
