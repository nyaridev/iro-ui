//! The components, each drawn from the tokens over gpui-base behavior. A component with its own variants or sizes is a
//! public module (`iro_ui::button::Variant`); every component is also at the crate's root.

pub mod badge;
pub mod button;
mod checkbox;
pub mod chip;
pub mod divider;
pub mod empty_state;
pub mod field;
mod icon;
pub mod icon_button;
mod kbd;
pub mod notice;
pub mod number_field;
pub mod panel;
pub mod radio_group;
mod section_title;
pub mod segmented;
mod shared;
pub mod slider;
mod spinner;
pub mod switch;
pub mod text_area;
pub mod text_field;
pub mod tooltip;

pub use badge::Badge;
pub use button::Button;
pub use checkbox::Checkbox;
pub use chip::Chip;
pub use divider::Divider;
pub use empty_state::EmptyState;
pub use field::Field;
pub use icon::Icon;
pub use icon_button::IconButton;
pub use kbd::Kbd;
pub use notice::Notice;
pub use number_field::NumberField;
pub use panel::Panel;
pub use radio_group::{RadioGroup, RadioOption};
pub use section_title::SectionTitle;
pub use segmented::{Segmented, SegmentedOption};
pub use slider::Slider;
pub use spinner::Spinner;
pub use switch::Switch;
pub use text_area::TextArea;
pub use text_field::TextField;
pub use tooltip::Tooltip;
