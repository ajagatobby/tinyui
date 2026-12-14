# tinyui design rules

Which part to use when, and why things look the way they do. See every part live, with its code, in `apps/docs`
(`pnpm dev`, port 3010).

**The idea:** quiet, and compact until you ask for room. Almost everything is one text size on a 28px rhythm, split by
hairlines instead of cards. Colour sits in small marks that mean something, never in backgrounds.

## Sizes

| Part | Spec |
|---|---|
| Sidebar | 240px wide, 28px rows, 8px corners, 1px between rows, 16px icons |
| Rail | 48px wide, 32px buttons, 18px icons |
| Sidebar tree | One level, 24px further in, a 1px line from the middle of the parent icon |
| Ring | 20, 36 or 56px, up to 8 pieces |
| Text | Inter Medium 13/16, `#6B6B6B`, selected `#333333` |
| Tabs | 28px tall, `#EDEDED` track, 8px corners outside, 7px inside |
| Table | 40px header, 44px rows (36px compact), 1px `#EEEFF2` lines both ways, 16px cell padding, 12px when that saves it from scrolling sideways |
| Score | 11 ticks, 5 x 8px, 2px apart. 85+ green, 60+ blue, 35+ amber, below that red |
| Scrollbar | 6px, 2px from the edge, on a 10px strip that can be clicked. At least 28px long |
| Buttons, search | 28px. 24px inside tight rows, 32px in forms and dialogs |
| Top bar | 40px |
| Onboarding | 444px column, 24/30 title (`ink-strong`, then `ink-3`), 32px fields and buttons, 55/45 split with the preview from 768px |
| Corners | 4 mark, 6 chip, 7 inner, 8 control, 12 panel and menu, 16 dialog. Inside another: the outer one minus the gap |
| Icons | Lucide. 12 in small text, 14 in buttons and menus, 16 default, 18 in the rail, 20 in empty states. Line 1.75, 2 for small arrows and ticks, 1.5 at 20 |

See them all, measured live, on `/foundations`. These are the compact sizes, which are the default. Density makes everything roomier at once:

| Density | Button in a form | Text | For |
|---|---|---|---|
| `compact` (default) | 32px | 13 | Screens people work in all day |
| `comfortable` | 36px | 14 | Settings, longer forms |
| `roomy` | 40px | 15 | Signing up, onboarding: seen once |

Whole app: `<html data-density="roomy">`. One part: `<Density value="roomy">`. When people may choose: `DensityScript` in
the `<head>` and `setDensity()`. The values are in `density.css`. A size in pixels does not follow, so use the normal
classes (`h-8`, `gap-3`, `type-control`).

## Spacing

Things that belong together sit close, and the next group is clearly further away: at least twice the gap.

| Between | Gap |
|---|---|
| Icon and its label | 6 |
| Label, field, hint or error | 8 (`Field` does this) |
| Buttons in a row | 8 |
| Cards or options in a group | 12 |
| Edge of a panel or popover | 16 |
| One field and the next | 20 (`Fields` does this), 24 in onboarding |
| Edge of a modal or sheet | 20 |
| Title, fields, buttons | 24, 32 in onboarding |

Only use 4, 6, 8, 12, 16, 20, 24 and 32. Two more for small things: 2 between the pieces of one mark, and 10 between a
checkbox, a face or a status icon and its words. Tables, the sidebar and panel grids stay dense: they follow the sizes above.

## Colour

Use the token classes (`bg-raised`, `text-ink-3`, `border-line`), never a hex value. Each has a light and a dark
value in `tokens.css` or `parts.css`. A new token also needs a line in `components/foundations/tokens.ts` of the site: the build stops without it.

- `canvas` is the sidebar and page edge, `raised` the content panel, `pop` anything floating.
- `ink` for main text, `ink-2` for longer text, `ink-3` for nav, labels and placeholders. `ink-4` is for
  lines and marks, never for text.
- `good`, `fair`, `warn`, `bad` mean status and nothing else. Always next to a word or number.
- `hue` and `slot` are the six chart colours, for telling things apart: a measure (sales, orders), an area, a plan.
  One thing has one colour on every page, so keep the list in one file of your app. Never use them for good or bad.
