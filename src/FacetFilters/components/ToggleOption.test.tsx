import { render, screen } from '@testing-library/react';

import { ToggleRole } from '../ToggleRole';
import { ToggleOption } from './ToggleOption';

function stateOf(role: ToggleRole, selected: boolean): (string | null)[] {
  render(<ToggleOption hint="Toggles" label="Cyprus" onPress={jest.fn()} role={role} selected={selected} testID="opt" />);
  const node = screen.getByTestId('opt');
  return [node.getAttribute('role'), node.getAttribute('aria-checked')];
}

describe('ToggleOption', () => {
  it('with a selected checkbox, exposes aria-checked true', () => {
    const state = stateOf(ToggleRole.Checkbox, true);

    expect(state).toEqual(['checkbox', 'true']);
  });

  it('with an unselected radio, exposes aria-checked false', () => {
    const state = stateOf(ToggleRole.Radio, false);

    expect(state).toEqual(['radio', 'false']);
  });
});
