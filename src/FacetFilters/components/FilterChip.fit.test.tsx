import { render, screen } from '@testing-library/react';

import { facetTestIds } from '../testIds';
import { FilterChip } from './FilterChip';

const IDS = facetTestIds();
const LONG_SUMMARY = 'REF-1042 second delivery, checked again after the address was corrected';
const renderChip = (): void => {
  render(
    <FilterChip
      editHint="Edits this filter"
      facetKey="reference"
      label="Reference"
      open={false}
      removeHint="Removes this filter"
      removeLabel="Remove Reference"
      summary={LONG_SUMMARY}
      onPress={jest.fn()}
      onRemove={jest.fn()}
    />,
  );
};

describe('FilterChip', () => {
  it('with a long summary, caps the chip at its row and lets it shrink', () => {
    renderChip();

    const shell = screen.getByTestId(IDS.chip('reference')).parentElement;

    expect(shell).toHaveStyle({ maxWidth: '100%', minWidth: '0px', flexShrink: '1' });
  });

  it('with a long summary, wraps the label instead of cutting it', () => {
    renderChip();

    const label = screen.getByText(LONG_SUMMARY, { exact: false });

    expect(label).not.toHaveStyle({ textOverflow: 'ellipsis' });
  });

  it('with a long summary, lets the label shrink inside the chip', () => {
    renderChip();

    const body = screen.getByTestId(IDS.chip('reference'));

    expect(body).toHaveStyle({ minWidth: '0px', flexShrink: '1' });
  });

  it('with a long summary, keeps the remove button at full size', () => {
    renderChip();

    const remove = screen.getByTestId(IDS.chipRemove('reference'));

    expect(remove).toHaveStyle({ flexShrink: '0', minWidth: '44px', minHeight: '44px' });
  });

  it('with a long summary, keeps the full text as the title and the screen reader name', () => {
    renderChip();

    const body = screen.getByTestId(IDS.chip('reference'));

    expect([body.getAttribute('title'), body.getAttribute('aria-label')]).toEqual([`Reference: ${LONG_SUMMARY}`, `Reference: ${LONG_SUMMARY}`]);
  });
});
