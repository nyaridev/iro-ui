//! Reads one token's value from the exported design into a gpui type, by the token's kind (ADR-0025), and the value
//! types gpui doesn't have.

// ── Dependencies ──────────────────────────
use std::time::Duration;

use gpui_kit::{BoxShadow, Edges, Hsla, Pixels, SharedString, point, px, rgba};
use serde_json::Value;

// ── Types ─────────────────────────────────
/// Finds a token's value in a look, by its contract name.
pub(crate) type Get<'a> = &'a dyn Fn(&str) -> &'static Value;

/// A length that grows with the font: `px` plus `em` times the font size.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct EmLength {
    /// The fixed part.
    pub px: Pixels,
    /// How many font sizes it adds.
    pub em: f32,
}

/// A token whose value is a different kind of thing in different looks.
#[derive(Clone, Debug, PartialEq)]
pub enum Measure {
    /// A length.
    Length(EmLength),
    /// A plain number, such as a line height.
    Number(f32),
    /// A fraction of the space it's in (50% is 0.5).
    Fraction(f32),
    /// A CSS keyword or grid value, such as `auto`.
    Keyword(SharedString),
}

/// A color, or a CSS gradient.
#[derive(Clone, Debug, PartialEq)]
pub enum Paint {
    /// A plain color.
    Color(Hsla),
    /// shortcut: the gradient stays CSS text; parse it into gpui's `linear_gradient` when a component draws one.
    Css(SharedString),
}

/// A timing curve.
#[derive(Clone, Debug, PartialEq)]
pub enum Easing {
    /// `cubic-bezier(x1, y1, x2, y2)`.
    Bezier([f32; 4]),
    /// `linear()` stops: (output, progress from 0 to 1).
    Linear(Vec<(f32, f32)>),
}

// ── Private helpers ───────────────────────
fn bad(name: &str, kind: &str) -> ! {
    panic!("design/tokens.json: `--iro-{name}` isn't a {kind}; rerun `pnpm export:design` in web/")
}

fn number_of(value: &Value) -> Option<f32> {
    value.as_f64().map(|n| n as f32)
}

fn hex(value: &Value) -> Option<Hsla> {
    let digits = value.as_str()?.strip_prefix('#')?;
    (digits.len() == 8).then_some(())?;
    Some(rgba(u32::from_str_radix(digits, 16).ok()?).into())
}

fn field<'a>(value: &'a Value, key: &str) -> Option<&'a Value> {
    value.as_object()?.get(key)
}

fn em_length_of(value: &Value) -> Option<EmLength> {
    Some(EmLength {
        px: px(number_of(field(value, "px")?)?),
        em: field(value, "em").map_or(Some(0.), number_of)?,
    })
}

fn shadow_of(value: &Value) -> Option<BoxShadow> {
    let n = |key| number_of(field(value, key)?);
    Some(BoxShadow {
        color: hex(field(value, "color")?)?,
        offset: point(px(n("x")?), px(n("y")?)),
        blur_radius: px(n("blur")?),
        spread_radius: px(n("spread")?),
        inset: field(value, "inset")?.as_bool()?,
    })
}

fn easing_of(value: &Value) -> Option<Easing> {
    if let Some(points) = field(value, "bezier") {
        let points: Vec<f32> = points
            .as_array()?
            .iter()
            .map(number_of)
            .collect::<Option<_>>()?;
        return Some(Easing::Bezier(points.try_into().ok()?));
    }
    let stops =
        field(value, "linear")?
            .as_array()?
            .iter()
            .map(|stop| match stop.as_array()?.as_slice() {
                [output, progress] => Some((number_of(output)?, number_of(progress)? / 100.)),
                _ => None,
            });
    Some(Easing::Linear(stops.collect::<Option<_>>()?))
}

// ── Public API ────────────────────────────
impl EmLength {
    /// This length at a font size.
    pub fn at(self, font_size: Pixels) -> Pixels {
        self.px + font_size * self.em
    }
}

pub(crate) fn color(get: Get, name: &str) -> Hsla {
    hex(get(name)).unwrap_or_else(|| bad(name, "color"))
}

pub(crate) fn paint(get: Get, name: &str) -> Paint {
    let value = get(name);
    let css = || Some(Paint::Css(field(value, "css")?.as_str()?.into()));
    field(value, "color")
        .and_then(hex)
        .map(Paint::Color)
        .or_else(css)
        .unwrap_or_else(|| bad(name, "paint"))
}

pub(crate) fn shadow(get: Get, name: &str) -> Vec<BoxShadow> {
    let shadows = get(name)
        .as_array()
        .map(|all| all.iter().map(shadow_of).collect::<Option<_>>());
    shadows.flatten().unwrap_or_else(|| bad(name, "shadow"))
}

pub(crate) fn length(get: Get, name: &str) -> Pixels {
    px(number_of(get(name)).unwrap_or_else(|| bad(name, "length")))
}

pub(crate) fn em_length(get: Get, name: &str) -> EmLength {
    em_length_of(get(name)).unwrap_or_else(|| bad(name, "length"))
}

/// A percentage, as a fraction (15% is 0.15).
pub(crate) fn percent(get: Get, name: &str) -> f32 {
    number_of(get(name)).unwrap_or_else(|| bad(name, "percentage")) / 100.
}

pub(crate) fn number(get: Get, name: &str) -> f32 {
    number_of(get(name)).unwrap_or_else(|| bad(name, "number"))
}

pub(crate) fn edges(get: Get, name: &str) -> Edges<Pixels> {
    let sides = get(name)
        .as_array()
        .and_then(|sides| sides.iter().map(number_of).collect::<Option<Vec<_>>>());
    match sides.as_deref() {
        Some(&[top, right, bottom, left]) => Edges {
            top: px(top),
            right: px(right),
            bottom: px(bottom),
            left: px(left),
        },
        _ => bad(name, "list of four edges"),
    }
}

pub(crate) fn measure(get: Get, name: &str) -> Measure {
    let value = get(name);
    let read = || {
        if field(value, "px").is_some() {
            return em_length_of(value).map(Measure::Length);
        }
        if let Some(n) = field(value, "n") {
            return number_of(n).map(Measure::Number);
        }
        if let Some(pct) = field(value, "pct") {
            return number_of(pct).map(|pct| Measure::Fraction(pct / 100.));
        }
        Some(Measure::Keyword(field(value, "text")?.as_str()?.into()))
    };
    read().unwrap_or_else(|| bad(name, "size"))
}

pub(crate) fn duration(get: Get, name: &str) -> Duration {
    let ms = get(name)
        .as_f64()
        .filter(|ms| *ms >= 0.)
        .unwrap_or_else(|| bad(name, "duration"));
    Duration::from_secs_f64(ms / 1000.)
}

pub(crate) fn easing(get: Get, name: &str) -> Easing {
    easing_of(get(name)).unwrap_or_else(|| bad(name, "easing"))
}

pub(crate) fn text(get: Get, name: &str) -> SharedString {
    let text: &'static str = get(name).as_str().unwrap_or_else(|| bad(name, "text"));
    text.into()
}
