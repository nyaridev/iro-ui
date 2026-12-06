//! The components, each drawn from the tokens over gpui-base behavior. A component with its own variants or sizes is a
//! public module (`iro_ui::button::Variant`); every component is also at the crate's root.

pub mod badge;
pub mod button;
pub mod chip;
pub mod divider;
pub mod empty_state;
mod icon;
pub mod icon_button;
mod kbd;
pub mod notice;
pub mod panel;
mod section_title;
mod shared;
mod spinner;
pub mod tooltip;

pub use badge::Badge;
pub use button::Button;
pub use chip::Chip;
pub use divider::Divider;
pub use empty_state::EmptyState;
pub use icon::Icon;
pub use icon_button::IconButton;
pub use kbd::Kbd;
pub use notice::Notice;
pub use panel::Panel;
pub use section_title::SectionTitle;
pub use spinner::Spinner;
pub use tooltip::Tooltip;
