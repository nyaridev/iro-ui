// Where each component page and each template sits in the Lab's sidebar, and the shape of the sidebar's sections. One
// missing here shows under "Other" until it's added.

// ── Constants ─────────────────────────────
const OTHER = "Other";

export const GROUPS: Record<string, string[]> = {
  Inputs: [
    "Autocomplete",
    "Button",
    "ButtonGroup",
    "Checkbox",
    "ColorPicker",
    "CopyButton",
    "DropZone",
    "Field",
    "IconButton",
    "InheritField",
    "InlineInput",
    "MultiSegmented",
    "MultiSelect",
    "NativeSelect",
    "NumberField",
    "OtpField",
    "PickerField",
    "RadioGroup",
    "ScrubField",
    "Segmented",
    "Select",
    "SingleSelect",
    "Slider",
    "Switch",
    "SyntaxEditor",
    "TagInput",
    "TextArea",
    "TextField",
    "WindowDrop",
  ],
  Dates: ["Calendar", "DatePicker", "RangeCalendar", "TimeField"],
  Display: [
    "Avatar",
    "AvatarGroup",
    "Badge",
    "Banner",
    "Chip",
    "CountBubble",
    "Counter",
    "EmptyState",
    "IconWell",
    "Kbd",
    "Meter",
    "Notice",
    "ProgressBar",
    "ProgressRing",
    "PropertyList",
    "RunBar",
    "Skeleton",
    "Spinner",
    "StarRating",
    "Stat",
    "StatStrip",
    "StatusDot",
    "SyntaxText",
    "Trend",
    "Veil",
  ],
  Charts: ["BarChart", "CurveChart", "DonutChart", "LineChart", "ShareBar", "Sparkline"],
  Data: ["DataTable", "Pagination"],
  Content: ["CodeBlock", "ListItem", "Prose", "Timeline"],
  Chat: [
    "Attachment",
    "BranchPicker",
    "Citation",
    "Confirmation",
    "Conversation",
    "Marker",
    "Message",
    "Plan",
    "PromptInput",
    "Questionnaire",
    "Queue",
    "Reasoning",
    "Shimmer",
    "Sources",
    "Suggestions",
    "ToolCall",
    "UsageMeter",
  ],
  Developer: [
    "Commit",
    "EnvironmentVariables",
    "FileTree",
    "PackageInfo",
    "SchemaView",
    "Snippet",
    "StackTrace",
    "Terminal",
    "TestResults",
    "WebPreview",
  ],
  Media: [
    "AudioPlayer",
    "CropBox",
    "FallbackFace",
    "Image",
    "ImageCarousel",
    "ImageCompare",
    "ImageFramer",
    "ImageStrip",
    "Lightbox",
    "MaskPainter",
    "MediaCard",
    "PlaceholderArt",
    "SpeechInput",
    "Transcription",
  ],
  Navigation: ["AppSidebar", "Breadcrumbs", "Menubar", "NavigationMenu", "Stepper", "Toolbar"],
  Overlays: [
    "AlertDialog",
    "CommandPalette",
    "ContextMenu",
    "Dialog",
    "Drawer",
    "HoverCard",
    "Menu",
    "Popover",
    "Sheet",
    "Toaster",
    "Tooltip",
    "Tour",
  ],
  Layout: [
    "Accordion",
    "Carousel",
    "Collapsible",
    "Divider",
    "FloatingBar",
    "Panel",
    "ResizeGrip",
    "ScrollArea",
    "SectionTitle",
    "Splitter",
    "Tabs",
    "TreeRow",
  ],
};

/** The templates by what the screen is for, by folder name. */
export const TEMPLATE_GROUPS: Record<string, string[]> = {
  Dashboards: ["analytics", "budget", "dashboard", "deploys", "home-control", "logs", "training"],
  Workspace: ["calendar", "chat", "contacts", "files", "inbox", "issues", "notes"],
  Media: ["batch", "gallery", "music", "photo-edit", "recordings", "video-review"],
  Commerce: ["bookings", "checkout", "order-tracking", "orders", "product-page", "shop"],
  Site: ["changelog", "docs", "landing-page", "pricing", "status-page"],
  Account: ["onboarding", "settings", "sign-in"],
};

// ── Types ─────────────────────────────────
/** One page in the sidebar: `id` goes in the URL, `label` is what the row says. */
export interface NavItem {
  id: string;
  label: string;
}

/** A heading in the sidebar and the pages under it. */
export interface NavSection {
  name: string;
  items: NavItem[];
}

// ── Public API ────────────────────────────
/** A section whose pages are named by their ids. */
export const section = (name: string, ids: string[]): NavSection => ({
  name,
  items: ids.map((id) => ({ id, label: id })),
});

/** Pages by sidebar group, each group sorted by label; pages no group lists go under "Other". */
export function sectionsOf(groups: Record<string, string[]>, pages: NavItem[]): NavSection[] {
  const listed = new Set(Object.values(groups).flat());
  const sorted = [...pages].sort((a, b) => a.label.localeCompare(b.label));
  const sections = Object.entries(groups).map(([name, ids]) => ({
    name,
    items: sorted.filter(({ id }) => ids.includes(id)),
  }));
  const other = { name: OTHER, items: sorted.filter(({ id }) => !listed.has(id)) };
  return [...sections, other].filter(({ items }) => items.length > 0);
}
