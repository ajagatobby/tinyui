import { Component, CornerDownRight, Focus, Layers, MoveHorizontal, Palette, Square, Type, Wind, type LucideIcon } from "lucide-react";

/* What the foundation pages list: the name you type and when to use it. No values here: the pages measure those in the
 * browser, so they are right in both themes and cannot go stale. complete.ts checks that no token is left out. */
export type Token = { name: string; use: string };
export type Group<T extends Token = Token> = { title: string; note?: string; rows: T[] };

/** `on` is what the colour is read against. Its contrast is measured there, and the lowest one is shown. */
export type Colour = Token & { on?: string[] };
const EVERY = ["canvas", "raised", "pop", "hover", "selected", "field", "track"];
const status = (name: string, use: string): Colour[] => [
  { name: `bg-${name}`, use: `${use} Dots, ticks and bars.` },
  { name: `bg-${name}-soft`, use: "Behind the words of a badge or a notice." },
  { name: `text-${name}-ink`, use: "The words on the soft one.", on: [`${name}-soft`] },
];
export const COLOURS: Group<Colour>[] = [
  {
    title: "Surfaces",
    note: "From the back to the front. In the dark, what floats is lighter than what it floats over.",
    rows: [
      { name: "bg-canvas", use: "The sidebar and the edge of the page." },
      { name: "bg-raised", use: "The panel with the content." },
      { name: "bg-pop", use: "Anything that floats: menus, dialogs, notices." },
      { name: "bg-field", use: "Inside a text field, and a quiet button." },
      { name: "bg-hover", use: "The row under the pointer." },
      { name: "bg-selected", use: "The page or the row that is open." },
      { name: "bg-picked", use: "A row with its box ticked." },
      { name: "bg-track", use: "Behind segmented tabs, and the empty part of a bar." },
      { name: "bg-thumb", use: "The selected tab on its track. Use ink-2 or darker on it." },
      { name: "bg-scrim", use: "Over the page while a dialog is open." },
    ],
  },
  {
    title: "Text",
    rows: [
      { name: "text-ink-strong", use: "Titles and figures.", on: EVERY },
      { name: "text-ink", use: "The main text, and what is selected.", on: EVERY },
      { name: "text-ink-2", use: "Longer text that comes second.", on: EVERY },
      { name: "text-ink-3", use: "Labels, resting icons and placeholders.", on: EVERY },
      { name: "text-accent-ink", use: "A link inside text.", on: EVERY },
    ],
  },
  {
    title: "Lines and marks",
    rows: [
      { name: "border-line", use: "Between rows and panels." },
      { name: "border-line-strong", use: "Around a control or a card you can pick." },
      { name: "border-ink-4", use: "Marks that need to be seen, like an arrow between steps. Never text." },
      { name: "bg-tick", use: "The part of a score or a switch that is off." },
    ],
  },
  {
    title: "Actions",
    rows: [
      { name: "bg-solid", use: "The main button, one per screen. Tooltips too." },
      { name: "bg-solid-hover", use: "The main button under the pointer." },
      { name: "text-on-ink", use: "The words on solid.", on: ["solid"] },
      { name: "bg-accent", use: "Focus, unread dots, ticked boxes and switches." },
      { name: "bg-bad-solid", use: "The button that deletes, inside a question that asks if you are sure." },
      { name: "bg-bad-solid-hover", use: "That button under the pointer." },
    ],
  },
  {
    title: "Status",
    note: "They mean how something is going and nothing else, and always sit next to a word or a number.",
    rows: [...status("good", "It went well."), ...status("fair", "Fine, or in progress."), ...status("warn", "Needs a look."), ...status("bad", "Something is wrong.")],
  },
  {
    title: "Telling things apart",
    note: "For areas, plans, labels and charts, in this order. One thing keeps its colour on every page. The words inside a filled one use its own on-colour.",
    rows: ["The first thing.", "The second.", "The third.", "The fourth.", "The fifth.", "The sixth. After this, group the rest as Other."].flatMap((use, i) => [
      { name: `bg-c${i + 1}`, use },
      { name: `text-on-c${i + 1}`, use: `Words inside c${i + 1}.`, on: [`c${i + 1}`] },
    ]),
  },
];

