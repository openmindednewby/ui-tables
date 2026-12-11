import React from 'react';
import { Text, View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { RefreshingRows } from '../DataTable/RefreshingRows';

const ROWS = ['showcase.refreshingRows.rowOne', 'showcase.refreshingRows.rowTwo', 'showcase.refreshingRows.rowThree'];
const ROW_PADDING = 12;
const SECTION_GAP = 24;

export interface RefreshingRowsShowcaseProps {
  theme: UiTheme;
}

const Rows = ({ theme }: RefreshingRowsShowcaseProps): React.ReactElement => (
  <>{ROWS.map((key) => <Text key={key} style={{ borderBottomWidth: 1, borderColor: theme.colors.border, color: theme.colors.text, padding: ROW_PADDING }}>{key}</Text>)}</>
);

/** Showcase story: the same rows idle and while a new page loads (dimmed, thin top bar, no shift). */
export const RefreshingRowsShowcase = ({ theme }: RefreshingRowsShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: SECTION_GAP }}>
      <RefreshingRows refreshing={false} testID="refreshing-rows-idle"><Rows theme={theme} /></RefreshingRows>
      <RefreshingRows refreshing showDelayMs={0} testID="refreshing-rows-busy"><Rows theme={theme} /></RefreshingRows>
    </View>
  </UiProvider>
);
