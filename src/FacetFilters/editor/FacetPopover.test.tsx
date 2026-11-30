import { render, screen } from '@testing-library/react';
import { Text, View } from 'react-native';

import { FacetPopover } from './FacetPopover';

const WIDE = 1280;

jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native-web');
  return {
    ...actual,
    useWindowDimensions: (): { width: number; height: number; scale: number; fontScale: number } => ({ width: WIDE, height: 800, scale: 1, fontScale: 1 }),
  };
});

function renderInHost(): void {
  render(
    <View testID="host">
      <FacetPopover anchor={{ left: 12, top: 40 }} closeHint="Closes the editor" closeLabel="Done" onClose={jest.fn()} testID="pop">
        <Text>body</Text>
      </FacetPopover>
    </View>,
  );
}

describe('FacetPopover', () => {
  it('on a wide window, renders the popover outside the host so later siblings cannot paint over it', () => {
    renderInHost();

    const popover = screen.getByTestId('pop');

    expect(screen.getByTestId('host').contains(popover)).toBe(false);
    expect(document.body.contains(popover)).toBe(true);
  });

  it('on a wide window, keeps a zero-size marker in the host at the anchor', () => {
    renderInHost();

    const marker = screen.getByTestId('pop-anchor');

    expect(screen.getByTestId('host').contains(marker)).toBe(true);
  });

  it('on a wide window, has no scrim so the page behind stays visible', () => {
    renderInHost();

    const scrim = screen.queryByTestId('pop-scrim');

    expect(scrim).toBeNull();
  });
});
