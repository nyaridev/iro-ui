//! ColorPicker: a swatch and its hex code that open a picker: a square for saturation (across) and brightness (up), a
//! hue strip, a hex field and the app's preset swatches. Drag or press the square or strip, or focus it and use the
//! arrow keys (Shift for bigger steps). Mirrors `web/src/components/color-picker/ColorPicker.tsx`. The square and
//! strip are drawn as images, mixed as a browser mixes their CSS gradients.
//! shortcut: clean's ring doesn't grow while held or glide to a preset, and its presets don't grow under the
//! pointer; upgrade with scale and position transitions on Rune's absolute parts.

use std::cell::RefCell;
use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{Drag, El, Key, KeyEvent, Pixels, TextEdit, Tx, col, el, row, text};
use rune_headless::Placement;

use super::{Popover, Size, TextField};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless};

/// Hue 0–360, saturation and brightness 0–1.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Hsv {
    pub h: f32,
    pub s: f32,
    pub v: f32,
}

/// "#abc", "ABCDEF" or " #aabbcc " as "#aabbcc", or `None` when it isn't a hex color.
pub fn normalize_hex(t: &str) -> Option<String> {
    let digits = t.trim().trim_start_matches('#').to_ascii_lowercase();
    if !digits.chars().all(|c| c.is_ascii_hexdigit()) {
        return None;
    }
    match digits.len() {
        3 => Some(format!("#{}", digits.chars().flat_map(|c| [c, c]).collect::<String>())),
        6 => Some(format!("#{digits}")),
        _ => None,
    }
}

/// The hex color as HSV, or `None` when it isn't one. Grays get hue 0.
pub fn hex_to_hsv(hex: &str) -> Option<Hsv> {
    let [r, g, b] = rgb(hex)?;
    let max = r.max(g).max(b);
    let spread = max - r.min(g).min(b);
    let h = if spread == 0.0 {
        0.0
    } else if max == r {
        ((g - b) / spread + 6.0) % 6.0
    } else if max == g {
        (b - r) / spread + 2.0
    } else {
        (r - g) / spread + 4.0
    };
    Some(Hsv {
        h: h * 60.0,
        s: if max > 0.0 { spread / max } else { 0.0 },
        v: max,
    })
}

/// The HSV color as "#rrggbb".
pub fn hsv_to_hex(c: Hsv) -> String {
    let [r, g, b] = hsv_rgb(c).map(|v| (v * 255.0).round() as u8);
    format!("#{r:02x}{g:02x}{b:02x}")
}

fn rgb(hex: &str) -> Option<[f32; 3]> {
    let h = normalize_hex(hex)?;
    let at = |i: usize| u8::from_str_radix(&h[i..i + 2], 16).map(|v| v as f32 / 255.0);
    Some([at(1).ok()?, at(3).ok()?, at(5).ok()?])
}

/// HSV as sRGB channels 0–1.
fn hsv_rgb(Hsv { h, s, v }: Hsv) -> [f32; 3] {
    let channel = |n: f32| {
        let k = (n + h / 60.0) % 6.0;
        v - v * s * k.min(4.0 - k).clamp(0.0, 1.0)
    };
    [channel(5.0), channel(3.0), channel(1.0)]
}

/// Whether the picker is open, the color it's on (kept, so the hue survives dragging through grays), and the hex
/// field's text.
#[derive(Clone, Debug, Default)]
pub struct ColorState {
    open: bool,
    hsv: Option<Hsv>,
    text: TextEdit,
}

impl ColorState {
    pub fn is_open(&self) -> bool {
        self.open
    }

    /// Opens the picker on `value`, as a press on the field does.
    pub fn open_at(&mut self, value: &str) {
        self.open = true;
        self.text = TextEdit::new(value.to_string());
    }

