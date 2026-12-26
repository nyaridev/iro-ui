//! The component pages, one file each, showing what the web Lab's page for that component shows; and the Lab's
//! own helpers (`lab/kit.css`): rows, stacks, hints and headings.

pub mod accordion;
pub mod app_sidebar;
pub mod autocomplete;
pub mod avatar;
pub mod avatar_group;
pub mod badge;
pub mod banner;
pub mod base;
pub mod breadcrumbs;
pub mod button;
pub mod button_group;
pub mod calendar;
pub mod carousel;
pub mod checkbox;
pub mod chip;
pub mod choosers;
pub mod collapsible;
pub mod color_picker;
pub mod command_palette;
pub mod context_menu;
pub mod copy_button;
pub mod count_bubble;
pub mod counter;
pub mod date_picker;
pub mod dialog;
pub mod display;
pub mod divider;
pub mod drawer;
pub mod drop_zone;
pub mod empty_state;
pub mod field;
pub mod floating;
pub mod foundations;
pub mod hover_card;
pub mod icon_button;
pub mod icon_well;
pub mod icons;
pub mod inherit_field;
pub mod inline_input;
pub mod inputs;
pub mod kbd;
pub mod menu;
pub mod menubar;
pub mod meter;
pub mod motion;
pub mod multi_segmented;
pub mod multi_select;
pub mod native_select;
pub mod navigation_menu;
pub mod notice;
pub mod number_field;
pub mod otp_field;
pub mod panel;
pub mod popover;
pub mod progress_bar;
pub mod progress_ring;
pub mod property_list;
pub mod radio_group;
pub mod resize_grip;
pub mod scroll_area;
pub mod scrub_field;
pub mod section_title;
pub mod segmented;
pub mod select;
pub mod shaders;
pub mod sheet;
pub mod single_select;
pub mod skeleton;
pub mod slider;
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
pub mod toaster;
pub mod tokens;
pub mod toolbar;
pub mod tour;
pub mod tree_row;
pub mod trend;
pub mod veil;
pub mod window_drop;

// The pages below were brought over in groups, each with its state module first.
pub mod agent;
pub mod attachment;
pub mod audio_player;
pub mod bar_chart;
pub mod branch_picker;
pub mod charts;
pub mod chat;
pub mod citation;
pub mod code_block;
pub mod commit;
pub mod confirmation;
pub mod content;
pub mod conversation;
pub mod crop_box;
pub mod curve_chart;
pub mod data_table;
pub mod developer;
pub mod donut_chart;
pub mod editing;
pub mod environment_variables;
pub mod fallback_face;
pub mod file_tree;
pub mod floating_bar;
pub mod image;
pub mod image_carousel;
pub mod image_compare;
pub mod image_framer;
pub mod image_strip;
pub mod lightbox;
pub mod line_chart;
pub mod list_item;
pub mod marker;
pub mod mask_painter;
pub mod media;
pub mod media_card;
pub mod message;
pub mod package_info;
pub mod pagination;
pub mod picker_field;
pub mod placeholder_art;
pub mod plan;
pub mod playback;
pub mod prompt_input;
pub mod prose;
pub mod questionnaire;
pub mod queue;
pub mod reasoning;
pub mod run_bar;
pub mod schema_view;
pub mod share_bar;
pub mod shimmer;
pub mod snippet;
pub mod sources;
pub mod sparkline;
pub mod speech_input;
pub mod spinner;
pub mod stack_trace;
pub mod stat_strip;
pub mod suggestions;
pub mod syntax_editor;
pub mod syntax_text;
pub mod terminal;
pub mod test_results;
pub mod timeline;
pub mod tool_call;
pub mod tooltip;
pub mod transcription;
pub mod usage_meter;
pub mod web_preview;
use iro_ui::paint;
use iro_ui::rune::{El, TextStyle, col, row, text};
use iro_ui::style::Look;

use crate::{Lab, Page};

