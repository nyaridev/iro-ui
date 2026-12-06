//! A control's colors in one state, and the color math the web CSS does with filters.

// ── Dependencies ──────────────────────────
use gpui_kit::{Hsla, Rgba, transparent_black};

// ── Constants ─────────────────────────────
/// `filter: brightness(1.1)`: how filled controls light up under the pointer, a literal in their CSS.
const HOVER_BRIGHTNESS: f32 = 1.1;

// ── Types ─────────────────────────────────
/// The space `color-mix()` mixes in.
#[derive(Clone, Copy)]
pub(crate) enum Space {
    Srgb,
    Oklab,
}

/// A control's text, fill and edge colors in one state, and whether it casts `shadow-control`.
#[derive(Clone, Copy)]
pub(crate) struct Colors {
    pub fg: Hsla,
    pub bg: Hsla,
    pub edge: Hsla,
    pub shadow: bool,
}

// ── Private helpers ───────────────────────
fn linear(channel: f32) -> f32 {
    if channel <= 0.04045 {
        channel / 12.92
    } else {
        ((channel + 0.055) / 1.055).powf(2.4)
    }
}

fn gamma(channel: f32) -> f32 {
    if channel <= 0.003_130_8 {
        channel * 12.92
    } else {
        1.055 * channel.powf(1. / 2.4) - 0.055
    }
}

/// sRGB channels to Oklab (Björn Ottosson's matrices, as CSS Color 4 uses them).
fn to_oklab([r, g, b]: [f32; 3]) -> [f32; 3] {
    let (r, g, b) = (linear(r), linear(g), linear(b));
    let l = (0.412_221_46 * r + 0.536_332_55 * g + 0.051_445_995 * b).cbrt();
    let m = (0.211_903_5 * r + 0.680_699_5 * g + 0.107_396_96 * b).cbrt();
    let s = (0.088_302_46 * r + 0.281_718_85 * g + 0.629_978_7 * b).cbrt();
    [
        0.210_454_26 * l + 0.793_617_8 * m - 0.004_072_047 * s,
        1.977_998_5 * l - 2.428_592_2 * m + 0.450_593_7 * s,
        0.025_904_037 * l + 0.782_771_77 * m - 0.808_675_77 * s,
    ]
}

fn from_oklab([lightness, a, b]: [f32; 3]) -> [f32; 3] {
    let l = (lightness + 0.396_337_78 * a + 0.215_803_76 * b).powi(3);
    let m = (lightness - 0.105_561_346 * a - 0.063_854_17 * b).powi(3);
    let s = (lightness - 0.089_484_18 * a - 1.291_485_5 * b).powi(3);
    [
        4.076_741_7 * l - 3.307_711_6 * m + 0.230_969_94 * s,
        -1.268_438 * l + 2.609_757_4 * m - 0.341_319_38 * s,
        -0.004_196_086_3 * l - 0.703_418_6 * m + 1.707_614_7 * s,
    ]
    .map(|channel| gamma(channel).clamp(0., 1.))
}

// ── Public API ────────────────────────────
/// CSS `color-mix(in <space>, a <amount>, b)`: `amount` (0 to 1) of `a`, the rest `b`, with premultiplied alpha.
pub(crate) fn mix(a: Hsla, b: Hsla, amount: f32, space: Space) -> Hsla {
    let channels = |color: Hsla| {
        let Rgba { r, g, b, a } = color.into();
        let rgb = [r, g, b];
        let mixed = match space {
            Space::Srgb => rgb,
            Space::Oklab => to_oklab(rgb),
        };
        (mixed.map(|channel| channel * a), a)
    };
    let ((from, from_alpha), (to, to_alpha)) = (channels(a), channels(b));
    let alpha = from_alpha * amount + to_alpha * (1. - amount);
    if alpha == 0. {
        return transparent_black();
    }
    let mut mixed = [0.; 3];
    for (at, channel) in mixed.iter_mut().enumerate() {
        *channel = (from[at] * amount + to[at] * (1. - amount)) / alpha;
    }
    let [r, g, b] = match space {
        Space::Srgb => mixed,
        Space::Oklab => from_oklab(mixed),
    };
    Rgba { r, g, b, a: alpha }.into()
}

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

    use crate::tokens::{resolve, styles};

    /// `color-mix(in oklab, #2563eb 8%, #ffffff)` is `rgb(237, 243, 255)` by CSS Color 4's Oklab formulas, and in srgb
    /// 50% of red and blue is `rgb(128, 0, 128)`.
    #[test]
    fn mixes_as_css_does() {
        let byte = |color: Hsla| {
            let Rgba { r, g, b, a } = color.into();
            [r, g, b, a].map(|channel| (channel * 255.).round() as u8)
        };
        let oklab = mix(rgb(0x2563eb).into(), white(), 0.08, Space::Oklab);
        let [r, g, b, a] = byte(oklab);
        assert!([r, g, b] == [237, 243, 255] && a == 255, "{r} {g} {b}");
        assert_eq!(
            byte(mix(
                rgb(0xff0000).into(),
                rgb(0x0000ff).into(),
                0.5,
                Space::Srgb
            )),
            [128, 0, 128, 255]
        );
    }

    /// kami's `notice-info-wash` and `notice-info-edge` are `color-mix(in oklab, info 8%, surface-2)` and
    /// `(info 35%, line)`, resolved by Chromium in the export: `mix` lands within one step of each channel.
    #[test]
    fn matches_the_browsers_mixes() {
        let kami = styles().iter().find(|style| style.name == "kami").unwrap();
        for theme in &kami.themes {
            let t = resolve(
                kami.name,
                &format!("{theme}/{}/normal", kami.accents[0]),
                None,
            );
            let pairs = [
                (
                    mix(t.info, t.surface_2, 0.08, Space::Oklab),
                    t.notice_info_wash,
                ),
                (mix(t.info, t.line, 0.35, Space::Oklab), t.notice_info_edge),
            ];
            for (ours, browser) in pairs {
                let (ours, browser): (Rgba, Rgba) = (ours.into(), browser.into());
                let near = |a: f32, b: f32| (a - b).abs() <= 1.5 / 255.;
                assert!(
                    near(ours.r, browser.r) && near(ours.g, browser.g) && near(ours.b, browser.b),
                    "{theme}: {ours:?} vs {browser:?}"
                );
            }
        }
    }

    #[test]
    fn brightens_each_channel_and_stops_at_white() {
        let Rgba { r, g, b, .. } = brighten(rgb(0x808080).into(), 1.1).into();
        for channel in [r, g, b] {
            assert!((channel - 0.5527).abs() < 0.002, "{channel}");
        }
        assert_eq!(Rgba::from(brighten(white(), 1.1)), Rgba::from(white()));
    }
}
