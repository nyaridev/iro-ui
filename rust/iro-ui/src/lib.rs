//! iro-ui: kami, sumi and kon drawn natively on GPUI. Behavior comes from gpui-base; iro-ui draws every control from
//! the tokens exported from the web library (ADR-0024, ADR-0025).

mod fonts;
mod root;
mod tokens;

pub use fonts::Fonts;
/// The GPUI this library is built on. Apps take GPUI from here, so they never mix two versions.
pub use gpui_kit as gpui;
pub use root::{Contrast, Iro, IroExt, Look, Motion, UnknownLook, init, set_look};
pub use tokens::{Easing, EmLength, Measure, Paint, Style, Token, TokenValue, Tokens, styles};
