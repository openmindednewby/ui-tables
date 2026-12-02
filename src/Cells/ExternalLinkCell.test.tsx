import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { ExternalLinkCell } from './ExternalLinkCell';

const theme: UiTheme = {
  colors: { background: '#f4f6fb', surface: '#ffffff', surfaceElevated: '#ffffff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#0e5a7e' } },
  semantic: { error: { '500': '#b3261e' } },
};
const t: UiValue['t'] = (key) => key;
const wrap = (node: React.ReactElement): React.ReactElement => <UiProvider t={t} theme={theme}>{node}</UiProvider>;

describe('ExternalLinkCell', () => {
  it('with a web address, shows the site name and opens the full address on press', () => {
    const onOpen = jest.fn();
    render(wrap(<ExternalLinkCell accessibilityHint="hint" accessibilityLabel="label" testID="l" value="https://www.example.org/a/b" onOpen={onOpen} />));

    fireEvent.click(screen.getByTestId('l'));

    expect({ text: screen.getByTestId('l').textContent, opened: onOpen.mock.calls[0]?.[0] }).toEqual({ text: 'example.org', opened: 'https://www.example.org/a/b' });
  });

  it('with a plain id, shows it as text with no link role', () => {
    const value = 'REC-0042';

    render(wrap(<ExternalLinkCell accessibilityHint="hint" accessibilityLabel="label" testID="l" value={value} />));

    expect({ text: screen.getByTestId('l').textContent, links: screen.queryAllByRole('link').length }).toEqual({ text: 'REC-0042', links: 0 });
  });

  it('with siteLines 2, lets the site name break after each dot', () => {
    const value = 'https://records.sanctions.example.org/a';

    render(wrap(<ExternalLinkCell accessibilityHint="hint" accessibilityLabel="label" siteLines={2} testID="l" value={value} />));

    expect(screen.getByTestId('l').textContent).toBe('records.​sanctions.​example.​org');
  });

  it('without siteLines, keeps the site name unbroken', () => {
    const value = 'https://records.sanctions.example.org/a';

    render(wrap(<ExternalLinkCell accessibilityHint="hint" accessibilityLabel="label" testID="l" value={value} />));

    expect(screen.getByTestId('l').textContent).toBe('records.sanctions.example.org');
  });
});
