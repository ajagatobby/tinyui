import type { ComponentType } from "react";
import * as Accordion from "@/demos/accordion";
import * as AreaChart from "@/demos/area-chart";
import * as Avatar from "@/demos/avatar";
import * as Badge from "@/demos/badge";
import * as Breadcrumb from "@/demos/breadcrumb";
import * as Button from "@/demos/button";
import * as Callout from "@/demos/callout";
import * as Checkbox from "@/demos/checkbox";
import * as CodeInput from "@/demos/code-input";
import * as Cohorts from "@/demos/cohorts";
import * as Combobox from "@/demos/combobox";
import * as CommandMenu from "@/demos/command-menu";
import * as ConfirmDialog from "@/demos/confirm-dialog";
import * as DatePicker from "@/demos/date-picker";
import * as DataTable from "@/demos/data-table";
import * as SplitButton from "@/demos/split-button";
import * as HoldButton from "@/demos/hold-button";
import * as ActionBar from "@/demos/action-bar";
import * as ContextMenu from "@/demos/context-menu";
import * as TimeInput from "@/demos/time-input";
import * as ColorPicker from "@/demos/color-picker";
import * as EventCalendar from "@/demos/event-calendar";
import * as Board from "@/demos/board";
import * as TaskList from "@/demos/task-list";
import * as CellGrid from "@/demos/cell-grid";
import * as Meter from "@/demos/meter";
import * as Plans from "@/demos/plans";
import * as TreeView from "@/demos/tree-view";
import * as Carousel from "@/demos/carousel";
import * as Announcement from "@/demos/announcement";
import * as Inbox from "@/demos/inbox";
import * as NoticeStack from "@/demos/notice-stack";
import * as GoalRings from "@/demos/goal-rings";
import * as RadialBars from "@/demos/radial-bars";
import * as RadarChart from "@/demos/radar-chart";
import * as YearGrid from "@/demos/year-grid";
import * as ComboChart from "@/demos/combo-chart";
import * as TrackColumns from "@/demos/track-columns";
import * as DayDial from "@/demos/day-dial";
import * as Density from "@/demos/density";
import * as Details from "@/demos/details";
import * as Donut from "@/demos/donut";
import * as EmptyState from "@/demos/empty-state";
import * as FileDrop from "@/demos/file-drop";
import * as Flow from "@/demos/flow";
import * as Funnel from "@/demos/funnel";
import * as GainLoss from "@/demos/gain-loss";
import * as Gauge from "@/demos/gauge";
import * as GroupedColumns from "@/demos/grouped-columns";
import * as Heatmap from "@/demos/heatmap";
import * as HoverCard from "@/demos/hover-card";
import * as Input from "@/demos/input";
import * as LineChart from "@/demos/line-chart";
import * as Loading from "@/demos/loading";
import * as MailArrival from "@/demos/mail-arrival";
import * as Menu from "@/demos/menu";
import * as Modal from "@/demos/modal";
import * as MultiSelect from "@/demos/multi-select";
import * as NumberInput from "@/demos/number-input";
import * as Pagination from "@/demos/pagination";
import * as PinBars from "@/demos/pin-bars";
import * as Popover from "@/demos/popover";
import * as Progress from "@/demos/progress";
import * as PulseGrid from "@/demos/pulse-grid";
import * as RaceBars from "@/demos/race-bars";
import * as RadioGroup from "@/demos/radio-group";
import * as RangeBars from "@/demos/range-bars";
import * as RankedBars from "@/demos/ranked-bars";
import * as Scatter from "@/demos/scatter";
import * as Score from "@/demos/score";
import * as ScrollArea from "@/demos/scroll-area";
import * as ScrubChart from "@/demos/scrub-chart";
import * as SegmentedTabs from "@/demos/segmented-tabs";
import * as Select from "@/demos/select";
import * as ShareBar from "@/demos/share-bar";
import * as Sheet from "@/demos/sheet";
import * as SidebarTree from "@/demos/sidebar-tree";
import * as Slider from "@/demos/slider";
import * as Sparkline from "@/demos/sparkline";
import * as SplitColumns from "@/demos/split-columns";
import * as SpreadColumns from "@/demos/spread-columns";
import * as StageStrip from "@/demos/stage-strip";
import * as StackedColumns from "@/demos/stacked-columns";
import * as Stat from "@/demos/stat";
import * as StatusStrip from "@/demos/status-strip";
import * as Steps from "@/demos/steps";
import * as Switch from "@/demos/switch";
import * as Table from "@/demos/table";
import * as Tabs from "@/demos/tabs";
import * as TagInput from "@/demos/tag-input";
import * as Timeline from "@/demos/timeline";
import * as Toast from "@/demos/toast";
import * as Tooltip from "@/demos/tooltip";
import * as Waterfall from "@/demos/waterfall";
import * as CheckCards from "@/demos/check-cards";
import * as LogoPicker from "@/demos/logo-picker";
import * as Motion from "@/demos/motion";
import * as MotionList from "@/demos/motion-list";
import * as Rail from "@/demos/rail";
import * as Reveal from "@/demos/reveal";
import * as Ring from "@/demos/ring";
import * as RollingNumber from "@/demos/rolling-number";
import * as Swap from "@/demos/swap";
import * as Onboarding from "@/demos/onboarding";
import * as Scene from "@/demos/scene";
import * as StepBar from "@/demos/step-bar";

/** Every component page of the site. To add a component: write its demos in src/demos/<slug>.tsx, then list them here.
  * `Demo` pairs a demo with its name, so the page can show its source. `flush` removes the padding. */
