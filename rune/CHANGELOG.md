# Changelog

## Unreleased

- **Design Lab:** Added a Shaders view with four pages in the sidebar, Pictures, Backgrounds, Open and close and
  Feedback, each with all its effects to scroll through, playing as you reach them and with live settings; the
  Effects page moved there
- **Design Lab:** Fixed pages opening part-way down when the last one was scrolled
- **Design Lab:** Added the iro-ui icon to the program, and a menu of our own when the header is right-clicked
- **Pictures:** Added `Screentone` for halftone dots in chosen colors, `Frost` for glass tinted by the theme, and
  `FlutedGlass` for ribbed glass
- **Backdrop:** Added the Caustics layer, for sunlight on a pool floor, and `glows()` and `grain()` to set their
  strength in place of the look's
- **Window effects:** Added Shoji, Aperture, Blinds, Tiles, Glitch and Melt, and `retraces()` for the effects that
  play the same motion both ways
- **Feedback:** Redrew all of it with shaders over the element itself: a press dips the surface and sends out a
  glassy ring, a new item hops and lands with its weight, a save closes a line of light around the edge, and a
  reward or a celebration flies from the outline. Every one needs `progress` now, or only an outline shows
- **Feedback:** Added Sakura to carry cherry petals off a button on a save and Trace to run a comet of light around
  its edge
- **Feedback:** Added Echo for a copy, Scan for a check, Freeze for a lock, Zap for a boost, Whoosh for something
  sent, Shred for something deleted, Unlock for something unlocked and LevelUp for a new level
- **Effects:** Added `color()` to Backdrop, Frost, window effects and feedback, to use a color of your own
- **Pictures:** Added `angle()`, `softness()` and `ink()` to Screentone, `softness()` to Frost, and `angle()` and
  `shine()` to FlutedGlass
- **Shaders:** Added `shader_specs()`, every shader iro-ui draws with, for `App::prewarm_shaders` to compile in the
  background
- **Effects:** Fixed playing window effects and feedback drawn over sticky bars and open menus
- **Menus:** Fixed the first row, which stayed highlighted: a menu opened with the mouse starts with no row picked, and
  one opened from the keyboard on its first
- **Tabs and Segmented:** Fixed icons and labels that doubled and jumped when the pick changed; the highlight now
  slides under them
- **Feedback:** Fixed misplaced feedback, hidden flashes and movement when the system asks for reduced motion
- **Feedback:** Fixed the speed of a burst and confetti, which stayed the same at any setting
- **Window effects:** Fixed the first moments after a press, cut off unless the app called `tx.instant()`
- **Window effects:** Fixed CRT, which burned the picture out to white blotches with a torn edge, and left a plain
  blue shape behind on light looks
- **Window effects:** Shatter and Fold wait less the first time they play

- **Crates:** Added `iro-style` and `iro-ui` for Rust apps on Rune, with the clean and cobalt styles as features
- **Components:** Added the everyday components, drawn from the web CSS:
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
- **Select:** Added typing to search, with the options under their groups, each option's icon and hint, and `fit()`
  for a field as wide as its value
- **TextField:** Added the clear button, and `reflows()` for a list it filters to fold on its own motion
- **Field:** Added an action at the end of the label's line
- **Button:** Added the loading state
- **Icons:** Added every icon of the set, in both drawings; clean shows them filled, as on the web
- **Icons:** Added `Glyph` to draw one in the style's drawing or a `Drawing` variant, and `icons::CATEGORIES`, the set
  by category
- **Settings:** Added `font` for the UI text's font and `sheet` for an app's own rules over the style's
- **Animations:** Added `Animate` for the shared pop, reward, fade-up, vanish, flash and pulse, staggered by index, and
  `shine` for the hover light
- **Feedback:** Added `Feedback` for the web's ten feedbacks on an element (shake, pulse, flash, success, bounce,
  wiggle, heartbeat, tap, burst and confetti), in each motion mode
- **Backdrop:** Added `Backdrop` for the background behind a window, with the glows, the liquid and the nine layers
  (`Layer`), each with the web's settings, and `Pointer` for the spotlight and dot grid to follow the mouse
- **Window effects:** Added `WindowEffect` for the web's eleven ways to close a window and open it again (reveal,
  black hole, CRT, genie, burn, shatter, ripple, ink bleed, fold, disperse and peel), in each motion mode
- **TextField:** Added `search()` for a search field's own small clear cross
- **TextArea:** Added the resize grip under the box (`on_resize`) and `height()` for a size of its own
- **Select:** Fixed the picked option's check, now on the side the style puts it, and an open field that kept the
  search icon its look hides or shrank to less than its value
- **Design Lab:** Added the Rune Lab, under the web Lab's header and page list, with one column to start and up to four
  to compare, each set by the web's six pickers
- **Design Lab:** Added its own minimize, maximize and close buttons
- **Design Lab:** Added the Foundations pages: Tokens, Base, Motion and Icons
- **Design Lab:** Added a page for every web component, under the web's sections: Charts, Data, Content, Chat,
  Developer and Media
- **Design Lab:** Scrolling one column now scrolls the others to the same place, as on the web
- **Design Lab:** Added the page's scrollbar at the right, drawn as the web's, with the pickers staying on top as the page scrolls
- **Design Lab:** Added the page list's scrollbar, shown while the pointer is over the list, as on the web
- **Design Lab:** Fixed both scrollbars' thumbs, which now widen and darken under the pointer, as on the web
- **Design Lab:** Fixed switching pages, where parts of the old page glided into the new page's parts
- **Design Lab:** Fixed the page list's picked row, whose tint flickered as it took over from the hover
- **Styles:** Fixed rows picked under the pointer, such as a TreeRow, whose fill flickered back toward their old one
  before showing the picked one
- **Text inputs:** Fixed selected text, now behind the style's selection color as on the web instead of the system's
  gray, in TextField, TextArea, NumberField, ScrubField, InlineInput, TagInput, Autocomplete, Select, MultiSelect,
  PromptInput, CommandPalette and WebPreview
- **Styles:** Fixed corners set with a `calc()` that divides, so PromptInput, FloatingBar, MultiSegmented and the
  slider's marks get their style's corners
- **MediaCard:** Fixed cobalt's picked card, whose glow tinted the whole picture instead of lighting its edge
- **Select:** Fixed the focused field, which showed no edge, ring or fill of its own
- **Fields:** Fixed the focused edge of cobalt's fields, which came out darker than on the web
- **Design Lab:** Fixed the columns, now as wide as on the web, with room for the page's scrollbar at the right
- **Select:** Fixed a fitted field, which didn't fill the room it was given and kept its icon 14 wide whatever its
  look said
- **Design Lab:** Fixed the pickers above each column, now as wide as on the web
