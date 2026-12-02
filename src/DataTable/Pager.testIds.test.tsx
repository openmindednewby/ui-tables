import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { Pager } from './Pager';
import { TABLE_TEST_IDS } from './constants';

const theme: UiTheme = {
  colors: { background: '#f4f6fb', surface: '#ffffff', surfaceElevated: '#ffffff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#0a7d4f' } },
  semantic: { error: { '500': '#dc2626' } },
};
const t: UiValue['t'] = (key) => key;
const noop = (): void => undefined;

function renderPager(ui: React.ReactElement): ReturnType<typeof render> {
  return render(<UiProvider theme={theme} t={t}>{ui}</UiProvider>);
}

describe('Pager nav testIDs', () => {
  it('with no testID props, keeps the default prev and next testIDs', () => {
    renderPager(<Pager page={2} pageSize={10} total={50} onPageChange={noop} />);

    const ids = [screen.queryByTestId(TABLE_TEST_IDS.pagerPrev), screen.queryByTestId(TABLE_TEST_IDS.pagerNext)];

    expect(ids.every((el) => el !== null)).toBe(true);
  });

  it('with nextTestID and prevTestID, renders the buttons under the given testIDs', () => {
    renderPager(<Pager page={2} pageSize={10} total={50} onPageChange={noop} nextTestID="orders-next" prevTestID="orders-prev" />);

    const ids = [screen.queryByTestId('orders-prev'), screen.queryByTestId('orders-next'), screen.queryByTestId(TABLE_TEST_IDS.pagerNext)];

    expect(ids.map((el) => el !== null)).toEqual([true, true, false]);
  });

  it('with a custom nextTestID, pressing it requests the next page', () => {
    const onPageChange = jest.fn();
    renderPager(<Pager page={2} pageSize={10} total={50} onPageChange={onPageChange} nextTestID="orders-next" prevTestID="orders-prev" />);

    fireEvent.click(screen.getByTestId('orders-next'));

    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('with a custom prevTestID and a pending page change, shows the spinner under that testID', () => {
    const pending = new Promise<void>(noop);
    renderPager(<Pager page={2} pageSize={10} total={50} onPageChange={() => pending} prevTestID="orders-prev" />);

    fireEvent.click(screen.getByTestId('orders-prev'));

    expect(screen.queryByTestId('orders-prev-spinner')).not.toBeNull();
  });
});
