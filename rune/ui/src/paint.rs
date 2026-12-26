//! Paints a computed CSS box onto a Rune element: size, padding, border, corners, fill, shadows and focus ring, with
//! what changes under the pointer, while pressed and in keyboard focus, and the transitions between them.

use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

use iro_style::value::{Ease, call, shadows, split, transition_longhands, transitions};
use iro_style::{Computed, Node, Ps, Rgba};
use rune::{Anim, Color, Cursor, Curve, Easing, El, Family, Shadow, Spring, TextStyle};

use crate::fonts;

// ── Colors ────────────────────────────────

fn linear(c: f32) -> f32 {
    if c <= 0.04045 {
        c / 12.92
    } else {
        ((c + 0.055) / 1.055).powf(2.4)
    }
}

/// A CSS color as Rune's linear-light color.
pub fn color(c: Rgba) -> Color {
    Color {
        r: linear(c.r),
        g: linear(c.g),
        b: linear(c.b),
        a: c.a,
    }
}

/// A property's color, transparent when unset.
pub fn ink(c: &Computed, prop: &str) -> Color {
    c.color(prop).map_or(Color::TRANSPARENT, color)
}

// ── States ────────────────────────────────

/// An element's values at rest and in the states Rune paints by itself: under the pointer, pressed, and focused
/// from the keyboard.
pub struct Looks {
    pub rest: Rc<Computed>,
    pub hover: Rc<Computed>,
    pub active: Rc<Computed>,
    pub focus: Rc<Computed>,
    /// A part of another element: its hover and press are that element's (`.label:hover > .box`), so they paint
    /// through Rune's hover group.
    pub group: bool,
}

impl Looks {
    pub fn of(parent: &Rc<Computed>, node: Node) -> Looks {
        let disabled = node.states.has(Ps::Disabled);
        let rest = parent.child(node.clone());
        let (hover, active) = if disabled {
            (rest.clone(), rest.clone())
        } else {
            let hover = node.clone().state(Ps::Hover, true);
            (parent.child(hover.clone()), parent.child(hover.state(Ps::Active, true)))
        };
        let focus = parent.child(node.state(Ps::Focus, true).state(Ps::FocusVisible, true));
        Looks {
            rest,
            hover,
            active,
            focus,
            group: false,
        }
    }

    /// A part inside it, in the same states: what its parent's hover or press changes in it.
    pub fn part(&self, node: Node) -> Looks {
        Looks {
            rest: self.rest.child(node.clone()),
            hover: self.hover.child(node.clone()),
            active: self.active.child(node.clone()),
            focus: self.focus.child(node),
            group: true,
        }
    }
}

// ── Box ───────────────────────────────────

fn px(c: &Computed, prop: &str) -> f32 {
    c.length(prop, 0.0).unwrap_or(0.0)
}

const SIDES: [&str; 4] = ["top", "right", "bottom", "left"];

fn border_widths(c: &Computed) -> [f32; 4] {
    SIDES.map(|s| {
        let style = c.get(&format!("border-{s}-style"));
        if style.as_deref().is_none_or(|v| v == "none" || v == "hidden") {
            0.0
        } else {
            px(c, &format!("border-{s}-width"))
        }
    })
}

/// The border's one color: that of the first side drawn (top, right, bottom, left), so a lone `border-bottom` or a
/// fill's `border-right` keeps its own; else the top's.
fn border_color(c: &Computed) -> Color {
    let widths = border_widths(c);
    let side = SIDES
        .iter()
        .zip(widths)
        .find(|(_, w)| *w > 0.0)
        .map_or("top", |(s, _)| *s);
    ink(c, &format!("border-{side}-color"))
}

/// The corner radii; a percentage is of the box's width (`50%` on a square is a circle).
fn radii(c: &Computed, width: f32) -> [f32; 4] {
    ["top-left", "top-right", "bottom-right", "bottom-left"]
        .map(|k| c.length(&format!("border-{k}-radius"), width).unwrap_or(0.0))
}

