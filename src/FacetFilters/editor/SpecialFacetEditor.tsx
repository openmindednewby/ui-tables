import React from 'react';

import { FacetKind } from '../FacetKind';
import type { FacetDefinition, FacetValues, FilterChipBarLabels } from '../types';
import { FacetMatrixEditor } from './FacetMatrixEditor';
import { FacetTextEditor } from './FacetTextEditor';

export interface SpecialFacetEditorProps {
  facet: FacetDefinition;
  values: FacetValues;
  onChange: (values: FacetValues) => void;
  onClose: () => void;
  labels: FilterChipBarLabels;
  testIDPrefix?: string;
}

/** True for the kinds that edit with Apply instead of instant pills: matrix and text. */
export const isSpecialFacet = (facet: FacetDefinition): boolean => facet.kind === FacetKind.Matrix || facet.kind === FacetKind.Text;

/** The matrix or text editor of an open chip; Apply changes the values and closes it. Test ids are `<prefix>-<key>-<part>`. */
export function SpecialFacetEditor({ facet, values, onChange, onClose, labels, testIDPrefix }: SpecialFacetEditorProps): React.ReactElement {
  const base = testIDPrefix === undefined || testIDPrefix === '' ? facet.key : `${testIDPrefix}-${facet.key}`;
  const idOf = (part = ''): string => (part === '' ? base : `${base}-${part}`);
  const apply = (next: FacetValues): void => {
    onChange(next);
    onClose();
  };
  if (facet.kind === FacetKind.Matrix) return <FacetMatrixEditor facet={facet} idOf={idOf} labels={labels} onApply={apply} values={values} />;
  return <FacetTextEditor facet={facet} idOf={idOf} labels={labels} onApply={apply} values={values} />;
}
