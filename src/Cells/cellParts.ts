const WEB_ADDRESS = /^https?:\/\/(?:www\.)?([^/?#:\s]+)/i;
const DEFAULT_SEPARATOR = ' · ';
const NO_FRACTION = 0;
const FULL_FRACTION = 1;

export interface SiteView {
  text: string;
  url: string;
}

/** The non-blank meta parts joined into one line; an empty string when every part is blank. */
export function joinMeta(parts: ReadonlyArray<string | null | undefined>, separator: string = DEFAULT_SEPARATOR): string {
  return parts.map((part) => (part ?? '').trim()).filter((part) => part !== '').join(separator);
}

/** A web address shows its site name and keeps the full address as the target; any other value shows as is with no target. */
export function siteView(value: string | null | undefined): SiteView {
  const text = (value ?? '').trim();
  const host = WEB_ADDRESS.exec(text)?.[1] ?? '';
  return host === '' ? { text, url: '' } : { text: host.toLowerCase(), url: text };
}

/** The share of `max` a score fills, clamped to 0..1; 0 for a missing score or a max that is not positive. */
export function scoreFraction(score: number | null | undefined, max: number): number {
  if (typeof score !== 'number' || !Number.isFinite(score) || max <= NO_FRACTION) return NO_FRACTION;
  return Math.min(FULL_FRACTION, Math.max(NO_FRACTION, score / max));
}

/** The score with fixed decimals, or the empty text when there is no score. */
export function scoreText(score: number | null | undefined, decimals: number, emptyText: string): string {
  return typeof score === 'number' && Number.isFinite(score) ? score.toFixed(decimals) : emptyText;
}
