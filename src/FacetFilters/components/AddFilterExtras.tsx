import React, { createContext, useContext } from 'react';

/** A preset that applies a set of filters at once; `label` is already translated and may carry the count. */
export interface QuickView {
  key: string;
  label: string;
  hint: string;
  count?: number | null;
}

/** Quick views shown above the Add filter menu, with the handler that applies one. */
export interface AddFilterExtras {
  quickViews: readonly QuickView[];
  title: string;
  onQuickView: (key: string) => void;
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
