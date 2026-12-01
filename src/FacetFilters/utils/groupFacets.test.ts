import type { FacetDefinition } from '../types';
import { groupFacets, hasFacetGroups } from './groupFacets';

const CASE = { key: 'case', label: 'Case' };
const FACETS: FacetDefinition[] = [
  { key: 'risk', label: 'Risk', options: [] },
  { key: 'decision', label: 'Decision', options: [], group: CASE },
  { key: 'source', label: 'Source', options: [], group: CASE },
];

describe('groupFacets', () => {
  it('with grouped and ungrouped facets, returns sections in first-seen order', () => {
    const query = '';

    const sections = groupFacets(FACETS, query);

    expect(sections.map((section) => [section.key, section.facets.map((f) => f.key)])).toEqual([['', ['risk']], ['case', ['decision', 'source']]]);
  });

  it('with a search, keeps only facets whose label holds it, ignoring case', () => {
    const query = ' DECI ';

    const sections = groupFacets(FACETS, query);

    expect(sections).toEqual([{ key: 'case', label: 'Case', facets: [FACETS[1]] }]);
  });
});

describe('hasFacetGroups', () => {
  it('with no group on any facet, returns false', () => {
    const facets = [FACETS[0]];

    const grouped = hasFacetGroups(facets.filter((f) => f !== undefined));

    expect(grouped).toBe(false);
  });
});
