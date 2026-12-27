# Changelog

## 1.1.4 (2026-12-27)

- **Tabs:** Made a row too wide for its place scroll sideways by wheel or drag, fade out on the side it goes on past and
  glide to the picked tab
- **Select, MultiSelect, SingleSelect, NativeSelect and Autocomplete:** Fixed long lists running past the window; they
  scroll now
- **clean:** Removed the soft ring around a focused field; its edge shows alone
- **`SEARCH` icon:** Made the glass clear in the filled drawing too

## 1.1.3 (2026-12-27)

- **ResizeGrip and Sheet:** Made the handle run along the whole edge and show only while the pointer is on it; it fades
  in, brightens while held and keeps clear of the content
- **Text fields:** Made the edge of a clicked field fade in and out instead of switching
- **Badge, ProgressBar and other parts that are only shown:** Fixed an outline of their own inside a button reached with
  Tab
- **Custom components:** Added `resize_handle`, the handle alone for a box that resizes its own way, and `focus_box`, the
  fading edge for a box of the app's own around a field

## 1.1.2 (2026-12-27)

- **`PIN_OFF` icon:** Crossed the pin out with one line instead of a small cross

## 1.1.1 (2026-12-27)

- **Speed:** Made redraws and window resizing several times faster: a component's CSS is read once instead of on every
  frame
- **Charts and Carousel:** Fixed the content trailing the window's edge by a frame while it's resized
- **CurveChart:** Made curves of thousands of steps draw many times faster
- **DropZone and WindowDrop:** Made the dots cost next to nothing at any size
- **Memory:** Fixed looks that grew for as long as an app kept changing its styles
- **Rune Lab:** Made the content keep step with the window's edge as it's dragged, and the Icons page build only what's
  on screen
- **Custom components:** Added `Computed::kept`, a value worked out once per element, and `Computed::dim`, a length with
  its units
- **Window size:** Added `sized_by_viewport`, whether anything drawn is measured by the window

## 1.1.0 (2026-12-26)

The first release of the crates: every web component, icon and effect for Rust apps on Rune, in clean and cobalt.

- **Crates:** Added `iro-style` and `iro-ui`, with the clean and cobalt styles as features
- **Components:** Added every component of the web package, drawn from its CSS:
  - controls: Button, IconButton, CopyButton, ButtonGroup, Switch, Checkbox, RadioGroup, Segmented, MultiSegmented,
    Slider, TextField, TextArea, InlineInput, NumberField, ScrubField, OtpField, ColorPicker, Field, InheritField,
    DropZone and WindowDrop
  - choosers: Select, SingleSelect, MultiSelect, NativeSelect, Autocomplete, TagInput, Calendar, RangeCalendar,
    DatePicker and TimeField
  - floating: Menu, ContextMenu, Popover, HoverCard, Dialog, AlertDialog, Sheet, Drawer, Toaster, CommandPalette,
    Tour and the tooltip look
  - navigation: AppSidebar, Breadcrumbs, Menubar, NavigationMenu, Stepper and Toolbar
  - display: Kbd, Badge, Chip, Avatar, AvatarGroup, StatusDot, CountBubble, Counter, ProgressBar, ProgressRing,
    Meter, Skeleton, Spinner, Notice, Banner, EmptyState, Stat, Trend, StarRating, IconWell, PropertyList and Veil
  - layout: Tabs, Accordion, Collapsible, Panel, SectionTitle, Divider, ScrollArea, Splitter, ResizeGrip, TreeRow
    and Carousel
  - charts: BarChart, LineChart, CurveChart, DonutChart, ShareBar, Sparkline, UsageMeter, StatStrip and RunBar, on
    a shared axis and number format
  - data and content: DataTable, Pagination, ListItem, Timeline, PickerField, FloatingBar, SyntaxText and
    SyntaxEditor
  - chat: Prose, Message, Conversation, PromptInput, Attachment, BranchPicker, Citation, Sources, Suggestions and
    Marker
  - agent: CodeBlock, Snippet, ToolCall, Confirmation, Reasoning, Shimmer, Plan, Queue, Questionnaire and
    PackageInfo
  - developer: Commit, EnvironmentVariables, FileTree, SchemaView, StackTrace, Terminal, TestResults and WebPreview
  - media: Image, ImageStrip, ImageCarousel, ImageCompare, PlaceholderArt, FallbackFace, MediaCard, CropBox,
    ImageFramer, MaskPainter, SpeechInput, AudioPlayer, Transcription and Lightbox
- **Icons:** Added every icon of the set, with `Glyph` to draw one in the style's drawing or a `Drawing` variant, and
  `icons::CATEGORIES`, the set by category
- **Settings:** Added `font` for the UI text's font and `sheet` for an app's own rules over the style's
- **Animations:** Added `Animate` for the shared pop, reward, fade-up, vanish, flash and pulse, staggered by index, and
  `shine` for the hover light
- **Feedback:** Added `Feedback`, twenty effects over an element for what happened to it: Shake, Pulse, Flash, Success,
  Bounce, Wiggle, Heartbeat, Tap, Burst, Confetti, Sakura, Trace, Echo, Scan, Freeze, Zap, Whoosh, Shred, Unlock and
  LevelUp
- **Window effects:** Added `WindowEffect`, seventeen ways to close a window and open it again: Reveal, BlackHole, Crt,
  Genie, Burn, Shatter, Ripple, InkBleed, Fold, Disperse, Peel, Shoji, Aperture, Blinds, Tiles, Glitch and Melt;
  `retraces()` says which play the same motion both ways
- **Backdrop:** Added `Backdrop` for the background behind a window, with the glows, the grain, the liquid and ten layers
  (`Layer`), and `Pointer` for the spotlight and dot grid to follow the mouse
- **Pictures:** Added `Screentone` for halftone dots in chosen colors, `Frost` for glass tinted by the theme, and
  `FlutedGlass` for ribbed glass
- **Effects:** Added `color()` to Backdrop, Frost, window effects and feedback, to use a color of your own
- **Shaders:** Added `shader_specs()`, every shader iro-ui draws with, for `App::prewarm_shaders` to compile in the
  background
- **Design Lab:** Added the Rune Lab, with a page for every component and the foundations, and a Shaders view with every
  effect and its settings, in up to four looks side by side
