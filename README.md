<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/banner-dark.svg" />
    <img src="assets/brand/banner-light.svg" width="100%" alt="iro-ui — React components with swappable styles" />
  </picture>
</p>

<p align="center">
  <a href="#quick-start"><b>Quick start</b></a> ·
  <a href="#components">Components</a> ·
  <a href="#design-lab">Design Lab</a> ·
  <a href="docs/adopting-web.md">Adopting</a> ·
  <a href="AGENTS.md">Agents</a> ·
  <a href="docs/adr/README.md">Decisions</a> ·
  <a href="LICENSE">MIT</a>
</p>

- iro-ui is a React library of over 140 components, each drawn by plain CSS that reads `--iro-*` tokens.
- An app picks one of two styles, clean or cobalt, with one prop, and its theme and accent the same way.
- Keyboard, focus, screen readers and positioning come from Base UI, and the CSS never overrides an app's own.
- Three more entries bring over 1,500 icons, window effects with backdrops, and a prompt editor.
- The Design Lab shows every component and example screen in up to four looks side by side.

| Style | Look |
|---|---|
| **clean** | White and quiet, for desktop apps: hairlines, gray text, a near-black pill button, fine line icons, smooth motion; a dark theme and a true black one for OLED screens; graphite and six colors as accents |
| **cobalt** | Deep blue-black, flat fills, tight corners, clean's pace of motion; themes slate, midnight, ember, moss and light; eight accents |

