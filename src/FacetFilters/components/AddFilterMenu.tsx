import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { ToggleRole } from '../ToggleRole';
import { useMenuKeys } from '../hooks/useMenuKeys';
import { useWindowCap } from '../hooks/useWindowCap';
import type { FacetTestIds } from '../testIds';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { groupFacets, hasFacetGroups } from '../utils/groupFacets';
import { useAddFilterExtras } from './AddFilterExtras';
import { ListSearchField } from './ListSearchField';
import { panelStyle } from './panelStyle';
import { QuickViewChips } from './QuickViewChips';
import { ToggleOption } from './ToggleOption';

const s = StyleSheet.create({ group: { fontSize: 12, fontWeight: '700', paddingTop: 8 } });

export interface AddFilterMenuProps {
  facets: readonly FacetDefinition[];
  hint: string;
  ids: FacetTestIds;
  onPick: (key: string) => void;
  onClose?: () => void;
  labels?: Pick<FilterChipBarLabels, 'searchPlaceholder' | 'searchHint'>;
}

/** The Add filter list, capped to the window and scrolling inside: quick views, then one row per facet not yet shown, grouped and searchable when facets name a group. */
export function AddFilterMenu({ facets, hint, ids, onPick, onClose, labels }: AddFilterMenuProps): React.ReactElement {
  const { theme } = useUi();
  const extras = useAddFilterExtras();
  const cap = useWindowCap();
  const [query, setQuery] = useState('');
  const grouped = hasFacetGroups(facets);
  const sections = groupFacets(facets, grouped ? query : '');
  useMenuKeys(ids.addMenu, ids.addFacet(''), onClose);
  const placeholder = labels?.searchPlaceholder ?? hint;
  const pickFirst = (): void => {
    const first = sections[0]?.facets[0];
    if (first !== undefined) onPick(first.key);
  };
  return (
    <View ref={cap.ref} style={[panelStyle(theme.colors), { maxHeight: cap.maxHeight }]} testID={ids.addMenu}>
      <ScrollView testID={`${ids.addMenu}-scroll`}>
      {extras !== null && extras.menuQuickViewsEnabled !== false && <QuickViewChips extras={extras} ids={ids} />}
      {grouped && <ListSearchField hint={labels?.searchHint ?? hint} label={placeholder} onChangeText={setQuery} onSubmit={pickFirst} placeholder={placeholder} testID={ids.addSearch} value={query} />}
      {sections.map((section) => (
        <View key={section.key} testID={section.key === '' ? undefined : ids.addGroup(section.key)}>
          {section.label !== '' && <Text accessibilityRole="header" style={[s.group, { color: theme.colors.textSecondary }]}>{section.label}</Text>}
          {section.facets.map((f) => (
            <ToggleOption hint={hint} key={f.key} label={f.label} onPress={() => onPick(f.key)} role={ToggleRole.Checkbox} selected={false} testID={ids.addFacet(f.key)} />
          ))}
        </View>
      ))}
      </ScrollView>
    </View>
  );
}
