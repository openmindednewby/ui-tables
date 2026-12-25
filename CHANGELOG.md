# Changelog

## 3.53.0

- Theme settings, both opt-in: `theme.typography.textFont` is the font of all text a part draws, typed text included. `theme.radii.card` rounds `DataTable`, `PagedTableLayout` (the joined table and filters follow it), `FilterBar`, `StatCard` and the ledger filter card; `theme.radii.control` rounds the pager buttons, the page-size control and the filter buttons; `theme.radii.panel` rounds the page-size menu. A style override wins. A theme with neither gives the same output as before.
- Peer `@dloizides/ui-feedback` is now `>=1.41.0`, which holds the shared text part and corner helper. Story `TableThemeLook.showcase.tsx`.

## 3.52.0

- ColumnPicker: ColumnRowLook.RoomyPlain, the roomy rows with no tick.

## 3.51.0

- `ChipLookProvider` opt-in `action` (`fill`, `hover`, `pressed`, `ink`): the colours of the filled Apply and Done buttons in the chip editors. Omitted keeps the theme's 700 brand step and no hover fill. Story `CheckEditor.showcase.tsx`.

## 3.50.0

Opt-in looks; without them everything draws as before.

- `ColumnPicker` `rowLook={ColumnRowLook.Roomy}`: joined 48 px rows, 12 px side padding, 8 px corners and a 12 px tick.
- `ChipLookProvider` `addMenuTitle: AddFilterTitleSize.Editor`: the two-pane Add filter title at 15 px, like the chip editors' titles.
- `FacetMatrix.look: MatrixLook.Roomy`: on a phone the row label and its results share one line and wrap only when too wide; on a wide screen Clear and Apply are 44 px high.
- `CursorFooter` `navLook={FooterNavLook.TextWrap}`: like `Text`, but on a compact footer the page buttons join with no gap and move to their own line when the row is too narrow, so Next is never cut off.
- Fix: a compact `CursorFooter` with no found count (`total={null}`) wraps when its row is too narrow, in every look; before, Next ran off a 360 px screen. A row that fits, and a footer with a found count, draw as before.

## Unreleased

- `DataTable.rowHitSlop`: extra tap area in px above and below each pressable row, so a short (dense) row reaches a 44 px tap target without changing its drawn height. Web draws an invisible layer (`rowHitTestID(rowTestID)`), native passes `hitSlop`. Default none; tables that omit it render exactly as before.
- `FacetMatrixEditor` (the Check editor): Clear and Apply draw at the 36 px desktop filter action height at or above the stack breakpoint, like the `Filters` bar actions; below it they keep the 44 px floor. `TextButton` takes an optional `height`; the 36 px value is exported once as `FILTER_ACTION_COMPACT_PX`.
- `Filters`: Apply and Clear in the compact desktop bar keep their 36 px height under a select look; 3.48.0 stretched them to the 44 px field box, so a console under `look="field"` drew them taller than the 36 px bar. The phone sheet row and a bar outside `Filters` still follow the look.
- `FilterChip`, `DateFilterChip`: the shared `@dloizides/ui-motion` hover and press wash (`useInteractionWash`, reduced motion respected); the look at rest is unchanged. `FilterChip.onToggleOff` runs instead of `onPress` when the chip is active, so a second click clears a single-select chip. `SegmentedChoice.offValue`: pressing the picked segment picks the off value; `FacetPillEditor` passes Any, so a single-select facet toggles back to Any. New showcase story `ChipToggleShowcase` (D-MC-1137).
- `CursorFooter`: 3.44.0's `pageSizeSlot` (no consumers) is removed in favour of the element-returning `labels.pageSize`, keeping `CursorFooter` at 12 props (UI-COMPOSE-1).
- `QuickViewTiles`: a `QuickView` takes `selected`; a selected tile draws picked (brand-tinted fill, brand outline, count in text ink) and reports `aria-selected`.
- `CursorFooter`: `labels.pageSize` may return an element (the app's page-size menu, for example "50 per page ▾"), shown in place of the page-size text at every width.
- `FacetMatrixEditor`: `FacetMatrix.compactColumns` keeps only those columns (plus Any) on a narrow window, and `compactHint` adds one line under the rows there; hidden picks stay applied. New showcase story `QuickViewPagerShowcase`; `CheckEditorShowcase` shows the compact mode.

- `FacetMatrixEditor` (the Check editor): one row per check with Any plus a joined result strip, a filled picked state, Match any/all in the header, Clear and a filled Apply, in a popover up to 720 px wide. New showcase story `CheckEditorShowcase`.
- `TogglePill`: an off pill is back to the 14 px side padding it had before 3.38.1 (3.38.1 to 3.40.5 padded it 23 px, so a 360 px sheet fit 2 pills a row instead of 3). A picked pill still keeps its width: it takes the room of the tick out of its own padding (5 px a side) instead of the off pill reserving it.

## 3.40.3

- `createBrowserUrlAdapter().subscribe` now also fires when a router changes the query string with `history.pushState` or `history.replaceState`, so `useListUrlState` follows in-app navigation and redirects. Before, it heard only back/forward (`popstate`), and a list mounted before a router redirect kept the old query. A navigation that keeps the query string does not fire. An app that re-read the URL in its own adapter wrapper for this can drop the wrapper.

## 3.40.2

- `FilterChipBar layout={ChipBarLayout.Scroll}`: each chip is capped at the visible width of the sideways scroller, so a long chip wraps inside one screen width while the row still scrolls. Before, a chip in a scrolling row never wrapped and could run past the screen edge. The wrapping row is unchanged.

## 3.40.1

- The 3.40.0 cap held only from 3.40.1 on the web: the wrapper around each chip is now capped at its row and may shrink. Before, it grew with the chip's text, so at 360 px a long chip still ran past the card and hid its remove cross.
- A long filter chip label wraps onto more lines inside the chip instead of ending in an ellipsis; the chip grows in height (8 px room above and below the text) and the remove cross stays visible, centred, with its 44 px tap box. Option pills get the same room; a one-line chip or pill keeps its 44 px height. A quick view label wraps the same way, even one long word.
- The chip editor's filled Done button and a picked option pill choose the more readable of the theme's surface and text colours for their label, so the label reaches 4.5:1 on a light brand fill. Before, a light fill could fall back to the background colour (1.98:1 measured on one console theme).
- A filter chip and an option pill round their corners by half the 44 px target (half the 30 px pill when compact) instead of fully: a one-line chip looks the same, a wrapped chip no longer cuts its first and last line at the corners. The chip drops its web title, since its text is no longer cut.
- `TogglePill oneLine` (added in 3.40.0) is deprecated and has no effect: every label wraps, quick views included. It stays in the props so 3.40.0 callers still compile.

## 3.40.0

- A filter chip never runs past its row or card: a long label shortens with an ellipsis inside the chip, and the remove cross keeps its full 44 px tap box. The full text stays the chip's screen reader name and, on the web, its title. Before, a long stored text at 360 px pushed the chip past the card edge and hid the cross.
- A quick view never runs past its row: a long label, even one long word, ends in an ellipsis inside the pill (`TogglePill oneLine`), and the full label stays its screen reader name and, on the web, its title. Other pills still wrap.

## 3.39.0

- A free-text filter's chip shows the typed text after the colon ("Reference: REF-1042"), on screen and for screen readers; before, nothing followed the colon. A typed or stored text that is no option is cut to 60 characters with an ellipsis.
- Quick views are as narrow as before 3.38.1: a pill that is never ticked keeps no room for the tick (`TogglePill canTick={false}`).
- A filter chip reads "all" only when the pick leaves no row out: a filter with one option shows that option's label, and a matrix filter with every cell picked shows the count. A filter whose options do not cover every row says so with the new optional `FacetDefinition.allStillFilters`. A saved value that is no longer an option shows its stored value. Filters with several options and no flag are unchanged.

## 3.38.1

- `SegmentedChoice` and `ToggleOption` (single-choice filters, Add filter rows, column picker): Space picks the focused item on the web instead of scrolling, as on `TogglePill`. A disabled row ignores it.
- `TogglePill` (filter options, matrix cells, date ranges, quick views): Space toggles the focused pill on the web instead of scrolling the list. A pill is as wide ticked as not: the room of the tick is always kept and the picked label is no longer bold, so picking never moves the other pills. A label longer than the row wraps instead of being cut.

## 3.33.0 to 3.38.0

- Chip editor sheet (below 768 px): never taller than the visible screen. On the web that also holds while the on-screen keyboard is open; native apps do not subtract the keyboard. The options scroll (`<editor>-options`); title, Clear, Done, search and a matrix filter's Apply stay in place. Before, a long list ran past the top of the screen. The wide popover is unchanged. Showcase story `LongFilterSheet.showcase.tsx`.
- An active matrix filter's chip names its picked cells ("Check: Face failed", a count above two) on screen and for screen readers; before, it read only "Check:". A saved cell whose row or column is gone shows its stored key for that part.
- `AddFilterExtras`: optional `onOpen`, called once each time the Add filter menu opens, so counts can be loaded then. Without it nothing changes. Same story.
- `DataTable` with `containerStackEnabled`: the table also stacks when its measured frame is narrower than the grid's minimum (the sum of the columns' `minWidth`, gaps, padding, selection gutter and border). Before, a frame above the 768 px breakpoint but below that minimum drew a header and rows wider than the frame, so the last columns were cut at the card edge (a nine-column match table needed 946 px inside a 909 px card at 1280). Tables whose columns set no `minWidth` are unchanged. Showcase story `ContainerStack.showcase.tsx` adds the case.
- `DataTable` card stack: opt-in `CardLineLayout.CompactLabelled` is the `Compact` card with the title and each `cardAction` cell keeping their column header as a `Header: ` prefix, so a 360 card drops no column label. `Compact` is unchanged. Showcase story `CompactLabelledCard.showcase.tsx`.
- `Pager`: optional `nextTestID` / `prevTestID` set the testIDs of the Next / Previous buttons (defaults `ui-pager-next` / `ui-pager-prev`, unchanged); the busy spinner follows as `<testID>-spinner`. No Pager showcase story exists.
- `FilterChipBar`: Add filter can sit first in the chip row: `ChipLookProvider look={{ addFilterPosition: AddFilterPosition.Start }}` (default `End`, unchanged). Showcase story `AddFilterPosition.showcase.tsx`; pick page `docs/picks/add-filter-position/`.
- Chip editor popover (wide screens) stays inside the window: moved up when it would run past the bottom edge, capped at the window height with its content scrolling inside (`placePopover`). Before, a chip row low on a 1280 x 720 page put the popover at 610..1412 px and no option was reachable.
- Compact chips: the pill layer that carries `<chip>-pill` / `<add-filter>-pill` test ids now spans the full 44 px tap box (the 30 px pill is drawn inside it), so tap-size checks over the chip-row test ids measure 44 px.
- `DataTable` card stack: a custom (non-text) cell is bounded to the card width (`maxWidth: 100%`, `minWidth: 0`, `flexShrink: 1`), so a long link or node no longer grows past its card at narrow widths. Text cells are unchanged.
- Tests, docs and changelog use generic sample names only.

