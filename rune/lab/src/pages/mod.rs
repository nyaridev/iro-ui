//! The component pages, one file each, showing what the web Lab's page for that component shows; and the Lab's
//! own helpers (`lab/kit.css`): rows, stacks, hints and headings.

pub mod app_sidebar;
pub mod breadcrumbs;
pub mod button;
pub mod checkbox;
pub mod choosers;
pub mod command_palette;
pub mod context_menu;
pub mod dialog;
pub mod display;
pub mod drawer;
pub mod field;
pub mod floating;
pub mod hover_card;
pub mod icon_button;
pub mod inputs;
pub mod menu;
pub mod menubar;
pub mod navigation_menu;
pub mod popover;
pub mod radio_group;
pub mod segmented;
pub mod select;
pub mod sheet;
pub mod slider;
pub mod stepper;
pub mod switch;
pub mod text_area;
pub mod text_field;
pub mod toaster;
pub mod toolbar;
pub mod tour;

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
