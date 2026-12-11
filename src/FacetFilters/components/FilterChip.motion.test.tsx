import { fireEvent, render, screen } from '@testing-library/react';

import { MOTION_TEST_IDS } from '@dloizides/ui-motion';

import { DateFilterChip } from './DateFilterChip';
import { FilterChip } from './FilterChip';

const BASE = { facetKey: 'queue', label: 'Queue', summary: 'Mine', open: false, editHint: 'Edits', removeLabel: 'Remove', removeHint: 'Removes', testID: 'chip' };
const DATE_LABELS = { title: 'Date', anyDate: 'Any date', editHint: 'Edits the date' } as const;

describe('FilterChip', () => {
  it('with an active chip and onToggleOff, a press runs onToggleOff instead of onPress', () => {
    const onPress = jest.fn();
    const onToggleOff = jest.fn();
    render(<FilterChip {...BASE} active onPress={onPress} onToggleOff={onToggleOff} />);

    fireEvent.click(screen.getByTestId('chip'));

    expect({ off: onToggleOff.mock.calls.length, press: onPress.mock.calls.length }).toEqual({ off: 1, press: 0 });
  });

  it('with an inactive chip and onToggleOff, a press runs onPress', () => {
    const onPress = jest.fn();
    const onToggleOff = jest.fn();
    render(<FilterChip {...BASE} active={false} onPress={onPress} onToggleOff={onToggleOff} />);

    fireEvent.click(screen.getByTestId('chip'));

    expect({ off: onToggleOff.mock.calls.length, press: onPress.mock.calls.length }).toEqual({ off: 0, press: 1 });
  });

  it('with an active chip and no onToggleOff, a press runs onPress', () => {
    const onPress = jest.fn();
    render(<FilterChip {...BASE} active onPress={onPress} />);

    fireEvent.click(screen.getByTestId('chip'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with any chip, carries the shared ui-motion hover and press wash layer', () => {
    render(<FilterChip {...BASE} onPress={jest.fn()} />);

    const washes = screen.getAllByTestId(MOTION_TEST_IDS.interactionWash);

    expect(washes).toHaveLength(1);
  });
});

describe('DateFilterChip', () => {
  it('with any date chip, carries the shared ui-motion hover and press wash layer', () => {
    render(<DateFilterChip fields={[]} labels={DATE_LABELS as never} open={false} ranges={[]} value={null} onPress={jest.fn()} />);

    const washes = screen.getAllByTestId(MOTION_TEST_IDS.interactionWash);

    expect(washes).toHaveLength(1);
  });
});
