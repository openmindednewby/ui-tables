import { createContext } from 'react';
import type { ViewStyle } from 'react-native';

import { PagedTableLayoutKind } from './PagedTableLayoutKind';
import { BORDER_RADIUS, BORDER_WIDTH } from './styles';

export interface JoinedFrameStyles {
  wrap?: ViewStyle;
  filters?: ViewStyle;
}

const SQUARE = 0;
const NO_OUTER_BORDER: ViewStyle = { borderTopWidth: 0, borderRightWidth: 0, borderBottomWidth: 0, borderLeftWidth: 0 };

function cornerRadii(top: number, bottom: number): ViewStyle {
  return { borderTopLeftRadius: top, borderTopRightRadius: top, borderBottomLeftRadius: bottom, borderBottomRightRadius: bottom };
}

const frameTop = (inner: number): ViewStyle => ({ ...NO_OUTER_BORDER, ...cornerRadii(inner, SQUARE) });
const frameBottom = (inner: number): ViewStyle => ({ ...NO_OUTER_BORDER, ...cornerRadii(SQUARE, inner) });

/** The styles that join a table and its filters to the frame around them; their corners sit inside `outerRadius`. */
export function joinedFrameStyles(layout: PagedTableLayoutKind | `${PagedTableLayoutKind}`, outerRadius: number = BORDER_RADIUS): JoinedFrameStyles | null {
  const inner = Math.max(outerRadius - BORDER_WIDTH, SQUARE);
  switch (layout) {
    case PagedTableLayoutKind.Spaced: return null;
    case PagedTableLayoutKind.Footer: return { wrap: frameTop(inner) };
    case PagedTableLayoutKind.Panel: return { wrap: frameBottom(inner), filters: frameTop(inner) };
    default: return { wrap: frameBottom(inner) };
  }
}

export const JoinedFrameContext = createContext<JoinedFrameStyles | null>(null);
