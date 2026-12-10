//! Helpers the components share: the control every clickable part is built on, its colors, the keyboard focus ring, the
//! text beside a checkbox or radio, the popup surface and how it opens, and the color math CSS does with filters. Never
//! exported.

mod color;
mod control;
mod field;
mod focus;
mod label;
mod popup;
mod popup_motion;

pub(crate) use color::{Colors, Space, mix};
pub(crate) use control::{ClickHandler, DISABLED_OPACITY, GROUP, Look, control};
pub(crate) use field::{FieldState, editor_focused, field_box, project};
pub(crate) use focus::{focus_ring, keyboard_focus};
pub(crate) use label::{box_drop, label_text};
pub(crate) use popup::{LIST_OFFSET, POPOVER_OFFSET, Trigger, gap, surface};
pub(crate) use popup_motion::{Toward, closing, closing_state, opening};
