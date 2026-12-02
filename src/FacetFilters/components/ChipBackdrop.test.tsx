import { render, screen } from '@testing-library/react';

import { ChipBackdrop } from './ChipBackdrop';

const TONE = { borderColor: 'transparent', backgroundColor: 'transparent' };

describe('ChipBackdrop', () => {
  it('with a testID, puts it on the outer tap-box layer and draws the thin pill inside it', () => {
    const testID = 'chip-risk-pill';

    render(<ChipBackdrop testID={testID} tone={TONE} />);

    expect(screen.getByTestId(testID).childElementCount).toBe(1);
  });
});
