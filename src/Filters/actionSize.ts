import { createContext } from 'react';

/** Desktop filter actions of every variant: a 36 px box (pointer input); below the stack breakpoint they keep the 44 px floor. */
export const FILTER_ACTION_COMPACT_PX = 36;

/** Whether the bar's action buttons draw at the compact 36 px desktop height (every variant at or above the stack breakpoint). */
export const FiltersCompactActionsContext = createContext<boolean>(false);

/** Whether the bar's action buttons share one full-width row in equal parts (the stacked phone layout). */
export const FiltersStretchActionsContext = createContext<boolean>(false);
