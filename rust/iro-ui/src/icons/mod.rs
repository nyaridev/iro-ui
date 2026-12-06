//! The icon set: `IconName`, the categories, and `Assets`, which serves the drawings to GPUI.

mod assets;
mod generated;

pub use assets::Assets;
pub(crate) use assets::{SPINNER_PATH, icon_path};
pub use generated::{ICON_CATEGORIES, IconName};
