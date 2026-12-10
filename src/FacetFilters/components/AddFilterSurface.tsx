import React from 'react';

import type { EditorAnchor } from '../editor/FacetPopover';
import type { FacetTestIds } from '../testIds';
import type { FacetDefinition, FilterChipBarLabels } from '../types';
import { AddFilterMenu } from './AddFilterMenu';
import { AddFilterPanes } from './AddFilterPanes';

export interface AddFilterSurfaceProps {
  twoPane: boolean;
  anchor: EditorAnchor;
  facets: readonly FacetDefinition[];
  ids: FacetTestIds;
  labels: FilterChipBarLabels;
  onPick: (key: string) => void;
  onClose: () => void;
}

/** The open Add filter: the inline list, or the two-pane popover when the chip look asks for it. */
export function AddFilterSurface({ twoPane, anchor, facets, ids, labels, onPick, onClose }: AddFilterSurfaceProps): React.ReactElement {
  if (twoPane) return <AddFilterPanes anchor={anchor} facets={facets} ids={ids} labels={labels} onClose={onClose} onPick={onPick} />;
  return <AddFilterMenu facets={facets} hint={labels.addFilterHint} ids={ids} labels={labels} onClose={onClose} onPick={onPick} />;
}
