import type { FacetDefinition } from '../types';

/** One Add filter menu section: the facets of one group, or the ungrouped ones under an empty key. */
export interface FacetSection {
  key: string;
  label: string;
  facets: FacetDefinition[];
}

const UNGROUPED = '';

const matches = (facet: FacetDefinition, needle: string): boolean => needle === '' || facet.label.toLowerCase().includes(needle);

/** The facets whose label holds `query`, in sections by group in first-seen order. */
export function groupFacets(facets: readonly FacetDefinition[], query: string): FacetSection[] {
  const needle = query.trim().toLowerCase();
  return facets
    .filter((facet) => matches(facet, needle))
    .reduce<FacetSection[]>((sections, facet) => {
      const key = facet.group?.key ?? UNGROUPED;
      const found = sections.find((section) => section.key === key);
      if (found === undefined) return [...sections, { key, label: facet.group?.label ?? '', facets: [facet] }];
      return sections.map((section) => (section === found ? { ...section, facets: [...section.facets, facet] } : section));
    }, []);
}

/** True when any facet names an Add filter group. */
export const hasFacetGroups = (facets: readonly FacetDefinition[]): boolean => facets.some((facet) => facet.group !== undefined);
