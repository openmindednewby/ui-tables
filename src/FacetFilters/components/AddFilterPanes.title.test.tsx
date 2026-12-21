import { render, screen } from '@testing-library/react';

import { AddFilterTitleSize } from '../AddFilterTitleSize';
import { facetTestIds } from '../testIds';
import { AddFilterPanes } from './AddFilterPanes';
import { ChipLookProvider } from './ChipLook';

const LABELS = { addFilter: 'Add filter', addFilterHint: 'Adds' };

function titleFont(addMenuTitle?: AddFilterTitleSize): string {
  render(
    <ChipLookProvider look={addMenuTitle === undefined ? {} : { addMenuTitle }}>
      <AddFilterPanes anchor={{ left: 0, top: 0 }} facets={[]} ids={facetTestIds('t')} labels={LABELS} onClose={jest.fn()} onPick={jest.fn()} />
    </ChipLookProvider>,
  );
  return getComputedStyle(screen.getByRole('heading', { hidden: true })).fontSize;
}

describe('AddFilterPanes', () => {
  it('with the editor title size, draws the title at 15 px', () => {
    const font = titleFont(AddFilterTitleSize.Editor);

    expect(font).toBe('15px');
  });

  it('with no title size, draws the title at 14 px', () => {
    const font = titleFont();

    expect(font).toBe('14px');
  });
});