## 3.32.0

- Match cells: `StackedCell`, `ExternalLinkCell`, `ScoreBarCell`; columns can set `hideWhenEmpty`.
- Grouped Add filter with quick views; new `matrix` and free-text facet kinds.

- `CursorFooter` count: optional `labels.foundValue(total)` bolds only that part of `labels.found(total)` (e.g. "**1,284** applicants match"); without it the whole label stays bold.
- `CursorFooter` compact: optional `compactBelow` (px); below it the footer keeps one row, hides the page size and draws 44 px chevron buttons named by `labels.prev` / `labels.next`.

## 3.28.0

- `DataTable` loading state: skeleton rows at the table's real columns and row heights (`TableSkeletonRows`), one shared table loading state for every list.

## 3.27.0

### Added

- `TableLook.Banded`: a swappable 36 px tinted header band over 52 px rows (MODC-1 P2 D3-D5).
- `ListSearchField` with Plain (default) and Framed looks and shortcut-key focus (MODC-1 P2 D1/M2).
- `ChipLookProvider` with `ChipSize.Compact` (30 px pill, 44 px tap box) and `TextButtonVariant.DashedChip` for Add filter (MODC-1 P2 D2/D8).
- `LookPresetProvider`: one density preset (Standard, Dense) sets the table, chip, search field and form field looks; component props still override (MODC-1 D-MC-826, D-MC-827).
- `ResultSummary` (bold count, muted noun) and `RefreshAction` (15 px label + glyph); `FilterBar` reuses `ResultSummary` (MODC-1 P5 D2/D7).

### Changed

