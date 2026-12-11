import { createEvent, fireEvent, render, screen } from '@testing-library/react';

import { ChipSize } from '../ChipSize';
import { ChipLookProvider } from '../components/ChipLook';
import { ToggleRole } from '../ToggleRole';
import { TogglePill } from './TogglePill';

const ID = 'pill';

function renderPill(selected: boolean, onPress = jest.fn()): jest.Mock {
  render(<TogglePill hint="Toggles" label="Some option" onPress={onPress} role={ToggleRole.Checkbox} selected={selected} testID={ID} />);
  return onPress;
}

function boxOf(selected: boolean): { padding: number; tick: number; weight: string } {
  const { unmount } = render(<TogglePill hint="Toggles" label="Some option" onPress={jest.fn()} role={ToggleRole.Checkbox} selected={selected} testID={ID} />);
  const pill = getComputedStyle(screen.getByTestId(ID));
  const tick = screen.queryByTestId(`${ID}-tick`);
  const room = tick === null ? 0 : parseFloat(getComputedStyle(tick).width) + parseFloat(pill.gap);
  const box = { padding: parseFloat(pill.paddingLeft) + parseFloat(pill.paddingRight), tick: room, weight: getComputedStyle(screen.getByText('Some option')).fontWeight };
  unmount();
  return box;
}

describe('TogglePill', () => {
  it('with Space pressed on the pill, toggles once and does not scroll', () => {
    const onPress = renderPill(false);
    const pill = screen.getByTestId(ID);
    const space = createEvent.keyDown(pill, { key: ' ' });

    fireEvent(pill, space);

    expect([onPress.mock.calls.length, space.defaultPrevented]).toEqual([1, true]);
  });

  it('with Space held down, toggles no second time and still does not scroll', () => {
    const onPress = renderPill(false);
    const pill = screen.getByTestId(ID);
    const repeat = createEvent.keyDown(pill, { key: ' ', repeat: true });

    fireEvent(pill, repeat);

    expect([onPress.mock.calls.length, repeat.defaultPrevented]).toEqual([0, true]);
  });

  it('with Enter pressed and released, toggles once', () => {
    const onPress = renderPill(false);
    const pill = screen.getByTestId(ID);

    fireEvent.keyDown(pill, { key: 'Enter' });
    fireEvent.keyUp(pill, { key: 'Enter' });

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with Space pressed outside the pill, leaves the key alone', () => {
    const onPress = renderPill(false);
    const space = createEvent.keyDown(document.body, { key: ' ' });

    fireEvent(document.body, space);

    expect([onPress.mock.calls.length, space.defaultPrevented]).toEqual([0, false]);
  });

  it('ticked or not, takes the same room around the same text', () => {
    const off = boxOf(false);

    const on = boxOf(true);

    expect([on.tick > 0, on.padding + on.tick, on.weight]).toEqual([true, off.padding + off.tick, off.weight]);
  });

  it('that is off in the regular look, keeps the 14 px side padding of the pills before 3.38.1', () => {
    render(<ChipLookProvider look={{ size: ChipSize.Regular }}><TogglePill hint="Toggles" label="Some option" onPress={jest.fn()} role={ToggleRole.Checkbox} selected={false} testID={ID} /></ChipLookProvider>);

    const pill = getComputedStyle(screen.getByTestId(ID));

    expect([pill.paddingLeft, pill.paddingRight]).toEqual(['14px', '14px']);
  });
});
