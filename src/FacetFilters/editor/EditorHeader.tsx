import React from 'react';
import { Pressable, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { TextButton } from '../components/TextButton';
import { useEditorAction } from './actionPaint';
import { editorStyles as e } from './editorStyles';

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
  const action = useEditorAction();
  return (
    <View style={e.header}>
      <Text accessibilityRole="header" numberOfLines={1} style={[e.title, { color: theme.colors.text }]}>
        {title}
      </Text>
      <View style={e.actions}>
        {clear !== undefined && <TextButton hint={clear.hint} label={clear.label} onPress={clear.onPress} testID={clear.testID} />}
        {done !== undefined && (
          <Pressable accessibilityHint={done.hint} accessibilityLabel={done.label} accessibilityRole="button" onPress={done.onPress} style={(state) => [e.done, action.fillStyle(state)]} testID={done.testID}>
            <Text style={[e.doneText, { color: action.ink }]}>{done.label}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
