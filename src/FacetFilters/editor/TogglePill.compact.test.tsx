import { render, screen } from '@testing-library/react';

import { MIN_TARGET_PX } from '../../minTarget';
import { ChipSize } from '../ChipSize';
import { ChipLookProvider } from '../components/ChipLook';
import { ToggleRole } from '../ToggleRole';
import { TogglePill } from './TogglePill';

const ID = 'pill';

function renderPill(size?: ChipSize): void {
  const pill = <TogglePill hint="Toggles" label="Some option" onPress={jest.fn()} role={ToggleRole.Checkbox} selected testID={ID} />;
  render(size === undefined ? pill : <ChipLookProvider look={{ size }}>{pill}</ChipLookProvider>);
}

describe('TogglePill compact look', () => {
  it('with the default look, draws the compact pill inside a 44 px tap box', () => {
    renderPill();

    const box = getComputedStyle(screen.getByTestId(ID));

    expect([screen.queryByTestId(`${ID}-pill`) !== null, parseFloat(box.minHeight), box.borderTopWidth]).toEqual([true, MIN_TARGET_PX, '0px']);
  });

  it('with the compact look, keeps the pill as wide ticked as not', () => {
    const { rerender } = render(<TogglePill hint="Toggles" label="Some option" onPress={jest.fn()} role={ToggleRole.Checkbox} selected={false} testID={ID} />);
    const off = parseFloat(getComputedStyle(screen.getByTestId(ID)).paddingLeft);
    rerender(<TogglePill hint="Toggles" label="Some option" onPress={jest.fn()} role={ToggleRole.Checkbox} selected testID={ID} />);

    const on = getComputedStyle(screen.getByTestId(ID));

    expect(off).toBe(parseFloat(on.paddingLeft) + (parseFloat(getComputedStyle(screen.getByTestId(`${ID}-tick`)).width) + parseFloat(on.gap)) / 2);
  });

  it('with the regular look, draws no compact pill', () => {
    renderPill(ChipSize.Regular);

    const drawn = screen.queryByTestId(`${ID}-pill`);

    expect(drawn).toBeNull();
  });
});
