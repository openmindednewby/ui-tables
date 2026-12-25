import { render, screen } from '@testing-library/react';
import React from 'react';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { DataTable } from './DataTable/DataTable';
import { PagedTableLayout } from './DataTable/PagedTableLayout';
import { Pager } from './DataTable/Pager';
import { SearchFieldLook } from './FacetFilters/SearchFieldLook';
import { ListSearchField } from './FacetFilters/components/ListSearchField';
import { StatCard } from './StatCard/StatCard';
import { TABLE_TEST_IDS } from './DataTable/constants';

const TEXT_FONT = 'Testfont, sans-serif';
const PLAIN: UiTheme = {
  colors: { background: '#ffffff', surface: '#eeeeee', surfaceElevated: '#f7f7f7', text: '#111111', textSecondary: '#666666', border: '#cccccc' },
  palette: { primary: { '500': '#005f73' } },
  semantic: { error: { '500': '#ae2012' } },
};
const ROUND: UiTheme = { ...PLAIN, radii: { card: 18, control: 99 }, typography: { textFont: TEXT_FONT } };
const SCALE_ONLY: UiTheme = { ...PLAIN, radii: { sm: '6px', md: '8px', pill: '999px' }, typography: { fontFamily: 'Brandfont' } };
const noop = (): void => undefined;

function show(theme: UiTheme, part: React.ReactElement): string {
  return render(<UiProvider t={(key) => key} theme={theme}>{part}</UiProvider>).container.innerHTML.replace(/_r_\w+_/g, '');
}

const table = (extra: Partial<React.ComponentProps<typeof DataTable<{ id: string }>>> = {}): React.ReactElement => (
  <DataTable columns={[{ key: 'id', header: 'Name', render: (r) => r.id }]} keyExtractor={(r) => r.id} rowAction={{ none: 'test' }} rows={[{ id: 'Ada' }]} stackBreakpoint={0} testID="grid" {...extra} />
);
const pager = <Pager page={2} pageSize={25} total={100} onPageChange={noop} onPageSizeChange={noop} />;
const styleOf = (testID: string): CSSStyleDeclaration => getComputedStyle(screen.getByTestId(testID));
const fontOf = (text: string): string => getComputedStyle(screen.getByText(text)).fontFamily;

describe('table theme look', () => {
  it.each([
    ['a table', table()],
    ['a pager joined to a table', <PagedTableLayout key="paged" pager={pager} table={table()} testID="paged" />],
    ['a stat card', <StatCard key="stat" label="Orders" testID="stat" value={3} />],
  ])('%s with a theme that names no text font or corner role, draws the same output as a plain theme', (_name, part) => {
    const plain = show(PLAIN, part);

    const scaled = show(SCALE_ONLY, part);

    expect(scaled).toBe(plain);
  });

  it('with a theme card corner, rounds the table', () => {
    show(ROUND, table());

    const corner = styleOf('grid').borderTopLeftRadius;

    expect(corner).toBe('18px');
  });

  it('with a wrap override and a theme card corner, keeps the override', () => {
    show(ROUND, table({ styleOverrides: { wrap: { borderRadius: 3 } } }));

    const corner = styleOf('grid').borderTopLeftRadius;

    expect(corner).toBe('3px');
  });

  it('with a pager joined above the table, the table corners sit inside the round frame', () => {
    show(ROUND, <PagedTableLayout pager={pager} table={table()} testID="paged" />);

    const corners = [styleOf('paged-frame').borderBottomLeftRadius, styleOf('grid').borderBottomLeftRadius, styleOf('grid').borderTopLeftRadius];

    expect(corners).toEqual(['18px', '17px', '0px']);
  });

  it('with a theme control corner, rounds the pager buttons', () => {
    show(ROUND, pager);

    const corner = styleOf(TABLE_TEST_IDS.pagerNext).borderTopLeftRadius;

    expect(corner).toBe('99px');
  });

  it('with a theme card corner, rounds the stat card', () => {
    show(ROUND, <StatCard label="Orders" testID="stat" value={3} />);

    const corner = styleOf('stat').borderTopLeftRadius;

    expect(corner).toBe('18px');
  });

  it('with a theme text font, headings and cells take it', () => {
    show(ROUND, table());

    const fonts = [fontOf('Name'), fontOf('Ada')];

    expect(fonts).toEqual([TEXT_FONT, TEXT_FONT]);
  });

  it.each([SearchFieldLook.Framed, undefined])('with a theme text font and search look %s, what is typed takes it', (look) => {
    show(ROUND, <ListSearchField hint="h" label="Find" look={look} placeholder="Find" testID="find" value="" onChangeText={noop} onSubmit={noop} />);

    const font = styleOf('find').fontFamily;

    expect(font).toBe(TEXT_FONT);
  });
});
