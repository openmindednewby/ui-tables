import { render, screen } from '@testing-library/react';

import { MOTION_TEST_IDS } from '@dloizides/ui-motion';

import { ChipSize } from '../ChipSize';
import { ChipLookProvider } from './ChipLook';
import { DateFilterChip } from './DateFilterChip';
import { FilterChip } from './FilterChip';
import { QueueSegmentButton } from './QueueSegmentButton';

const CHIP = { facetKey: 'risk', label: 'Risk', summary: 'High', open: false, editHint: 'Edits', removeLabel: 'Remove', removeHint: 'Removes', testID: 'chip', onPress: jest.fn(), onRemove: jest.fn() };
const DATE_LABELS = { title: 'Date', anyDate: 'Any date', editHint: 'Edits the date' } as const;

interface Box { top: string; bottom: string; left: string; right: string; radius: string }

function boxOf(el: Element): Box {
  const style = getComputedStyle(el);
  return { top: style.top, bottom: style.bottom, left: style.left, right: style.right, radius: style.borderTopLeftRadius };
}

function washBox(): Box {
  const wash = screen.getByTestId(MOTION_TEST_IDS.interactionWash);
  return { ...boxOf(wash.parentElement as Element), radius: getComputedStyle(wash).borderTopLeftRadius };
}

function pillBox(pillTestID: string): Box {
  return boxOf(screen.getByTestId(pillTestID).firstElementChild as Element);
}

describe('chip interaction wash', () => {
  it('with a compact filter chip, the wash takes the pill bounds and radius', () => {
    render(<ChipLookProvider look={{ size: ChipSize.Compact }}><FilterChip {...CHIP} /></ChipLookProvider>);

    const wash = washBox();

    expect(wash).toEqual(pillBox('chip-pill'));
  });

  it('with a compact date chip, the wash takes the pill bounds and radius', () => {
    render(<ChipLookProvider look={{ size: ChipSize.Compact }}><DateFilterChip fields={[]} labels={DATE_LABELS as never} open={false} ranges={[]} testIDPrefix="list" value={null} onPress={jest.fn()} /></ChipLookProvider>);

    const wash = washBox();

    expect(wash).toEqual(pillBox('list-chip-date-pill'));
  });

  it('with a queue segment, the wash radius equals the segment radius', () => {
    render(<QueueSegmentButton hint="Picks" picked={false} segment={{ key: 'all', label: 'All' }} testID="queue-all" onPress={jest.fn()} />);

    const wash = getComputedStyle(screen.getByTestId(MOTION_TEST_IDS.interactionWash)).borderTopLeftRadius;

    expect(wash).toBe(getComputedStyle(screen.getByTestId('queue-all-seg')).borderTopLeftRadius);
  });

  it('with a regular filter chip and a remove button, the wash fills the whole pill and takes its radius', () => {
    render(<ChipLookProvider look={{ size: ChipSize.Regular }}><FilterChip {...CHIP} /></ChipLookProvider>);

    const wash = screen.getByTestId(MOTION_TEST_IDS.interactionWash);

    const pill = screen.getByTestId('chip').parentElement as Element;
    expect(wash.parentElement).toBe(pill);
    expect(getComputedStyle(wash).borderTopLeftRadius).toBe(getComputedStyle(pill).borderTopLeftRadius);
  });

  it('with a regular date chip, the wash fills the pill and takes its radius', () => {
    render(<ChipLookProvider look={{ size: ChipSize.Regular }}><DateFilterChip fields={[]} labels={DATE_LABELS as never} open={false} ranges={[]} testIDPrefix="list" value={null} onPress={jest.fn()} /></ChipLookProvider>);

    const wash = screen.getByTestId(MOTION_TEST_IDS.interactionWash);

    const pill = screen.getByTestId('list-chip-date');
    expect(wash.parentElement).toBe(pill);
    expect(getComputedStyle(wash).borderTopLeftRadius).toBe(getComputedStyle(pill).borderTopLeftRadius);
  });
});