/// A size property in points, `None` for `auto` and what isn't a length; a percentage in `frac`.
fn size(c: &Computed, prop: &str) -> Option<Result<f32, f32>> {
    let v = c.get(prop)?;
    let d = iro_style::value::dim(&v)?;
    if d.pct != 0.0 && d.px == 0.0 && d.num == 0.0 && d.em == 0.0 {
        return Some(Err(d.pct / 100.0));
    }
    Some(Ok(d.px(c.font_size(), 0.0)))
}

/// `scale(0.97)`, or the `scale` property.
fn scale(c: &Computed) -> Option<f32> {
    if let Some(s) = c.number("scale") {
        return Some(s);
    }
    let t = c.get("transform")?;
    split(&t, None).iter().find_map(|f| match call(f)? {
        ("scale", a) => iro_style::value::number(split(a, Some(',')).first()?),
        _ => None,
    })
}

fn brightness(c: &Computed) -> Option<f32> {
    let f = c.get("filter")?;
    split(&f, None).iter().find_map(|one| match call(one)? {
        ("brightness", a) => iro_style::value::number(a),
        _ => None,
    })
}

/// Paints the box: everything a component's CSS says about its root that a Rune element takes.
pub fn decorate(mut el: El, l: &Looks) -> El {
    let c = &*l.rest;
    let [bt, br, bb, bl] = border_widths(c);
    let pad = SIDES.map(|s| px(c, &format!("padding-{s}")));
    let border_box = c.is("box-sizing", "border-box");
    // Rune's sizes are the border box; CSS's default is the content box.
    let extra_h = if border_box { 0.0 } else { pad[0] + pad[2] + bt + bb };
    let extra_w = if border_box { 0.0 } else { pad[1] + pad[3] + bl + br };
    match size(c, "height") {
        Some(Ok(h)) => el = el.h(h + extra_h),
        Some(Err(f)) => el = el.h_frac(f),
        None => {}
    }
    let mut outer_w = 0.0;
    match size(c, "width") {
        Some(Ok(w)) => {
            outer_w = w + extra_w;
            el = el.w(outer_w)
        }
        Some(Err(f)) => el = el.w_frac(f),
        None => {}
    }
    // Margins in points; `auto` and percentages are left to the layout.
    for (side, set) in [
        ("top", El::mt as fn(El, f32) -> El),
        ("right", El::mr),
        ("bottom", El::mb),
        ("left", El::ml),
    ] {
        if let Some(Ok(m)) = size(c, &format!("margin-{side}"))
            && m != 0.0
        {
            el = set(el, m);
        }
    }
    if let Some(Ok(h)) = size(c, "min-height") {
        el = el.min_h(h + extra_h);
    }
    if let Some(Ok(w)) = size(c, "min-width") {
        el = el.min_w(w + extra_w);
    }
    if let Some(Ok(w)) = size(c, "max-width") {
        el = el.max_w(w + extra_w);
    }
    el = el.pt(pad[0]).pr(pad[1]).pb(pad[2]).pl(pad[3]);

    if [bt, br, bb, bl].iter().any(|w| *w > 0.0) {
        let col = border_color(c);
        // shortcut: dashes and gaps three widths long, near a browser's but not its exact pattern; match it when an
        // edge must line up dash for dash.
        if c.get("border-top-style").is_some_and(|s| &*s == "dashed") {
            el = el.border_dash(3.0 * bt, 3.0 * bt);
        }
        el = if bt == br && br == bb && bb == bl {
            el.border(bt, col)
        } else {
            el.border_sides([bt, br, bb, bl], col)
        };
        el = el.border_layout();
        let (hover, press) = (border_color(&l.hover), border_color(&l.active));
        if hover != col {
            el = if l.group {
                el.group_border(hover)
            } else {
                el.hover_border(hover)
            };
        }
        if press != hover {
            el = el.press_border(press);
        }
    }
    let r = radii(c, outer_w);
    el = if r.iter().all(|v| *v == r[0]) {
        el.radius(r[0])
    } else {
        el.corners(r)
    };

    let fill = ink(c, "background-color");
    if fill.a > 0.0 {
        el = el.fill(fill);
    }
    let (hover, press) = (ink(&l.hover, "background-color"), ink(&l.active, "background-color"));
    // A filled element keeps its hover fill even where it matches: a row picked under the pointer (its fill now the
    // hover's) then eases from the hover it showed, as the browser's color does, instead of losing the hover at once
    // and fading up from its old fill.
    if hover != fill || fill.a > 0.0 {
        el = if l.group {
            el.group_fill(hover)
        } else {
            el.hover_fill(hover)
        };
    }
    // A part takes its press from its group; an element of its own is a group for its parts.
    el = if l.group { el.group_press() } else { el.hover_group() };
    if press != hover {
        el = el.press_fill(press);
    }
    if let Some(b) = brightness(&l.hover).filter(|b| (*b - 1.0).abs() > 1e-3) {
        el = el.hover_brightness(b);
    }
    if let Some(b) = brightness(&l.active).filter(|b| (*b - 1.0).abs() > 1e-3) {
        el = el.press_brightness(b);
    }
    if let Some(s) = scale(&l.active).filter(|s| (*s - 1.0).abs() > 1e-3) {
        el = el.press_scale(s);
    }
    // Growing under the pointer (a slider's thumb).
    if !l.group
        && let Some(s) = scale(&l.hover).filter(|s| (*s - 1.0).abs() > 1e-3)
    {
        el = el.hover_scale(s);
    }
    if let Some(o) = c.number("opacity").filter(|o| *o < 1.0) {
        el = el.opacity(o);
    }
    // CSS paints its first shadow on top, Rune its last: a ring's gap (`0 0 0 2px bg, 0 0 0 4px color`) needs that order.
    for s in c
        .get("box-shadow")
        .and_then(|v| shadows(&v, c.current()))
        .unwrap_or_default()
        .into_iter()
        .rev()
    {
        el = el.box_shadow(shadow(s));
    }
    el = focus_ring(el, &l.focus);
    el = match c.get("cursor").as_deref() {
        Some("pointer") => el.cursor(Cursor::Pointer),
        Some("not-allowed") => el.cursor(Cursor::NotAllowed),
        Some("text") => el.cursor(Cursor::Text),
        Some("col-resize") => el.cursor(Cursor::ResizeColumn),
        Some("ew-resize") => el.cursor(Cursor::ResizeEw),
        Some("ns-resize") => el.cursor(Cursor::ResizeNs),
        Some("nwse-resize") => el.cursor(Cursor::ResizeNwse),
        _ => el,
    };
    el = layout(el, c);
    motion(el, l)
}

