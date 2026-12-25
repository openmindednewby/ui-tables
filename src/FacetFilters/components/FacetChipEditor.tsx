import React from 'react';
import { View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { facetTestIds } from '../testIds';
import type { FacetDefinition } from '../types';
import { ToggleOption } from './ToggleOption';
import { ToggleRole } from '../ToggleRole';
import { panelStyle } from './panelStyle';
import { facetStyles as s } from './styles';

export interface FacetChipEditorProps {
  facet: FacetDefinition;
  selected: readonly string[];
  onToggle: (value: string) => void;
  optionHint: string;
  testID?: string;
  testIDPrefix?: string;
}

/** The open facet chip: every option of one facet as a checkbox row. */
export function FacetChipEditor({ facet, selected, onToggle, optionHint, testID, testIDPrefix }: FacetChipEditorProps): React.ReactElement {
  const { theme } = useUi();
  const ids = facetTestIds(testIDPrefix);
  return (
    <View
      accessibilityLabel={facet.label}
      accessibilityRole="list"
      style={panelStyle(theme.colors)}
      testID={testID ?? ids.editor}
    >
      <Text style={[s.panelTitle, { color: theme.colors.textSecondary }]}>{facet.label}</Text>
      {facet.options.map((o) => (
        <ToggleOption
          hint={optionHint}
          key={o.value}
          label={o.label}
          onPress={() => onToggle(o.value)}
          role={ToggleRole.Checkbox}
          selected={selected.includes(o.value)}
          testID={ids.option(facet.key, o.value)}
        />
      ))}
    </View>
  );
}
