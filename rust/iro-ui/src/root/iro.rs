//! The `Iro` global: the app's look and its resolved tokens. `set_look` changes it; `cx.tokens()` reads it.

// ── Dependencies ──────────────────────────
use gpui_kit::base::{ReduceMotionPreference, set_reduce_motion_preference};
use gpui_kit::{App, Global};

use super::look::{Contrast, Look, Motion, UnknownLook};
use super::tooltips;
use crate::fonts::{self, Fonts};
use crate::tokens::{Tokens, resolve, styles};

// ── Types ─────────────────────────────────
/// The app's look and its tokens, set by `set_look` (`init` sets the default look).
pub struct Iro {
    look: Look,
    /// The tokens while things may move.
    moving: Tokens,
    /// The tokens under reduced motion.
    still: Tokens,
    fonts: Fonts,
}

impl Global for Iro {}

/// Reads the `Iro` global from any context.
pub trait IroExt {
    /// The app's look and tokens.
    fn iro(&self) -> &Iro;
    /// The tokens to draw with now: the reduced-motion ones while motion is reduced (by the look or the system).
    fn tokens(&self) -> &Tokens;
}

// ── Private helpers ───────────────────────
/// `name` if `names` has it, or the first (the default) when there's no name.
fn pick(
    names: &[&'static str],
    name: Option<&str>,
    what: &str,
    style: &str,
) -> Result<&'static str, UnknownLook> {
    match name {
        None => names
            .first()
            .copied()
            .ok_or_else(|| UnknownLook(format!("{style} has no {what}"))),
        Some(name) => names
            .iter()
            .find(|each| **each == name)
            .copied()
            .ok_or_else(|| {
                UnknownLook(format!(
                    "{style} has no {what} `{name}`; it has {}",
                    names.join(", ")
                ))
            }),
    }
}

// ── Public API ────────────────────────────
impl Iro {
    /// The look, with its theme and accent filled in.
    pub fn look(&self) -> &Look {
        &self.look
    }

    /// The look's font families.
    pub fn fonts(&self) -> &Fonts {
        &self.fonts
    }
}

impl IroExt for App {
    fn iro(&self) -> &Iro {
        self.global::<Iro>()
    }

    fn tokens(&self) -> &Tokens {
        let iro = self.iro();
        if self.reduce_motion() {
            &iro.still
        } else {
            &iro.moving
        }
    }
}

/// Sets up iro-ui and the gpui-base behavior under it, in the default look. Call once, before opening a window.
pub fn init(cx: &mut App) {
    gpui_kit::base::init(cx);
    tooltips::register(cx);
    fonts::register(cx);
    set_look(Look::default(), cx).expect("the design's first style resolves");
}

/// Draws the app with `look` from the next frame on, and sets gpui-base's motion to match. Fails, changing nothing,
/// when the design has no such style, theme or accent.
pub fn set_look(look: Look, cx: &mut App) -> Result<(), UnknownLook> {
    let style = styles()
        .iter()
        .find(|style| style.name == look.style.as_ref())
        .ok_or_else(|| {
            let names: Vec<_> = styles().iter().map(|style| style.name).collect();
            UnknownLook(format!(
                "no style `{}`; there are {}",
                look.style,
                names.join(", ")
            ))
        })?;
    let theme = pick(&style.themes, look.theme.as_deref(), "theme", style.name)?;
    let accent = pick(&style.accents, look.accent.as_deref(), "accent", style.name)?;
    let contrast = match look.contrast {
        Contrast::Normal => "normal",
        Contrast::More => "more",
    };
    let key = format!("{theme}/{accent}/{contrast}");
    let (moving, preference) = match look.motion {
        Motion::System => (None, ReduceMotionPreference::System),
        Motion::Full => (None, ReduceMotionPreference::Allow),
        Motion::Smooth => (Some("smooth"), ReduceMotionPreference::Allow),
        Motion::Reduced | Motion::Off => (Some("reduced"), ReduceMotionPreference::Reduce),
    };
    let moving = resolve(style.name, &key, moving);
    let installed = cx.text_system().all_font_names();
    let fonts = Fonts {
        ui: fonts::pick_family(&moving.font_ui, &installed),
        mono: fonts::pick_family(&moving.font_mono, &installed),
        display: fonts::pick_family(&moving.font_display, &installed),
    };
    cx.set_global(Iro {
        moving,
        still: resolve(style.name, &key, Some("reduced")),
        fonts,
        look: Look {
            theme: Some(theme.into()),
            accent: Some(accent.into()),
            ..look
        },
    });
    set_reduce_motion_preference(preference, cx);
    cx.refresh_windows();
    Ok(())
}