/// Gives `el` only the inset shadows of `c`'s `box-shadow`. For a part with no fill whose outer shadows its parent
/// clips away: Rune draws an outer shadow under the whole element, where it would show through.
pub(crate) fn inset_shadows(mut el: El, c: &Computed) -> El {
    for s in inset_only(c.get("box-shadow").as_deref(), c.current()) {
        el = el.box_shadow(shadow(s));
    }
    el
}

/// The inset shadows of a `box-shadow` value, last first (Rune paints its last shadow on top).
fn inset_only(value: Option<&str>, current: Rgba) -> Vec<iro_style::value::Shadow> {
    let all = value.and_then(|v| shadows(v, current)).unwrap_or_default();
    all.into_iter().rev().filter(|s| s.inset).collect()
}

fn shadow(s: iro_style::value::Shadow) -> Shadow {
    Shadow {
        x: s.x,
        y: s.y,
        blur: s.blur,
        spread: s.spread,
        color: color(s.color),
        inset: s.inset,
    }
}

/// The keyboard focus ring: the outline `:focus-visible` gives, or none.
fn focus_ring(el: El, focus: &Computed) -> El {
    let style = focus.get("outline-style");
    let width = px(focus, "outline-width");
    if style.as_deref().is_none_or(|s| s == "none") || width <= 0.0 {
        return el.no_focus_ring();
    }
    el.focus_ring(width, px(focus, "outline-offset"), ink(focus, "outline-color"))
}

