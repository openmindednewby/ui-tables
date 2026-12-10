import { fireEvent, render, screen } from '@testing-library/react';

import { MOTION_TEST_IDS } from '@dloizides/ui-motion';

import { TableRow } from './TableRow';

const A11Y = { accessibilityLabel: 'Row', accessibilityHint: 'Opens the record', accessibilityRole: 'button' as const };
const INTERACTION = { brand: '#0f766e' };

describe('TableRow', () => {
  it('with an interactive row, renders the shared wash layer and still fires onPress once', () => {
    const onPress = jest.fn();
    render(<TableRow a11y={A11Y} interaction={INTERACTION} style={null} testID="row" onPress={onPress}>{null}</TableRow>);

    fireEvent.click(screen.getByTestId('row'));

    expect(screen.getAllByTestId(MOTION_TEST_IDS.interactionWash)).toHaveLength(1);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with a static row, renders no wash layer', () => {
    render(<TableRow a11y={{ ...A11Y, accessibilityRole: 'text' }} interaction={INTERACTION} style={null} testID="row">{null}</TableRow>);

    const washes = screen.queryAllByTestId(MOTION_TEST_IDS.interactionWash);

    expect(washes).toHaveLength(0);
  });
});
