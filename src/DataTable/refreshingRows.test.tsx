import { act, render, screen } from '@testing-library/react';
import React from 'react';
import { Text } from 'react-native';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { TABLE_I18N } from './constants';
import { RefreshingRows } from './RefreshingRows';
import { REFRESH_DIM_OPACITY, REFRESH_SHOW_DELAY_MS, refreshDimOpacity } from './refreshState';

const theme: UiTheme = {
  colors: { background: '#f4f6fb', surface: '#ffffff', surfaceElevated: '#ffffff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#0b6e4f' } },
  semantic: { error: { '500': '#dc2626' } },
};
const t: UiValue['t'] = (key) => (key === TABLE_I18N.loading ? 'Loading' : key);

const rowsOf = (refreshing: boolean): React.ReactElement => (
  <UiProvider t={t} theme={theme}>
    <RefreshingRows refreshing={refreshing} testID="grid"><Text>row one</Text></RefreshingRows>
  </UiProvider>
);

const shownState = (): { bar: boolean; row: boolean; flag: string | null } => ({
  bar: screen.queryByTestId('grid-bar') !== null,
  row: screen.queryByText('row one') !== null,
  flag: screen.getByTestId('grid').getAttribute('data-refreshing'),
});

describe('RefreshingRows', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('with a refresh that outlasts the delay, keeps the old rows and shows the top bar', () => {
    render(rowsOf(true));

    act(() => { jest.advanceTimersByTime(REFRESH_SHOW_DELAY_MS); });

    expect(shownState()).toEqual({ bar: true, row: true, flag: 'true' });
  });

  it('with a refresh that ends before the delay, never shows the bar', () => {
    const view = render(rowsOf(true));
    act(() => { jest.advanceTimersByTime(REFRESH_SHOW_DELAY_MS - 1); });

    view.rerender(rowsOf(false));

    expect(shownState()).toEqual({ bar: false, row: true, flag: 'false' });
  });

  it('with no refresh, shows the rows without a bar', () => {
    render(rowsOf(false));

    const state = shownState();

    expect(state).toEqual({ bar: false, row: true, flag: 'false' });
  });
});

describe('refreshDimOpacity', () => {
  it('with the refresh shown, returns the dim opacity, else full', () => {
    const pair = [refreshDimOpacity(true), refreshDimOpacity(false)];

    expect(pair).toEqual([REFRESH_DIM_OPACITY, 1]);
  });
});
