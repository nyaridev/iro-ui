//! iro-ui: kami, sumi and kon drawn natively on GPUI. Behavior comes from gpui-base; iro-ui draws every control from
//! the tokens exported from the web library (ADR-0024, ADR-0025).

// ── Dependencies ──────────────────────────
use gpui_kit::App;

/// The GPUI this library is built on. Apps take GPUI from here, so they never mix two versions.
pub use gpui_kit as gpui;

// ── Public API ────────────────────────────
/// Sets up iro-ui and the gpui-base behavior under it. Call once, before opening a window.
pub fn init(cx: &mut App) {
    gpui_kit::base::init(cx);
}
