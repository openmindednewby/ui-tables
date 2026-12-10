import { render, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { OverlayPopover } from './OverlayPopover';
import { revealStyle } from './popoverReveal';

jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native-web');
  return {
    ...actual,
    useWindowDimensions: (): { width: number; height: number; scale: number; fontScale: number } => ({ width: 1280, height: 800, scale: 1, fontScale: 1 }),
  };
});

describe('OverlayPopover', () => {
  it('before the anchor and content are measured, renders the popover invisible and click-through', () => {
    render(
      <OverlayPopover anchor={{ left: 12, top: 40 }} closeHint="Closes the editor" closeLabel="Done" onClose={jest.fn()} testID="pop">
        <Text>body</Text>
      </OverlayPopover>,
    );

    const style = window.getComputedStyle(screen.getByTestId('pop'));

    expect([style.opacity, style.pointerEvents]).toEqual(['0', 'none']);
  });
});

describe('revealStyle', () => {
  it('with the anchor and content measured, adds no hiding style', () => {
    const style = revealStyle({ left: 10, top: 20 }, 120);

    expect(style).toBeNull();
  });

  it('with the content not yet measured, hides the popover and its pointer events', () => {
    const style = revealStyle({ left: 10, top: 20 }, null);

    expect(style).toEqual({ opacity: 0, pointerEvents: 'none' });
  });

  it('with the anchor not yet measured, hides the popover and its pointer events', () => {
    const style = revealStyle(null, 120);

    expect(style).toEqual({ opacity: 0, pointerEvents: 'none' });
  });
});
