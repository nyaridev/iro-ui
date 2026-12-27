//! The components, one file each, named as on the web.

pub mod accordion;
pub mod app_sidebar;
pub mod autocomplete;
pub mod avatar;
pub mod avatar_group;
pub mod badge;
pub mod banner;
pub mod breadcrumbs;
pub mod button;
pub mod button_group;
pub mod calendar;
pub(crate) mod calendar_grid;
pub mod carousel;
pub mod checkbox;
pub mod chip;
pub mod collapsible;
pub mod color_picker;
pub mod command_palette;
pub mod context_menu;
pub mod copy_button;
pub mod count_bubble;
pub mod counter;
pub mod date_picker;
pub mod dialog;
pub mod divider;
pub mod drawer;
pub mod drop_zone;
pub mod empty_state;
pub mod field;
pub(crate) mod field_ring;
pub mod glyph;
pub mod hover_card;
pub mod icon_button;
pub mod icon_well;
pub mod inherit_field;
pub mod inline_input;
pub mod kbd;
pub mod menu;
pub mod menubar;
pub mod meter;
pub mod multi_segmented;
pub mod multi_select;
pub mod native_select;
pub mod navigation_menu;
pub mod notice;
pub mod number_field;
pub mod otp_field;
pub mod panel;
pub mod popover;
pub(crate) mod popup_rows;
pub mod progress_bar;
pub mod progress_ring;
pub mod property_list;
pub mod radio_group;
pub mod range_calendar;
pub mod resize_grip;
pub mod scroll_area;
pub mod scrub_field;
pub mod section_title;
pub mod segmented;
pub mod select;
pub mod sheet;
pub mod single_select;
pub mod skeleton;
pub mod slider;
pub mod spinner;
pub mod splitter;
pub mod star_rating;
pub mod stat;
pub mod status_dot;
pub mod stepper;
pub mod switch;
pub mod tabs;
pub mod tag_input;
pub mod text_area;
pub mod text_field;
pub mod time_field;
pub(crate) mod time_list;
pub mod tooltip;
pub mod window_drop;

// The components below were brought over in groups.
// charts
pub mod bar_chart;
pub mod chart;
pub mod curve_chart;
pub mod donut_chart;
pub mod line_chart;
pub mod run_bar;
pub mod share_bar;
pub mod sparkline;
pub mod stat_strip;
pub mod usage_meter;
// chat
pub mod attachment;
pub mod branch_picker;
pub mod citation;
pub mod conversation;
pub mod marker;
pub mod message;
pub mod prompt_input;
pub mod prose;
pub mod sources;
pub mod suggestions;
// agent
pub mod code_block;
pub mod confirmation;
pub mod package_info;
pub mod plan;
pub mod questionnaire;
pub mod queue;
pub mod reasoning;
pub mod shimmer;
pub mod snippet;
pub mod tool_call;
// developer
pub mod commit;
pub mod environment_variables;
pub mod file_tree;
pub mod schema_view;
pub mod stack_trace;
pub mod terminal;
pub mod test_results;
pub mod web_preview;
// content
pub mod data_table;
pub mod floating_bar;
pub mod list_item;
pub mod pagination;
pub mod picker_field;
pub mod syntax_editor;
pub mod syntax_text;
pub mod timeline;
// media
pub mod fallback_face;
pub mod image;
pub mod image_carousel;
pub mod image_compare;
pub mod image_strip;
pub mod media_card;
pub mod placeholder_art;
// editing
pub mod crop_box;
pub mod image_framer;
pub mod mask_painter;
pub mod speech_input;
// playback
pub mod audio_player;
pub mod lightbox;
pub mod transcription;

// charts: exports
pub use bar_chart::BarChart;
pub use chart::{AxisTicks, ChartAxis, ChartPart, ChartSeries, Format, compact, format_plain, percent};
pub use curve_chart::{CurveChart, format_significant};
pub use donut_chart::DonutChart;
pub use line_chart::LineChart;
pub use run_bar::RunBar;
pub use share_bar::{ShareBar, ShareBarSize};
pub use sparkline::Sparkline;
pub use stat_strip::{StatStrip, StatStripItem};
pub use usage_meter::UsageMeter;

// chat: exports
pub use attachment::{Attachment, AttachmentStatus, format_bytes};
pub use branch_picker::BranchPicker;
pub use citation::Citation;
pub use conversation::Conversation;
pub use marker::Marker;
pub use message::{Message, MessageContent, MessageFrom};
pub use prompt_input::{PromptInput, PromptSend};
pub use prose::{Block, Item, Prose, ProseSize, Words};
pub use sources::{ChatSource, Sources, sources_label};
pub use suggestions::{SuggestionItem, Suggestions};

