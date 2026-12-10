import { render, screen } from '@testing-library/react';

import { StatusTone } from '../StatusTone';
import { StatusPill } from './StatusPill';

const LABEL = 'No session';
const INK = '#16a34a';

describe('StatusPill', () => {
  it('with singleLine, keeps the label on one line', () => {
    render(<StatusPill singleLine color={INK} label={LABEL} tone={StatusTone.Neutral} />);

    const label = screen.getByText(LABEL);

    expect(window.getComputedStyle(label).whiteSpace).toBe('nowrap');
  });

  it('without singleLine, lets the label wrap', () => {
    render(<StatusPill color={INK} label={LABEL} tone={StatusTone.Neutral} />);

    const label = screen.getByText(LABEL);

    expect(window.getComputedStyle(label).whiteSpace).not.toBe('nowrap');
  });
});
