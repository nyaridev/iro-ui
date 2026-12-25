//! NumberField: a number input with steppers, laid out on the grid the style sets: two keys at the end (clean), or
//! arrows stacked at the end (cobalt). Type it, or step it with the keys and the arrow keys (Page Up and Down for ten
//! steps); it keeps inside its limits. `percent` shows it as a percentage, `exp` is for rates: the number written out
//! in full with its e-notation beside it, stepped by its leading digit. Mirrors
//! `web/src/components/number-field/NumberField.tsx` and `ExpField.tsx` (Base UI's number field); the behavior is
//! rune-headless's `NumberField`.
//! shortcut: the wheel doesn't step it and Shift doesn't make a step larger, as Rune's spin keys know neither; add
//! them when rune-headless does.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, col, row, text, text_input};
use rune_headless::{CodecDraft, NumberField as Headless, NumberFieldCodec, NumberFieldState};

use super::{Size, glyph};
use crate::paint::{Looks, color, decorate, font, ink};
use crate::{Within, icons};

/// How the number reads.
#[derive(Clone, Copy, Debug, Default, PartialEq)]
enum Format {
    /// As written, without thousands separators (1024).
    #[default]
    Plain,
    /// A fraction as a whole percentage (0.35 → 35%).
    Percent,
    /// A rate with its e-notation beside it.
    Exp,
}

type Wire = Box<dyn FnOnce(Headless) -> Headless>;

/// A number field. The app keeps its typing in a `NumberFieldState` and the number itself, and lends both.
pub struct NumberField<'a> {
    key: String,
    state: &'a NumberFieldState,
    value: Option<Option<f64>>,
    min: Option<f64>,
    max: Option<f64>,
    step: f64,
    large_step: Option<f64>,
    format: Format,
    size: Size,
    unit: Option<String>,
    label: Option<String>,
    decrement_label: String,
    increment_label: String,
    invalid: bool,
    disabled: bool,
    wire: Option<Wire>,
}

impl<'a> NumberField<'a> {
    /// A field keyed `key` (its input; the steppers are `<key>-dec` and `<key>-inc`) over `state`.
    pub fn new(key: impl Into<String>, state: &'a NumberFieldState) -> NumberField<'a> {
        NumberField {
            key: key.into(),
            state,
            value: None,
            min: None,
            max: None,
            step: 1.0,
            large_step: None,
            format: Format::Plain,
            size: Size::Md,
            unit: None,
            label: None,
            decrement_label: "Decrease".into(),
            increment_label: "Increase".into(),
            invalid: false,
            disabled: false,
            wire: None,
        }
    }

    /// The number the app keeps (`None` when it's empty); shown whenever it isn't being typed.
    pub fn value(mut self, v: Option<f64>) -> NumberField<'a> {
        self.value = Some(v);
        self
    }

