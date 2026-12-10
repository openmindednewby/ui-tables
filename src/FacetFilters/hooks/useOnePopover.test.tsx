import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';

import { useOnePopover } from './useOnePopover';

function Probe({ onClose }: { onClose: () => void }): React.ReactElement {
  useOnePopover(onClose);
  return <span />;
}

describe('useOnePopover', () => {
  it('with a second popover opened, closes the first one', () => {
    const first = jest.fn();
    const second = jest.fn();
    render(<Probe onClose={first} />);

    render(<Probe onClose={second} />);

    expect({ first: first.mock.calls.length, second: second.mock.calls.length }).toEqual({ first: 1, second: 0 });
  });

  it('with Escape pressed, closes the open popover', () => {
    const onClose = jest.fn();
    render(<Probe onClose={onClose} />);

    act(() => {
      fireEvent.keyDown(document, { key: 'Escape' });
    });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('with another key pressed, leaves the popover open', () => {
    const onClose = jest.fn();
    render(<Probe onClose={onClose} />);

    fireEvent.keyDown(document, { key: 'Enter' });

    expect(onClose).not.toHaveBeenCalled();
  });
});
