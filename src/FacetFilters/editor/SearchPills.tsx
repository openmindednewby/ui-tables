import React, { useState } from 'react';
import { TextInput, View } from 'react-native';

import { textFontStyle, useUi } from '@dloizides/ui-feedback';

import { ToggleRole } from '../ToggleRole';
import type { FacetOption } from '../types';
import { matchingOptions } from '../utils/facetKinds';
import { PillGroup } from './PillGroup';
import { SheetOptions } from './SheetOptions';
import { editorStyles as e } from './editorStyles';

export interface SearchPillsProps {
  label: string;
  placeholder: string;
  searchHint: string;
  options: readonly FacetOption[];
  isSelected: (value: string) => boolean;
  onToggle: (value: string) => void;
  optionHint: string;
  testID: string;
  optionsTestID: string;
  testIDOf: (value: string) => string;
}

/** A search box over a long option list; matching options show as toggle pills. */
export function SearchPills({ label, placeholder, searchHint, options, isSelected, onToggle, optionHint, testID, optionsTestID, testIDOf }: SearchPillsProps): React.ReactElement {
  const { theme } = useUi();
  const [query, setQuery] = useState('');
  return (
    <View style={e.body}>
      <TextInput
        accessibilityHint={searchHint}
        accessibilityLabel={placeholder}
        onChangeText={setQuery}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        style={[e.search, textFontStyle(theme), { borderColor: theme.colors.textSecondary, color: theme.colors.text, backgroundColor: theme.colors.surface }]}
        testID={testID}
        value={query}
      />
      <SheetOptions testID={optionsTestID}>
        <PillGroup hint={optionHint} isSelected={isSelected} label={label} onPress={onToggle} options={matchingOptions(options, query)} role={ToggleRole.Checkbox} testIDOf={testIDOf} />
      </SheetOptions>
    </View>
  );
}
