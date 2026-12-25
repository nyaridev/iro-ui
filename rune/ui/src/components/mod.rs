//! The components, one file each, named as on the web.

pub mod app_sidebar;
pub mod autocomplete;
pub mod breadcrumbs;
pub mod button;
pub mod button_group;
pub mod calendar;
pub(crate) mod calendar_grid;
pub mod checkbox;
pub mod color_picker;
pub mod command_palette;
pub mod context_menu;
pub mod copy_button;
pub mod date_picker;
pub mod dialog;
pub mod drawer;
pub mod drop_zone;
pub mod field;
pub(crate) mod field_ring;
pub mod hover_card;
pub mod icon_button;
pub mod inline_input;
pub mod menu;
pub mod menubar;
pub mod multi_segmented;
pub mod multi_select;
pub mod native_select;
pub mod navigation_menu;
pub mod number_field;
pub mod otp_field;
pub mod popover;
pub(crate) mod popup_rows;
pub mod radio_group;
pub mod range_calendar;
pub mod scrub_field;
pub mod segmented;
pub mod select;
pub mod sheet;
pub mod single_select;
pub mod slider;
pub mod spinner;
pub mod stepper;
pub mod switch;
pub mod tag_input;
pub mod text_area;
pub mod text_field;
pub mod time_field;
pub(crate) mod time_list;
pub mod tooltip;
pub mod window_drop;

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
pub use field::{Field, FieldLayout};
pub use hover_card::{HoverCard, HoverCardState};
pub use icon_button::{IconButton, IconSize, IconVariant};
pub use inline_input::InlineInput;
pub use menu::{Menu, MenuAction, MenuEntry};
pub use menubar::{Menubar, MenubarMenu};
pub use multi_segmented::MultiSegmented;
pub use multi_select::MultiSelect;
pub use native_select::NativeSelect;
pub use navigation_menu::{NavigationItem, NavigationLink, NavigationMenu, NavigationMenuState};
pub use number_field::NumberField;
pub use otp_field::{OtpField, OtpState};
pub use popover::Popover;
pub use radio_group::{Orientation, RadioGroup, RadioOption};
pub use range_calendar::RangeCalendar;
pub use scrub_field::{ScrubField, ScrubState};
pub use segmented::{Segmented, SegmentedOption, SegmentedSize};
pub use select::{Select, SelectOption};
pub use sheet::{Sheet, SheetSide};
pub use single_select::SingleSelect;
pub use slider::{Slider, SliderSize};
pub use spinner::Spinner;
pub use stepper::{Stepper, StepperOrientation, StepperStep};
pub use switch::{Switch, SwitchSize};
pub use tag_input::TagInput;
pub use text_area::TextArea;
pub use text_field::TextField;
pub use time_field::TimeField;
pub use toaster::{ShownToast, Toast, ToastTone, Toaster, Toasts};
pub use toolbar::{Toolbar, ToolbarButton, ToolbarItem};
pub use tooltip::{help_look, tooltip};
pub use tour::{Tour, TourPlacement, TourState, TourStep};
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
