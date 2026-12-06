//! The components, each drawn from the tokens over gpui-base behavior. A component with its own variants or sizes is a
//! public module (`iro_ui::button::Variant`); every component is also at the crate's root.

pub mod badge;
pub mod button;
pub mod chip;
mod icon;
pub mod icon_button;
mod shared;

pub use badge::Badge;
pub use button::Button;
pub use chip::Chip;
pub use icon::Icon;
pub use icon_button::IconButton;
