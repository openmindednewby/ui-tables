import { fireEvent, render, screen } from '@testing-library/react';

import { MIN_TARGET_PX } from '../../minTarget';
import { facetTestIds } from '../testIds';
import { QUEUE_SEGMENT_PX, QueueSegments } from './QueueSegments';

const PREFIX = 'list';
const ids = facetTestIds(PREFIX);
const SEGMENTS = [
  { key: 'all', label: 'All', count: '4,347' },
  { key: 'new', label: 'New', count: '3,787' },
  { key: 'review', label: 'Review' },
];

function renderQueues(selected: string, offKey?: string): jest.Mock {
  const onSelect = jest.fn();
  render(<QueueSegments hint="Shows this queue" label="Queues" offKey={offKey} onSelect={onSelect} segments={SEGMENTS} selected={selected} testIDPrefix={PREFIX} />);
  return onSelect;
}

describe('QueueSegments', () => {
  it('with an unpicked segment pressed, selects that queue', () => {
    const onSelect = renderQueues('all', 'all');

    fireEvent.click(screen.getByTestId(ids.queue('new')));

    expect(onSelect.mock.calls).toEqual([['new']]);
  });

  it('with the picked segment pressed and an off key, selects the off key', () => {
    const onSelect = renderQueues('new', 'all');

    fireEvent.click(screen.getByTestId(ids.queue('new')));

    expect(onSelect.mock.calls).toEqual([['all']]);
  });

  it('with no off key, pressing the picked segment selects it again', () => {
    const onSelect = renderQueues('new');

    fireEvent.click(screen.getByTestId(ids.queue('new')));

    expect(onSelect.mock.calls).toEqual([['new']]);
  });

  it('with a queue picked, marks only that segment checked inside one radio group', () => {
    renderQueues('review');

    const checked = SEGMENTS.map((s) => screen.getByTestId(ids.queue(s.key)).getAttribute('aria-checked'));

    expect([checked, screen.getByTestId(ids.queues).getAttribute('role')]).toEqual([['false', 'false', 'true'], 'radiogroup']);
  });

  it('with any segment, keeps a 44 px tap box round a 28 px drawn segment', () => {
    renderQueues('all');

    const box = getComputedStyle(screen.getByTestId(ids.queue('new')));
    const drawn = getComputedStyle(screen.getByTestId(`${ids.queue('new')}-seg`));

    expect([parseFloat(box.minHeight), parseFloat(drawn.height), QUEUE_SEGMENT_PX]).toEqual([MIN_TARGET_PX, QUEUE_SEGMENT_PX, 28]);
  });
});