    /// The color it shows for `value`: its own while that is still `value`, else `value`'s, keeping the hue when
    /// `value` is a gray (which has none).
    fn shown(&self, value: &str) -> Hsv {
        match (self.hsv, hex_to_hsv(value)) {
            (Some(h), _) if hsv_to_hex(h) == value => h,
            (Some(h), Some(next)) if next.s == 0.0 => Hsv { h: h.h, ..next },
            (_, Some(next)) => next,
            (h, None) => h.unwrap_or(Hsv { h: 0.0, s: 0.0, v: 0.0 }),
        }
    }
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut ColorState>;
type OnColor<S> = Rc<dyn Fn(&mut S, String)>;

/// A color field with a picker.
pub struct ColorPicker<'a> {
    key: String,
    value: &'a str,
    state: &'a ColorState,
    swatches: &'a [&'a str],
    size: Size,
    disabled: bool,
    label: Option<String>,
    wire: Option<Wire<'a>>,
}

/// The app's handlers: on the square, strip and presets, on opening and closing, and on the hex field.
struct Wire<'a> {
    parts: Box<dyn Fn(Piece, El) -> El + 'a>,
    toggle: Box<dyn FnOnce(Popover<'a>) -> Popover<'a> + 'a>,
    hex: Box<dyn FnOnce(TextField<'a>) -> TextField<'a> + 'a>,
}

/// A part of the picker the app's handlers go on.
#[derive(Clone, Copy)]
enum Piece {
    Square,
    Strip,
    Preset(usize),
}

impl<'a> ColorPicker<'a> {
    /// A picker over `value`, as "#rrggbb".
    pub fn new(key: impl Into<String>, value: &'a str, state: &'a ColorState) -> ColorPicker<'a> {
        ColorPicker {
            key: key.into(),
            value,
            state,
            swatches: &[],
            size: Size::Md,
            disabled: false,
            label: None,
            wire: None,
        }
    }

    /// Preset colors under the picker, as hex.
    pub fn swatches(mut self, s: &'a [&'a str]) -> ColorPicker<'a> {
        self.swatches = s;
        self
    }

    /// Small or medium (large is medium).
    pub fn size(mut self, s: Size) -> ColorPicker<'a> {
        self.size = s;
        self
    }

    pub fn disabled(mut self, on: bool) -> ColorPicker<'a> {
        self.disabled = on;
        self
    }

    /// What the color is for, for screen readers ("Label color"), when no Field names it.
    pub fn label(mut self, l: impl Into<String>) -> ColorPicker<'a> {
        self.label = Some(l.into());
        self
    }

    /// Binds it to its state in the app's; `f` hears each new color, as "#rrggbb".
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut ColorState + 'static,
        f: impl Fn(&mut S, String) + 'static,
    ) -> ColorPicker<'a> {
        let lens: Lens<S> = Rc::new(state);
        let on: OnColor<S> = Rc::new(f);
        let value = self.value.to_string();
        let swatches: Vec<String> = self.swatches.iter().map(|s| s.to_string()).collect();
        let (l_toggle, l_hex, o_hex, opening) = (lens.clone(), lens.clone(), on.clone(), value.clone());
        let parts: Box<dyn Fn(Piece, El) -> El + 'a> = Box::new(move |piece, e| {
            let (lens, on, value) = (lens.clone(), on.clone(), value.clone());
            match piece {
                Piece::Preset(i) => {
                    let hex = normalize_hex(&swatches[i]).unwrap_or_else(|| swatches[i].clone());
                    e.on_press(move |s: &mut S, _: &mut Tx| pick(s, &lens, &on, None, hex.clone()))
                }
                Piece::Square | Piece::Strip => {
                    let (l2, o2, v2) = (lens.clone(), on.clone(), value.clone());
                    let strip = matches!(piece, Piece::Strip);
                    e.on_drag(move |s: &mut S, d: &mut Drag, _: &mut Tx| {
                        if d.cancelled || d.w <= 0.0 || d.h <= 0.0 {
                            return;
                        }
                        let (x, y) = ((d.x / d.w).clamp(0.0, 1.0), (d.y / d.h).clamp(0.0, 1.0));
                        let c = lens(s).shown(&value);
                        let next = if strip {
                            Hsv { h: x * 360.0, ..c }
                        } else {
                            Hsv { s: x, v: 1.0 - y, ..c }
                        };
                        set(s, &lens, &on, next);
                    })
                    .on_key(move |s: &mut S, ev: &KeyEvent, _: &mut Tx| {
                        let step = if ev.mods.shift { 0.1 } else { 0.01 };
                        let (dx, dy) = match ev.key {
                            Key::Left => (-step, 0.0),
                            Key::Right => (step, 0.0),
                            Key::Up => (0.0, step),
                            Key::Down => (0.0, -step),
                            _ => return false,
                        };
                        let c = l2(s).shown(&v2);
                        let next = if strip {
                            Hsv {
                                h: (c.h + (dx + dy) * 360.0).clamp(0.0, 360.0),
                                ..c
                            }
                        } else {
                            Hsv {
                                s: (c.s + dx).clamp(0.0, 1.0),
                                v: (c.v + dy).clamp(0.0, 1.0),
                                ..c
                            }
                        };
                        set(s, &l2, &o2, next);
                        true
                    })
                }
            }
        });
        let toggle: Box<dyn FnOnce(Popover<'a>) -> Popover<'a> + 'a> = Box::new(move |p| {
            p.on_toggle(move |s: &mut S, on| {
                let st = l_toggle(s);
                st.open = on;
                if on {
                    st.text = TextEdit::new(opening.clone());
                }
            })
        });
        let hex: Box<dyn FnOnce(TextField<'a>) -> TextField<'a> + 'a> = Box::new(move |f| {
            let lens = l_hex.clone();
            f.on_edit(move |s: &mut S| &mut lens(s).text)
                .on_commit(move |s: &mut S, _: &mut Tx| {
                    let st = l_hex(s);
                    match normalize_hex(&st.text.text) {
                        Some(v) => pick(s, &l_hex, &o_hex, None, v),
                        // Not a color: back to the one it is.
                        None => st.text = TextEdit::new(st.hsv.map(hsv_to_hex).unwrap_or_default()),
                    }
                })
        });
        self.wire = Some(Wire { parts, toggle, hex });
        self
    }

    /// The field in place, and the picker in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let open = self.state.open && !self.disabled;
        let size = if self.size == Size::Sm { "sm" } else { "md" };
        let node = Node::new(&["button", "iro-select", "iro-color-picker"])
            .attr("data-size", Some(size))
            .flag("data-popup-open", open)
            .state(Ps::Disabled, self.disabled);
        let l = Looks::of(within.computed(), node);
        let swatch = l.part(Node::new(&["span", "iro-color-picker-swatch"]).style("background-color", self.value));
        let shown = l.part(Node::new(&["span", "iro-select-value"]));
        let trigger = decorate(row(), &l).items_center().child(decorate(el(), &swatch)).child(
            text(self.value.to_string())
                .font(font(&shown.rest))
                .color(ink(&shown.rest, "color")),
        );
        let name = match &self.label {
            Some(n) => format!("{n}: {}", self.value),
            None => self.value.to_string(),
        };
        let trigger = headless::Button::new(trigger.key(self.key.clone()))
            .disabled(self.disabled)
            .build()
            .label(name);
        let Some(Wire { parts, toggle, hex }) = self.wire.filter(|_| !self.disabled) else {
            return trigger;
        };
        let state = self.state;
        let hsv = state.shown(self.value);
        let (value, swatches, key) = (self.value, self.swatches, self.key.clone());
        let p = Popover::new(format!("{}-picker", self.key), open, trigger)
            .class("iro-color-picker-popup")
            .placement(Placement::BottomStart);
        toggle(p)
            .content(move |c| {
                let field = |inside: &Rc<Computed>| {
                    let f = TextField::new(format!("{key}-hex"), &state.text)
                        .size(Size::Sm)
                        .mono(true);
                    hex(f.label("Hex code")).build(inside)
                };
                panel(c, &key, value, hsv, swatches, field, &*parts)
            })
            .build(within, layer)
    }
}