- Where a hue may go: the marker and sparkline of a `Stat`, a chart, a `Badge`, and the icon of the open page in the
  rail, sidebar and top bar. Resting icons, text, lines and surfaces stay grey.
- A `Stat` gets a `tone` only when the number is bad news by itself ("7 to check"), and none when it is zero.
- `bad-solid` is the button that deletes, only inside a question that asks if you are sure. `scrim` goes over the page
  while a dialog or a drawer is open.
- `accent` (blue) is for focus, unread dots, checked boxes and switches. The main button is black.
- `ink-3` is at least 4.5:1 on every surface, in both themes. Use `ink-2` for sentences anyway: they read easier.
- On `thumb` (the selected tab) use `ink-2` or darker.

## Type

`type-control` is the default. Then `type-text` (help and descriptions), `type-small` (badges, legends),
`type-axis` (charts), `type-page` (page title), `type-figure` (headline number), `type-code` (IDs and amounts in
hover cards). Numbers in columns use `tabular-nums`.

## Layout

- `AppShell` > `TopBar` > content. The page scrolls inside the panel. `⌘\` hides the sidebar.
- Four or more areas that each need their own sidebar: pass a `Rail` to `AppShell` and name the open area with `SidebarTitle`. The dot on a rail icon needs a `note` ("3 to check"). It stays when the sidebar is hidden.
- `PanelGrid` + `Panel`: neighbours share one line. Do not add shadows or gaps between them.
- Shadows are only for what floats or can be moved: `shadow-pop` for menus, dialogs and notices, `shadow-knob` for a white
  handle you drag, `shadow-thumb` for the selected tab.
- One main (black) button per screen.
- Show details in a `HoverCard` or a dialog before sending someone to a new page.
- Every list needs its `EmptyState` (what to do next) and `Skeleton` (same row height as the real rows).

## Focus

- `focus-ring` on everything that can have the focus: 2px, 1px outside. It shows for the keyboard, and in text fields always.
- `focus-ring-in` where an outside ring would be cut off or touch a neighbour: rows, tabs, cells.
- `focus-ring-within` on the box around an invisible input: a segmented tab, a place to drop files.

## Layers

`z-overlay` (50) for dialogs, sheets, menus, popovers and tooltips: the last one opened is on top. `z-drawer` (40) for the
sidebar on a phone. Notices are above both. Inside one component use 1 to 30, in a box with `isolate` or a `ScrollArea`.

## Scrolling

`ScrollArea` for everything in a box that can get longer than the box, never a bare `overflow-auto`. `Table`, `DataTable`,
`Sidebar`, `Rail`, `Modal`, `Sheet`, `Popover`, `Menu`, `Select`, `Combobox` and `CommandMenu` have it built in.

- The browser still does the scrolling. We only draw the bar, over the content, so nothing shifts when it appears.
- It shows while the pointer is in the box or it scrolls, and goes 0.8s after. With one box inside another, only the inner
  one shows. It fades, and never grows or slides: people see it all day.
- Its colour is `ink`, see-through: 28% at rest, 45% under the pointer, 60% while dragged. No new colour, right on every
  surface in both themes.
- It stops dead at the end, without a bounce, and moves the page around it only when that page has more to show.
- A header that stays in place: pass its height as `start`, so the bar begins under it.
- A whole page and a text box keep the browser's bar, in the same colour (`scroll.css`). So do phones and high contrast.
- A row of tabs or filters hides its bar: `[scrollbar-width:none]`.

## Which component

| Need | Use |
|---|---|
| Switch the view of the same data | `SegmentedTabs` |
| Sections of one record | `Tabs` |
| Pages that belong to one thing (a store, a project) | `SidebarTree`. A group people rarely use: `SidebarGroup collapsible` |
| Where the work is, per stage | `StageStrip` above the list it filters |
| A few out of a few | `Ring`. Money or a percentage: `Progress` |
| How a number is worked out | `InfoTip`, or `help` on a `Stat` |
| Pick one: 2 to 3 options, up to 10, more | `RadioGroup` or `SegmentedTabs`, `Select`, `Combobox` |
| Pick several | `MultiSelect`, or `TagInput` when people make up the values |
| A rough value or a range | `Slider`, with a `NumberInput` when the exact value matters |
| On or off right away | `Switch`. Inside a form that gets saved: `Checkbox` |
| One short job | `Modal` |
| A closer look at a record, or a longer form | `Sheet` |
| A few controls next to a button | `Popover` |
| Something hard to undo | `ConfirmDialog`. Easy to undo: just do it and show a `toast` with Undo |
| Something small that cannot be undone | `HoldButton` |
| What to do with picked rows | `ActionBar` after the list |
| Other ways to do the same thing | `SplitButton` |
| Work that moves through stages, by hand | `Board` |
| A handful of things to do | `TaskList` |
| What happens on which day | `EventCalendar` |
| Numbers people fill in by the dozen | `CellGrid` |
| Folders, categories | `TreeView` |
| What is used of a limit, by part | `Meter` |
| Prices | `Plans` |
| News about the product | `Announcement` |
| What happened while you were away | `Inbox`. A few at once, in the room of one: `NoticeStack` |
| A time, a colour | `TimeInput`, `ColorPicker` |
| "It worked" | `toast` |
| Something wrong with the page | `Callout`. With one field: the `error` of its `Field` |
| A form's main button | Off until every required field has something in it. Check a value when you leave its field or send the form, not while typing. The message goes away on the next edit |
| Something longer than its box | `ScrollArea` |
| Name an icon | `Tooltip`, never for anything essential |
| A first-time setup | `Onboarding` with one `OnboardingStep` per question. Step 0 is the welcome and has no step bar |
| A picture beside a first-time step | `Scene` with a `SceneCard` in the `scene` of `Onboarding`. It shows something the product really does, and says "Sample" when the numbers are made up. `behind` takes the product itself: a solid window that runs off the picture's edge and never ends inside it. Fade what is in the window, never the window itself: a see-through dark window turns grey |
| "Pick up to three" | `CheckCards` with `max`: the rest fade and lock once it is reached. Counts and "Soon" go in `trailing` |
| "We sent you an email" | `MailArrival` with the real subject, a button that opens their inbox, and a way to send again |

Put one `<UIProvider>` around the app in its layout: it holds the toasts, the tooltip timing and the reduced-motion
setting. Wrap every control in a `Field` so it gets a label.

## Motion

Built on [Motion](https://motion.dev) (`motion/react`) and CSS. Before adding any, ask how often people will see it.

| Seen | Do |
|---|---|
| All day: row and menu hover, sidebar, `⌘K`, arrow keys | Nothing moves. Highlights are instant |
| Often: tabs, switches, menus, tooltips, folding a sidebar branch | Short and small, 120 to 200ms |
| Now and then: modals, sheets, toasts | 180 to 300ms |
| Once: onboarding | May take a little longer, up to 400ms |

- Arriving: `ENTER`, or `ease-ui` in CSS. Leaving: `EXIT`, always quicker. Never `ease-in`.
- Something already on screen that moves or resizes: `MOVE` (a spring without bounce, so it can turn around halfway),
  or `ease-move` in CSS. A big surface that comes in from the edge: `ease-sheet`.
- Colour and hover: plain `ease`, 150ms. It is the default.
- Nothing grows from zero. Start at 95% and fade. Menus and popovers grow from their button, modals from the middle.
- Buttons press in to 97%. Cards to 99%, because they are bigger.
- One entrance per container: a sheet slides in with its content already there.
- Prefer CSS. Use Motion for springs, things that leave the page, and shared thumbs (`layoutId`).
- Ready-made: `Swap`, `Reveal`, `MotionList`, `RollingNumber`. Chart marks get `GROW`.
- Reduced motion keeps the fades and drops the travel. `tokens.css` and `UIProvider` handle it.

## Charts

Import from `@tinyui/react/charts`. Wrap in `ChartPanel` and pass `table`, the same
numbers as text. Leave `table` out only when the chart already prints every value.

| Question | Chart |
|---|---|
| How do parts add up per group? | `StackedColumns` |
| How are single values spread out? | `SpreadColumns` |
| Where do people drop off? | `Funnel` |
| What is the whole made of (up to 6 parts)? | `Donut` |
| Which is biggest, for a few names? | `PinBars` |
| Low and high per day, under a figure? | `RangeBars` |
| How does it change over time? | `LineChart` (up to 4 lines, `goal` for a target) |
| How do parts add up over time? | `AreaChart` |
| How do two or three values compare per group? | `GroupedColumns` |
| What came in and what left? | `GainLoss` |
| How does one total become another? | `Waterfall` |
| Which of many names are biggest? | `RankedBars` |
| What is the split, with exact values? | `ShareBar` |
| How is a total divided, and how much of each part is used? | `SplitColumns` |
| How close to a goal or a limit? | `Gauge` |
| How close to two, three or four goals? | `GoalRings` |
| How full is each one? | `TrackColumns` |
| Did it go as planned? | `ComboChart` |
| Which side is weak? | `RadarChart` |
| Which days of the year were busy? | `YearGrid` |
| A short ranking, for looks | `RadialBars` |
| Where does a total come from and go? | `Flow` (`live` for what is happening now) |
| What was it at this moment, for up to three lines? | `ScrubChart` |
| How did one day add up? | `DayDial` |
| How did a ranking change over time? | `RaceBars` |
| Is anything coming in right now? | `PulseGrid`, beside the number |
| When is it busy? | `Heatmap` |
| Do people come back? | `Cohorts` |
| Does one number go with another? | `Scatter` |
| Which days had problems? | `StatusStrip` |
| One number with its change? | `Stat` |
| Just the shape, beside a number? | `Sparkline` |

- Colours `c1` to `c6` are used in order. Pass `slot` so a thing keeps its colour in every chart and filter.
- More than six groups: fold the rest into "Other". Never two value axes on one chart.
- Labels and values use text colours, not the series colour.
- The palette was checked for colour-blind readers in both themes. Check again before changing it. Some light
  colours are under 3:1 on white, which is why the labels and the table view are required.
- A period that ends today: pass `running` to `LineChart`, or the day always looks like a crash. A rate on a day with
  nothing to measure is `null`, which leaves a gap. It is not zero.
- No change next to a number when the period before has fewer than 30 to compare with. A rate of fewer than 30 is faint.
- `note` on a `Stat` is the one fact that keeps the number from misleading: "40% where they ship". Keep it short.
- The same numbers split more than two ways go in tabs, not in a wall of tables.
- `style` takes `Intl.NumberFormat` options, for example `{ style: "currency", currency: "USD" }`.

## Adding a component

1. Build it in `packages/react/src` and export it from `index.ts` (charts: `charts/index.ts`). Relative imports end
   in `.ts` or `.tsx`: the build turns them into `.js`.
2. Add its demos in `apps/docs/src/demos/<slug>.tsx`, one exported function each.
3. List it in `apps/docs/src/registry.ts`. The page, the code samples, the sidebar and the search come from that.
   `isNew: true` gives it a "New" badge. Take it off the previous batch.

Keep the package free of Next.js imports and app data: pass the link in (`<SidebarItem as={Link} />`).

## Share image

`apps/docs/src/app/opengraph-image.png` is a photo of `/og`, which draws real components on the grid of `/components`. After
changing a component it shows, take it again with `pnpm dev` running:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars --window-size=1200,630 \
  --force-device-scale-factor=2 --virtual-time-budget=8000 \
  --screenshot=apps/docs/src/app/opengraph-image.png http://localhost:3010/og
```

## Using it in an app

The steps are in the README and on the "Get started" page. Two things more:

- An app that already has its own `ink`, `line`, `canvas`, `raised`, `hover` and `selected` colours imports `parts.css`
  instead of `tokens.css`. It adds only what is missing and leaves the rest of that app as it is.
- Inside this repo the package is plain TypeScript, so an app needs `transpilePackages: ["@tinyui/react"]`. From npm
  it is already built.