The package is in [`web/`](web/). Behavior comes from [Base UI](https://base-ui.com), and the CSS works with or without
Tailwind.

## Quick start

```bash
pnpm add "github:nyaridev/iro-ui#v1.0.0&path:/web"
```

```tsx
import "iro-ui/styles/cobalt.css";
import { Button, IroRoot, Toaster, toast } from "iro-ui";

export function App() {
  return (
    <IroRoot styleName="cobalt" theme="light">
      <Button variant="primary" onClick={() => toast({ title: "Hello" })}>
        Say hello
      </Button>
      <Toaster />
    </IroRoot>
  );
}
```

Bringing an existing app over, switching looks, Tailwind and updating: [docs/adopting-web.md](docs/adopting-web.md).

### Rust apps

The same components draw in Rust apps on [Rune](https://github.com/anomalyco/rune), from the same CSS, so a native app
looks like its web twin. Name the styles the app offers:

```toml
iro-ui = { git = "https://github.com/nyaridev/iro-ui", tag = "v1.1.0", features = ["clean", "cobalt"] }
```

The everyday components are there: the controls, the selects and date pickers, menus, dialogs and the other floating
parts, navigation, display and layout. Charts, data, content, chat, developer, media and effects come later. Starting
an app, fonts and updating: [docs/adopting-rune.md](docs/adopting-rune.md).

## Components

- **Controls:** Button, IconButton, CopyButton, Field, TextField, TextArea, InlineInput, NumberField, ScrubField,
  Switch, Checkbox, RadioGroup, Segmented, MultiSegmented, Select, SingleSelect, MultiSelect, NativeSelect,
  Autocomplete, TagInput, OtpField, ColorPicker, ButtonGroup, Slider
- **Files:** DropZone, WindowDrop
- **Display:** Chip, Badge, Kbd, Avatar, AvatarGroup, Stat, Trend, Banner, StarRating, StatusDot, CountBubble,
  Counter, Spinner, ProgressBar, ProgressRing, Meter, Skeleton, Notice, EmptyState, IconWell, PropertyList, Veil
- **Charts:** LineChart (lines or areas, dashed targets), BarChart (columns or rows, grouped or stacked), DonutChart,
  ShareBar, Sparkline; colors from eight chart tokens that stay apart for color-blind readers
- **Data:** DataTable (sorting, row checkboxes, nested rows, totals), Pagination
- **Content:** CodeBlock, ListItem, Prose (rendered Markdown), Timeline
- **Chat:** Message, Conversation, PromptInput, Attachment, Suggestions, Reasoning, ToolCall, Sources, Citation, Plan,
  Queue, Confirmation, Questionnaire, Shimmer, Marker, UsageMeter, BranchPicker
- **Developer:** Terminal, Snippet, StackTrace, TestResults, FileTree, Commit, PackageInfo, EnvironmentVariables,
  SchemaView, WebPreview
- **Media:** AudioPlayer, Transcription, SpeechInput, Image (loading and failed states), Lightbox
- **Navigation:** AppSidebar, Breadcrumbs, Menubar, NavigationMenu, Stepper, Toolbar
- **Floating:** Tooltip, HoverCard, Popover, Menu, ContextMenu, Dialog, AlertDialog, Sheet, Drawer, CommandPalette,
  Tour, toast and Toaster
- **Layout:** Accordion, Carousel, ScrollArea, Panel, SectionTitle, Divider, Tabs (line, pill, nav, chip, folder),
  Splitter, ResizeGrip, Collapsible, TreeRow, IroRoot
- **Dates:** Calendar, DatePicker, RangeCalendar, TimeField
- **Icons** (`iro-ui/icons`, any framework): over 1,500 icons, 540 of them brand marks, in
  line and solid, drawn with `<Icon>`
- **Effects** (`iro-ui/effects`, any framework): a window backdrop with glows, grain and optional WebGL layers (a
  flowing liquid, an aurora, a mesh gradient, a pointer spotlight, a dot grid, paper, dust, rain on glass, contour
  lines, an ink wash; `Backdrop` in React), window effects that close and open in pairs (a reveal, a black hole, a CRT
  switch-off, a genie into a dock, a burn, shattering glass, a water ripple, an ink bleed, an accordion fold,
  grains blown away, a sheet peeling off),
  feedback for what happened to a window (a shake, an attention pulse, a highlight stroke, light around a saved one, a bounce,
  a wiggle, a heartbeat, a tap), a sparkle burst and confetti

## Design Lab

Every component in every style, theme and accent, all the tokens, and example screens. Double-click `start-web.bat`, or:

```bash
cd web
pnpm install
pnpm lab
```

Then open http://localhost:4400 and pick a page in the sidebar (the button at the top left hides it; the sun or
moon at the top right switches the Lab between light and dark, and it follows the system until you pick). Each column has
its own Style, Theme, Accent and Motion pickers, and **+** adds a column, up to four, to compare looks side by side.

The tabs in the middle of the header switch between **Components** (the component and token pages) and
**Templates**: whole screens (dashboards, an AI training run, an inbox, a shop's orders, a landing page, docs and more) built only
from what an app imports, so you can see how an app would look in any style before building it. Their controls work
(navigation, search, filters, forms, dialogs), and on a phone the side navigation moves into a Sheet. The URL keeps the view, the page and the columns
(`?style=clean,cobalt&theme=light,light&view=templates&page=dashboard`).

The Rune Lab shows the Rust components in clean and cobalt side by side, each column with its own Theme and Accent.
Double-click `start-rune.bat`: it brings the web looks over first and opens the optimized build (the first start takes
a few minutes), and with
[watchexec](https://github.com/watchexec/watchexec) installed it reopens after every change to the web CSS or the
Rust code.

## Develop

The commands run from `web/`:

| Command | What |
|---|---|
| `pnpm check` | Type check, Biome, unit tests, file size and CSS checks |
| `pnpm test:visual` | Screenshots of every Lab page and template, in every style and theme. The images aren't in git: run `pnpm test:visual --update-snapshots` once to make them on your machine |
| `pnpm check:ui` | Measures every Lab page and template: contrast, spacing, alignment, accessibility, phones, motion ([ADR-0012](docs/adr/0012-what-iro-ui-promises.md)) |
| `pnpm build` | `dist/`, only when releasing (ADR-0004) |

The architecture and its decisions are in [docs/adr/](docs/adr/README.md).

## License

[MIT](LICENSE)