/// The ring of a part that takes focus itself (a row's button, a scroll viewport): its own `:focus-visible`, which a
/// part's looks don't hold, since their states are its parent's.
pub(crate) fn own_focus_ring(el: El, parent: &Rc<Computed>, node: Node) -> El {
    focus_ring(
        el,
        &parent.child(node.state(Ps::Focus, true).state(Ps::FocusVisible, true)),
    )
}

/// Flex alignment and gaps.
fn layout(mut el: El, c: &Computed) -> El {
    el = match c.get("align-items").as_deref() {
        Some("center") => el.items_center(),
        Some("flex-start" | "start") => el.items_start(),
        Some("flex-end" | "end") => el.items_end(),
        Some("baseline") => el.items_baseline(),
        _ => el,
    };
    el = match c.get("justify-content").as_deref() {
        Some("center") => el.justify_center(),
        Some("space-between") => el.justify_between(),
        Some("flex-end" | "end") => el.justify_end(),
        _ => el,
    };
    // A grid box of one cell (`display: grid; place-items: center`) lays out as a centered row.
    let grid = c.get("display").is_some_and(|d| d.ends_with("grid"));
    if grid && c.is("justify-items", "center") {
        el = el.justify_center();
    }
    let (row, column) = (px(c, "row-gap"), px(c, "column-gap"));
    if row > 0.0 || column > 0.0 {
        el = el.gaps(row, column);
    }
    if let Some(g) = c.number("flex-grow").filter(|g| *g > 0.0) {
        el = el.grow(g);
    }
    el
}

// ── Motion ────────────────────────────────

thread_local! {
    /// `linear()` stops, kept for the program's life: Rune's easing takes them as `'static`, and the styles name
    /// only a handful.
    static STOPS: RefCell<HashMap<Vec<u32>, &'static [[f32; 2]]>> = RefCell::default();
}

pub(crate) fn easing(e: &Ease) -> Easing {
    match e {
        Ease::Linear => Easing::LINEAR,
        Ease::Cubic(a, b, c, d) => Easing::cubic(*a, *b, *c, *d),
        Ease::Steps(..) => Easing::LINEAR,
        Ease::Stops(stops) => {
            let key: Vec<u32> = stops.iter().flat_map(|s| [s[0].to_bits(), s[1].to_bits()]).collect();
            let kept = STOPS.with(|m| {
                *m.borrow_mut()
                    .entry(key)
                    .or_insert_with(|| Box::leak(stops.clone().into_boxed_slice()))
            });
            Easing::Piecewise(kept)
        }
    }
}

/// A shader's spec, made once per name: Rune hashes a spec's text to find its compiled pipeline, and a backdrop or a
/// feedback is built every frame it plays.
pub(crate) fn shader(name: &'static str, wgsl: &'static str) -> rune::ShaderSpec {
    thread_local! {
        static SPECS: RefCell<HashMap<&'static str, rune::ShaderSpec>> = RefCell::default();
    }
    SPECS.with(|m| {
        m.borrow_mut()
            .entry(name)
            .or_insert_with(|| rune::ShaderSpec::new(wgsl))
            .clone()
    })
}