    /// Binds it to its state in the app's, and calls `f` with each new number (`None` when it's emptied).
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut NumberFieldState + 'static,
        f: impl Fn(&mut S, Option<f64>) + 'static,
    ) -> NumberField<'a> {
        self.wire = Some(Box::new(move |h| h.on_edit(state).on_change(f)));
        self
    }

    pub fn range(mut self, min: f64, max: f64) -> NumberField<'a> {
        (self.min, self.max) = (Some(min), Some(max));
        self
    }

    pub fn min(mut self, min: f64) -> NumberField<'a> {
        self.min = Some(min);
        self
    }

    pub fn max(mut self, max: f64) -> NumberField<'a> {
        self.max = Some(max);
        self
    }

    pub fn step(mut self, step: f64) -> NumberField<'a> {
        self.step = step;
        self
    }

    /// The step of Page Up and Page Down (default ten steps).
    pub fn large_step(mut self, step: f64) -> NumberField<'a> {
        self.large_step = Some(step);
        self
    }

    /// Shows a fraction as a whole percentage (0.35 as 35%); typing takes the percentage.
    pub fn percent(mut self) -> NumberField<'a> {
        self.format = Format::Percent;
        self
    }

    /// For rates: the number written out in full with its e-notation beside it ("1e-4"); a step moves its leading
    /// digit (2e-4 → 3e-4, Page Up ×10), and typed e-notation works. Needs `range`.
    pub fn exp(mut self) -> NumberField<'a> {
        self.format = Format::Exp;
        self
    }

    pub fn size(mut self, s: Size) -> NumberField<'a> {
        self.size = s;
        self
    }

    /// After the number: "px", "%".
    pub fn unit(mut self, u: impl Into<String>) -> NumberField<'a> {
        self.unit = Some(u.into());
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> NumberField<'a> {
        self.label = Some(l.into());
        self
    }

    /// The steppers' accessible names (default "Decrease" and "Increase").
    pub fn step_labels(mut self, decrement: impl Into<String>, increment: impl Into<String>) -> NumberField<'a> {
        (self.decrement_label, self.increment_label) = (decrement.into(), increment.into());
        self
    }

    /// Marks it wrong.
    pub fn invalid(mut self, on: bool) -> NumberField<'a> {
        self.invalid = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> NumberField<'a> {
        self.disabled = on;
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let size = self.size.name();
        let root_node = Node::new(&["span", "iro-number-field"])
            .attr("data-size", Some(size))
            .flag("data-invalid", self.invalid)
            .flag("data-disabled", self.disabled);
        let root = Looks::of(within.computed(), root_node);
        let input = Node::new(&["input", "iro-number-field-input"])
            .attr("aria-invalid", self.invalid.then_some("true"))
            .state(Ps::Disabled, self.disabled);
        let group_node = Node::new(&["span", "iro-number-field-group"]).has(input.clone());
        // `width: 100%` of a box sized by its content counts as `auto` on the web; Rune would size it to nothing, so
        // it grows to fill the field instead.
        let group = Looks::of(&root.rest, group_node.clone().style("width", "auto"));

        let (min, max) = (self.min.unwrap_or(f64::NEG_INFINITY), self.max.unwrap_or(f64::INFINITY));
        let codec = match self.format {
            Format::Plain => None,
            f => Some(Codec {
                format: f,
                min,
                max,
                step: self.step,
            }),
        };
        let mut h = Headless::new(self.state)
            .step(self.step)
            .disabled(self.disabled)
            .invalid(self.invalid);
        if let Some(l) = &self.label {
            h = h.label(l.clone());
        }
        if let Some(v) = self.min {
            h = h.min(v);
        }
        if let Some(v) = self.max {
            h = h.max(v);
        }
        if let Some(v) = self.large_step {
            h = h.page_step(v);
        }
        if let Some(v) = self.value {
            h = match &codec {
                Some(c) => h.controlled_text(v.map(|v| c.show(v)).as_deref()),
                None => h.controlled_value(v),
            };
        }
        if let Some(c) = codec {
            h = h.codec(c);
        }
        if let Some(w) = self.wire {
            h = w(h);
        }
        let wiring = h.wiring();

        // The input: as wide as six digits of its font (`width: 6ch`), and as much wider as the group is.
        let inp = group.part(input);
        let style = font(&inp.rest);
        let inset = inp.rest.length("padding-left", 0.0).unwrap_or(0.0);
        let mut field = text_input(wiring.display_edit(), style)
            .key(self.key.clone())
            .single_line()
            .grow(1.0)
            .min_w(0.0)
            .color(ink(&inp.rest, "color"))
            .caret_color(
                inp.rest
                    .color("caret-color")
                    .map_or_else(|| ink(&inp.rest, "color"), color),
            )
            .no_focus_ring();
        field = wiring.bind_input(field);
        let digits = text("000000").font(style).opacity(0.0).a11y_hidden();
        let input_cell = row()
            .grow(1.0)
            .min_w(0.0)
            .h_full()
            .pl(inset)
            .items_center()
            .child(digits)
            .child(
                row()
                    .absolute(0.0, 0.0)
                    .w_frac(1.0)
                    .h_frac(1.0)
                    .pl(inset)
                    .items_center()
                    .child(field),
            );

        let unit_cell = self.unit.as_ref().map(|u| {
            let unit = group.part(Node::new(&["span", "iro-number-field-unit"]));
            decorate(row(), &unit)
                .h_full()
                .child(text(u.clone()).font(font(&unit.rest)).color(ink(&unit.rest, "color")))
        });

        let stepper = |up: bool| {
            let (off, label) = if up {
                (wiring.increment_disabled(), &self.increment_label)
            } else {
                (wiring.decrement_disabled(), &self.decrement_label)
            };
            let node = Node::new(&["button", "iro-number-field-step"])
                .attr("data-step", Some(if up { "inc" } else { "dec" }))
                .state(Ps::Disabled, off);
            let step = Looks::of(&group.rest, node);
            let mut el = decorate(row(), &step).justify_center().items_center();
            for (names, icon) in [
                (
                    ["span", "iro-number-field-sign"],
                    if up { &icons::PLUS } else { &icons::MINUS },
                ),
                (
                    ["span", "iro-number-field-arrow"],
                    if up { &icons::CHEVRON_UP } else { &icons::CHEVRON_DOWN },
                ),
            ] {
                let part = step.part(Node::new(&names));
                if !part.rest.is("display", "none") {
                    el = el.child(decorate(row(), &part).child(glyph(
                        &part,
                        &["svg", "iro-icon", "iro-glyph"],
                        icon,
                        12.0,
                    )));
                }
            }
            let sized = step.rest.get("width").is_some();
            let el = wiring
                .bind_stepper(el, "", if up { 1 } else { -1 }, off)
                .label(label.clone())
                .key(format!("{}-{}", self.key, if up { "inc" } else { "dec" }));
            (el, sized)
        };

        // The grid's columns, as the style names them: the number, its unit, then the steppers' tracks.
        let tracks: Vec<f32> = group
            .rest
            .get("grid-template-columns")
            .map(|v| {
                iro_style::value::split(&v, None)
                    .iter()
                    .map(|t| iro_style::value::length(t, group.rest.font_size(), 0.0).unwrap_or(0.0))
                    .collect()
            })
            .unwrap_or_default();
        let areas = group.rest.get("grid-template-areas").unwrap_or_default();
        let stacked = areas.matches('"').count() > 2;
        let mut g = decorate(row(), &group).no_focus_ring();
        g = g.child(input_cell);
        if let Some(u) = unit_cell {
            g = g.child(u);
        }
        if stacked {
            // Arrows stacked in the last track: the increase on top.
            let w = tracks.last().copied().unwrap_or(20.0);
            let (inc, _) = stepper(true);
            let (dec, _) = stepper(false);
            g = g.child(
                col()
                    .w(w)
                    .h_full()
                    .child(inc.h_frac(0.5).w_full())
                    .child(dec.h_frac(0.5).w_full()),
            );
        } else {
            // A track each, in the order the areas name them; a sized key sits at its track's start.
            let order = areas.trim_matches('"').split_whitespace().collect::<Vec<_>>();
            for (i, name) in order.iter().enumerate() {
                let up = match *name {
                    "inc" => true,
                    "dec" => false,
                    _ => continue,
                };
                let (step, sized) = stepper(up);
                let w = tracks.get(i).copied().unwrap_or(24.0);
                let cell = col().w(w).h_full().justify_center();
                g = g.child(if sized {
                    cell.child(step)
                } else {
                    cell.child(step.w_full().h_full())
                });
            }
        }
        let corner = group.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = group.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        g = g.clip_rounded(corner - border);
        let boxed = field_focus(root.rest.clone(), group_node, g);

        if self.format == Format::Exp {
            // shortcut: the box keeps its own width beside the note even when the field is stretched wider (Rune's
            // grow would leave its content out of the field's width); fine while rates sit at their own width.
            let mut out = decorate(row(), &root);
            let exp = root.part(Node::new(&["span", "iro-number-field-exp"]));
            let shown = self.value.flatten().or(self.state.value()).and_then(exp_text);
            let note = decorate(row(), &exp)
                .child(
                    text(shown.unwrap_or_default())
                        .font(font(&exp.rest))
                        .color(ink(&exp.rest, "color")),
                )
                .a11y_hidden();
            // `order: 1` puts the note after the box (clean); otherwise it comes first.
            let after = exp.rest.number("order").is_some_and(|o| o > 0.0);
            out = if after {
                out.child(boxed).child(note)
            } else {
                out.child(note).child(boxed)
            };
            out
        } else {
            // A column, so the box stretches with the field as `width: 100%` does on the web.
            decorate(col(), &root).items_stretch().child(boxed)
        }
    }
}

