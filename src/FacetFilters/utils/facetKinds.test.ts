import { countryOptionLabel, matchingOptions, setSingleFacetValue } from './facetKinds';

const OPTIONS = [
  { value: 'CY', label: 'Cyprus (CY)' },
  { value: 'GR', label: 'Greece (GR)' },
];

describe('setSingleFacetValue', () => {
  it('with a value, replaces the picked values with only that value', () => {
    const values = { mon: ['on', 'off'], risk: ['high'] };

    const next = setSingleFacetValue(values, 'mon', 'off');

    expect(next).toEqual({ mon: ['off'], risk: ['high'] });
  });

  it('with null (Any), removes the facet', () => {
    const values = { mon: ['on'] };

    const next = setSingleFacetValue(values, 'mon', null);

    expect(next).toEqual({});
  });
});

describe('matchingOptions', () => {
  it('with a lower-case query, keeps options whose label or code contains it', () => {
    const query = 'gr';

    const result = matchingOptions(OPTIONS, query);

    expect(result.map((o) => o.value)).toEqual(['GR']);
  });

  it('with a blank query, keeps every option', () => {
    const query = '  ';

    const result = matchingOptions(OPTIONS, query);

    expect(result).toBe(OPTIONS);
  });
});

describe('countryOptionLabel', () => {
  it('with a known code, returns the name and the code', () => {
    const code = 'cy';

    const label = countryOptionLabel(code);

    expect(label).toBe('Cyprus (CY)');
  });

  it('with a malformed code, returns it unchanged', () => {
    const code = 'XYZ';

    const label = countryOptionLabel(code);

    expect(label).toBe('XYZ');
  });
});