/// The transition a property changes on, as `(duration, easing)`; none when it takes no time (as under reduced
/// motion), so a spring is never built without one.
pub fn transition(c: &Computed, prop: &str) -> Option<(f32, Ease)> {
    let duration = c.get("transition-duration");
    let list = match c.get("transition") {
        Some(t) => transitions(&t, duration.as_deref()),
        None => transition_longhands(
            &c.get("transition-property")?,
            duration.as_deref(),
            c.get("transition-timing-function").as_deref(),
            c.get("transition-delay").as_deref(),
        ),
    };
    let t = list
        .iter()
        .find(|t| t.property == prop)
        .or_else(|| list.iter().find(|t| t.property == "all"))?;
    (t.duration > 0.0).then(|| (t.duration, t.ease.clone()))
}

/// A Rune animation from a CSS transition.
pub fn anim(t: Option<(f32, Ease)>) -> Anim {
    match t {
        Some((d, e)) if d > 0.0 => Anim::new(Curve::Tween {
            duration: d,
            easing: easing(&e),
        }),
        _ => Anim::new(Curve::Instant),
    }
}

/// Hover and press fade on the box's own transitions: in on the state's, out on the rest's (CSS takes the
/// transition of the state it's going to).
fn motion(el: El, l: &Looks) -> El {
    let prop = "background-color";
    let rest = transition(&l.rest, prop);
    let el = el.hover_motion(anim(transition(&l.hover, prop)), anim(rest.clone()));
    let el = el.press_motion(
        anim(transition(&l.active, "transform")),
        anim(transition(&l.hover, "transform")),
    );
    // Changes that rebuild the view (checked, picked) glide on a spring as long as the CSS transition.
    match rest {
        Some((d, _)) => el.motion(Spring::new(d, 0.0)),
        _ => el,
    }
}

// ── Text ──────────────────────────────────

/// The text style an element's font properties give.
pub fn font(c: &Computed) -> TextStyle {
    let size = c.font_size();
    let weight = match c.get("font-weight").as_deref() {
        Some("bold") => 700.0,
        Some("normal") | None => 400.0,
        Some(w) => iro_style::value::number(w).unwrap_or(400.0),
    };
    let mut style = TextStyle::new(size, weight);
    if let Some(list) = c.get("font-family") {
        style = style.family(family(&list));
    }
    style.line_height = match c.get("line-height").as_deref() {
        Some("normal") | None => 0.0,
        Some(v) => match iro_style::value::dim(v) {
            Some(d) if d.px == 0.0 && d.em == 0.0 && d.pct == 0.0 => d.num * size,
            Some(d) => d.px(size, size),
            None => 0.0,
        },
    };
    style.tracking = c.length("letter-spacing", 0.0).unwrap_or(0.0);
    // Even digits, for counts that change in place.
    if c.get("font-variant-numeric")
        .is_some_and(|v| v.contains("tabular-nums"))
    {
        style.features = "'tnum' 1";
    }
    style
}

/// A CSS family list as one Rune knows: the bundled fonts under their own names, the rest as written.
fn family(list: &str) -> Family {
    thread_local! {
        static KEPT: RefCell<HashMap<String, Family>> = RefCell::default();
    }
    KEPT.with(|m| {
        *m.borrow_mut().entry(list.to_string()).or_insert_with(|| {
            let names: Vec<String> = split(list, Some(','))
                .iter()
                .map(|n| fonts::alias(n.trim().trim_matches('"')))
                .collect();
            Family::intern(&names.join(", "))
        })
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn inset_only_drops_outer_shadows_and_reverses() {
        let glow = "0 0 7px #ff0000, inset 0 0 0 1px #0000ff, inset 0 0 18px #00ff00";
        let kept = inset_only(Some(glow), Rgba::TRANSPARENT);
        assert_eq!(kept.iter().map(|s| s.blur).collect::<Vec<_>>(), [18.0, 0.0]);
        assert!(inset_only(Some("none"), Rgba::TRANSPARENT).is_empty());
        assert!(inset_only(None, Rgba::TRANSPARENT).is_empty());
    }
}