/// The open page in a column's look.
pub fn page(s: &Lab, column: usize, look: &Look, width: f32, layer: &mut Vec<El>) -> El {
    match s.page {
        Page::Button => button::page(s, column, look),
        Page::IconButton => icon_button::page(s, column, look),
        Page::Switch => switch::page(s, column, look),
        Page::Checkbox => checkbox::page(s, column, look),
        Page::RadioGroup => radio_group::page(s, column, look),
        Page::Segmented => segmented::page(s, column, look),
        Page::Slider => slider::page(s, column, look),
        Page::TextField => text_field::page(s, column, look),
        Page::TextArea => text_area::page(s, column, look),
        Page::Field => field::page(s, column, look),
        Page::Select => select::page(s, column, look, layer),
        Page::Menu => menu::page(s, column, look, layer),
        Page::Popover => popover::page(s, column, look, layer),
        Page::Dialog => dialog::dialog_page(s, column, look, layer),
        Page::AlertDialog => dialog::alert_page(s, column, look, layer),
        Page::SingleSelect => single_select::page(s, column, look, layer),
        Page::MultiSelect => multi_select::page(s, column, look, layer),
        Page::NativeSelect => native_select::page(s, column, look, layer),
        Page::TagInput => tag_input::page(s, column, look),
        Page::Autocomplete => autocomplete::page(s, column, look, layer),
        Page::Calendar => calendar::page(s, column, look),
        Page::RangeCalendar => calendar::range_page(s, column, look),
        Page::DatePicker => date_picker::page(s, column, look, layer),
        Page::TimeField => time_field::page(s, column, look, layer),
        // Inputs
        Page::NumberField => number_field::page(s, column, look),
        Page::ScrubField => scrub_field::page(s, column, look),
        Page::InheritField => inherit_field::page(s, column, look),
        Page::ButtonGroup => button_group::page(s, column, look, layer),
        Page::CopyButton => copy_button::page(s, column, look),
        Page::MultiSegmented => multi_segmented::page(s, column, look),
        Page::InlineInput => inline_input::page(s, column, look),
        Page::OtpField => otp_field::page(s, column, look),
        Page::DropZone => drop_zone::page(s, column, look),
        Page::WindowDrop => window_drop::page(s, column, look, layer),
        Page::ColorPicker => color_picker::page(s, column, look, layer),
        Page::ContextMenu => context_menu::page(s, column, look, layer),
        Page::HoverCard => hover_card::page(s, column, look, layer),
        Page::Sheet => sheet::page(s, column, look, layer),
        Page::Drawer => drawer::page(s, column, look, layer),
        Page::Toaster => toaster::page(s, column, look, layer),
        Page::CommandPalette => command_palette::page(s, column, look, layer),
        Page::Tour => tour::page(s, column, look, layer),
        Page::Breadcrumbs => breadcrumbs::page(s, column, look, layer),
        Page::Stepper => stepper::page(s, column, look, layer),
        Page::Toolbar => toolbar::page(s, column, look, layer),
        Page::Menubar => menubar::page(s, column, look, layer),
        Page::NavigationMenu => navigation_menu::page(s, column, look, layer),
        Page::AppSidebar => app_sidebar::page(s, column, look, layer),
        Page::Kbd => kbd::page(look),
        Page::Badge => badge::page(look),
        Page::Chip => chip::page(s, column, look),
        Page::Divider => divider::page(look),
        Page::Tabs => tabs::page(s, column, look, layer),
        Page::Notice => notice::page(look),
        Page::EmptyState => empty_state::page(look),
        Page::SectionTitle => section_title::page(look),
        Page::Panel => panel::page(look),
        Page::StatusDot => status_dot::page(look),
        Page::CountBubble => count_bubble::page(s, look),
        Page::Counter => counter::page(s, look),
        Page::ProgressBar => progress_bar::page(s, column, look),
        Page::ProgressRing => progress_ring::page(look),
        Page::Meter => meter::page(look),
        Page::Skeleton => skeleton::page(look),
        Page::Avatar => avatar::page(look),
        Page::AvatarGroup => avatar_group::page(look),
        Page::Accordion => accordion::page(s, column, look),
        Page::Collapsible => collapsible::page(s, column, look),
        Page::ScrollArea => scroll_area::page(column, look),
        Page::Splitter => splitter::page(s, column, look),
        Page::ResizeGrip => resize_grip::page(s, column, look),
        Page::TreeRow => tree_row::page(s, column, look),
        Page::Stat => stat::page(look),
        Page::Trend => trend::page(look),
        Page::Banner => banner::page(s, look),
        Page::StarRating => star_rating::page(s, column, look),
        Page::IconWell => icon_well::page(look),
        Page::PropertyList => property_list::page(column, look),
        Page::Veil => veil::page(s, look),
        Page::Carousel => carousel::page(s, column, look),

        Page::BarChart => bar_chart::page(s, column, look, layer),
        Page::CurveChart => curve_chart::page(s, column, look, layer),
        Page::DonutChart => donut_chart::page(s, column, look, layer),
        Page::LineChart => line_chart::page(s, column, look, layer),
        Page::ShareBar => share_bar::page(s, column, look, layer),
        Page::Sparkline => sparkline::page(s, column, look, layer),
        Page::UsageMeter => usage_meter::page(s, column, look, layer),
        Page::StatStrip => stat_strip::page(s, column, look, layer),
        Page::RunBar => run_bar::page(s, column, look, layer),
        Page::Prose => prose::page(s, column, look, layer),
        Page::Citation => citation::page(s, column, look, layer),
        Page::Sources => sources::page(s, column, look, layer),
        Page::Message => message::page(s, column, look, layer),
        Page::Attachment => attachment::page(s, column, look, layer),
        Page::BranchPicker => branch_picker::page(s, column, look, layer),
        Page::Conversation => conversation::page(s, column, look, layer),
        Page::PromptInput => prompt_input::page(s, column, look, layer),
        Page::Suggestions => suggestions::page(s, column, look, layer),
        Page::Marker => marker::page(s, column, look, layer),
        Page::CodeBlock => code_block::page(s, column, look, layer),
        Page::Confirmation => confirmation::page(s, column, look, layer),
        Page::ToolCall => tool_call::page(s, column, look, layer),
        Page::Shimmer => shimmer::page(s, column, look, layer),
        Page::Reasoning => reasoning::page(s, column, look, layer),
        Page::Plan => plan::page(s, column, look, layer),
        Page::Queue => queue::page(s, column, look, layer),
        Page::Questionnaire => questionnaire::page(s, column, look, layer),
        Page::Snippet => snippet::page(s, column, look, layer),
        Page::PackageInfo => package_info::page(s, column, look, layer),
        Page::Commit => commit::page(s, column, look, layer),
        Page::EnvironmentVariables => environment_variables::page(s, column, look, layer),
        Page::FileTree => file_tree::page(s, column, look, layer),
        Page::SchemaView => schema_view::page(s, column, look, layer),
        Page::StackTrace => stack_trace::page(s, column, look, layer),
        Page::Terminal => terminal::page(s, column, look, layer),
        Page::TestResults => test_results::page(s, column, look, layer),
        Page::WebPreview => web_preview::page(s, column, look, layer),
        Page::DataTable => data_table::page(s, column, look, layer),
        Page::Pagination => pagination::page(s, column, look, layer),
        Page::ListItem => list_item::page(s, column, look, layer),
        Page::Timeline => timeline::page(s, column, look, layer),
        Page::PickerField => picker_field::page(s, column, look, layer),
        Page::SyntaxText => syntax_text::page(s, column, look, layer),
        Page::SyntaxEditor => syntax_editor::page(s, column, look, layer),
        Page::FloatingBar => floating_bar::page(s, column, look, layer),
        Page::Spinner => spinner::page(s, column, look, layer),
        Page::Tooltip => tooltip::page(s, column, look, layer),
        Page::Image => image::page(s, column, look, layer),
        Page::ImageStrip => image_strip::page(s, column, look, layer),
        Page::PlaceholderArt => placeholder_art::page(s, column, look, layer),
        Page::ImageCarousel => image_carousel::page(s, column, look, layer),
        Page::ImageCompare => image_compare::page(s, column, look, layer),
        Page::FallbackFace => fallback_face::page(s, column, look, layer),
        Page::MediaCard => media_card::page(s, column, look, layer),
        Page::CropBox => crop_box::page(s, column, look, layer),
        Page::ImageFramer => image_framer::page(s, column, look, layer),
        Page::MaskPainter => mask_painter::page(s, column, look, layer),
        Page::SpeechInput => speech_input::page(s, column, look, layer),
        Page::AudioPlayer => audio_player::page(s, column, look, layer),
        Page::Transcription => transcription::page(s, column, look, layer),
        Page::Lightbox => lightbox::page(s, column, look, layer), // Foundations
        Page::Tokens => tokens::page(s, column, look),
        Page::Base => base::page(s, column, look),
        Page::Motion => motion::page(s, column, look),
        Page::Icons => icons::page(s, column, look, layer),
        Page::Backdrop(b) => shaders::backdrop(s, column, look, b),
        Page::Screentone => shaders::screen(s, column, look),
        Page::Frost => shaders::frost(s, column, look),
        Page::FlutedGlass => shaders::fluted(s, column, look),
        Page::Window(effect) => shaders::window(s, column, look, width, effect),
        Page::Feedback(f) => shaders::feedback(s, column, look, width, f),
    }
}