// agent: exports
pub use code_block::{CodeBlock, lines_of};
pub use confirmation::{Confirmation, ConfirmationState};
pub use package_info::PackageInfo;
pub use plan::{Plan, PlanStep, StepStatus};
pub use questionnaire::{Answers, Question, QuestionOption, Questionnaire};
pub use queue::{Queue, QueueItem};
pub use reasoning::Reasoning;
pub use shimmer::Shimmer;
pub use snippet::Snippet;
pub use tool_call::{ToolCall, ToolStatus};

// developer: exports
pub use commit::{Commit, CommitFile, FileStatus};
pub use environment_variables::{EnvVariable, EnvVarsState, EnvironmentVariables};
pub use field_ring::focus_box;
pub use file_tree::{FileNode, FileTree};
pub use schema_view::{SchemaField, SchemaView};
pub use stack_trace::{StackFrame, StackTrace, parse_stack};
pub use terminal::{LineKind, Terminal, TerminalLine};
pub use test_results::{TestCase, TestResults, TestStatus, TestSuite};
pub use web_preview::{WebPreview, WebPreviewState};

// content: exports
pub use data_table::{
    ColumnAlign, DataTable, DataTableColumn, DataTableSort, ShownRow, SortDirection, SortValue, next_sort, shown_rows,
    sort_rows,
};
pub use floating_bar::FloatingBar;
pub use list_item::ListItem;
pub use pagination::{PageItem, Pagination, page_list};
pub use picker_field::PickerField;
pub use syntax_editor::SyntaxEditor;
pub use syntax_text::SyntaxText;
pub use timeline::{Timeline, TimelineItem, TimelineTone};

// media: exports
pub use fallback_face::FallbackFace;
pub use image::{Image, ImageFit};
pub use image_carousel::{ImageCarousel, ImageCarouselImage, ImageCarouselState};
pub use image_compare::{
    ImageCompare, ImageCompareDialog, ImageCompareDialogState, ImageCompareMode, ImageCompareSide, ImageCompareState,
};
pub use image_strip::{ImageStrip, ImageStripState};
pub use media_card::{MediaCard, MediaCardMark, MediaCardTone};
pub use placeholder_art::PlaceholderArt;

// editing: exports
pub use crop_box::{CropBox, CropBoxState, CropRect, MinCrop};
pub use image_framer::{FrameResize, ImageFrame, ImageFramer, ImageFramerState};
pub use mask_painter::{MASK_COLORS, MaskDisplay, MaskPainter, MaskPainterState, MaskTool};
pub use speech_input::SpeechInput;

// playback: exports
pub use audio_player::{AudioPlayer, AudioState};
pub use lightbox::{Lightbox, LightboxImage, LightboxState};
pub use transcription::{TranscriptSegment, Transcription};

pub use autocomplete::{Autocomplete, AutocompleteState};
pub mod toaster;
pub mod toolbar;
pub mod tour;

pub use app_sidebar::{AppSidebar, AppSidebarItem, AppSidebarSection};
pub use breadcrumbs::{BreadcrumbItem, Breadcrumbs};
pub use button::{Button, Size, Tone, Variant};
pub use button_group::ButtonGroup;
pub use calendar::Calendar;
pub use checkbox::Checkbox;
pub use color_picker::{ColorPicker, ColorState};
pub use command_palette::{CommandPalette, PaletteItem, PaletteState};
pub use context_menu::ContextMenu;
pub use copy_button::{CopyButton, CopyState};
pub use date_picker::DatePicker;
pub use dialog::{AlertDialog, Dialog, DialogSize};
pub use drawer::{Drawer, DrawerState};
pub use drop_zone::{DropState, DropZone};
pub use glyph::{Drawing, Glyph};
pub mod tree_row;
pub mod trend;
pub mod veil;