/// A field's `:focus-within` look, as TextField draws it: the focused edge laid over the border, inside the box on
/// its corners, then the focus ring around it, while the input inside has focus.
fn field_focus(parent: Rc<Computed>, node: Node, el: El) -> El {
    let rest = parent.child(node.clone());
    let focused = parent.child(node.state(Ps::FocusWithin, true));
    let mut el = el;
    if let Some(r) = focused
        .get("box-shadow")
        .and_then(|v| iro_style::value::shadows(&v, focused.current()))
        .and_then(|s| s.into_iter().rev().find(|s| !s.inset && s.spread > 0.0))
    {
        el = el.focus_within_ring(r.spread, 0.0, color(r.color));
    }
    let width = rest.length("border-top-width", 0.0).unwrap_or(1.0);
    let corner = rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
    match focused.color("border-top-color").map(color) {
        Some(c) if Some(c) != rest.color("border-top-color").map(color) => {
            col().radius(corner).focus_within_ring(width, -width, c).child(el)
        }
        _ => el,
    }
}

// ── Formats ───────────────────────────────

/// Percent and rate fields keep their own text (rune-headless's codec): how the number reads, what typing takes,
/// and what a step does.
struct Codec {
    format: Format,
    min: f64,
    max: f64,
    step: f64,
}

