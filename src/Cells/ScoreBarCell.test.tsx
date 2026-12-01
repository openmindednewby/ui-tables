import { render, screen } from '@testing-library/react';
import React from 'react';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { ScoreBarCell } from './ScoreBarCell';

const theme: UiTheme = {
  colors: { background: '#f4f6fb', surface: '#ffffff', surfaceElevated: '#ffffff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#0e5a7e' } },
  semantic: { error: { '500': '#b3261e' } },
};
const t: UiValue['t'] = (key) => key;
const wrap = (node: React.ReactElement): React.ReactElement => <UiProvider t={t} theme={theme}>{node}</UiProvider>;

describe('ScoreBarCell', () => {
  it('with a score, shows the figure and fills the bar to its share', () => {
    const score = 0.5;

    render(wrap(<ScoreBarCell score={score} testID="s" />));

    expect({ text: screen.getByTestId('s').textContent, width: screen.getByTestId('s-fill').style.width }).toEqual({ text: '0.50', width: '50%' });
  });

  it('with no score, shows the empty text and no bar', () => {
    const score = null;

    render(wrap(<ScoreBarCell emptyText="none" score={score} testID="s" />));

    expect({ text: screen.getByTestId('s').textContent, bar: screen.queryByTestId('s-fill') }).toEqual({ text: 'none', bar: null });
  });
});
