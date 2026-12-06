//! One token with its contract entry, for tools that list every token (the Lab's Tokens page): `Tokens::each`.

// ── Dependencies ──────────────────────────
use std::time::Duration;

use gpui_kit::{BoxShadow, Edges, Hsla, Pixels, SharedString};

use super::value::{Easing, EmLength, Measure, Paint};

// ── Types ─────────────────────────────────
/// A token's contract entry and its value in the current look.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Token<'a> {
    /// Its contract name, as in CSS without `--iro-` (`surface-2`).
    pub name: &'static str,
    /// Its contract group (`surfaces`, `motion`…).
    pub group: &'static str,
    /// What it's for.
    pub description: &'static str,
    /// Its value.
    pub value: TokenValue<'a>,
}

/// A token's value, by its kind.
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum TokenValue<'a> {
    /// A color.
    Color(Hsla),
    /// A color or a gradient.
    Paint(&'a Paint),
    /// Box shadows, none for an empty list.
    Shadow(&'a [BoxShadow]),
    /// A length.
    Length(Pixels),
    /// A length that grows with the font.
    EmLength(EmLength),
    /// A fraction (15% is 0.15).
    Percent(f32),
    /// A plain number.
    Number(f32),
    /// A padding.
    Edges(&'a Edges<Pixels>),
    /// A value whose kind differs between looks.
    Measure(&'a Measure),
    /// A duration.
    Duration(Duration),
    /// A timing curve.
    Easing(&'a Easing),
    /// Text: a font list, a CSS keyword.
    Text(&'a SharedString),
}