/// Sets the color from the square, the strip or a key.
fn set<S>(s: &mut S, lens: &Lens<S>, on: &OnColor<S>, next: Hsv) {
    pick(s, lens, on, Some(next), hsv_to_hex(next));
}

/// Takes `hex` (and the HSV it came from, when it did), shows it in the hex field and tells the app.
fn pick<S>(s: &mut S, lens: &Lens<S>, on: &OnColor<S>, hsv: Option<Hsv>, hex: String) {
    let st = lens(s);
    st.hsv = hsv.or_else(|| hex_to_hsv(&hex));
    st.text = TextEdit::new(hex.clone());
    on(s, hex);
}

/// The picker: the square, the strip, the hex field `hex` builds, and the presets; `w` wires each part.
fn panel(
    c: &Rc<Computed>,
    key: &str,
    value: &str,
    hsv: Hsv,
    swatches: &[&str],
    hex: impl FnOnce(&Rc<Computed>) -> El,
    w: &dyn Fn(Piece, El) -> El,
) -> El {
    let p = Looks::of(c, Node::new(&["div", "iro-color-picker-panel"]));
    let width = p.rest.length("width", 0.0).unwrap_or(224.0);
    let hue = hsv_to_hex(Hsv { s: 1.0, v: 1.0, ..hsv });

    let square = p.part(Node::new(&["div", "iro-color-picker-square"]));
    let ring = square.part(Node::new(&["span", "iro-color-picker-thumb"]).style("background-color", value));
    let square = decorate(el(), &square)
        .w(width)
        .pixels(&field(hsv.h))
        .child(thumb(&ring, hsv.s, 1.0 - hsv.v))
        .key(format!("{key}-square"))
        .focusable(true)
        .role("slider")
        .label("Saturation and brightness")
        .range_value(f64::from((hsv.s * 100.0).round()), 0.0, 100.0)
        .a11y_value(format!(
            "Saturation {}%, brightness {}%",
            (hsv.s * 100.0).round(),
            (hsv.v * 100.0).round()
        ));

    let strip = p.part(Node::new(&["div", "iro-color-picker-strip"]));
    let knob = strip.part(Node::new(&["span", "iro-color-picker-thumb"]).style("background-color", &hue));
    let strip = decorate(el(), &strip)
        .w(width)
        .pixels(&hues())
        .child(thumb(&knob, hsv.h / 360.0, 0.5))
        .key(format!("{key}-strip"))
        .focusable(true)
        .role("slider")
        .label("Hue")
        .range_value(f64::from(hsv.h.round()), 0.0, 360.0);

    let field = hex(&p.rest);

    let mut out = decorate(col(), &p)
        .w(width)
        .child(w(Piece::Square, square))
        .child(w(Piece::Strip, strip))
        .child(field.w(width));
    if !swatches.is_empty() {
        out = out.child(presets(&p, width, key, value, swatches, &w));
    }
    out
}

