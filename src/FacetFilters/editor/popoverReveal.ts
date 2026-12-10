import type { EditorAnchor } from './FacetPopover';

export interface HiddenStyle {
  opacity: 0;
  pointerEvents: 'none';
}

const HIDDEN: HiddenStyle = { opacity: 0, pointerEvents: 'none' };

/** Hides an anchored popover until both its anchor point and its content height are measured, so it never paints at a provisional spot. */
export function revealStyle(point: EditorAnchor | null, contentHeight: number | null): HiddenStyle | null {
  return point !== null && contentHeight !== null ? null : HIDDEN;
}