/// `lab-row`: wrapping, 12 apart, centered.
pub fn lab_row(children: impl IntoIterator<Item = El>) -> El {
    row().flex_wrap().gap(12.0).items_center().children(children)
}

/// `lab-stack`: a column 12 apart, at the start.
pub fn lab_stack(children: impl IntoIterator<Item = El>) -> El {
    col().gap(12.0).items_start().children(children)
}

fn token(look: &Look, name: &str, fallback: f32) -> f32 {
    look.root().length(name, 0.0).unwrap_or(fallback)
}

/// The page's font at `size`. The web's line height is a ratio, so smaller text has shorter lines.
fn sized(look: &Look, size: f32) -> TextStyle {
    let mut style = paint::font(look.root());
    if style.size > 0.0 {
        style.line_height *= size / style.size;
    }
    style.size = size;
    style
}

/// `lab-hint`: small muted text.
pub fn hint(look: &Look, words: &str) -> El {
    let style = sized(look, token(look, "--iro-text-2xs", 11.0));
    text(words.to_string())
        .font(style)
        .color(paint::ink(look.root(), "--iro-fg-3"))
}

/// A section's `h3` (`kit.css`): small muted capitals, 24 above and 8 below.
pub fn section(look: &Look, words: &str) -> El {
    let mut style = sized(look, token(look, "--iro-text-xs", 12.0));
    style.weight = 700.0;
    style.tracking = style.size * 0.08;
    text(words.to_uppercase())
        .font(style)
        .color(paint::ink(look.root(), "--iro-fg-3"))
        .mt(24.0)
        .mb(8.0)
}

/// A page that opens with a block keeping 8 or more above it (an `h3`'s 24, a hint's 1em): on the web that margin
/// and the title's 8 below collapse into the larger, where here the stage keeps 8 after the title and the block its
/// own margin, so the page reaches back over the 8.
pub fn opens_with_margin(page: El) -> El {
    page.mt(-8.0)
}

/// A page's `h2`, in the size and line height `.lab-page h2` gives it (`kit.css`). Read from its tokens: the
/// cascade can't read the rule's `:not([class*="iro-"], .iro-prose *)`, so it doesn't take the rule.
pub fn heading(look: &Look, words: &str) -> El {
    let mut style = paint::font(look.root());
    style.size = token(look, "--iro-text-2xl", 26.0);
    let leading = look
        .root()
        .get("--iro-leading-tight")
        .and_then(|v| v.trim().parse::<f32>().ok());
    style.line_height = style.size * leading.unwrap_or(1.2);
    // The browser draws an `h2` bold.
    style.weight = 700.0;
    text(words.to_string())
        .font(style)
        .color(paint::ink(look.root(), "--iro-fg"))
}