export type TypeStyle = Token & { sample: string };
export const TYPE: Group<TypeStyle>[] = [
  {
    title: "Everyday",
    note: "Most of a screen is these three.",
    rows: [
      { name: "type-control", sample: "Book this class", use: "The default: navigation, buttons, fields, menus and table cells." },
      { name: "type-text", sample: "Bring a towel and wear something that can get dirty.", use: "Sentences: descriptions, help and messages." },
      { name: "type-small", sample: "Waiting for a reply", use: "Badges, group names and times." },
    ],
  },
  {
    title: "Titles",
    rows: [
      { name: "type-lead", sample: "What is your studio called?", use: "The one big sentence of a step people see once." },
      { name: "type-page", sample: "Your bookings", use: "The title of a page." },
      { name: "type-title", sample: "Cancel this class?", use: "The title of a dialog, a card or a section." },
      { name: "type-figure", sample: "$2,480", use: "A number that stands by itself." },
    ],
  },
  {
    title: "Data",
    rows: [
      { name: "type-axis", sample: "Mon  Tue  Wed", use: "Beside a chart and in a calendar. Nothing is smaller." },
      { name: "type-code", sample: "bkg_8f31c2", use: "Things people copy: IDs, codes and raw values." },
    ],
  },
];

export const STEPS: Token[] = [
  { name: "gap-0.5", use: "Pieces of one mark, like the ticks of a score." },
  { name: "gap-1", use: "Tags and small buttons that belong together." },
  { name: "gap-1.5", use: "An icon and its label." },
  { name: "gap-2", use: "Buttons in a row. A label, its field and its hint." },
  { name: "gap-2.5", use: "A checkbox, a face or a status icon and its words." },
  { name: "gap-3", use: "Cards or options in a group." },
  { name: "gap-4", use: "The edge of a panel or a popover. Cells of a table." },
  { name: "gap-5", use: "One field and the next. The edge of a dialog." },
  { name: "gap-6", use: "A title, the fields and the buttons." },
  { name: "gap-8", use: "Parts of a page, and steps people see once." },
];

export const HEIGHTS: Token[] = [
  { name: "h-6", use: "A small button, inside a row that is already tight." },
  { name: "h-7", use: "The default: buttons, tabs, search and rows of the sidebar." },
  { name: "h-8", use: "Fields and buttons in forms and dialogs." },
  { name: "h-10", use: "The top bar and the header of a table." },
  { name: "h-11", use: "A row of a table, and any row a finger has to hit." },
];

export const CORNERS: Token[] = [
  { name: "rounded-mark", use: "Smaller than text: a checkbox, a logo, a bar in a chart." },
  { name: "rounded-chip", use: "Badges, dates and small buttons inside a field." },
  { name: "rounded-inner", use: "What sits inside a control, like the selected tab." },
  { name: "rounded-control", use: "Buttons, fields and rows." },
  { name: "rounded-panel", use: "Panels, cards and menus." },
  { name: "rounded-dialog", use: "Dialogs and sheets." },
  { name: "rounded-full", use: "Faces, switches and dots." },
];

export const SHADOWS: Token[] = [
  { name: "shadow-thumb", use: "The selected tab. Just enough to lift it off its track." },
  { name: "shadow-knob", use: "A white handle you can drag: a slider, a colour. Its edge shows on any colour under it." },
  { name: "shadow-pop", use: "Anything that floats over the page: menus, popovers, dialogs, notices. It brings its own outline." },
];

export const CURVES: Token[] = [
  { name: "ease-ui", use: "Something arrives or leaves. Fast at first, so it feels like an answer." },
  { name: "ease-move", use: "Something already there changes place or size. Starts and stops gently." },
  { name: "ease-sheet", use: "A big surface comes in from the edge of the screen." },
];
export const ANIMATIONS: Token[] = [
  { name: "animate-pop", use: "A menu, a popover or a dialog opens." },
  { name: "animate-pop-out", use: "It closes." },
  { name: "animate-fade", use: "New content in a place that was already there." },
  { name: "animate-fade-out", use: "It goes." },
  { name: "animate-sheet", use: "A sheet comes in from the side." },
  { name: "animate-sheet-out", use: "It goes back." },
  { name: "animate-tick", use: "The tick in a checkbox draws itself." },
  { name: "animate-loading", use: "A placeholder breathes while the real thing loads." },
  { name: "animate-slide", use: "Work without a known end. A bar runs along." },
  { name: "animate-travel", use: "Something is on its way right now, like a payment in a flow." },
];
export const TIMES: (Token & { time: string })[] = [
  { name: "All day", time: "Nothing moves", use: "Hover, arrow keys, the sidebar and ⌘K. People do it hundreds of times, so it is instant." },
  { name: "Often", time: "120 to 200ms", use: "Tabs, switches, menus and tooltips. Short and small." },
  { name: "Now and then", time: "180 to 300ms", use: "Dialogs, sheets and notices." },
  { name: "Once", time: "Up to 400ms", use: "The first steps of signing up. They may take their time." },
];
export const SPRINGS: Token[] = [
  { name: "ENTER", use: "Something arrives. Start at 95% of its size and fade in, never from zero." },
  { name: "EXIT", use: "It leaves. Always quicker than it came." },
  { name: "MOVE", use: "Something on screen goes somewhere else. A spring, so a second click can turn it around halfway." },
];

