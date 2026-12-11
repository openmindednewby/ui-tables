import { fireEvent, render, screen } from '@testing-library/react';

import { SegmentedChoice } from './SegmentedChoice';

const OPTIONS = [{ value: '', label: 'Any' }, { value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }];

function renderChoice(selected: string, offValue?: string): jest.Mock {
  const onPick = jest.fn();
  render(<SegmentedChoice hint="Picks" label="Flag" offValue={offValue} options={OPTIONS} selected={selected} testIDOf={(v) => `seg-${v}`} onPick={onPick} />);
  return onPick;
}

describe('SegmentedChoice', () => {
  it('with offValue set and the picked segment pressed, picks the off value', () => {
    const onPick = renderChoice('yes', '');

    fireEvent.click(screen.getByTestId('seg-yes'));

    expect(onPick).toHaveBeenCalledWith('');
  });

  it('with offValue set and another segment pressed, picks that segment', () => {
    const onPick = renderChoice('yes', '');

    fireEvent.click(screen.getByTestId('seg-no'));

    expect(onPick).toHaveBeenCalledWith('no');
  });

  it('with no offValue and the picked segment pressed, picks it again', () => {
    const onPick = renderChoice('yes');

    fireEvent.click(screen.getByTestId('seg-yes'));

    expect(onPick).toHaveBeenCalledWith('yes');
  });
});
