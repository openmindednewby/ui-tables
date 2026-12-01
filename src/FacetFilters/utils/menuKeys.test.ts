import { nextMenuIndex } from './menuKeys';

describe('nextMenuIndex', () => {
  it('with Down from nothing focused, the last item and Up from the first, wraps around', () => {
    const moves: Array<[number, string]> = [[-1, 'ArrowDown'], [2, 'ArrowDown'], [0, 'ArrowUp']];

    const next = moves.map(([current, key]) => nextMenuIndex(current, 3, key));

    expect(next).toEqual([0, 0, 2]);
  });

  it('with another key or an empty list, returns null', () => {
    const cases: Array<[number, string]> = [[3, 'Enter'], [0, 'ArrowDown']];

    const next = cases.map(([count, key]) => nextMenuIndex(0, count, key));

    expect(next).toEqual([null, null]);
  });
});
