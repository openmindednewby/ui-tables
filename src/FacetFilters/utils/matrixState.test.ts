import { applyMatrix, cellValue, toggleCell } from './matrixState';

describe('toggleCell', () => {
  it('with a cell toggled twice, adds then removes it', () => {
    const once = toggleCell([], cellValue('aml', 'failed'));

    const twice = toggleCell(once, cellValue('aml', 'failed'));

    expect([once, twice]).toEqual([['aml.failed'], []]);
  });
});

describe('applyMatrix', () => {
  it('with cells picked and a mode, sets both and keeps other facets', () => {
    const values = { risk: ['high'] };

    const next = applyMatrix(values, 'check', 'checkMode', ['aml.failed', 'liveness.review'], 'all');

    expect(next).toEqual({ risk: ['high'], check: ['aml.failed', 'liveness.review'], checkMode: ['all'] });
  });

  it('with nothing picked, removes the facet and its mode', () => {
    const values = { check: ['aml.failed'], checkMode: ['all'] };

    const next = applyMatrix(values, 'check', 'checkMode', [], 'all');

    expect(next).toEqual({});
  });
});