export const ICON_SIZES: Token[] = [
  { name: "size-3", use: "An arrow or a cross inside small text." },
  { name: "size-3.5", use: "Inside a button, a menu row or a badge." },
  { name: "size-4", use: "The default: navigation, fields and icon buttons." },
  { name: "size-4.5", use: "The rail, where the icon stands without its name." },
  { name: "size-5", use: "The top of an empty list, and a place to drop files." },
];
export const ICON_COLOURS: Token[] = [
  { name: "text-ink-3", use: "At rest. Icons are quieter than the words beside them." },
  { name: "text-ink", use: "Under the pointer, or the page that is open." },
  { name: "text-warn-ink", use: "A state, beside the words that explain it. The same goes for good, fair and bad." },
];

export const RINGS: Token[] = [
  { name: "focus-ring", use: "The default, just outside: buttons, links, checkboxes and cards." },
  { name: "focus-ring-in", use: "Inside the edge, where an outside ring would be cut off: rows, tabs and cells." },
  { name: "focus-ring-within", use: "On the box around an invisible input: a segmented tab, a place to drop files." },
];

export const LAYERS: Token[] = [
  { name: "toast", use: "Notices about what just happened. Above everything, also above a dialog." },
  { name: "z-overlay", use: "Dialogs, sheets, menus, popovers and tooltips. The one that opens last is on top." },
  { name: "z-drawer", use: "The sidebar on a phone, and the shade behind it." },
  { name: "z-10", use: "Inside one component: a header that stays in place, a pinned column. From 1 to 30, and it never leaves the box." },
  { name: "z-auto", use: "The page. Everything without a reason to be higher." },
];

const count = (groups: Group[]) => groups.reduce((n, g) => n + g.rows.length, 0);
export type Subject = { slug: string; name: string; icon: LucideIcon; count: number; summary: string };
export const SUBJECTS: Subject[] = [
  { slug: "colour", name: "Colour", icon: Palette, count: count(COLOURS), summary: "Grey does most of the work. Colour sits in small marks that mean something. Each name has a light and a dark value, so you never pick a hex value in a screen." },
  { slug: "type", name: "Type", icon: Type, count: count(TYPE), summary: "One typeface, and few sizes. Weight and colour tell things apart before size does, so a screen stays calm however much is on it." },
  { slug: "spacing", name: "Spacing", icon: MoveHorizontal, count: STEPS.length + HEIGHTS.length, summary: "Things that belong together sit close. The next group is clearly further away: at least twice the gap." },
  { slug: "corners", name: "Corners", icon: CornerDownRight, count: CORNERS.length, summary: "The bigger the thing, the rounder its corners. What sits inside is always a little less round than what is around it." },
  { slug: "shadows", name: "Shadows", icon: Square, count: SHADOWS.length, summary: "Only what floats or can be moved has a shadow. Everything that lies on the page is split by lines." },
  { slug: "motion", name: "Motion", icon: Wind, count: SPRINGS.length + CURVES.length + ANIMATIONS.length, summary: "Motion answers something a person did and shows what changed. The more often people see it, the less it moves." },
  { slug: "icons", name: "Icons", icon: Component, count: ICON_SIZES.length + ICON_COLOURS.length, summary: "One set, Lucide, so every icon looks drawn by the same hand. An icon stands beside a word. Without a word, it has a name for screen readers and a tooltip." },
  { slug: "focus", name: "Focus", icon: Focus, count: RINGS.length, summary: "One ring everywhere, so people who use the keyboard always know where they are. A click does not show it." },
  { slug: "layers", name: "Layers", icon: Layers, count: LAYERS.length, summary: "What covers what. There are only a few layers, so nobody has to guess a number." },
];
