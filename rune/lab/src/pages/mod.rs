//! The component pages, one file each, showing what the web Lab's page for that component shows; and the Lab's
//! own helpers (`lab/kit.css`): rows, stacks, hints and headings.

pub mod accordion;
pub mod avatar;
pub mod avatar_group;
pub mod badge;
pub mod banner;
pub mod button;
pub mod carousel;
pub mod checkbox;
pub mod chip;
pub mod choosers;
pub mod collapsible;
pub mod count_bubble;
pub mod counter;
pub mod dialog;
pub mod display;
pub mod divider;
pub mod empty_state;
pub mod field;
pub mod floating;
pub mod icon_button;
pub mod icon_well;
pub mod inputs;
pub mod kbd;
pub mod menu;
pub mod meter;
pub mod notice;
pub mod panel;
pub mod popover;
pub mod progress_bar;
pub mod progress_ring;
pub mod property_list;
pub mod radio_group;
pub mod resize_grip;
pub mod scroll_area;
pub mod section_title;
pub mod segmented;
pub mod select;
pub mod skeleton;
pub mod slider;
pub mod splitter;
pub mod star_rating;
pub mod stat;
pub mod status_dot;
pub mod switch;
pub mod tabs;
pub mod text_area;
pub mod text_field;
pub mod tree_row;
pub mod trend;
pub mod veil;

use iro_ui::paint;
use iro_ui::rune::{El, TextStyle, col, row, text};
use iro_ui::style::Look;

use crate::{Lab, Page};

/// The open page in a column's look.
pub fn page(s: &Lab, column: usize, look: &Look, layer: &mut Vec<El>) -> El {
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

/// `lab-hint`: small muted text.
pub fn hint(look: &Look, words: &str) -> El {
    let style = TextStyle::new(token(look, "--iro-text-2xs", 11.0), 400.0);
    text(words.to_string())
        .font(style)
        .color(paint::ink(look.root(), "--iro-fg-3"))
}

/// A page's `h2`, in the display font.
pub fn heading(look: &Look, words: &str) -> El {
    let mut style = paint::font(look.root());
    style.size = token(look, "--iro-text-2xl", 26.0);
    // The browser draws an `h2` bold.
    style.weight = 700.0;
    style.line_height = 0.0;
    text(words.to_string())
        .font(style)
        .color(paint::ink(look.root(), "--iro-fg"))
}
