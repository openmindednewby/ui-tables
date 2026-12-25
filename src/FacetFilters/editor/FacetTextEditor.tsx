import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { ListSearchField } from '../components/ListSearchField';
import { TextButton } from '../components/TextButton';
import type { FacetDefinition, FacetValues, FilterChipBarLabels } from '../types';
import { setSingleFacetValue } from '../utils/facetKinds';
import { editorStyles as e } from './editorStyles';

const s = StyleSheet.create({ error: { fontSize: 13 } });

export interface FacetTextEditorProps {
  facet: FacetDefinition;
  values: FacetValues;
  onApply: (values: FacetValues) => void;
  labels: FilterChipBarLabels;
  idOf: (part?: string) => string;
}

/** A free-text facet: Enter or Apply sets the trimmed text, blank clears it, and the facet's `validate` error blocks both. */
export function FacetTextEditor({ facet, values, onApply, labels, idOf }: FacetTextEditorProps): React.ReactElement {
  const { theme } = useUi();
  const [text, setText] = useState(values[facet.key]?.[0] ?? '');
  const trimmed = text.trim();
  const error = trimmed === '' ? undefined : facet.validate?.(trimmed);
  const apply = (): void => {
    if (error === undefined) onApply(setSingleFacetValue(values, facet.key, trimmed === '' ? null : trimmed));
  };
  return (
    <View accessibilityLabel={facet.label} style={e.body} testID={idOf('editor')}>
      <ListSearchField hint={labels.optionHint} label={facet.label} onChangeText={setText} onSubmit={apply} placeholder={facet.label} testID={idOf()} value={text} />
      {error !== undefined && <Text accessibilityLiveRegion="polite" style={[s.error, { color: theme.semantic.error['500'] }]} testID={idOf('error')}>{error}</Text>}
      <TextButton disabled={error !== undefined} hint={labels.applyHint ?? labels.editHint} label={labels.apply ?? labels.done ?? labels.editHint} onPress={apply} testID={idOf('apply')} />
    </View>
  );
}
