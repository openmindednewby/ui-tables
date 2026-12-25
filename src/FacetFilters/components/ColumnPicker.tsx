import React from 'react';
import { View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { facetTestIds } from '../testIds';
import type { ColumnOption, ColumnPickerLabels } from '../types';
import { toggleColumn } from '../utils/columns';
import { ToggleOption } from './ToggleOption';
import { ColumnRowLook } from '../ColumnRowLook';
import { ToggleRole } from '../ToggleRole';
import { panelStyle } from './panelStyle';
import { facetStyles as s } from './styles';

export interface ColumnPickerProps {
  columns: readonly ColumnOption[];
  visible: readonly string[];
  onChange: (visible: string[]) => void;
  labels: ColumnPickerLabels;
  testID?: string;
  testIDPrefix?: string;
  rowLook?: ColumnRowLook;
}

/** Shows or hides table columns; locked columns stay on and say so in their hint. */
export function ColumnPicker({ columns, visible, onChange, labels, testID, testIDPrefix, rowLook = ColumnRowLook.Standard }: ColumnPickerProps): React.ReactElement {
  const { theme } = useUi();
  const ids = facetTestIds(testIDPrefix);
  const plain = rowLook === ColumnRowLook.RoomyPlain;
  const roomy = plain || rowLook === ColumnRowLook.Roomy;
  return (
    <View accessibilityLabel={labels.title} style={[panelStyle(theme.colors), roomy && s.panelJoined]} testID={testID ?? ids.columnPicker}>
      <Text style={[s.panelTitle, { color: theme.colors.textSecondary }]}>{labels.title}</Text>
      {columns.map((c) => (
        <ToggleOption
          disabled={c.locked === true}
          hint={c.locked === true ? labels.lockedHint : labels.toggleHint}
          key={c.key}
          label={c.label}
          markEnabled={!plain}
          onPress={() => onChange(toggleColumn(columns, visible, c.key))}
          role={ToggleRole.Checkbox}
          roomy={roomy}
          selected={c.locked === true || visible.includes(c.key)}
          testID={ids.columnToggle(c.key)}
        />
      ))}
    </View>
  );
}
