/**
 * A row's contents, in whichever layout the table is in: the desktop cells, or the
 * label:value lines of the responsive card-stack.
 *
 * Split out of `DataTable` purely to keep that component within the size budget; the
 * markup and the style slots are unchanged from when both branches were inlined.
 */
import React, { useContext } from 'react';
import { View } from 'react-native';

import { UiText as Text } from '@dloizides/ui-feedback';

import { CardLineLayout, CardLineLayoutContext } from './CardLineLayout';
import { CompactCardLines } from './CompactCardLines';
import { DesktopCell, isTextContent, renderedCellContent } from './cells';
import { TableDefaultsContext } from './TableDefaults';
import { tableStyles as s } from './styles';
import type { DataTableColumn, DataTableStyleOverrides } from './types';

function boundedCardContent<T>(col: DataTableColumn<T>, row: T, textColor: string, o?: DataTableStyleOverrides): React.ReactNode {
  const content = col.render(row);
  const node = renderedCellContent(col, content, textColor, o);
  return isTextContent(content) ? node : <View style={s.cardValueBound}>{node}</View>;
}

interface RowCellsProps<T> {
  columns: ReadonlyArray<DataTableColumn<T>>;
  row: T;
  /** Card-stack (label:value lines) rather than the desktop grid. */
  stacked: boolean;
  /** The table opted into keyboard navigation ⇒ cells take their ARIA `cell` role. */
  inGrid: boolean;
  /** The row's test id — each cell derives `${rowTestID}-${column.key}` from it. */
  rowTestID: string;
  textColor: string;
  labelColor: string;
  styleOverrides?: DataTableStyleOverrides;
}

export function RowCells<T>({
  columns,
  row,
  stacked,
  inGrid,
  rowTestID,
  textColor,
  labelColor,
  styleOverrides: o,
}: RowCellsProps<T>): React.ReactElement {
  const layout = useContext(CardLineLayoutContext);
  const inline = layout === CardLineLayout.Inline;
  const { keepWords } = useContext(TableDefaultsContext);
  const wrapLongValue = inline && keepWords === true;
  if (stacked && (layout === CardLineLayout.Compact || layout === CardLineLayout.CompactLabelled)) {
    return <CompactCardLines columns={columns} labelColor={labelColor} labelled={layout === CardLineLayout.CompactLabelled} row={row} rowTestID={rowTestID} styleOverrides={o} textColor={textColor} />;
  }
  if (stacked) {
    return (
      <>
        {columns.map((col) => (
          // The SAME per-cell test id the desktop cell carries (`${rowTestID}-${col.key}`),
          // so an E2E selector like `${rowTestID}-${col.key}` resolves in BOTH layouts — the
          // card-stack must not silently drop the hooks a wide-viewport test relies on.
          <View key={col.key} style={[inline ? s.cardLineInline : s.cardLine, wrapLongValue || col.noWrap === true ? s.cardLineWrap : null, o?.cardLine]} testID={`${rowTestID}-${col.key}`}>
            <Text style={[s.cardLabel, inline ? s.cardLabelInline : null, { color: labelColor }, o?.cardLabel]}>{col.header}</Text>
            <View style={[inline ? s.cardValueInline : s.cardValue, col.noWrap === true ? s.cardValueWhole : null, o?.cardValue]}>{boundedCardContent(col, row, textColor, o)}</View>
          </View>
        ))}
      </>
    );
  }

  return (
    <>
      {columns.map((col) => (
        <DesktopCell
          key={col.key}
          column={col}
          inGrid={inGrid}
          row={row}
          styleOverrides={o}
          testID={`${rowTestID}-${col.key}`}
          textColor={textColor}
        />
      ))}
    </>
  );
}
