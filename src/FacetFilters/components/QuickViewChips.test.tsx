import { render, screen } from '@testing-library/react';

import { facetTestIds } from '../testIds';
import type { AddFilterExtras } from './AddFilterExtras';
import { QuickViewChips } from './QuickViewChips';

const IDS = facetTestIds();
const LONG_WORD = 'Supercalifragilisticexpialidociousreviewqueue';
const EXTRAS: AddFilterExtras = { title: 'Quick views', quickViews: [{ key: 'queue', label: LONG_WORD, hint: 'Shows this view' }], onQuickView: jest.fn() };

describe('QuickViewChips', () => {
  it('with a long one-word label, caps the quick view at its row', () => {
    render(<QuickViewChips extras={EXTRAS} ids={IDS} />);

    const view = screen.getByTestId(IDS.quickView('queue'));

    expect(view).toHaveStyle({ maxWidth: '100%', minWidth: '0px' });
  });

  it('with a long one-word label, wraps the label instead of cutting it', () => {
    render(<QuickViewChips extras={EXTRAS} ids={IDS} />);

    const label = screen.getByText(LONG_WORD);

    expect(label).not.toHaveStyle({ textOverflow: 'ellipsis' });
  });

  it('with a long one-word label, keeps the full label as the screen reader name', () => {
    render(<QuickViewChips extras={EXTRAS} ids={IDS} />);

    const pill = screen.getByTestId(`${IDS.quickView('queue')}-pill`);

    expect(pill.getAttribute('aria-label')).toEqual(LONG_WORD);
  });
});