pub use accordion::{Accordion, AccordionItem};
pub use avatar::{Avatar, AvatarColor};
pub use avatar_group::AvatarGroup;
pub use badge::{Badge, BadgeTone};
pub use banner::{Banner, BannerTone};
pub use carousel::{Carousel, CarouselState};
pub use chip::{Chip, ChipSize};
pub use collapsible::{Collapsible, CollapsibleTone};
pub use count_bubble::CountBubble;
pub use counter::Counter;
pub use divider::Divider;
pub use empty_state::EmptyState;
pub use field::{Field, FieldLayout};
pub use hover_card::{HoverCard, HoverCardState};
pub use icon_button::{IconButton, IconSize, IconVariant};
pub use icon_well::IconWell;
pub use inherit_field::InheritField;
pub use inline_input::InlineInput;
pub use kbd::Kbd;
pub use menu::{Menu, MenuAction, MenuEntry};
pub use menubar::{Menubar, MenubarMenu};
pub use meter::Meter;
pub use multi_segmented::MultiSegmented;
pub use multi_select::MultiSelect;
pub use native_select::NativeSelect;
pub use navigation_menu::{NavigationItem, NavigationLink, NavigationMenu, NavigationMenuState};
pub use notice::{Notice, NoticeTone};
pub use number_field::NumberField;
pub use otp_field::{OtpField, OtpState};
pub use panel::Panel;
pub use popover::Popover;
pub use progress_bar::{ProgressBar, ProgressTone};
pub use progress_ring::ProgressRing;
pub use property_list::{Property, PropertyList};
pub use radio_group::{Orientation, RadioGroup, RadioOption};
pub use range_calendar::RangeCalendar;
pub use resize_grip::{Resize, ResizeAxis, ResizeGrip, ResizeSide, resize_handle};
pub use scroll_area::{ScrollArea, ScrollDirection};
pub use scrub_field::{ScrubField, ScrubState};
pub use section_title::SectionTitle;
pub use segmented::{Segmented, SegmentedOption, SegmentedSize};
pub use select::{Select, SelectOption};
pub use sheet::{Sheet, SheetSide};
pub use single_select::SingleSelect;
pub use skeleton::Skeleton;
pub use slider::{Slider, SliderSize};
pub use spinner::Spinner;
pub use splitter::{ShareChange, ShareLimits, Splitter, clamp_share};
pub use star_rating::StarRating;
pub use stat::Stat;
pub use status_dot::{DotTone, Pulse, StatusDot};
pub use stepper::{Stepper, StepperOrientation, StepperStep};
pub use switch::{Switch, SwitchSize};
pub use tabs::{Tab, Tabs, TabsVariant};
pub use tag_input::TagInput;
pub use text_area::TextArea;
pub use text_field::TextField;
pub use time_field::TimeField;
pub use toaster::{ShownToast, Toast, ToastTone, Toaster, Toasts};
pub use toolbar::{Toolbar, ToolbarButton, ToolbarItem};
pub use tooltip::{help_look, tooltip};
pub use tour::{Tour, TourPlacement, TourState, TourStep};
pub use tree_row::TreeRow;
pub use trend::{Trend, TrendGood, signed_percent};
pub use veil::Veil;
pub use window_drop::{WindowDrop, WindowDropState};

use std::rc::Rc;

use rune::{El, Icon, icon};

use crate::paint::{Looks, ink};
use iro_style::{Computed, Node};

/// What the app puts inside an overlay's part, drawn in that part's look.
pub(crate) type Part<'a> = Box<dyn FnOnce(&Rc<Computed>) -> El + 'a>;

/// How the app's handlers reach a component's pieces once they're made: the pieces in, the wired pieces out.
pub(crate) type Wire<'a, A, B> = Box<dyn FnOnce(A, B) -> (A, B) + 'a>;

/// An icon a component draws, as the web's `<Icon>`: a 24-unit drawing in its part's color, stroked at the
/// style's weight (`--iro-icon-stroke`). Sized by its CSS width, else `fallback`; the shared glyphs (`iro-glyph`)
/// are 1em, as on the web.
pub(crate) fn glyph(parent: &Looks, names: &[&'static str], i: &'static Icon, fallback: f32) -> El {
    glyph_of(parent, Node::new(names), i, fallback)
}

/// [`glyph`] for an svg node with attributes of its own (a `data-variant`).
pub(crate) fn glyph_of(parent: &Looks, node: Node, i: &'static Icon, fallback: f32) -> El {
    let shared = node.names.contains(&"iro-glyph");
    let svg = parent.part(node);
    let em = if shared { svg.rest.font_size() } else { fallback };
    // On an eighth of a point: an `em` share such as 12.1 left a wrapping row a hair too narrow for what it holds,
    // so its last item wrapped.
    let size = (svg.rest.length("width", 0.0).unwrap_or(em) * 8.0).round() / 8.0;
    let line = svg.rest.child(Node::new(&["g", "iro-icon-line"]));
    let stroke = line.number("stroke-width").unwrap_or(iro_style::icon::STROKE);
    // The style shows the drawing its tokens pick (`--iro-icon-solid`), as the web's two groups do.
    let solid = svg.rest.child(Node::new(&["g", "iro-icon-solid"]));
    let i = match solid.is("display", "none") {
        false => crate::icons::solid::of(i.name).unwrap_or(i),
        true => i,
    };
    let mut e = icon(i, size)
        .color(ink(&svg.rest, "color"))
        .icon_stroke_scale(stroke / iro_style::icon::STROKE);
    if let Some(o) = svg.rest.number("opacity").filter(|o| *o < 1.0) {
        e = e.opacity(o);
    }
    let (rest, hover, press) = (
        ink(&svg.rest, "color"),
        ink(&svg.hover, "color"),
        ink(&svg.active, "color"),
    );
    if hover != rest {
        e = e.group_color(hover);
    }
    if press != hover {
        e = e.press_color(press);
    }
    e
}
