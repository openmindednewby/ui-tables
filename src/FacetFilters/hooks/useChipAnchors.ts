import { useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';

import type { EditorAnchor } from '../editor/FacetPopover';
import { POPOVER_WIDTH } from '../editor/editorStyles';

const DROP_GAP = 6;

export interface RowBox {
  y: number;
  height: number;
  width: number;
}

export interface ChipAnchors {
  onRowLayout: (event: LayoutChangeEvent) => void;
  onChipLayout: (key: string) => (event: LayoutChangeEvent) => void;
  anchorFor: (key: string) => EditorAnchor;
}

/** Where an open chip's popover sits: under its chip, kept inside the bar's width. */
export function popoverAnchor(chipX: number, row: RowBox): EditorAnchor {
  const maxLeft = Math.max(0, row.width - POPOVER_WIDTH);
  return { left: Math.min(Math.max(0, chipX), maxLeft), top: row.y + row.height + DROP_GAP };
}

/** Records each chip's x and the chip row's box so the open editor can drop under its chip. */
export function useChipAnchors(): ChipAnchors {
  const [row, setRow] = useState<RowBox>({ y: 0, height: 0, width: 0 });
  const [xs, setXs] = useState<Readonly<Record<string, number>>>({});
  return {
    onRowLayout: (event) => {
      const { y, height, width } = event.nativeEvent.layout;
      setRow({ y, height, width });
    },
    onChipLayout: (key) => (event) => {
      const { x } = event.nativeEvent.layout;
      setXs((prev) => (prev[key] === x ? prev : { ...prev, [key]: x }));
    },
    anchorFor: (key) => popoverAnchor(xs[key] ?? 0, row),
  };
}
