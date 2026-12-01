import { render, screen } from '@testing-library/react';
import React from 'react';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { StackedCell } from './StackedCell';

const theme: UiTheme = {
  colors: { background: '#f4f6fb', surface: '#ffffff', surfaceElevated: '#ffffff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#0e5a7e' } },
  semantic: { error: { '500': '#b3261e' } },
};
const t: UiValue['t'] = (key) => key;
const wrap = (node: React.ReactElement): React.ReactElement => <UiProvider t={t} theme={theme}>{node}</UiProvider>;

describe('StackedCell', () => {
  it('with filled meta parts, shows them on a second line joined', () => {
    const meta = ['Person', '', 'Cyprus'];

    render(wrap(<StackedCell meta={meta} testID="c" title="Ada Example" />));

    expect(screen.getByTestId('c-meta').textContent).toBe('Person \u00b7 Cyprus');
  });

  it('with every meta part blank, shows no second line', () => {
    const meta = ['', null];

    render(wrap(<StackedCell meta={meta} testID="c" title="Ada Example" />));

    expect(screen.queryByTestId('c-meta')).toBeNull();
  });
});
