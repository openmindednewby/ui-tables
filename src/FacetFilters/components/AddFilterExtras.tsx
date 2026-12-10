import React, { createContext, useContext } from 'react';

/** A preset that applies a set of filters at once; `label` is already translated and may carry the count. */
export interface QuickView {
  key: string;
  label: string;
  hint: string;
  count?: number | null;
  /** The count as shown (for example 200+); defaults to `count`. */
  countLabel?: string;
  /** True when this view's filters are the ones on screen; tiles draw it picked. */
  selected?: boolean;
}

/** Quick views above the Add filter menu; `onOpen` is called once each time the menu opens. */
export interface AddFilterExtras {
  quickViews: readonly QuickView[];
  title: string;
  onQuickView: (key: string) => void;
  onOpen?: () => void;
  /** False keeps the quick views out of the Add filter menu, for pages that show them as tiles. */
  menuQuickViewsEnabled?: boolean;
}

export interface AddFilterExtrasProviderProps {
  value: AddFilterExtras;
  children: React.ReactNode;
}

const ExtrasContext = createContext<AddFilterExtras | null>(null);

/** Gives every Add filter menu below it the quick views of `value`. */
export function AddFilterExtrasProvider({ value, children }: AddFilterExtrasProviderProps): React.ReactElement {
  return <ExtrasContext.Provider value={value}>{children}</ExtrasContext.Provider>;
}

/** The quick views of the nearest provider, or null. */
export const useAddFilterExtras = (): AddFilterExtras | null => useContext(ExtrasContext);