/// A ring at `x`, `y` (0–1) of its square or strip, centered there.
fn thumb(l: &Looks, x: f32, y: f32) -> El {
    let size = l.rest.length("width", 0.0).unwrap_or(14.0);
    let half = size / 2.0;
    decorate(el(), l).absolute_frac(x, y).ml(-half).mt(-half)
}

/// The preset swatches, eight to a row.
fn presets(p: &Looks, width: f32, key: &str, value: &str, swatches: &[&str], w: &dyn Fn(Piece, El) -> El) -> El {
    let grid = p.part(Node::new(&["div", "iro-color-picker-swatches"]));
    let gap = grid.rest.length("column-gap", 0.0).unwrap_or(4.0);
    // Eight `1fr` columns, square: sized here so a round corner (50%) has a size to be half of.
    let side = format!("{}px", ((width - 7.0 * gap) / 8.0).max(0.0));
    let mut rows = col().gap(grid.rest.length("row-gap", 0.0).unwrap_or(gap)).w_full();
    for (r, chunk) in swatches.chunks(8).enumerate() {
        let mut line = row().gap(gap).w_full();
        for (j, swatch) in chunk.iter().enumerate() {
            let i = r * 8 + j;
            let picked = swatch.eq_ignore_ascii_case(value);
            let node = Node::new(&["button", "iro-color-picker-preset"])
                .attr("aria-pressed", Some(if picked { "true" } else { "false" }))
                .style("background-color", *swatch)
                .style("width", side.clone())
                .style("height", side.clone());
            let b = grid.part(node);
            let mut e = decorate(el(), &b);
            if b.rest.get("outline-style").is_some_and(|s| &*s != "none") {
                let px = |p: &str| b.rest.length(p, 0.0).unwrap_or(0.0);
                e = e.outline(px("outline-width"), px("outline-offset"), ink(&b.rest, "outline-color"));
            }
            let e = headless::Button::new(e.key(format!("{key}-preset-{i}")))
                .pressed(picked)
                .build()
                .label(swatch.to_string());
            line = line.child(w(Piece::Preset(i), e));
        }
        // A short last row keeps the columns.
        for _ in chunk.len()..8 {
            line = line.child(el().w((width - 7.0 * gap) / 8.0));
        }
        rows = rows.child(line);
    }
    decorate(rows, &grid)
}

