//! Helpers the components share: the control every clickable part is built on, its colors, the keyboard focus ring and
//! the color math CSS does with filters. Never exported.

mod color;
mod control;
mod focus;

pub(crate) use color::{Colors, Space, mix};
pub(crate) use control::{ClickHandler, GROUP, Look, control};
pub(crate) use focus::{focus_ring, keyboard_focus};
