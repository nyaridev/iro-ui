//! The components, one file each, named as on the web.

pub mod autocomplete;
pub mod button;
pub mod calendar;
pub(crate) mod calendar_grid;
pub mod checkbox;
pub mod date_picker;
pub mod dialog;
pub mod field;
pub(crate) mod field_ring;
pub mod icon_button;
pub mod menu;
pub mod multi_select;
pub mod native_select;
pub mod popover;
pub(crate) mod popup_rows;
pub mod radio_group;
pub mod range_calendar;
pub mod segmented;
pub mod select;
pub mod single_select;
pub mod slider;
pub mod spinner;
pub mod switch;
pub mod tag_input;
pub mod text_area;
pub mod text_field;
pub mod time_field;
pub(crate) mod time_list;
pub mod tooltip;

pub use autocomplete::{Autocomplete, AutocompleteState};
pub use button::{Button, Size, Tone, Variant};
pub use calendar::Calendar;
pub use checkbox::Checkbox;
pub use date_picker::DatePicker;
pub use dialog::{AlertDialog, Dialog, DialogSize};
pub use field::{Field, FieldLayout};
pub use icon_button::{IconButton, IconSize, IconVariant};
pub use menu::{Menu, MenuAction, MenuEntry};
pub use multi_select::MultiSelect;
pub use native_select::NativeSelect;
pub use popover::Popover;
pub use radio_group::{Orientation, RadioGroup, RadioOption};
pub use range_calendar::RangeCalendar;
pub use segmented::{Segmented, SegmentedOption, SegmentedSize};
pub use select::{Select, SelectOption};
pub use single_select::SingleSelect;
pub use slider::{Slider, SliderSize};
pub use spinner::Spinner;
pub use switch::{Switch, SwitchSize};
pub use tag_input::TagInput;
pub use text_area::TextArea;
pub use text_field::TextField;
pub use time_field::TimeField;
pub use tooltip::{help_look, tooltip};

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
    let svg = parent.part(Node::new(names));
    let em = if names.contains(&"iro-glyph") {
        svg.rest.font_size()
    } else {
        fallback
    };
    let size = svg.rest.length("width", 0.0).unwrap_or(em);
    let line = svg.rest.child(Node::new(&["g", "iro-icon-line"]));
    let stroke = line.number("stroke-width").unwrap_or(iro_style::icon::STROKE);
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
