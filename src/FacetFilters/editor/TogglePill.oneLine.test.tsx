import { render } from '@testing-library/react';

import { ToggleRole } from '../ToggleRole';
import { TogglePill } from './TogglePill';

const renderPill = (oneLine?: boolean): string => render(<TogglePill hint="Toggles this view" label="Waiting for a second review" oneLine={oneLine} role={ToggleRole.Checkbox} selected={false} testID="pill" onPress={jest.fn()} />).container.innerHTML;

describe('TogglePill', () => {
  it('with the deprecated oneLine prop, renders the same pill as without it', () => {
    const without = renderPill();

    const withOneLine = renderPill(true);

    expect(withOneLine).toEqual(without);
  });
});