// ── The square's and strip's images ───────

/// Twice the points, for a crisp edge on a 2× display.
const SCALE: u32 = 2;
const SQUARE: (u32, u32) = (224, 144);

thread_local! {
    static FIELDS: RefCell<Vec<(u32, Pixels)>> = const { RefCell::new(Vec::new()) };
    static HUES: RefCell<Option<Pixels>> = const { RefCell::new(None) };
}

/// The square at hue `h`: white mixed in toward the left and black toward the bottom, as `linear-gradient(to top,
/// #000, transparent), linear-gradient(to right, #fff, transparent)` over the hue mix in sRGB.
fn field(h: f32) -> Pixels {
    let key = h.to_bits();
    if let Some(p) = FIELDS.with_borrow(|f| f.iter().find(|(k, _)| *k == key).map(|(_, p)| p.clone())) {
        return p;
    }
    let (w, ht) = (SQUARE.0 * SCALE, SQUARE.1 * SCALE);
    let p = image(w, ht, |x, y| hsv_rgb(Hsv { h, s: x, v: 1.0 - y }));
    FIELDS.with_borrow_mut(|f| {
        if f.len() >= 8 {
            f.remove(0);
        }
        f.push((key, p.clone()));
    });
    p
}

/// The hue strip: red through the hues back to red. Its CSS stops are pure hues mixed in sRGB, which is the HSV hue
/// ramp.
fn hues() -> Pixels {
    HUES.with_borrow_mut(|h| {
        h.get_or_insert_with(|| {
            image(360 * SCALE, SCALE, |x, _| {
                hsv_rgb(Hsv {
                    h: x * 360.0,
                    s: 1.0,
                    v: 1.0,
                })
            })
        })
        .clone()
    })
}

/// An opaque image `w`×`h`, each pixel the color at its center (0–1 across and down).
fn image(w: u32, h: u32, at: impl Fn(f32, f32) -> [f32; 3]) -> Pixels {
    let mut rgba = Vec::with_capacity((w * h * 4) as usize);
    for y in 0..h {
        for x in 0..w {
            let c = at((x as f32 + 0.5) / w as f32, (y as f32 + 0.5) / h as f32);
            rgba.extend(c.map(|v| (v.clamp(0.0, 1.0) * 255.0).round() as u8));
            rgba.push(255);
        }
    }
    Pixels::from_rgba(w, h, rgba)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn hex_text_is_cleaned_up_and_what_isnt_hex_is_refused() {
        assert_eq!(normalize_hex(" #ABC ").as_deref(), Some("#aabbcc"));
        assert_eq!(normalize_hex("2a78d6").as_deref(), Some("#2a78d6"));
        assert_eq!(normalize_hex("#12345"), None);
        assert_eq!(normalize_hex("blue"), None);
    }

    #[test]
    fn hsv_goes_to_hex_and_back_without_drift() {
        assert_eq!(hex_to_hsv("#ff0000"), Some(Hsv { h: 0.0, s: 1.0, v: 1.0 }));
        assert_eq!(hex_to_hsv("#808080").map(|c| c.s), Some(0.0));
        for hex in ["#2a78d6", "#eb6834", "#1baf7a", "#000000", "#ffffff"] {
            assert_eq!(hex_to_hsv(hex).map(hsv_to_hex).as_deref(), Some(hex));
        }
    }

    #[test]
    fn a_gray_keeps_the_hue_it_was_reached_from() {
        let st = ColorState {
            hsv: Some(Hsv {
                h: 210.0,
                s: 0.5,
                v: 0.5,
            }),
            ..ColorState::default()
        };
        assert_eq!(st.shown("#808080").h, 210.0);
        assert_eq!(st.shown("#ff0000").h, 0.0);
    }
}
