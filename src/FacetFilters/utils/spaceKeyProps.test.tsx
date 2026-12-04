import { createEvent, fireEvent, render, screen } from '@testing-library/react';

import { ToggleRole } from '../ToggleRole';
import { ToggleOption } from '../components/ToggleOption';
import { SegmentedChoice } from '../editor/SegmentedChoice';

const ID = 'item';

function pressSpace(repeat = false): boolean {
  const item = screen.getByTestId(ID);
  const space = createEvent.keyDown(item, { key: ' ', repeat });
  fireEvent(item, space);
  return space.defaultPrevented;
}

function renderSegment(): jest.Mock {
  const onPick = jest.fn();
  render(<SegmentedChoice hint="Picks" label="Choice" onPick={onPick} options={[{ value: 'on', label: 'On' }]} selected={null} testIDOf={() => ID} />);
  return onPick;
}

function renderOption(disabled = false): jest.Mock {
  const onPress = jest.fn();
  render(<ToggleOption disabled={disabled} hint="Adds" label="Owner" onPress={onPress} role={ToggleRole.Checkbox} selected={false} testID={ID} />);
  return onPress;
}

describe('Space on a focused choice', () => {
  it('on a segment, picks its value once and does not scroll', () => {
    const onPick = renderSegment();

    const prevented = pressSpace();

    expect([onPick.mock.calls, prevented]).toEqual([[['on']], true]);
  });

  it('on an option row, presses it once and does not scroll', () => {
    const onPress = renderOption();

    const prevented = pressSpace();

    expect([onPress.mock.calls.length, prevented]).toEqual([1, true]);
  });

  it('held down on an option row, presses no second time and still does not scroll', () => {
    const onPress = renderOption();

    const prevented = pressSpace(true);

    expect([onPress.mock.calls.length, prevented]).toEqual([0, true]);
  });

  it('on a disabled option row, does nothing', () => {
    const onPress = renderOption(true);

    const prevented = pressSpace();

    expect([onPress.mock.calls.length, prevented]).toEqual([0, false]);
  });
});