- Peer `@dloizides/ui-forms` is now `>=1.68.0` (needed by the preset's form field look).

### Fixed

- Filters: Apply/Reset are 36 px on desktop for every variant, with a 44 px floor on phones (S24P).

## 3.26.0

### Added

- `DataTableColumn` `cellPaddingY`: opt-in vertical padding of one column in the dense and compact densities, so a 28 px inline button keeps compact rows at 34 px. The desktop row hands its padding to the cells; a column overrides its own. Comfortable density and the card stack are unchanged (MODC-1 round 8 S7P-D).

## 3.25.0

### Added

- `CellText`: text inside a custom cell that follows its column's `noWrap` / `maxLines`, so a name, email or chip in a custom node keeps one line (MODC-1 residuals-5 S32-D, S24L-D).
- `DataTableColumn` `maxLines`: clamp a cell to N lines with an ellipsis, full text in the web title (S24L-D PEP class, Office).

### Fixed

- A `noWrap` column with a `minWidth` keeps the floor and still grows to its text (S26-D source names).
- Card stack: a `noWrap` value no longer shrinks, it moves under its label instead of breaking mid-word (S21-M chips).

## Unreleased

### Added

- `DataTableColumn` `noWrap`: the cell keeps to one line with no cut; on web the column grows to its text, so a date, an email or a name never wraps (MODC-1 residuals-3 S24L-D, S32-D, HALL/HSUB, NEW-5). Console: set `noWrap` on those columns; a long free-text column keeps `truncate`.
- Fixed: a `DataTable` inside any `PagedTableLayout` kind (`Spaced` included) no longer adds a second auto pager under the caller's `Pager`.
- `TableDefaultsProvider` `autoPageSize`: every `DataTable` with more rows than this pages itself under the shared `Pager` (footer, `1–10 of 128 · Rows · Previous · Next`). A table that pages itself passes `autoPage={false}`; a table inside `PagedTableLayout` never auto-pages. Omit for no change (MODC-1 residuals-1 A).
- `TableDefaultsProvider` `keepWords`: on web a cell never breaks a word in the middle; an inline card line moves a long value under its label. Column `truncate`: one line, ellipsis, full text in the web `title` (MODC-1 residuals-1 S24L-D, S32-D, DASH-M).
- `StatusLedger` `searchSpan`: grid columns the search filter spans in the `CardGrid` placement (default 2, unchanged). `FiltersVariant.Grid` now honours an explicit `gridSpan` on a field (MODC-1 /jobs search label clip).
- `TableDensity.Compact`: 34 px rows, 28 px header band, 13 px cells, 11 px header tracked 0.06em, 10 px cell gutters (20 px between cells). `withDensityCell` places the density's cell font under the caller's `cell` override (MODC-1 D-MC-756 F4).
- `FiltersVariant.Grid` + `FilterBarLayout.Rows`: fields in one even row of up to four columns, then the actions (left, 36 px on desktop, 44 px when stacked) and the results count (right) on the line below.
- `LedgerFiltersPlacement.CardGrid`: the ledger's filters in a 12 x 14 px card using `FiltersVariant.Grid` (MODC-1 D-MC-756 F2).

## 3.16.0

### Added

- `FilterField.gridSpan`: the number of `Grid` columns a field's cell spans (default 1); `FiltersVariant.Grid` gives a `grow` field two. `gridCellStyle(columns, gap, span)` takes the span.

### Changed

- `Filters` text field: inside a ui-forms `SelectLookProvider` it takes the select look box (`lookInputBox`), so a text field and a select in one filter row share height, padding, font and radius (MODC-1).
- Peer `@dloizides/ui-forms` raised to `>=1.59.0`; `react-native-svg >=13.0.0` added as a peer.

## 3.13.0

### Added

- `DataTable` `cardLineLayout`: `CardLineLayout.Inline` lays each card-stack line out as the label on the left (muted, sentence case) and the value on the right; default `CardLineLayout.Stacked` is unchanged (MODC-1 D-MC-728, S-32 Users mobile pick C).

## 3.12.0

### Added

- `Filters`: `DateFilterField.inputTestID` sets the date input's testID (default stays `<field testID>-input`), so a screen can split a range into two `date` fields and keep a locked e2e id.

## 3.11.0

### Added

- `DataTable`: `density` (`TableDensity.Comfortable` default, `TableDensity.Dense` = 36 px rows and a 34 px uppercase 12 px header band; the 44 px row checkbox box bleeds so it adds no row height).
- `Filters`: `variant` (`FiltersVariant.Boxed` default, `FiltersVariant.Bare` = no own bordered box, for a host card; below `stackBreakpoint` (768) every field and the actions fill the row) and `stackBreakpoint`.
- `StatusLedger`: `filtersPlacement` (`LedgerFiltersPlacement.Inline` default, `LedgerFiltersPlacement.Card` = filters in a separate card above the table, headed by the optional `labels.filtersTitle`) and `density` (passed to the table).

## 3.10.0

### Added

- `FilterChipBar`: `layout` (`ChipBarLayout.Wrap` default, `ChipBarLayout.Scroll` keeps the chips on one sideways-scrolling row for phones) and `chevron` (down chevron on each chip). `FilterChip` and `DateFilterChip` take `chevron` too.
- `StatusPill`: `variant` (`PillVariant.Outline` default, `PillVariant.Filled` = borderless soft tint of the tone colour; a non-hex colour falls back to Outline).
- `Filters`: `FilterField.gridColumns` lays a field out as one equal cell of an N-column grid; `1` fills the row (phones).

### Fixed

- Filter chips: a chip with a value is brand-bordered on a soft brand tint and an unset pinned chip is neutral (border colour on surface); before, every `FilterChip` carried the brand border.
- `DataTable` header: the select-all gutter keeps its 44 px hit box but no longer adds height, so the header band stays one text line.

## 3.9.4

### Fixed

- `FilterChipBar`: a pinned chip with nothing picked read `Type:` with no value because `facetSummary` returned an empty string; it now reads the new optional `FilterChipBarLabels.noneSelected`, which defaults to `allSelected`.

## 3.9.2

### Changed

- `FilterChipBar`: `alwaysShowReset` and `onReset` are replaced by a `trailing` slot; when the caller passes `trailing`, the built-in Reset is not drawn and the caller owns its Reset (for example `TextButton`, now exported, calling `useListUrlState().reset`). Body split into `useChipBarState` and `AddFilterMenu`.
- FacetFilters: the four filter panels share one `panelStyle`; `ToggleOption.role` takes the exported `ToggleRole` const enum (the string values still type-check); spacing ratios in the shared styles are named constants.

### Fixed

- `useListUrlState`: setters are stable across renders and read the latest state, so two setters in one handler no longer drop the first change.
- `Pager`: the active rows-per-page pill label takes its ink from `resolveOnBrand` against the brand fill instead of `colors.surface` (was below 4.5:1 on a pale brand fill).

## 3.9.1

### Fixed

- `Filters`: the primary Apply label takes its ink from `resolveOnBrand` (`@dloizides/design-tokens`) against the brand fill instead of `colors.surface`, so it meets 4.5:1 in light and dark (was 2.1:1 on a pale brand fill).

## 3.9.0

- FacetFilters (all opt-in, 3.8.0 output unchanged without them): `testIDPrefix` on FilterChipBar, FacetChipEditor, DateFieldChip, ColumnPicker, DateFilterChip and CursorFooter builds `<prefix>-chip-<key>`, `-add-filter[-<key>]`, `-filter-option-<value>`, `-reset`, `-chip-date`, `-date-mode-<f>`, `-date-range-<r>`, `-column-toggle-<key>`, `-columns`, `-found`, `-page-size`, `-prev`, `-next` (`facetTestIds`); FilterChipBar `pinnedKeys` (always-shown chips, no cross while empty), `alwaysShowReset`, `onReset`; every chip carries `data-active`; `DateFilterChip` (date chip in the row naming the mode and range, for the `leading` slot); `CursorFooter` (Found N, page size, Previous / Next, no offset); `UrlStateDefaults.extraKeys` (passthrough params such as `q`), `ListFilterState.after` with `setAfter` / `setExtra` in `useListUrlState` (facet, date, size, search and reset clear the cursor) (MODC-1 step 5c).

- FacetFilters: FilterChipBar (Add filter, Reset, remove), FacetChipEditor, DateFieldChip (which date + range), ColumnPicker, useListUrlState (filters, date, page, size, columns in the URL; back/forward), IdentityCell (name, then ID · country), DateStampCell (exact + relative). Strings come in through props; colours from the UiProvider theme. Status cell reuses StatusPill; pager with page size reuses Pager (MODC-1 D-MC-663).

### Added

- `Filters`: optional `wrapperTestID` on every field puts an id on the field's outer wrapper only; control ids (`-input`, `-from`, `-to`) keep deriving from `testID`. Default unchanged.
- `WorkQueue`: a StatusLedger of waiting work, oldest first, in three variants (`WorkQueueVariant.Bands` default, `Table` with a toned age label, `Bar` with an age bar against `limitMs`); age band headings with counts, `buildAgeColumn` takes the cell component (`AgeLabelCell` / `AgeBarCell`).
- `fetchAllPages(fetchPage, { pageSize, maxPages, concurrency = 2 })`: reads every page from page 1 in batches of `concurrency`, stops at `maxPages`, returns `{ rows, truncated }`.
- `useReportFilterQuery({ params, setParams, keys })`: router-agnostic URL state for `ReportFilters`, plus `reportFiltersToParams` (every key, `undefined` clears).
- `ExportCsvAction` / `runCsvExport`: a row loader may return `{ rows, truncated }`; a truncated download reports `ExportOutcome.Truncated`.
- `ReportFilters`: report filter preset over `Filters` (scope select, date range, multi status, currency) with typed values, URL query helpers (`reportFiltersFromQuery` / `reportFiltersToQuery` / `reportFiltersToSearch`), an inverted-range error that withholds `onChange`, and a compact mode below 768 px: one Filters button opening a `FilterSidePanel`.
- `ExportCsvAction`: an Export CSV button over `toCsv` from `@dloizides/utils` with a Blob download, the shared `Button` loading state, and `csvFilename` / `runCsvExport` helpers.
- `Filters`: a `multiSelect` field kind and an `error` on `dateRange` fields.

### Fixed

- `DataTable` / `StatusLedger`: a clickable row (`onRowPress`, no `keyboardNavigation`) renders as a focusable `div` with `role="group"` instead of a native `<button>`, so an Edit or Delete button in a cell is no longer a button inside a button. The row keeps its pointer cursor, hover and pressed tint, focus ring and Enter to open; Space no longer opens it (Space belongs to button roles). Pressing a button inside the row calls only that button. ROW-OPEN-1 "Every list row opens its record".

## 3.0.1

### Changed

- Peer and dev `@dloizides/ui-forms` raised to 1.31.0 (`DateInput`).

### Fixed

- `Filters`: the date filter renders inside the bar `Field` (control label voice, no extra 16px rhythm), so it lines up with the other fields in the bar.

## 3.0.0

### Breaking

- `StatusLedger` props require `onRowPress` or `rowAction={{ none: '<reason>' }}` (`DataTableRowAction`) and forward it to every inner `DataTable`; `StatusLedgerProps` is now a type alias over `StatusLedgerBaseProps`. ROW-OPEN-1 "Every list row opens its record".

### Fixed

- `DataTable`: the brand focus ring is drawn on the focused row frame on keyboard focus (it was on the inner pressable of a selectable row).

## 2.0.0

### Breaking

- `DataTableProps` require `onRowPress` or `rowAction={{ none: '<reason>' }}`; a table with neither no longer type-checks. ROW-OPEN-1 "Every list row opens its record".

### Added

- Clickable rows get a pointer cursor, a pressed brand tint and a brand focus ring; the hover tint is unchanged.

### Changed

- The `dateRange` filter renders `DateRangeControl` from `@dloizides/ui-forms` (same testIDs); the local `DateRangeField` is gone. Peer and dev `@dloizides/ui-forms` raised to 1.30.0.

## 1.29.1

### Changed

- `PagedTableLayoutKind` is now a `const enum` exported like `LedgerLayout`, with the same four values. The `layout` prop also accepts the string values, so `isolatedModules` consumers keep writing `layout="spaced"`. D-PAGER-3 "Layout type is a const enum" in PAGER-SPACE-1 "Shared pager touches the content above and below it".

### Fixed

- `DataTable`: a table or filter bar rendered inside a row (column render, row detail, or a modal opened from one) keeps its own border under a joined `PagedTableLayout`.

## 1.29.0

### Added

- `PagedTableLayout`: `filters`, `pager` and `table` slots placed as one unit, with a `layout` of `toolbar` (default), `spaced`, `footer` or `panel`. Joined layouts share one frame; a `DataTable` or `FilterBar` inside drops its own outer border automatically, even behind a local wrapper component. A bare `Pager` is unchanged. PAGER-SPACE-1 "Shared pager touches the content above and below it".

## 1.28.1

### Fixed

- `Filters` text and number fields: `accessibilityHint` now reaches the DOM input on react-native-web as `aria-describedby` pointing at a visually hidden node (`useA11y` from `@dloizides/a11y`, now a direct dependency).

## 1.28.0

### Fixed

- `DataTable`: desktop cell content is bounded to its column, so a long value wraps inside the column instead of running over the next one. Applies to string, number and custom-node cells; the mobile card-stack is unchanged. A custom node that sets `numberOfLines` still truncates, which is the consumer's choice.

## 1.27.0

### Added

- `StatCard`: `value` accepts a preformatted string (shown as given; numbers still use `toLocaleString`), and an optional `tone` (`StatTone.Neutral` / `Error` / `Success`) colours the label from the theme's semantic 700 step, then 500, then `textSecondary`. `resolveStatToneColor` is exported. INVOICE-FU-9 "INVOICE-5 shared look leftovers", AC-STAT-1.

## 1.25.0

### Added

- `MonthStatusGrid`: one selectable status cell per period in 12, 6 or 4 columns, narrowing when a cell would drop below 44 px. INVOICE-3 "Invoice interface over a user-chosen folder".

## 1.24.0

**`StatusLedger` floors its status and actions columns, so a row's button and status pill are never clipped (JOBS-POLISH-1 "Jobs page visual fixes").**

Every desktop cell was `flex: weight` with react-native-web's `min-width: 0`, so on a crowded row the
actions cell shrank below its button and the table wrap's `overflow: hidden` cut "Run now" in half
(63 of 100 px visible at 1024); the status pill could spill into the next cell the same way.
`DataTableColumn` gains an optional `minWidth` (px), applied to the header and body cell alike so
they stay aligned; the ledger sets 120 on status and 136 on actions. Additive.

## 1.23.0

**A press anywhere on an interactive `DataTable` / `StatusLedger` row opens it, including on a time cell (JOBS-NOLOSS-1 "Restore everything the old Jobs page showed").**

`RelativeTime` is its own `Pressable`, so on react-native-web it claimed the press and the row's
`onRowPress` never fired: in the wide ledger only cells without a time opened the row detail. An
interactive row now publishes its press through a context; `RelativeTime` still swaps to the
absolute time and also presses its row. Outside an interactive row nothing changes.

## 1.22.0

**`StatusLedger` opens a row's detail inline, under the row (JOBS-INLINE-1 "Ledger run history opens under its row").**

New optional `renderRowDetail(row)` + controlled `expandedRowKey` on `StatusLedger`, passed to the
`DataTable` in the wide table and in both narrow "needs a look" sections, so the detail sits
directly under the pressed row or card. The expanded row carries `aria-expanded`; the detail region
is named by `getRowAccessibilityLabel`. `DataTable` gains `getRowDetailAccessibilityLabel` (defaults
to the generic `uiTables.rowDetail`). Additive, nothing existing changes.

## 1.21.0

**New `StatusLedger` (JOBS-UX-1 "Jobs page: one clear, consistent view of every job and source").**

A status-first ledger built on `DataTable` + `Filters`: one sortable, filterable table at or above
the breakpoint (768 by default, from `useWindowDimensions`), and a "needs a look first" feed below
it (bad then warn rows on top, then the rest). Filters: free text, status, group; sort by any column
with a `sortValue`, plus a 44px direction toggle. Generic row shape through accessors; every string
via `labels`/`statusLabel`; tone colours from the theme (`toneColors` overrides). Also exports
`StatusPill`, `RelativeTime` (tap swaps to absolute), `formatRelativeTime` and the pure
`filterLedgerRows` / `sortLedgerRows` / `splitNeedsLook` helpers. Additive, nothing existing changes.

## 1.20.0

**The rows-per-page menu opens above an RN-web Modal (UI-ZINDEX-SCALE-1 "Shared overlay z-index scale").**

react-native-web mounts `Modal` in a body-level layer at zIndex 9999. On web the `SizeDropdown`
menu portals to the body, and at zIndex 1000 it painted under an open Modal, so clicks fell through
to the dialog. The menu now uses `Z_INDEX.popover` (10000, below toasts) and the sticky header uses
`Z_INDEX.sticky` (2, unchanged), both from `@dloizides/design-tokens` ^1.13.0, which is now a dependency.

## 1.19.2

**The pager shrinks and wraps beside a title (TABLES-MOBILE-1 "Filter bar and pager overflow at 360").**

Visual QA of aml-v2 `/app/cases` at 360 measured the pager, placed beside the "Cases" title in a
wrapping row, at 328px inside a 255px slot: `flex-shrink: 0`, no width cap, so Next ran to x=373
and an `overflow: hidden` ancestor clipped it. `pager` and `pagerNav` now carry `flexShrink: 1`,
`minWidth: 0` and `maxWidth: '100%'`, so they fit their line and their existing `flexWrap` breaks
the count / Rows / Prev / Next onto further lines. Desktop is unchanged where the row fits.

## 1.19.1

**The `Filters` / `FilterBar` actions cluster wraps (TABLES-MOBILE-1 "Filter bar and pager overflow at 360").**

Visual QA of aml-v2 `/app/leaders` at 360 measured the actions row (Reset, Export CSV/PDF, Apply)
at 431px inside a 255px bar: a nowrap row is one unbreakable flex item, so Apply rendered at x=373,
off-screen. `filtersActions` now has `flexWrap: 'wrap'`, `flexShrink: 1` and `maxWidth: '100%'`,
so the cluster fits its line and its buttons break onto further lines. Desktop is unchanged: where
the row fits, nothing wraps. The 44px Apply / pager hit boxes shipped in 1.19.0.

## 1.19.0

**Every pressable renders a 44x44 hit box (SHOWCASE-1 "Publish the UI showcase at ui.dloizides.com").**

Live QA on ui.dloizides.com/tables at 360x640 measured switches at 40x20, page-size buttons at
32-39x30 and pager buttons 31px tall. `hitSlop` is inert on react-native-web, so the rendered box
is the target. Pager buttons, page-size pills, the dropdown trigger and its options, filter action
buttons, the select checkbox (gutter now 44px wide) and the select-all banner action now carry
`minHeight`/`minWidth` of `MIN_TARGET_PX` (44). The filter `Switch` keeps its 40x20 track inside a
44x44 `Pressable` (`-switch-hit` test id); the inner Switch keeps focus and the switch role.
The inert `hitSlop` props were removed.

## 1.18.0

**`DataTable` rows now fade in on load — the Ant-design-like list entrance — via `@dloizides/ui-motion`.**

When a `DataTable` mounts its rows (first load, and whenever the row set changes — sort / filter /
page), each row now fades in with a small upward translate, staggered across the first few rows. It
is a subtle polish layer, gated hard so it never becomes jank on a large page, and **entirely
opt-outable** — omit nothing and the table behaves exactly as before minus the fade.

### What changed

| Area | Detail |
|---|---|
| **New optional prop** | `animateRows?: boolean` (default **`true`**). Each row (and its expanded detail panel, if any) is wrapped in `@dloizides/ui-motion`'s `<FadeIn>`, keyed by the row key. |
| **Capped stagger** | Only the first `ROW_ENTRANCE_STAGGER_CAP` (10) rows stagger, `ROW_ENTRANCE_STAGGER_STEP_MS` (30 ms) apart; every row past the cap shares the capped delay. A 100- or 5,000-row page settles in a fixed ~300 ms, **never** row-by-row. |
| **Reduced-motion** | Honoured: rows render instantly, with **no wrapper node and no delay** (`FadeIn` gates too, but the wrapper is skipped entirely so the reduced-motion DOM is identical to the un-animated table). |
| **No re-fade on re-render** | Each row's `<FadeIn>` is keyed by its row key, so React keeps its identity across unrelated re-renders (hover, a re-fetch that resolves to the SAME keys) — the entrance plays once per key, not on every render. A genuine row-set change (new keys) re-fades, as intended. |
| **New test id** | `rowFadeTestID(tableTestID, key)` → `${tableTestID}-fade-${key}` (present only while animating), exported alongside the other row test-id helpers. |

### Backward compatibility

- **MINOR, additive.** The public API gains one optional prop and one test-id helper; nothing is
  renamed or removed.
- All existing behaviour is preserved: zebra, sticky header, mobile card-stack, row/per-cell/head/
  detail-panel/select-checkbox test ids, `onRowPress`, bulk-select, keyboard navigation, the pager,
  and the refetch-does-not-blank-the-grid guard.
- Pass `animateRows={false}` (or run under `prefers-reduced-motion`) and rows render with no
  wrapper node — DOM identical to before this release.
- New peer of the kit: `@dloizides/ui-motion` (`^1.0.1`) is added as a dependency.

## 1.16.0

**The responsive card-stack now reads as a proper mobile layout — and keeps every E2E hook.**

`DataTable` has always collapsed to a label:value card-stack below a breakpoint (`stackBreakpoint`),
but on a phone the multi-column tables it powers (e.g. the organizer Passes table) were still hard
to read, and the card-stack silently dropped test hooks a wide-viewport E2E suite relies on. This
release makes the card-stack the readable, self-explanatory mobile layout it was meant to be —
**with no change to the desktop grid and no broken selectors.**

### What changed

| Area | Before | Now |
|---|---|---|
| **Default breakpoint** | `640` | `768` — the kit-wide narrow-viewport threshold, aligned with `@dloizides/ui-layout`'s `MENU_BREAKPOINT` (already the collapse point for the nav menu and tabs). `CARD_STACK_BREAKPOINT` is re-exported at the new value. |
| **Card line layout** | label LEFT, value RIGHT on one `space-between` row (cramped for long values / action buttons) | each column's header sits **ABOVE** its value, both left-aligned, so the value gets the full card width |
| **Per-cell test id `${row}-${colKey}`** | resolved **only** on the desktop grid | resolves in **BOTH** layouts (the card line carries the same id the desktop cell does) |
| **Head test id `ui-data-table-head`** | **absent** in card-stack mode | resolves in **BOTH** layouts via a hidden, a11y-inert carrier (`display: none`, `aria-hidden`) — E2E selectors survive at every width |

### Backward compatibility

- **The desktop grid is byte-for-byte unchanged.** Opt out of the card-stack entirely, at every
  width, with `stackBreakpoint={0}` (unchanged).
- A column's `render` node (badge, link, **action button**) renders identically in a card cell.
- Row / per-cell / head / detail-panel / select-checkbox test ids are all preserved; the only
  net-new guarantee is that per-cell and head ids now ALSO resolve in the card-stack.
- The one observable difference for an existing consumer is cosmetic: tables between 640px and
  768px wide now show the card-stack (they showed the cramped desktop row before), and cards read
  vertically rather than as a `space-between` row. Both are strict readability improvements — which
  is what keeps this a MINOR bump.

All 272 tests pass (6 added for the both-layouts test-hook contract + the vertical card layout).

## 1.15.0

**A re-fetch no longer blanks the grid — the server-paged paging defect.**

`DataTable` returned its full-bleed loading state whenever `loading` was true, unconditionally.
On a server-paged grid that is not a cosmetic flicker, it is the paging bug: clicking **Next**
replaced the table with "Loading…", so the grid visibly EMPTIED and only refilled once the next
page arrived. To anyone watching — and to any assertion that samples the rows after the click —
the grid appeared to page to nothing. The same applied to re-filtering and to any `reload()`.

Evidence this was real and not theoretical: against the live AML v2 cases console, the API
returned a correct, non-overlapping page at `skip=50`, yet the UI rendered **zero** rows after
Next. The rows were being discarded by this component, not by the query.

### The rule now

The state view is reserved for when there is genuinely nothing to show:

| `loading` | `rows.length` | Renders |
|---|---|---|
| true | 0 | loading state (first load) |
| false | 0 | empty state |
| true | > 0 | **the existing rows** (stale for a moment), `aria-busy="true"` |
| false | > 0 | the rows |

Rows that already exist stay on screen and swap when the new page resolves. Because the content
no longer vanishes, the in-flight fetch is announced explicitly via `aria-busy` on the table
container rather than being implied by the table's destruction.

**Behaviour is unchanged for every first load and every empty result**, which is what keeps this a
MINOR bump. The only consumers that see a difference are those that were already passing `loading`
alongside non-empty `rows` — i.e. exactly the ones that were silently blanking.

All 266 pre-existing tests pass unmodified; 3 added for the retained-rows / busy / swap contract.

## 1.14.0

**Campaign F2 — the private filter fields are now public, in `@dloizides/ui-forms`.**

This package contained a complete, themed, a11y-wired set of form controls inside its `Filters`
bar and exported NONE of them. Six portals could see them working and none could import them, so
the fleet reimplemented them: **6 select implementations, 5 date fields, 2 typeaheads**. Same
shape as `MultiTenancy.EntityFrameworkCore` shipping no EF Core. They now live in
`@dloizides/ui-forms` 1.8.0 as `SelectControl` / `TypeaheadControl` / `DateRangeControl` /
`AnchoredMenu` / `controlStyles`, and this package consumes them.

**No behaviour changed. All 258 pre-existing tests pass UNMODIFIED** — including
`Filters.test.tsx` (which drives every field kind through the bar), `selectAccessibleName.test.tsx`
(the i18n path) and `suggest.test.ts` (now running against the moved implementation). That is the
proof the move preserved behaviour rather than merely relocating it.

### What moved, and what deliberately did not

The controls moved; the **schema** stayed. Each field was bound to this bar's `FilterField` types
(`field: SelectFilterField`, `barTestID`, `fieldTestID`), so moving them verbatim would have
dragged `FilterField`, `FilterFieldKind`, `FilterValues` and `FIELD_MIN_WIDTH` into `ui-forms` —
i.e. `ui-forms` would have come to own "what a filter bar's field schema is". Wrong direction.
The field files are now thin ADAPTERS mapping schema → plain props.

`TextField` and `BooleanField` stayed. `ui-forms` already ships two text inputs (`ThemedTextInput`,
`FormField`) and a switch row (`FormSwitch`); promoting a third of each would ADD duplicates to the
package this campaign is de-duplicating. Converging onto the existing ones is right but VISIBLE
(focus ring, hover border, `surfaceElevated` background, different switch-row metrics), so it
belongs in the visual-QA-gated wave. Both now use the shared `controlStyles` boxes, so no metric
is forked in the meantime.

### `FieldShell` is deleted

The private label-wrapper fork existed only because `Field` hard-coded the 13/600 `field` label
voice. `Field` 1.7.0 named both contract voices, so the bar now asks for `labelVariant="control"`
— the 11/700/uppercase metrics `FieldShell` carried, verbatim. This ends the label-metric split
between `Field` and `FieldShell` that caused several defects this campaign.

The swap replaces the label implementation under six live portals, so it is guarded by a dedicated
test (`fieldShellRetirement.test.tsx`) asserting the voice, the absence of `Field`'s 16px form
rhythm, the per-kind reflow rules and the caller-override precedence. Removing `labelVariant`
fails two of its five assertions — verified, not assumed.

### i18n manifests are untouched

`FILTERS_I18N` and `TABLE_I18N` are unchanged, and every portal guard that binds to them keeps
working. `ui-forms` never calls `t`, so the one field that resolved an i18n key —
`SelectField`'s `FILTERS_I18N.selectTriggerLabel` accessible name — composes that string HERE, in
the adapter, and passes the finished value down as `accessibilityLabel`. The i18n stayed with the
package that owns the keys.

### Notes

- New peer dependency: `@dloizides/ui-forms >= 1.8.0`, plus `@dloizides/ui-buttons >= 1.4.0`
  inherited through it (`ui-forms` bundles `FormActions`). All five portals consuming `ui-tables`
  already declare `ui-buttons ^1.4.0`, so this is a declaration of existing reality, not a new
  requirement.
- `FilterOption` and `DateRangeValue` are now ALIASES of `ui-forms`' `ControlOption` /
  `DateRangeValue`. Public names unchanged; one definition instead of two structurally-identical
  twins free to drift.
- `DEFAULT_TYPEAHEAD_MIN_CHARS` / `DEFAULT_TYPEAHEAD_MAX_SUGGESTIONS` and `suggestOptions` /
  `isUnmatched` are re-exported from `ui-forms`. Public API unchanged.
- Inherits the `AnchoredMenu` WCAG fix from `ui-forms` 1.8.0: the selected option now carries
  `aria-selected`. `accessibilityState` is native-only and react-native-web ignores it, so on web
  the current option had been conveyed by colour and font-weight alone (WCAG 1.4.1).
- `AnchoredMenu` remains one of three near-identical anchored-menu implementations, with
  `ui-layout`'s `InlineMenu` and this package's `SizeDropdown`. Collapsing them was out of scope.
  The move makes it EASIER: two of the three now sit in packages that may depend on `ui-forms`, so
  a future collapse has an obvious home rather than needing a new shared package first.

## 1.13.0

De-fork wave W1.1: pagination logic promoted from the byte-identical `PaginatedList`
twins in erevna-web and katalogos-web.

### Added

- `usePagedRows(rows, { pageSize })` — client-side pagination state for an already
  in-memory array. Returns `pageRows`, `currentPage`, `totalPages`, `setPage`,
  `hasPages`, `pageSize`. No new translation keys; no action required.

Promoted as a **hook, not a component**, deliberately: the app-side `PaginatedList`
hard-bound a `FlatList` plus app-specific empty and loading states. Only the paging
maths is genuinely shared, so only that moved — callers keep their own list renderer.
For server-side paging keep using `DataTable`'s pager.

### Fixed (behaviour differs from the app-side original)

- The original only clamped the page index when `totalPages > 0`, so emptying the list
  left a stale non-zero page behind and the next non-empty render started on the wrong
  page. `usePagedRows` clamps to 0 in that case.
- A `pageSize` of 0 divided by zero (`Math.ceil(n / 0)` → `Infinity` pages). Now floored
  to 1.
- `setPage` clamps out-of-range input; the original trusted the caller.

## 1.12.0

Accessibility fix: controls that announced a **bare number** now say what they are. Confirmed in
a real browser, the rows-per-page trigger rendered `aria-label="50"` — a screen-reader user heard
the value and nothing about the control. Fixed across the whole package, plus two more instances
of the same defect class found while auditing.

### ⚠️ ACTION REQUIRED — add three translation keys

The new accessible names are user-facing strings, so they come from the host app's locale files.
**Every consuming app must add these three keys:**

| Key | Params | Suggested English |
|---|---|---|
| `uiTables.pager.rowsTriggerLabel` | `{{p1}}` = current page size | `Rows per page, currently {{p1}}` |
| `uiTables.pager.rowsOptionLabel` | `{{p1}}` = that option's size | `Show {{p1}} rows per page` |
| `uiTables.filters.selectTriggerLabel` | `{{p1}}` = field label, `{{p2}}` = selection | `{{p1}}: {{p2}}` |

They are exported as `TABLE_I18N.pagerRowsTriggerLabel`, `TABLE_I18N.pagerRowsOptionLabel` and
`FILTERS_I18N.selectTriggerLabel`, so an app that derives its required-key list from those maps
(as zygos' guard test does) picks them up automatically.

**Upgrading without adding them is safe.** Unlike the usual kit contract — where an undefined key
renders as its literal dotted name, the failure that put 44 raw keys on screen in zygos — a
newly-introduced ACCESSIBLE-NAME key degrades to the value it replaced (the bare number, the field
label). An aria-label is invisible to sighted reviewers, so a raw key there would ship silently and
hurt only screen-reader users. Until you add the keys you simply keep the old, worse names.

### Fixed

- **`Pager` rows-per-page trigger** (`dropdown` variant) — was `aria-label="50"`, now
  "Rows per page, currently 50".
- **`Pager` rows-per-page options** (`dropdown` variant) — was `aria-label="100"`, now
  "Show 100 rows per page".
- **`Pager` rows-per-page pills** (the **DEFAULT** `pills` variant) — carried the identical
  bare-number defect and was NOT in the original report, so it affected more consumers than the
  dropdown did. Same fix, same key.
- **`Filters` select trigger** — `accessibilityLabel` replaces the trigger's visible text for a
  screen reader, so labelling it `field.label` alone silently hid the current selection: sighted
  users saw "Closed", screen-reader users heard only "Status". Now "Status: Closed".
- **`StatCard`** — its two translation keys were string literals inlined in the component rather
  than members of an exported map, so an app deriving its required-key list from `TABLE_I18N`
  could not see them and would render them raw. Now exported as `TABLE_I18N.statCardLabel` /
  `TABLE_I18N.statHint`. **The key strings are unchanged** (`analytics.statCardLabel`,
  `analytics.statHint`) — renaming them would have broken every app that already defines them.

### Added

- **`accessibleName(translated, key, fallback)`** — the internal degradation guard described
  above. Not exported; the kit's fallback-free i18n contract is unchanged for visible copy.

Additive and backward compatible for consumers — no public prop changed, so a MINOR bump.
`SizeDropdown`'s props gained `triggerLabel` / `getOptionLabel`, but that component is internal
(never exported from the package root).

## 1.11.0

Additive: a **declarative `Filters` bar** + **Pager** enhancements. Every change is additive and
backward compatible — existing `FilterBar` / `Pager` / `DataTable` consumers (aml-v2, agora,
zygos, kefi, erevna, katalogos) are untouched and every new prop is optional, so a MINOR bump.
No app is migrated by this release; adoption is a later wave (see `ADOPTION.md`).

- **`Filters`** — the declarative, configurable filter bar built ON the existing `FilterBar`
  shell (reusing its live results count + WCAG live region + actions slot). A caller passes a
  `fields` schema — the SUPERSET harvested from every portal's hand-rolled filters — of kinds
  `select` / `text` / `number` / `dateRange` / `typeahead` / `boolean`, plus a value map and
  `onChange`. Two value models: **LIVE** (edits apply immediately — agora, zygos) and
  **DRAFT/APPLY** (edits accumulate in a draft, an Apply button + Enter-in-a-field commit it —
  aml, kefi audit), the latter driven by the new `useFilterDraft` hook. Customisation is style
  (theme) + slots only: every label/option/placeholder/error is a pre-localized string; no
  FM/router/store. Apps can inject `@dloizides/ui-layout`'s `ModalDropdown` for the `select`
  field via `renderSelect` (the in-tree dropdown is the dependency-free default).
- **`useFilterDraft`** — the draft-vs-applied state engine (draft + committed + `apply` / `reset`
  / `setField` / `dirty`), with `onApply` / `onReset` callbacks the caller wires to `setPage(1)`
  (the universal reset-to-page-1-on-narrowing invariant, kept free of pagination coupling).
- **`suggestOptions` / `isUnmatched`** — the ranked substring matcher behind the `typeahead`
  field (generalized from aml's `suggestCountries`), exported for reuse.
- **`Pager`** — three additive props reconciling the variants across apps: `showFirstLast`
  (First/Last jump buttons, disabled at bounds — erevna's `PaginationControls`),
  `unitLabelSingular` (renders `1 result` when `total === 1` — the singularisation apps did in
  the FilterBar noun), and `responsive` + `stackBreakpoint` (collapse to a compact
  Prev/Next-only nav below the breakpoint — the mobile fallback, mirroring the DataTable
  card-stack). New pager test ids `ui-pager-first` / `ui-pager-last`.

## 1.10.0

Additive: **bulk-select** + **keyboard navigation** on `DataTable` (ZY-08). Every new prop is
optional and CONTROLLED — omit them all and the table renders exactly as it did on 1.9.2, so
erevna / katalogos / kefi / agora are unaffected. Hence a MINOR bump.

- **Bulk-select** — `selectedRowKeys` + `onSelectionChange` add a checkbox gutter to the
  header and every row. Controlled, following the `expandedRowKeys` precedent exactly: the
  table keeps no internal selection state, and `onSelectionChange` is the enabler (as
  `renderRowDetail` is for expansion). The header checkbox is genuinely tri-state
  (`accessibilityState.checked: 'mixed'` + `aria-checked="mixed"`), and only ever adds or
  removes keys belonging to the CURRENT page — off-page keys the caller holds are preserved,
  because the table must not drop a selection it cannot see.
- **Select all matching the filter — a FLAG, never an id list.** `matchingCount` +
  `onSelectAllMatchingChange` add a banner once the page is fully selected and more rows
  match. It emits `true`/`false`; the table never enumerates the matching rows (they are on
  pages it never fetched, and the ZY-02 spike measured ~2–3 ms and ~16 DOM nodes per row, so
  materialising thousands of them is indistinguishable from an outage). Toggling a single row
  under the flag drops it — the operator is no longer acting on *the filter*.
- **Keyboard navigation** — `keyboardNavigation` (default **off**, because giving rows a
  `tabIndex` changes a page's tab order) implements the ARIA grid **roving tabindex**: one tab
  stop for the whole grid, ↑/↓ to move (clamped, never wrapping), Home/End, Space to toggle
  selection, Enter to activate via the existing `onRowPress`. Keys the table does not handle
  are never `preventDefault`ed, so Tab and browser shortcuts keep working. When the page
  changes underneath it the tab stop re-homes onto the new first row rather than vanishing —
  without that guard the grid would become keyboard-unreachable the moment an operator paged.
  Web-only in effect (focus movement and key events are DOM concerns); inert on native, via
  the same deliberate split as the `position: 'sticky'` header.
- **a11y** — `role="grid"` / `row` / `columnheader` / `cell` when navigable; `aria-selected`
  on rows when selectable; row checkboxes are labelled with the ROW's name, so they announce
  as "Instruction ABC, checkbox" rather than an anonymous "checkbox" repeated down the page.
- **🔴 A selectable row's checkbox sits OUTSIDE its pressable area** — a sibling, never a
  descendant. A checkbox nested inside an interactive row's `Pressable` is precisely the shape
  the 1.9.2 fix identified as broken: the row's pointer responders CAPTURE the gesture and
  cancel the child's press, so the checkbox would pass a synthetic `element.click()` test and
  silently do nothing under a real mouse, touch or Playwright click. A selectable row is now a
  plain `<View>` frame holding the checkbox and a separate pressable content area.
- New exports: `rowSelectTestID(tableTestID, key)`, `selectAllTestID(tableTestID)`, the
  `uiTables.select.*` keys on `TABLE_I18N`, and the `selectCell` / `selectBanner`
  `styleOverrides` slots. No existing export changed.
- Internals split for clarity as the row grew three shapes: `DataTableRow`, `TableRow`,
  `TableHeader`, `RowCells`, plus pure `selection.ts` / `rowNav.ts` rule modules and the
  `useTableSelection` / `useRovingFocus` hooks. No behaviour change for existing consumers
  (the full 1.9.2 suite passes untouched).

## 1.9.2

- **🔴 In-cell action buttons (Edit/Delete/Stop) now fire on a real pointer gesture, not just a bare
  synthetic click.** A NON-interactive row (no `onRowPress`) was still rendered as a `<Pressable>`.
  On react-native-web a `Pressable` installs pointer responders (pointerdown/up/cancel) on the row
  container that CAPTURE a real mouse/touch gesture and cancel the press of any interactive child in
  a cell — so a Delete/Stop/Edit button inside a static row looked clickable, fired on a bare
  `element.click()`, but silently did nothing on an actual click/tap (and on a Playwright `.click()`,
  which is why the AML v2 settings webhook-delete + stop-monitoring E2Es were red). A non-pressable
  row is now a plain `<View>` (new `RowContainer`), so its cell controls receive the full gesture.
  Interactive tables (`onRowPress`) are unchanged. Same class as the earlier `disabled`→
  `pointer-events:none` fix; this closes the remaining pointer-responder-capture path.

## 1.9.0

- **`Pager` dropdown-variant rows menu now escapes ancestor stacking contexts (web).** The
  `rowsVariant="dropdown"` `SizeDropdown` menu opened but painted UNDER the results table on wide
  web: react-native-web renders every `View` as `position: relative; z-index: 0`, so the in-tree
  `position: absolute; zIndex: 1000` menu was trapped inside its anchor's stacking context and lost
  to later-painting siblings (the table / cards below).
  - On **web** the open menu now renders in a PORTAL to `document.body` with `position: fixed` at the
    trigger's measured viewport rect (right-aligned, recomputed on scroll/resize) and a high `zIndex`
    — clipped by nothing, above everything. Mirrors `@dloizides/ui-layout`'s InlineMenu fix.
  - On **native** the menu is unchanged (in-tree `position: absolute` + `elevation`). All web-only code
    (portal, `document`/`window` listeners, `position: fixed`) is guarded behind `Platform.OS === 'web'`.
  - Outside-click dismissal now consults BOTH the anchor and the portalled menu node.
  - `react-dom` is added as an **optional** peer dependency (only touched on web; every RN-web consumer
    already has it). No API change: the `rowsVariant="dropdown"` contract, all test ids, the compact v1
    look and a11y (role/aria/keyboard) are unchanged.

## 1.8.0

- `Pager` gains an additive, **default-off** `rowsVariant?: 'pills' | 'dropdown'` prop.
  - `'pills'` (default) is unchanged — the RN-idiom row of pressable size pills. Every existing
    consumer (erevna / katalogos / kefi / coverage) renders byte-identically.
  - `'dropdown'` swaps the size pills for a compact `<select>`-like anchored dropdown matching
    the v1 console's "Rows" select: a bordered trigger (height-matched to the Prev/Next ghost
    buttons) showing the current size + a chevron, opening a popover of the `pageSizeOptions`
    that fires `onPageSizeChange` and closes on select / outside-click / Escape. The "Rows"
    caption is mixed-case (not uppercase) in this variant, matching v1's muted `.hint` label.
  - Self-contained: the anchored dropdown is implemented inside ui-tables (new `SizeDropdown`),
    reusing ui-layout's InlineMenu click-outside/Escape pattern WITHOUT taking a hard dependency
    on `@dloizides/ui-layout` — its ModalDropdown trigger has fixed chunky padding and no chevron,
    so it cannot match v1's compact select, and a low-level table primitive should not depend on
    a higher-level layout package. New option/trigger test ids: `${testID}-size-trigger`,
    `${testID}-size-menu`, and the existing `${testID}-size-${size}` per option.

## 1.7.0

- **Accessibility (WCAG 2.1 AA) hardening — additive + backward-compatible.**
  - `FilterBar`: the results-count line is now a `role="status"` / `aria-live="polite"` live
    region, so a screen reader announces the new count when filters change the result set
    (WCAG 4.1.3).
  - `Pager`: the Prev/Next controls and the rows-per-page pills gain a vertical `hitSlop` so the
    touch target reaches ~44px WITHOUT changing the rendered size (adjacent pills never overlap).

## 1.6.0

- `DataTable` gains a **web row-hover highlight** on clickable rows, matching the v1 console's
  `.ui-table tr.clickable:hover` rule. Only interactive rows (those with an `onRowPress`) tint
  on hover — static rows never light up. The tint is the theme's soft brand fill
  (`palette.primary['500']` at low alpha via the new `softBrandTint` helper), so it re-themes
  per tenant, falling back to a subtle surface tint when `primary` is not a plain `#rrggbb`.
  The hover tint wins over zebra/`rowTint` while hovered (mirroring v1's `:hover td { background }`).
- **Native-safe + backward-compatible**: hover is driven by `Pressable`'s `onHoverIn`/`onHoverOut`,
  which are no-ops on iOS/Android, and the handlers are wired only for interactive tables — a
  non-interactive table renders byte-identically to before. Benefits every consumer
  (erevna/katalogos/kefi/aml-v2) with clickable rows.

## 1.5.0

- `Pager` gains two additive, **default-off** props so a paged grid can read exactly like the
  v1 AML console's `.ui-pager__info` line:
  - `infoPrefix?: string` — an already-translated word prefixed to the count
    (e.g. `"Showing"` → `Showing 1–50 of 3,023 leadership terms`).
  - `boldNumbers?: boolean` — renders the three counts (from / to / total) in bold
    `colors.text`, matching v1's `.ui-pager__info b`.
- **Backward-compatible**: with both props omitted the count line is byte-identical to before
  (the concatenated text is unchanged even with `boldNumbers` on — bold is styling only), so
  existing consumers (`/coverage`, aml-v2) are unaffected.

## Unreleased

- **Pixel-perfect overrides** (additive, backward-compatible). The kit's defaults are
  opinionated but never mandatory — a consumer that must match an existing look can now
  do so without forking:
  - `DataTable` gains `styleOverrides?: DataTableStyleOverrides` (slots: `wrap`, `headRow`,
    `headCell`, `row`, `cell`, `numCell`, `state`, `stateText`, `rowDetail`, `card`,
    `cardLine`, `cardLabel`, `cardValue`).
  - `Pager` gains `styleOverrides?: PagerStyleOverrides` (slots: `pager`, `pagerInfo`,
    `pagerNav`, `pagerRowsLabel`, `sizeGroup`, `control`, `controlText`, `sizePill`,
    `sizePillText`).
  - `FilterBar` gains `styleOverrides?: FilterBarStyleOverrides` (slots: `filters`,
    `filtersSpacer`, `results`, `filtersActions`).
  - Each slot is merged **LAST** into its style array, so an override beats the base
    StyleSheet **and** the inline colour the component applies from `useUi().theme`
    (colours are never in the StyleSheet in this kit).
  - Documented: `stackBreakpoint={0}` disables the responsive card-stack (`width < 0` is
    never true), for surfaces that never had one.
  - Omit `styleOverrides` and every render is byte-identical to before (verified by test).

- `DataTable` — **expandable rows** (additive, backward-compatible). Two new optional props:
  - `renderRowDetail?: (row: T) => React.ReactNode` — renders a full-width detail panel
    (spanning every column) directly beneath a row, between it and the next row. Works in
    the desktop grid *and* in the responsive card-stack.
  - `expandedRowKeys?: readonly string[]` — the `keyExtractor` keys of the rows currently
    expanded. Expansion is **controlled by the caller** (own the state, toggle from
    `onRowPress`); the table keeps no internal expand state and adds no chevron.
  - The panel gets a stable test id `${testID}-row-detail-${key}` (new helpers
    `rowDetailTestID(tableTestID, key)` / `rowTestID(tableTestID, key)`), is exposed to
    assistive tech as a labelled region (`accessibilityRole="summary"` +
    the new `uiTables.rowDetail` translation key), and the row it belongs to reports
    `aria-expanded` / `accessibilityState.expanded`.
  - Omit both props and the table renders exactly as before: no extra DOM node, no extra
    row props, no behaviour change for existing consumers.
  - Unblocks kefi-web's audit log (before/after JSON snapshot panel) adopting `DataTable`.

## 1.2.0

- `Pager` — new optional `unitLabel?: string` prop. When supplied it appends an
  already-translated unit noun to the count line, e.g. `unitLabel="leadership terms"`
  renders `1–50 of 3,023 leadership terms` (v1 parity). Backward-compatible: when the
  prop is omitted (or empty) the count line stays the generic `from–to of N`,
  byte-identical to prior behaviour.
- Test tooling — added `src/jest-dom.d.ts` so ts-jest picks up the
  `@testing-library/jest-dom` matcher types (`toBeDisabled`, …) when type-checking each
  test file (`jest.setup.ts` sits outside the `src/**` include). Fixes the `Pager` suite
  failing to compile under the isolated ts-jest type-check.

## 1.1.0

- `DataTable` — promoted from the `/coverage` RN-web POC and hardened into the shared,
  tokenized grid (the `wwwroot/shared/GRID.md` contract):
  - per-row `testID` + `accessibilityLabel`/`accessibilityHint`, pressable rows (`onRowPress`);
  - all user-facing chrome routed through the UiProvider `t` (no literals) — falls back to
    caller-supplied `loadingLabel`/`emptyLabel`;
  - fixed the POC's double `col.render()` call in the desktop path (now rendered once per cell);
  - added the rest of the GRID.md contract: `FilterBar`, `Pager` (page-info + Prev/Next +
    rows-per-page), an optional `zebra` modifier, and a `stickyHeader`;
  - responsive label:value card-stack via `useWindowDimensions` below `stackBreakpoint`;
  - every colour from `@dloizides/design-tokens` via the `useUi()` theme — no hardcoded colours.
- Component tests (`DataTable`, `FilterBar`, `Pager`) added.

## 1.0.0

Initial release (Capability Wave C1, batch 3).

- `StatCard` — extracted from the proven erevna ↔ katalogos duplication; shares the
  `@dloizides/ui-feedback` UI context (`useUi`).
- `DataTable` / `StatGrid` intentionally NOT included yet — they exist only in kefi-web (n=1);
  they'll be added when a 2nd consumer appears.
