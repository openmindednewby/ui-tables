import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { TextButton } from '../components/TextButton';
import { readableInk } from '../components/readableInk';
import { editorStyles as e } from './editorStyles';
import { strongBrand } from './strongBrand';

export interface EditorAction {
  label: string;
  hint: string;
  onPress: () => void;
  testID: string;
}

export interface EditorHeaderProps {
  title: string;
  clear?: EditorAction;
  done?: EditorAction;
}

/** The open editor's title row with an optional quiet Clear and a filled Done. */
export function EditorHeader({ title, clear, done }: EditorHeaderProps): React.ReactElement {
  const { theme } = useUi();
  const fill = strongBrand(theme);
  const ink = readableInk(theme.colors.surface, [fill], theme.colors.background);
  return (
    <View style={e.header}>
      <Text accessibilityRole="header" numberOfLines={1} style={[e.title, { color: theme.colors.text }]}>
        {title}
      </Text>
      <View style={e.actions}>
        {clear !== undefined && <TextButton hint={clear.hint} label={clear.label} onPress={clear.onPress} testID={clear.testID} />}
        {done !== undefined && (
          <Pressable accessibilityHint={done.hint} accessibilityLabel={done.label} accessibilityRole="button" onPress={done.onPress} style={[e.done, { backgroundColor: fill }]} testID={done.testID}>
            <Text style={[e.doneText, { color: ink }]}>{done.label}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
