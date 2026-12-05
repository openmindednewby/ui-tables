import { contrastRatio, isHexColor } from '@dloizides/design-tokens';

/** The candidate ink with the highest contrast on a filled button; a non-hex fill keeps the first candidate. */
export function filledInk(fill: string, candidates: ReadonlyArray<string>): string {
  const inks = candidates.filter(isHexColor);
  const [first] = inks.length > 0 ? inks : candidates;
  if (!isHexColor(fill) || first === undefined) return first ?? fill;
  return inks.reduce((best, ink) => (contrastRatio(ink, fill) > contrastRatio(best, fill) ? ink : best), first);
}
