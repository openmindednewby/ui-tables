import type { FacetOption, FacetValues } from '../types';
import { removeFacet } from './facetState';

const COUNTRY_CODE = /^[A-Z]{2}$/;

/** Keeps only `value` for the facet; `null` (Any) removes the facet. */
export function setSingleFacetValue(values: FacetValues, key: string, value: string | null): FacetValues {
  return value === null ? removeFacet(values, key) : { ...values, [key]: [value] };
}

/** The options whose label or value contains the query, ignoring case; an empty query keeps all. */
export function matchingOptions(options: readonly FacetOption[], query: string): readonly FacetOption[] {
  const q = query.trim().toLowerCase();
  if (q === '') return options;
  return options.filter((o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q));
}

/** A country option label as "Name (CC)" from Intl.DisplayNames; an unknown or malformed code stays as given. */
export function countryOptionLabel(code: string, locale = 'en'): string {
  const upper = code.toUpperCase();
  if (!COUNTRY_CODE.test(upper) || typeof Intl.DisplayNames !== 'function') return code;
  const name = new Intl.DisplayNames([locale], { type: 'region' }).of(upper);
  return name === undefined || name === upper ? code : `${name} (${upper})`;
}