impl Codec {
    fn clamp(&self, v: f64) -> f64 {
        v.clamp(self.min, self.max)
    }

    fn show(&self, v: f64) -> String {
        match self.format {
            Format::Percent => format!("{}%", (v * 100.0).round()),
            _ => plain(v),
        }
    }

    fn read(&self, text: &str) -> Option<f64> {
        let t = text.trim().replace(',', ".");
        match self.format {
            Format::Percent => t.trim_end_matches('%').trim().parse::<f64>().ok().map(|v| v / 100.0),
            _ => parse_exp(&t),
        }
        .filter(|v| v.is_finite())
    }
}

impl NumberFieldCodec for Codec {
    fn parse_draft(&self, text: &str) -> CodecDraft {
        let t = text.trim();
        if t.is_empty() {
            return CodecDraft::Empty;
        }
        if let Some(v) = self.read(t) {
            return CodecDraft::Valid(self.show(self.clamp(v)));
        }
        // A number being typed: a sign, a dot, or an "e" waiting for its power.
        let start = t.trim_end_matches(['e', 'E', '-', '+', '.', '%']);
        if start.is_empty() || self.read(start).is_some() {
            CodecDraft::Intermediate
        } else {
            CodecDraft::Invalid
        }
    }

    fn commit(&self, text: &str, previous: Option<&str>) -> Option<String> {
        if text.trim().is_empty() {
            return None;
        }
        match self.read(text) {
            Some(v) => Some(self.show(self.clamp(v))),
            None => previous.map(str::to_owned),
        }
    }

    fn step(&self, current: Option<&str>, steps: i64) -> Option<String> {
        let v = current.and_then(|c| self.read(c));
        let next = match self.format {
            Format::Exp => {
                let v = v.unwrap_or(self.min);
                let dir = steps.signum() as i32;
                bump_exp(
                    v,
                    dir,
                    self.min,
                    self.max,
                    steps.unsigned_abs() >= self.page_steps() as u64,
                )
            }
            _ => self.clamp(round(v.unwrap_or(0.0) + steps as f64 * self.step)),
        };
        Some(self.show(next))
    }

    fn at_min(&self, current: Option<&str>) -> bool {
        current.and_then(|c| self.read(c)).is_some_and(|v| v <= self.min)
    }

    fn at_max(&self, current: Option<&str>) -> bool {
        current.and_then(|c| self.read(c)).is_some_and(|v| v >= self.max)
    }

    fn to_f64(&self, text: &str) -> Option<f64> {
        self.read(text)
    }

    fn range_f64(&self) -> Option<(f64, f64)> {
        Some((self.min, self.max))
    }

    fn step_f64(&self) -> Option<f64> {
        Some(self.step)
    }