export type Doc = {
  slug: string;
  name: string;
  group: string;
  summary: string;
  /** Shows a "New" badge. Take it off the old ones when you add the next batch. */
  isNew?: boolean;
  rules?: string[];
  examples: { title: string; note?: string; flush?: boolean; Demo: [name: string, component: ComponentType] }[];
};

export const DOCS: Doc[] = [
  // Sizing
  {
    slug: "density",
    name: "Density",
    group: "Sizing",
    summary: "How much room everything takes. One setting moves heights, gaps, icons, text and corners together.",
    rules: ["Compact is for apps people work in all day. Comfortable is for settings and longer forms. Roomy is for pages they see once, like signing up.", "Set it for the whole app with data-density on <html>, or for one part with Density.", "Use the normal classes (h-8, gap-3, type-control). A size in pixels does not follow."],
    examples: [{ title: "Three sizes", note: "Menus and dialogs opened from inside follow along.", Demo: ["Sizes", Density.Sizes] }],
  },
  {
    slug: "scroll-area",
    name: "Scroll area",
    group: "Sizing",
    summary: "Anything that can get longer than its box. Our own bar lies over the content, so nothing moves aside for it.",
    rules: [
      "Use it instead of overflow-auto. Size and place go in className, padding goes in view.",
      "The bar shows while the pointer is in the box or it scrolls, and fades when you are done.",
      "Give it a name and tabIndex 0 when there is nothing inside to focus, so it can be scrolled with the keyboard.",
      "Not for a row of tabs or filters: those hide the bar.",
    ],
    examples: [
      { title: "A list", note: "Drag the bar, or click beside it to jump there.", Demo: ["List", ScrollArea.List] },
      { title: "Both ways", note: "The bar starts under the header.", Demo: ["BothWays", ScrollArea.BothWays] },
      { title: "A long menu", note: "It stops at the edge of the window and scrolls.", Demo: ["LongMenu", ScrollArea.LongMenu] },
    ],
  },
  // Onboarding
  {
    slug: "onboarding",
    name: "Onboarding",
    group: "Onboarding",
    summary: "One question per screen, with the product filling in beside it. A full three-step setup is under Examples.",
    rules: ["Ask one thing per step, and three or four steps at most.", "The title says what to do. The grey half says why, in one sentence.", "Let people go back, and skip anything that can wait.", "The preview is optional. Use it only when the answer really shows up in the product."],
    examples: [
      { title: "With a live preview", note: "Type a name and it appears in the sidebar. The preview needs about 770px of room.", flush: true, Demo: ["WithPreview", Onboarding.WithPreview] },
      { title: "One choice", note: "Without a preview the form sits in the middle.", flush: true, Demo: ["OneChoice", Onboarding.OneChoice] },
      { title: "Confirm an email", note: "Try a wrong code first. The right one is 123456.", flush: true, Demo: ["CheckEmail", Onboarding.CheckEmail] },
    ],
  },
  {
    slug: "scene",
    name: "Scene",
    group: "Onboarding",
    summary: "A picture with one small piece of the product on it. Goes in the scene of Onboarding.",
    rules: ["Show what the step is about, and only things the product really does.", "Made-up numbers get the note Sample. Real progress uses done.", "It is only a picture: say the same in words beside it."],
    examples: [
      { title: "Plays once", Demo: ["Plays", Scene.Plays] },
      { title: "Follows something real", Demo: ["Follows", Scene.Follows] },
    ],
  },
  {
    slug: "step-bar",
    name: "Step bar",
    group: "Onboarding",
    summary: "How far along you are in a setup. For named steps inside the app, use Steps.",
    examples: [{ title: "Basic", Demo: ["Basic", StepBar.Basic] }],
  },
  {
    slug: "logo-picker",
    name: "Logo picker",
    group: "Onboarding",
    summary: "A square picture for a company, a store or a team. Shows the first letter until there is one.",
    examples: [{ title: "Basic", Demo: ["Basic", LogoPicker.Basic] }],
  },
  {
    slug: "mail-arrival",
    name: "Mail arrival",
    group: "Onboarding",
    summary: "We sent you an email: a link to sign in, a new password, an invite. Shows what to look for in the inbox.",
    rules: ["Use the real subject line and the real first words of the email.", "It is only a picture. Say the same in words beside it, with a way to send again and to fix the address."],
    examples: [{ title: "Basic", note: "Send it again: the new one lands on top and the old one turns grey.", Demo: ["Basic", MailArrival.Basic] }],
  },
  {
    slug: "check-cards",
    name: "Check cards",
    group: "Onboarding",
    summary: "Pick any number of things that need an icon or a short line to make sense.",
    rules: ["Up to eight options. For more, use a multi select."],
    examples: [{ title: "Basic", Demo: ["Basic", CheckCards.Basic] }],
  },
  // Motion
  {
    slug: "motion",
    name: "Motion rules",
    group: "Motion",
    summary: "Small movements that show what just changed. They answer something the person did and are over in under 300 milliseconds.",
    rules: ["Things used all day do not move: row hover, the sidebar, the command menu.", "Arriving and leaving use ENTER and EXIT. Something moving on screen uses MOVE, which can turn around halfway.", "Charts do not draw themselves on load. Their bars travel when the numbers change.", "With reduced motion on, things still fade but no longer travel."],
    examples: [
      { title: "Chart that changes", note: "Switch the week and follow one bar.", flush: true, Demo: ["ChartChange", Motion.ChartChange] },
    ],
  },
  {
    slug: "rolling-number",
    name: "Rolling number",
    group: "Motion",
    summary: "A number that rolls up when it grows and down when it shrinks.",
    examples: [{ title: "Basic", Demo: ["Basic", RollingNumber.Basic] }],
  },
  {
    slug: "swap",
    name: "Swap",
    group: "Motion",
    summary: "One icon turns into another in the same spot.",
    examples: [{ title: "Basic", Demo: ["Basic", Swap.Basic] }],
  },
  {
    slug: "reveal",
    name: "Reveal",
    group: "Motion",
    summary: "Opens to its own height, so what is below slides down instead of jumping.",
    examples: [{ title: "Basic", Demo: ["Basic", Reveal.Basic] }],
  },
  {
    slug: "motion-list",
    name: "Motion list",
    group: "Motion",
    summary: "Items slide in, and the gap closes when one leaves. For short lists people edit, not for tables.",
    examples: [{ title: "Basic", Demo: ["Basic", MotionList.Basic] }],
  },
  // Actions
  {
    slug: "button",
    name: "Button",
    group: "Actions",
    summary: "Starts an action. The label says exactly what happens.",
    rules: ["One black button per screen or modal.", "To go to another page, use a link."],
    examples: [
      { title: "Variants", Demo: ["Variants", Button.Variants] },
      { title: "Sizes", note: "24 inside tight rows, 28 by default, 32 in forms and modals.", Demo: ["Sizes", Button.Sizes] },
      { title: "Loading and disabled", note: "The label stays, so the button keeps its width.", Demo: ["Loading", Button.Loading] },
    ],
  },
  {
    slug: "menu",
    name: "Menu",
    group: "Actions",
    summary: "A short list of actions on one thing.",
    rules: ["Put the risky action last, after a divider."],
    examples: [
      { title: "Actions", note: "An item can open a second menu.", Demo: ["Actions", Menu.Actions] },
      { title: "Choices that stay open", Demo: ["Checked", Menu.Checked] },
    ],
  },
  {
    slug: "command-menu",
    name: "Command menu",
    group: "Actions",
    summary: "Finds a page or runs an action from the keyboard. Opens with ⌘K.",
    examples: [
      { title: "Basic", note: "Search also matches each item's hidden keywords.", Demo: ["Basic", CommandMenu.Basic] },
    ],
  },
  {
    slug: "segmented-tabs",
    name: "Segmented tabs",
    group: "Actions",
    summary: "Switches the view of the same data: a range, a filter, a layout.",
    rules: ["Two to five options. With more, use a select.", "For sections of a record, use Tabs."],
    examples: [
      { title: "Basic", Demo: ["Basic", SegmentedTabs.Basic] },
      { title: "With counts", Demo: ["Counts", SegmentedTabs.Counts] },
      { title: "Icons only", note: "The label is still there for screen readers.", Demo: ["Icons", SegmentedTabs.Icons] },
    ],
  },
  {
    slug: "split-button",
    name: "Split button",
    group: "Actions",
    isNew: true,
    summary: "The usual action, with its less usual versions behind the arrow.",
    rules: ["The button does what most people want. The arrow holds other ways to do the same thing, not other things."],
    examples: [{ title: "Basic", Demo: ["Basic", SplitButton.Basic] }],
  },
  {
    slug: "hold-button",
    name: "Hold button",
    group: "Actions",
    isNew: true,
    summary: "Hold to confirm. For something that cannot be undone and is too small for a dialog.",
    rules: ["For something big, use a ConfirmDialog: that one says what will happen.", "One second is enough. Longer feels broken."],
    examples: [{ title: "Basic", note: "Let go early and it takes itself back. Space and Enter work too.", Demo: ["Basic", HoldButton.Basic] }],
  },
  {
    slug: "action-bar",
    name: "Action bar",
    group: "Actions",
    isNew: true,
    summary: "What you can do with the rows you picked. It floats, so the list does not move.",
    rules: ["Two or three actions. Put the rest in a Menu.", "Put it right after the list, inside the box that scrolls."],
    examples: [{ title: "Basic", note: "Tick a few rows. Escape lets them go.", flush: true, Demo: ["Basic", ActionBar.Basic] }],
  },
  {
    slug: "context-menu",
    name: "Context menu",
    group: "Actions",
    isNew: true,
    summary: "A menu on a right click, where the pointer is.",
    rules: ["Nobody can see that it is there, so everything in it also has to be somewhere else."],
    examples: [{ title: "Basic", note: "Right click the card, or press and hold on a phone.", Demo: ["Basic", ContextMenu.Basic] }],
  },
  // Forms
  {
    slug: "input",
    name: "Input",
    group: "Forms",
    summary: "One line of text. Wrap it in a Field to get a label, a hint and an error.",
    rules: ["Keep the label visible. A placeholder is only an example."],
    examples: [
      { title: "With a label and hint", Demo: ["Basic", Input.Basic] },
      { title: "Icons and units", Demo: ["Adornments", Input.Adornments] },
      { title: "Error and disabled", note: "The message says how to fix it.", Demo: ["States", Input.States] },
      { title: "Password", Demo: ["Password", Input.Password] },
      { title: "Search", Demo: ["Search", Input.Search] },
      { title: "Copy a value", Demo: ["CopyValue", Input.CopyValue] },
      { title: "Longer text", Demo: ["LongText", Input.LongText] },
    ],
  },
  {
    slug: "number-input",
    name: "Number input",
    group: "Forms",
    summary: "An exact number, with buttons and arrow keys for small changes.",
    examples: [
      { title: "Basic", note: "Type anything. It is kept within the limits when you leave the field.", Demo: ["Basic", NumberInput.Basic] },
    ],
  },
  {
    slug: "code-input",
    name: "Code input",
    group: "Forms",
    summary: "A one-time code. Pasting and phone autofill work.",
    examples: [
      { title: "Basic", Demo: ["Basic", CodeInput.Basic] },
      { title: "Wrong code", Demo: ["Wrong", CodeInput.Wrong] },
    ],
  },
  {
    slug: "tag-input",
    name: "Tag input",
    group: "Forms",
    summary: "Several short values that people make up themselves.",
    rules: ["If the values already exist, use a multi select."],
    examples: [
      { title: "Basic", Demo: ["Basic", TagInput.Basic] },
    ],
  },
  {
    slug: "file-drop",
    name: "File drop",
    group: "Forms",
    summary: "Takes a file by dropping it or choosing it.",
    examples: [
      { title: "Basic", note: "Choose any CSV. It stays in your browser.", Demo: ["Basic", FileDrop.Basic] },
    ],
  },
  {
    slug: "select",
    name: "Select",
    group: "Forms",
    summary: "Picks one option from a short list.",
    rules: ["Two or three options: use radio or segmented tabs.", "More than ten: use a combobox."],
    examples: [
      { title: "Basic", Demo: ["Basic", Select.Basic] },
      { title: "In a form", note: "Each option can explain itself.", Demo: ["InForm", Select.InForm] },
      { title: "Groups", Demo: ["Groups", Select.Groups] },
    ],
  },
  {
    slug: "combobox",
    name: "Combobox",
    group: "Forms",
    summary: "A select you can search, for long lists.",
    examples: [
      { title: "Basic", Demo: ["Basic", Combobox.Basic] },
      { title: "With icons", Demo: ["WithIcons", Combobox.WithIcons] },
    ],
  },
  {
    slug: "multi-select",
    name: "Multi select",
    group: "Forms",
    summary: "Picks several options from a list. Good for filters.",
    examples: [
      { title: "Basic", Demo: ["Basic", MultiSelect.Basic] },
    ],
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    group: "Forms",
    summary: "Turns one thing on, or picks several. Applies when the form is saved.",
    examples: [
      { title: "Basic", Demo: ["Basic", Checkbox.Basic] },
      { title: "Select all", Demo: ["SelectAll", Checkbox.SelectAll] },
    ],
  },
  {
    slug: "radio-group",
    name: "Radio group",
    group: "Forms",
    summary: "Picks one of a few options that should all be visible.",
    examples: [
      { title: "Basic", Demo: ["Basic", RadioGroup.Basic] },
      { title: "Cards", note: "For choices that need a sentence.", Demo: ["Cards", RadioGroup.Cards] },
    ],
  },
  {
    slug: "switch",
    name: "Switch",
    group: "Forms",
    summary: "Turns a setting on or off right away, with no save button.",
    examples: [
      { title: "In setting rows", Demo: ["Basic", Switch.Basic] },
    ],
  },
  {
    slug: "slider",
    name: "Slider",
    group: "Forms",
    summary: "Picks a rough value or a range by feel.",
    examples: [
      { title: "Basic", note: "The value shows while you drag.", Demo: ["Basic", Slider.Basic] },
      { title: "Range", Demo: ["Range", Slider.Range] },
      { title: "Marks", Demo: ["Marks", Slider.Marks] },
      { title: "With an exact number", note: "When the exact value matters, offer both.", Demo: ["WithNumber", Slider.WithNumber] },
    ],
  },
  {
    slug: "date-picker",
    name: "Date picker",
    group: "Forms",
    summary: "Picks a day or a period.",
    examples: [
      { title: "Period", note: "Nothing changes until Apply.", Demo: ["Range", DatePicker.Range] },
      { title: "One day", Demo: ["Single", DatePicker.Single] },
    ],
  },
  {
    slug: "time-input",
    name: "Time input",
    group: "Forms",
    isNew: true,
    summary: "Hours and minutes, quick to type.",
    rules: ["The value is text with 24 hours: 09:30."],
    examples: [{ title: "Basic", note: "Type four digits, or use the arrow keys.", Demo: ["Basic", TimeInput.Basic] }],
  },
  {
    slug: "color-picker",
    name: "Colour picker",
    group: "Forms",
    isNew: true,
    summary: "Pick a colour by eye, by code, or from your own.",
    rules: ["Give it your brand colours as presets: most people want one of those."],
    examples: [{ title: "Basic", Demo: ["Basic", ColorPicker.Basic] }, { title: "In a popover", note: "When there is little room.", Demo: ["InPopover", ColorPicker.InPopover] }],
  },
  // Overlays
  {
    slug: "modal",
    name: "Modal",
    group: "Overlays",
    summary: "One short job on top of the page.",
    rules: ["The main button repeats the title's verb.", "Never open a modal from a modal."],
    examples: [
      { title: "Form", Demo: ["Form", Modal.Form] },
      { title: "Sizes", Demo: ["Sizes", Modal.Sizes] },
      { title: "Long content", note: "The title and buttons stay in place while the middle scrolls.", Demo: ["LongContent", Modal.LongContent] },
    ],
  },
  {
    slug: "sheet",
    name: "Sheet",
    group: "Overlays",
    summary: "A side panel for a closer look at a record, or a longer form, without leaving the page.",
    examples: [
      { title: "Basic", Demo: ["Basic", Sheet.Basic] },
    ],
  },
  {
    slug: "confirm-dialog",
    name: "Confirm dialog",
    group: "Overlays",
    summary: "Asks before something that is hard to undo. Clicking outside does not close it.",
    rules: ["If it is easy to undo, skip this and show a toast with Undo."],
    examples: [
      { title: "Cannot be undone", Demo: ["Danger", ConfirmDialog.Danger] },
      { title: "Can be undone", Demo: ["Plain", ConfirmDialog.Plain] },
    ],
  },
  {
    slug: "popover",
    name: "Popover",
    group: "Overlays",
    summary: "A few controls next to the button that opened them.",
    examples: [
      { title: "Filters", Demo: ["Filters", Popover.Filters] },
      { title: "Sides", Demo: ["Sides", Popover.Sides] },
    ],
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    group: "Overlays",
    summary: "Names an icon, or adds a short explanation.",
    rules: ["Phones have no hover, so never put anything essential here."],
    examples: [
      { title: "Names", Demo: ["Basic", Tooltip.Basic] },
      { title: "Explanation", Demo: ["WithBody", Tooltip.WithBody] },
      { title: "Sides", Demo: ["Sides", Tooltip.Sides] },
    ],
  },
  {
    slug: "hover-card",
    name: "Hover card",
    group: "Overlays",
    summary: "A preview of a person or record when you point at its name.",
    examples: [
      { title: "Basic", Demo: ["Basic", HoverCard.Basic] },
    ],
  },
  {
    slug: "toast",
    name: "Toast",
    group: "Overlays",
    summary: "Confirms what just happened, then goes away.",
    rules: ["If someone has to fix something, say it next to the field instead."],
    examples: [
      { title: "Result", Demo: ["Basic", Toast.Basic] },
      { title: "Undo", Demo: ["Undo", Toast.Undo] },
      { title: "Work in progress", Demo: ["Working", Toast.Working] },
    ],
  },
  // Navigation
  {
    slug: "rail",
    name: "Rail",
    group: "Navigation",
    summary: "A column of icons before the sidebar, for moving between whole areas of a product.",
    rules: ["Only when there are four or more areas, each with its own sidebar. Otherwise the sidebar is enough.", "Up to eight icons. Every one has its name in a tooltip.", "Nothing slides here. People use it all day, so the highlight is instant."],
    examples: [
      { title: "Basic", note: "Pass it to AppShell as rail. See it in the Workspace example.", Demo: ["Basic", Rail.Basic] },
      { title: "With its sidebar", note: "SidebarTitle names the area. Groups with a label can fold.", Demo: ["WithSidebar", Rail.WithSidebar] },
    ],
  },
  {
    slug: "sidebar-tree",
    name: "Sidebar tree",
    group: "Navigation",
    summary: "A sidebar row with its own rows under it, and groups that fold away.",
    rules: ["One level deep. If a row needs a second level, make it a page.", "The line darkens on the way to the page you are on.", "Fold a branch while you are inside it, and the closed row keeps the highlight."],
    examples: [{ title: "Basic", note: "Pick a page, then fold Northlane or the whole Stores group.", Demo: ["Basic", SidebarTree.Basic] }],
  },
  {
    slug: "tabs",
    name: "Tabs",
    group: "Navigation",
    summary: "Sections of one record or page.",
    examples: [
      { title: "Basic", Demo: ["Basic", Tabs.Basic] },
      { title: "With icons", note: "All of them or none.", Demo: ["Icons", Tabs.Icons] },
    ],
  },
  {
    slug: "accordion",
    name: "Accordion",
    group: "Navigation",
    summary: "Hides detail until someone wants it.",
    rules: ["Do not hide anything people need to get the job done."],
    examples: [
      { title: "Basic", Demo: ["Basic", Accordion.Basic] },
      { title: "Boxed", note: "Several can be open at once.", Demo: ["Boxed", Accordion.Boxed] },
    ],
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    group: "Navigation",
    summary: "Shows where a page sits and the way back up.",
    examples: [
      { title: "Basic", Demo: ["Basic", Breadcrumb.Basic] },
    ],
  },
  {
    slug: "pagination",
    name: "Pagination",
    group: "Navigation",
    summary: "Moves through a long list.",
    examples: [
      { title: "Basic", Demo: ["Basic", Pagination.Basic] },
    ],
  },
  {
    slug: "steps",
    name: "Steps",
    group: "Navigation",
    summary: "Shows progress through a fixed sequence.",
    examples: [
      { title: "Basic", Demo: ["Basic", Steps.Basic] },
    ],
  },
  {
    slug: "tree-view",
    name: "Tree view",
    group: "Navigation",
    isNew: true,
    summary: "Things inside things, as deep as they go.",
    rules: ["For folders and categories. For the pages of an app, use SidebarTree."],
    examples: [{ title: "Basic", note: "Arrow keys move, left and right close and open.", Demo: ["Basic", TreeView.Basic] }],
  },
  {
    slug: "carousel",
    name: "Carousel",
    group: "Navigation",
    isNew: true,
    summary: "A row of things that are too many to show at once.",
    rules: ["Let the next one show at the edge, so people see there is more.", "Never for something everybody has to see."],
    examples: [{ title: "Basic", Demo: ["Basic", Carousel.Basic] }],
  },
  // Data
  {
    slug: "table",
    name: "Table",
    group: "Data",
    summary: "A few rows next to other things. 40px header, 44px rows, lines both ways.",
    rules: ["Numbers go on the right.", "For a real list use the data table."],
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", Table.Basic] },
    ],
  },
  {
    slug: "data-table",
    name: "Data table",
    group: "Data",
    summary: "A list people can make their own. The header and the pinned columns stay while the rest scrolls, and the table remembers how it was arranged.",
    rules: [
      "Drag a header to move its column. Drop it among the pinned ones to pin it.",
      "Drag the line between headers to resize, double-click it to fit.",
      "The small arrow in a header sorts, groups, pins and hides. The button at the far right has every column, compact rows and the download.",
      "Click a row to open it. Pick rows, or a range with Shift, to add them up, copy or download them.",
      "With the keyboard: arrows to move, X to pick, Enter to open, Escape to clear.",
      "Only add up a column that is all in one currency. Only group by one with a few different answers.",
    ],
    examples: [
      { title: "Everything", flush: true, Demo: ["Everything", DataTable.Everything] },
      { title: "A few rows, nothing to pick", flush: true, Demo: ["Plain", DataTable.Plain] },
    ],
  },
  {
    slug: "details",
    name: "Details",
    group: "Data",
    summary: "The facts about one record.",
    examples: [
      { title: "Basic", Demo: ["Basic", Details.Basic] },
    ],
  },
  {
    slug: "badge",
    name: "Badge and status",
    group: "Data",
    summary: "A short state or category.",
    examples: [
      { title: "Badges", Demo: ["Badges", Badge.Badges] },
      { title: "Colours", note: "For telling things apart, like plans. Never for good or bad: that is what a tone is for.", Demo: ["Hues", Badge.Hues] },
      { title: "Status", note: "For a table column. The word carries the meaning.", Demo: ["Statuses", Badge.Statuses] },
    ],
  },
  {
    slug: "score",
    name: "Score",
    group: "Data",
    summary: "A value from 0 to 100 that you can read at a glance.",
    examples: [
      { title: "Basic", note: "85 and up is green, 60 blue, 35 amber, below that red.", Demo: ["Basic", Score.Basic] },
    ],
  },
  {
    slug: "ring",
    name: "Ring",
    group: "Data",
    summary: "How many out of how many, with the count in the middle.",
    rules: ["For small counts. For an amount of money or a percentage, use Progress or a Gauge.", "Up to eight pieces. With more, each piece stands for a few, but some is never drawn as none, or nearly all as all."],
    examples: [
      { title: "Basic", note: "Pieces light up clockwise, and the number rolls.", Demo: ["Basic", Ring.Basic] },
      { title: "Sizes and states", note: "The smallest has no room for a number, so write it next to it.", Demo: ["Sizes", Ring.Sizes] },
    ],
  },
  {
    slug: "stage-strip",
    name: "Stage strip",
    group: "Data",
    summary: "Where the work is, and who has it. One cell per stage.",
    rules: ["Three to five stages, in the order things go through them.", "Put it above the list it filters. A second click clears the filter."],
    examples: [
      { title: "As a filter", flush: true, Demo: ["Filter", StageStrip.Filter] },
      { title: "Just to read", flush: true, Demo: ["Basic", StageStrip.Basic] },
    ],
  },
  {
    slug: "avatar",
    name: "Avatar",
    group: "Data",
    summary: "People are round. Companies and stores are square.",
    examples: [
      { title: "People", Demo: ["People", Avatar.People] },
      { title: "Group", Demo: ["Group", Avatar.Group] },
      { title: "Stores", Demo: ["Stores", Avatar.Stores] },
    ],
  },
  {
    slug: "timeline",
    name: "Timeline",
    group: "Data",
    summary: "What happened to one record, newest first.",
    examples: [
      { title: "Basic", Demo: ["Basic", Timeline.Basic] },
    ],
  },
  {
    slug: "event-calendar",
    name: "Event calendar",
    group: "Data",
    isNew: true,
    summary: "A month with what happens in it.",
    rules: ["Days are text, like 2026-12-14, so nobody's time zone moves an event.", "To pick a day in a form, use DatePicker."],
    examples: [{ title: "Basic", note: "Change the month, or open the 17th.", flush: true, Demo: ["Basic", EventCalendar.Basic] }],
  },
  {
    slug: "board",
    name: "Board",
    group: "Data",
    isNew: true,
    summary: "Work in columns, moved by hand.",
    rules: ["Three to five columns.", "Save when a card lands. The board does not wait for it."],
    examples: [{ title: "Basic", note: "Drag a card. With the keyboard: Space, arrow keys, Space.", flush: true, Demo: ["Basic", Board.Basic] }],
  },
  {
    slug: "task-list",
    name: "Task list",
    group: "Data",
    isNew: true,
    summary: "A short list to get through. What is done sinks to the end.",
    rules: ["Up to about ten. For more, use a table."],
    examples: [{ title: "Basic", Demo: ["Basic", TaskList.Basic] }],
  },
  {
    slug: "cell-grid",
    name: "Cell grid",
    group: "Data",
    isNew: true,
    summary: "A small spreadsheet, for numbers people fill in by the dozen.",
    rules: ["Copy and paste works with Excel and Google Sheets.", "To read, sort and filter rows, use DataTable."],
    examples: [{ title: "Basic", note: "Type in a cell, or drag over several to add them up.", flush: true, Demo: ["Basic", CellGrid.Basic] }],
  },
  {
    slug: "meter",
    name: "Meter",
    group: "Data",
    isNew: true,
    summary: "What is used of a limit, and what it went to.",
    rules: ["Two to five parts. Without parts, use Progress.", "The number turns red from 90%."],
    examples: [{ title: "Basic", note: "Point at a part to see how much it took.", Demo: ["Basic", Meter.Basic] }],
  },
  {
    slug: "plans",
    name: "Plans",
    group: "Data",
    isNew: true,
    summary: "What it costs, side by side. Prices roll between monthly and yearly.",
    rules: ["Show the yearly price per month, so the two can be compared.", "One plan has the black button."],
    examples: [{ title: "Basic", Demo: ["Basic", Plans.Basic] }],
  },
  // Feedback
  {
    slug: "callout",
    name: "Callout",
    group: "Feedback",
    summary: "Something about this page that stays true until it is fixed.",
    examples: [
      { title: "Tones", Demo: ["Tones", Callout.Tones] },
    ],
  },
  {
    slug: "progress",
    name: "Progress",
    group: "Feedback",
    summary: "How far something is, or how much of a limit is used.",
    examples: [
      { title: "Basic", note: "Leave the value out when the length is unknown.", Demo: ["Basic", Progress.Basic] },
    ],
  },
  {
    slug: "empty-state",
    name: "Empty state",
    group: "Feedback",
    summary: "What to do when there is nothing to show.",
    examples: [
      { title: "First use", Demo: ["FirstUse", EmptyState.FirstUse] },
      { title: "No results", Demo: ["NoResults", EmptyState.NoResults] },
    ],
  },
  {
    slug: "loading",
    name: "Loading",
    group: "Feedback",
    summary: "Holds the space while data arrives.",
    examples: [
      { title: "Rows", note: "The same height as the real rows, so nothing jumps.", Demo: ["Rows", Loading.Rows] },
      { title: "Spinner", Demo: ["Spinning", Loading.Spinning] },
    ],
  },
  {
    slug: "announcement",
    name: "Announcement",
    group: "Feedback",
    isNew: true,
    summary: "One line of news over a page.",
    rules: ["One at a time. For a problem, use a Callout."],
    examples: [{ title: "Basic", flush: true, Demo: ["Basic", Announcement.Basic] }],
  },
  {
    slug: "inbox",
    name: "Inbox",
    group: "Feedback",
    isNew: true,
    summary: "What happened while you were away.",
    rules: ["Put it in a Popover behind a bell, or on its own page."],
    examples: [{ title: "Basic", note: "Read one under Unread and it leaves.", Demo: ["Basic", Inbox.Basic] }],
  },
  {
    slug: "notice-stack",
    name: "Notice stack",
    group: "Feedback",
    isNew: true,
    summary: "A few notices that take the room of one.",
    rules: ["Newest on top, and at most about five."],
    examples: [{ title: "Basic", note: "Point at the pile and it fans out.", Demo: ["Basic", NoticeStack.Basic] }],
  },
  // Charts
  {
    slug: "stat",
    name: "Stat",
    group: "Charts",
    summary: "One number, how it changed, and its shape.",
    examples: [
      { title: "Basic", note: "Say when down is good, so the colour is right.", flush: true, Demo: ["Basic", Stat.Basic] },
      { title: "Counts", note: "For small numbers the change is a count, not a percentage.", flush: true, Demo: ["Counts", Stat.Counts] },
      { title: "Colours", note: "A measure has one colour, the same on every page. A number that is itself bad news takes a tone.", flush: true, Demo: ["Colours", Stat.Colours] },
    ],
  },
  {
    slug: "line-chart",
    name: "Line chart",
    group: "Charts",
    summary: "How something changes over time. Up to four lines.",
    examples: [
      { title: "Compared with last year", flush: true, Demo: ["Compare", LineChart.Compare] },
      { title: "With a goal", flush: true, Demo: ["Goal", LineChart.Goal] },
      { title: "Today is not over, and a day without data", flush: true, Demo: ["Running", LineChart.Running] },
    ],
  },
  {
    slug: "area-chart",
    name: "Area chart",
    group: "Charts",
    summary: "Parts that add up, over time.",
    examples: [
      { title: "Stacked", flush: true, Demo: ["Stacked", AreaChart.Stacked] },
      { title: "One series", flush: true, Demo: ["Single", AreaChart.Single] },
    ],
  },
  {
    slug: "stacked-columns",
    name: "Stacked columns",
    group: "Charts",
    summary: "How parts add up in each group.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", StackedColumns.Basic] },
    ],
  },
  {
    slug: "grouped-columns",
    name: "Grouped columns",
    group: "Charts",
    summary: "Compares two or three values within each group.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", GroupedColumns.Basic] },
    ],
  },
  {
    slug: "gain-loss",
    name: "Gains and losses",
    group: "Charts",
    summary: "What came in, what left, and the net.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", GainLoss.Basic] },
    ],
  },
  {
    slug: "waterfall",
    name: "Waterfall",
    group: "Charts",
    summary: "How one total becomes another, step by step.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", Waterfall.Basic] },
    ],
  },
  {
    slug: "spread-columns",
    name: "Spread columns",
    group: "Charts",
    summary: "How single values spread out, such as order sizes.",
    examples: [
      { title: "Basic", note: "Darker means more orders. The shaded part holds the middle half.", flush: true, Demo: ["Basic", SpreadColumns.Basic] },
    ],
  },
  {
    slug: "range-bars",
    name: "Range bars",
    group: "Charts",
    summary: "The low and high of each day.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", RangeBars.Basic] },
    ],
  },
  {
    slug: "ranked-bars",
    name: "Ranked bars",
    group: "Charts",
    summary: "Which names are biggest, in order.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", RankedBars.Basic] },
    ],
  },
  {
    slug: "pin-bars",
    name: "Pin bars",
    group: "Charts",
    summary: "A few names with room for a bold value.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", PinBars.Basic] },
    ],
  },
  {
    slug: "share-bar",
    name: "Share bar",
    group: "Charts",
    summary: "Parts of one whole, with every value written out.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", ShareBar.Basic] },
    ],
  },
  {
    slug: "split-columns",
    name: "Split columns",
    group: "Charts",
    summary: "How a total is divided, and how much of each part is used. Width is the share, height is the use.",
    rules: ["Two to five parts. Hatching is what is left.", "All parts share one colour, because their names are right below them."],
    examples: [{ title: "Basic", note: "Switch the month: widths and heights travel together.", flush: true, Demo: ["Basic", SplitColumns.Basic] }],
  },
  {
    slug: "donut",
    name: "Donut",
    group: "Charts",
    summary: "Parts of one whole, up to six.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", Donut.Basic] },
    ],
  },
  {
    slug: "gauge",
    name: "Gauge",
    group: "Charts",
    summary: "One value against a goal or a limit.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", Gauge.Basic] },
    ],
  },
  {
    slug: "funnel",
    name: "Funnel",
    group: "Charts",
    summary: "Where people drop off. Every block is drawn to scale.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", Funnel.Basic] },
    ],
  },
  {
    slug: "flow",
    name: "Flow",
    group: "Charts",
    summary: "Where a total comes from and where it ends up.",
    examples: [
      { title: "Basic", note: "Point at a band to read it.", flush: true, Demo: ["Basic", Flow.Basic] },
      { title: "Live", note: "A wave runs through each band while payments come in.", flush: true, Demo: ["Live", Flow.Live] },
    ],
  },
  {
    slug: "scrub-chart",
    name: "Scrub chart",
    group: "Charts",
    isNew: true,
    summary: "Lines you can travel through. The values ride along, and what comes after stays grey.",
    rules: ["Up to three lines, so their values have room beside each other.", "With `play` it moves by itself until someone points at it. Use that for a screen on the wall or a first look, not on a page people work in.", "The arrow keys go one step at a time."],
    examples: [{ title: "Basic", note: "Move over it to take the line.", flush: true, Demo: ["Basic", ScrubChart.Basic] }],
  },
  {
    slug: "day-dial",
    name: "Day dial",
    group: "Charts",
    isNew: true,
    summary: "One day as a clock. Sweep the hand to add it up.",
    rules: ["The values are the day in equal parts, from midnight to midnight. 96 of them is one every quarter of an hour.", "For one day. To compare days, use Heatmap."],
    examples: [{ title: "Basic", note: "Point at a time, or use the arrow keys.", flush: true, Demo: ["Basic", DayDial.Basic] }],
  },
  {
    slug: "race-bars",
    name: "Race bars",
    group: "Charts",
    isNew: true,
    summary: "A ranking that changes while you watch. Rows overtake each other.",
    rules: ["For a ranking over time. For one that stays as it is, use RankedBars.", "Change the numbers about once a second. Faster than that and nobody can follow a row."],
    examples: [{ title: "Basic", note: "A year of sales, a month a second.", flush: true, Demo: ["Basic", RaceBars.Basic] }],
  },
  {
    slug: "pulse-grid",
    name: "Pulse grid",
    group: "Charts",
    isNew: true,
    summary: "A ripple for everything that comes in, so you can see how busy it is.",
    rules: ["It shows that something happened, not how often. Put the number beside it.", "Give people a way to pause it.", "It rests when nothing comes in, so it can stay on the page."],
    examples: [{ title: "Basic", note: "Move over it, or click to start a ripple.", flush: true, Demo: ["Basic", PulseGrid.Basic] }],
  },
  {
    slug: "heatmap",
    name: "Heatmap",
    group: "Charts",
    summary: "Two categories crossed, such as day and hour.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", Heatmap.Basic] },
    ],
  },
  {
    slug: "cohorts",
    name: "Cohorts",
    group: "Charts",
    summary: "Of the people who started together, how many came back.",
    examples: [
      { title: "Basic", flush: true, Demo: ["Basic", Cohorts.Basic] },
    ],
  },
  {
    slug: "scatter",
    name: "Scatter",
    group: "Charts",
    summary: "Whether one number goes with another.",
    examples: [
      { title: "Basic", note: "Bigger dots have more orders.", flush: true, Demo: ["Basic", Scatter.Basic] },
    ],
  },
  {
    slug: "status-strip",
    name: "Status strip",
    group: "Charts",
    summary: "Good and bad days at a glance.",
    examples: [
      { title: "Basic", note: "Bad days are also shorter, so it does not rely on colour.", flush: true, Demo: ["Basic", StatusStrip.Basic] },
    ],
  },
  {
    slug: "sparkline",
    name: "Sparkline",
    group: "Charts",
    summary: "Just the shape, beside the number it belongs to.",
    examples: [
      { title: "Basic", Demo: ["Basic", Sparkline.Basic] },
    ],
  },
  {
    slug: "goal-rings",
    name: "Goal rings",
    group: "Charts",
    isNew: true,
    summary: "Two to four goals at once, each a ring that closes.",
    rules: ["For one goal, use Gauge."],
    examples: [{ title: "Basic", flush: true, Demo: ["Basic", GoalRings.Basic] }],
  },
  {
    slug: "radial-bars",
    name: "Radial bars",
    group: "Charts",
    isNew: true,
    summary: "A short ranking as arcs.",
    rules: ["Prettier than RankedBars, and harder to compare. For five or six, not for twenty."],
    examples: [{ title: "Basic", flush: true, Demo: ["Basic", RadialBars.Basic] }],
  },
  {
    slug: "radar-chart",
    name: "Radar chart",
    group: "Charts",
    isNew: true,
    summary: "The shape of something on three to eight scales.",
    rules: ["Good for seeing which side is weak, not for exact values.", "All scales run from 0 to the same number."],
    examples: [{ title: "Basic", note: "Switch the store, or point at a side.", flush: true, Demo: ["Basic", RadarChart.Basic] }],
  },
  {
    slug: "year-grid",
    name: "Year grid",
    group: "Charts",
    isNew: true,
    summary: "Every day as one square. Shows habits and gaps.",
    rules: ["When a year does not fit, it shows the latest weeks that do."],
    examples: [{ title: "Basic", flush: true, Demo: ["Basic", YearGrid.Basic] }],
  },
  {
    slug: "combo-chart",
    name: "Combo chart",
    group: "Charts",
    isNew: true,
    summary: "What happened as columns, what was planned as a line.",
    rules: ["Both in the same unit, on one axis. Two units need two charts."],
    examples: [{ title: "Basic", flush: true, Demo: ["Basic", ComboChart.Basic] }],
  },
  {
    slug: "track-columns",
    name: "Track columns",
    group: "Charts",
    isNew: true,
    summary: "How full each one is. The hatching is what is still free.",
    rules: ["All of them need a limit. Without one, use StackedColumns."],
    examples: [{ title: "Basic", note: "Switch the week: the columns travel.", flush: true, Demo: ["Basic", TrackColumns.Basic] }],
  },
];
