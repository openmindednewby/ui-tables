import React from 'react';
import { Linking, Pressable, StyleSheet, Text } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { MIN_TARGET_PX } from '../minTarget';
import { siteView } from './cellParts';

const LINK_FONT = 13;

const styles = StyleSheet.create({
  target: { justifyContent: 'center', minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX },
  link: { fontSize: LINK_FONT, fontWeight: '600', textDecorationLine: 'underline' },
});

const openInBrowser = (url: string): void => {
  void Linking.openURL(url);
};

export interface ExternalLinkCellProps {
  value: string | null | undefined;
  accessibilityLabel: string;
  accessibilityHint: string;
  onOpen?: (url: string) => void;
  testID?: string;
}

/** A web address as a link showing only its site name, the full address as its target; any other value shows as plain text. */
export function ExternalLinkCell({ value, accessibilityLabel, accessibilityHint, onOpen = openInBrowser, testID }: ExternalLinkCellProps): React.ReactElement {
  const { theme } = useUi();
  const site = siteView(value);
  if (site.url === '') return <Text selectable numberOfLines={1} style={{ color: theme.colors.text }} testID={testID}>{site.text}</Text>;
  return (
    <Pressable accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} accessibilityRole="link" style={styles.target} testID={testID} onPress={() => onOpen(site.url)}>
      <Text numberOfLines={1} style={[styles.link, { color: theme.palette.primary['500'] }]}>{site.text}</Text>
    </Pressable>
  );
}
