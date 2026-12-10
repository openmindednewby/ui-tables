import React from 'react';
import { Text } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { ToggleRole } from '../ToggleRole';
import type { DateFieldChipLabels, DateFilterValue, FacetOption } from '../types';
import { PillGroup } from './PillGroup';
import { SegmentedChoice } from './SegmentedChoice';
import { editorStyles as e } from './editorStyles';

export interface DatePillsBodyProps {
  fields: readonly FacetOption[];
  ranges: readonly FacetOption[];
  value: DateFilterValue | null;
  current: DateFilterValue | null;
  onChange: (value: DateFilterValue | null) => void;
  labels: DateFieldChipLabels;
  fieldID: (field: string) => string;
  rangeID: (range: string) => string;
  withFields: boolean;
}

/** The which-date editor in the pill look: the date as a segmented choice, the range as pills. */
export function DatePillsBody({ fields, ranges, value, current, onChange, labels, fieldID, rangeID, withFields }: DatePillsBodyProps): React.ReactElement {
  const { theme } = useUi();
  const muted = { color: theme.colors.textSecondary };
  return (
    <>
      {withFields && <Text style={[e.group, muted]}>{labels.fieldGroup}</Text>}
      {withFields && <SegmentedChoice hint={labels.fieldHint} label={labels.fieldGroup} onPick={(f) => onChange({ field: f, range: current?.range ?? f })} options={fields} selected={value?.field ?? null} testIDOf={fieldID} />}
      <Text style={[e.group, muted]}>{labels.rangeGroup}</Text>
      <PillGroup hint={labels.rangeHint} isSelected={(r) => value?.range === r} label={labels.rangeGroup} onPress={(r) => onChange({ field: current?.field ?? r, range: r })} options={ranges} role={ToggleRole.Radio} testIDOf={rangeID} />
    </>
  );
}
