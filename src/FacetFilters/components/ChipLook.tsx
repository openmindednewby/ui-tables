import { AddFilterMenuLook } from '../AddFilterMenuLook';
import React, { createContext, useContext } from 'react';

import { AddFilterPosition } from '../AddFilterPosition';
import { AddFilterTitleSize } from '../AddFilterTitleSize';
import { ChipSize } from '../ChipSize';
import { FacetEditorLook } from '../FacetEditorLook';
import type { ActionPaint } from '../editor/actionPaint';
import { TextButtonVariant } from '../TextButtonVariant';

export interface ChipLook {
  size: ChipSize;
  addFilter: TextButtonVariant;
  editor?: FacetEditorLook;
  addFilterPosition?: AddFilterPosition;
  addMenu?: AddFilterMenuLook;
  addMenuTitle?: AddFilterTitleSize;
  /** Colours of the filled Apply and Done buttons; omitted keeps the theme's strong brand step. */
  action?: ActionPaint;
}

const DEFAULT_LOOK: ChipLook = { size: ChipSize.Compact, addFilter: TextButtonVariant.Plain, editor: FacetEditorLook.Pills, addFilterPosition: AddFilterPosition.End, addMenu: AddFilterMenuLook.List, addMenuTitle: AddFilterTitleSize.Standard };
const ChipLookContext = createContext<ChipLook>(DEFAULT_LOOK);

export interface ChipLookProviderProps {
  look: Partial<ChipLook>;
  children: React.ReactNode;
}

/** Sets the chip size, the Add filter look and position (end or start) and the editor look (pills or rows) for every chip inside it; outside a provider chips draw Compact. */
export function ChipLookProvider({ look, children }: ChipLookProviderProps): React.ReactElement {
  return <ChipLookContext.Provider value={{ ...DEFAULT_LOOK, ...look }}>{children}</ChipLookContext.Provider>;
}

/** The chip look in effect here. */
export function useChipLook(): ChipLook {
  return useContext(ChipLookContext);
}
