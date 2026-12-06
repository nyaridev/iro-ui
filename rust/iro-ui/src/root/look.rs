//! A look: the style, theme, accent, motion and contrast an app draws with, as `IroRoot`'s props pick them on the web.

// ── Dependencies ──────────────────────────
use std::fmt;

use gpui_kit::SharedString;

use crate::tokens::styles;

// ── Types ─────────────────────────────────
/// How much things move.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Motion {
    /// Follow the system's reduced-motion setting.
    #[default]
    System,
    /// The style's own motion.
    Full,
    /// The style's timing, without overshoot.
    Smooth,
    /// Fades only: nothing moves, scales, bounces or staggers.
    Reduced,
    /// Reduced, and no transitions at all.
    Off,
}

/// How strong text, borders and fields are.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Contrast {
    /// The theme's own.
    #[default]
    Normal,
    /// Stronger text, borders and fields in any theme.
    More,
}

/// The style, theme, accent, motion and contrast to draw with. `Look::new("sumi").theme("light")`.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Look {
    /// The style: `kami`, `sumi`, `kon`…
    pub style: SharedString,
    /// One of the style's themes; `None` for its default.
    pub theme: Option<SharedString>,
    /// One of the style's accents; `None` for its default.
    pub accent: Option<SharedString>,
    /// How much things move.
    pub motion: Motion,
    /// How strong text, borders and fields are.
    pub contrast: Contrast,
}

/// A look names a style, theme or accent the design doesn't have.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct UnknownLook(pub String);

// ── Public API ────────────────────────────
impl Look {
    /// A style in its default theme and accent, following the system's motion setting.
    pub fn new(style: impl Into<SharedString>) -> Self {
        Self {
            style: style.into(),
            theme: None,
            accent: None,
            motion: Motion::default(),
            contrast: Contrast::default(),
        }
    }

    /// Picks one of the style's themes.
    pub fn theme(mut self, theme: impl Into<SharedString>) -> Self {
        self.theme = Some(theme.into());
        self
    }

    /// Picks one of the style's accents.
    pub fn accent(mut self, accent: impl Into<SharedString>) -> Self {
        self.accent = Some(accent.into());
        self
    }

    /// Picks how much things move.
    pub fn motion(mut self, motion: Motion) -> Self {
        self.motion = motion;
        self
    }

    /// Picks how strong text, borders and fields are.
    pub fn contrast(mut self, contrast: Contrast) -> Self {
        self.contrast = contrast;
        self
    }
}

impl Default for Look {
    /// The design's first style (kami, light and plain).
    fn default() -> Self {
        Self::new(styles().first().map_or("kami", |style| style.name))
    }
}

impl fmt::Display for UnknownLook {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(&self.0)
    }
}

impl std::error::Error for UnknownLook {}
