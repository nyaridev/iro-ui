//! A control's colors in one state, and the color math the web CSS does with filters.

// ── Dependencies ──────────────────────────
use gpui_kit::{Hsla, Rgba, transparent_black};

// ── Constants ─────────────────────────────
/// `filter: brightness(1.1)`: how filled controls light up under the pointer, a literal in their CSS.
const HOVER_BRIGHTNESS: f32 = 1.1;

// ── Types ─────────────────────────────────
/// A control's text, fill and edge colors in one state, and whether it casts `shadow-control`.
#[derive(Clone, Copy)]
pub(crate) struct Colors {
    pub fg: Hsla,
    pub bg: Hsla,
    pub edge: Hsla,
    pub shadow: bool,
}

// ── Public API ────────────────────────────
impl Colors {
    /// Text, fill and edge, without a shadow.
    pub(crate) fn new(fg: Hsla, bg: Hsla, edge: Hsla) -> Self {
        Self {
            fg,
            bg,
            edge,
            shadow: false,
        }
    }

    /// Text only: no fill, no edge.
    pub(crate) fn bare(fg: Hsla) -> Self {
        Self::new(fg, transparent_black(), transparent_black())
    }

    /// The same colors under `filter: brightness(1.1)`.
    pub(crate) fn lit(self) -> Self {
        Self {
            fg: brighten(self.fg, HOVER_BRIGHTNESS),
            bg: brighten(self.bg, HOVER_BRIGHTNESS),
            ..self
        }
    }
}

/// CSS `filter: brightness(by)` on one color: each sRGB channel times `by`, clamped.
fn brighten(color: Hsla, by: f32) -> Hsla {
    let Rgba { r, g, b, a } = color.into();
    let lift = |channel: f32| (channel * by).min(1.);
    Rgba {
        r: lift(r),
        g: lift(g),
        b: lift(b),
        a,
    }
    .into()
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;
    use gpui_kit::{rgb, white};

    #[test]
    fn brightens_each_channel_and_stops_at_white() {
        let Rgba { r, g, b, .. } = brighten(rgb(0x808080).into(), 1.1).into();
        for channel in [r, g, b] {
            assert!((channel - 0.5527).abs() < 0.002, "{channel}");
        }
        assert_eq!(Rgba::from(brighten(white(), 1.1)), Rgba::from(white()));
    }
}