    fn from_f64(&self, value: f64) -> Option<String> {
        Some(self.show(self.clamp(value)))
    }
}

/// Twelve significant digits: what floats add (0.1 + 0.2) goes.
fn round(v: f64) -> f64 {
    precision(v, 12)
}

fn precision(v: f64, digits: usize) -> f64 {
    format!("{v:.*e}", digits.saturating_sub(1)).parse().unwrap_or(v)
}

/// A rate written out in full: six significant digits, no grouping ("0.0001", not "1e-4").
fn plain(v: f64) -> String {
    format!("{}", precision(v, 6))
}

/// A typed rate, e-notation too ("1.5e-5"); `None` when it isn't a number.
fn parse_exp(t: &str) -> Option<f64> {
    let ok = t.strip_prefix('-').unwrap_or(t);
    let (m, e) = ok.split_once(['e', 'E']).unwrap_or((ok, ""));
    let digits = |s: &str| !s.is_empty() && s.chars().all(|c| c.is_ascii_digit());
    let mantissa = match m.split_once('.') {
        Some((a, b)) => (a.is_empty() || digits(a)) && (b.is_empty() || digits(b)) && !(a.is_empty() && b.is_empty()),
        None => digits(m),
    };
    let power = e.is_empty() && !ok.contains(['e', 'E']) || digits(e.strip_prefix(['-', '+']).unwrap_or(e));
    (mantissa && power).then(|| t.parse().ok()).flatten()
}

/// The rate as people write one ("1e-4", "1.5e-4"), to four significant digits; `None` for 0 and from 1 up.
fn exp_text(v: f64) -> Option<String> {
    let r = precision(v, 4);
    (r != 0.0 && r.abs() < 1.0).then(|| format!("{r:e}"))
}

/// One step of a rate: its leading digit up or down at its own power (2e-4 → 3e-4, 1e-4 → 9e-5), or ×10 / ÷10 when
/// `big`; kept inside `min` and `max`.
fn bump_exp(v: f64, dir: i32, min: f64, max: f64, big: bool) -> f64 {
    let clamp = |x: f64| x.clamp(min, max);
    if big {
        return clamp(precision(v * if dir > 0 { 10.0 } else { 0.1 }, 4));
    }
    if v <= 0.0 {
        return clamp(if dir > 0 { min.max(1e-6) } else { 0.0 });
    }
    let mut power = (v.log10() + 1e-9).floor() as i32;
    let mantissa = v / 10f64.powi(power);
    let mut digit = if dir > 0 {
        (mantissa + 1e-9).floor() as i32 + 1
    } else {
        (mantissa - 1e-9).ceil() as i32 - 1
    };
    if digit >= 10 {
        digit = 1;
        power += 1;
    } else if digit < 1 {
        digit = 9;
        power -= 1;
    }
    clamp(precision(f64::from(digit) * 10f64.powi(power), 4))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rates_step_by_their_leading_digit_and_read_e_notation() {
        assert_eq!(bump_exp(2e-4, 1, 1e-6, 1.0, false), 3e-4);
        assert_eq!(bump_exp(1e-4, -1, 1e-6, 1.0, false), 9e-5);
        assert_eq!(bump_exp(1.5e-4, 1, 1e-6, 1.0, false), 2e-4);
        assert_eq!(bump_exp(1e-4, 1, 1e-6, 1.0, true), 1e-3);
        assert_eq!(parse_exp("1.5e-5"), Some(1.5e-5));
        assert_eq!(parse_exp("1e"), None);
        assert_eq!(plain(1e-4), "0.0001");
        assert_eq!(exp_text(1.5e-4).as_deref(), Some("1.5e-4"));
        assert_eq!(exp_text(2.0), None);
    }

    #[test]
    fn percents_read_and_step_as_percentages() {
        let c = Codec {
            format: Format::Percent,
            min: f64::NEG_INFINITY,
            max: f64::INFINITY,
            step: 0.05,
        };
        assert_eq!(c.show(0.35), "35%");
        assert_eq!(c.read("40 %"), Some(0.4));
        assert_eq!(c.step(Some("35%"), 1).as_deref(), Some("40%"));
        assert_eq!(c.parse_draft("4"), CodecDraft::Valid("4%".into()));
    }
}
