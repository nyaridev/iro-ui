//! ScrubField: a number as a compact field with a fill: drag sideways to change it (the field's width is the whole
//! range; Shift for fine steps), click to type it, double-click to reset. The arrow keys step it (Page Up and Down
//! ten steps), Home and End jump to the ends, Enter types. Mirrors `web/src/components/scrub-field/ScrubField.tsx`,
//! which is hand-built too: the keys are Rune's spin keys, the typing rune-headless's number field.
//! shortcut: Shift with an arrow is a single step (Rune's spin keys don't read it), and a long label is cut, not
//! ellipsized; upgrade with Rune's text overflow.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{Align, Drag, El, InputPress, Key, Phase, Tx, col, el, row, text, text_input};
use rune_headless::{NumberField as Headless, NumberFieldState};

use super::Size;
use crate::Within;
use crate::paint::{Looks, color, decorate, font, ink};

/// Pointer travel, in points, before a press counts as a drag and not a click.
const DRAG_START: f32 = 3.0;
const FINE: f64 = 0.1;
/// Seconds between the click that opened typing and one on the input that make them a double-click.
const DOUBLE: f64 = 0.5;

/// What a ScrubField keeps between frames: whether it's being typed in, and the typing.
#[derive(Clone, Debug, Default)]
pub struct ScrubState {
    pub typing: bool,
    pub number: NumberFieldState,
    /// When a click opened typing (`Tx::clock`): a second click on the input soon after is a double-click.
    opened: Option<f64>,
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut ScrubState>;
type OnValue<S> = Rc<dyn Fn(&mut S, f64)>;
type Act<S> = Rc<dyn Fn(&mut S, &mut Tx)>;
type Wire = Box<dyn FnOnce(&Spec, El, Option<(Headless, El)>) -> El>;

/// What the handlers need to know.
#[derive(Clone)]
struct Spec {
    key: String,
    value: f64,
    min: f64,
    max: f64,
    step: f64,
    reset: Option<f64>,
}

impl Spec {
    fn decimals(&self) -> usize {
        format!("{}", self.step).split_once('.').map_or(0, |(_, d)| d.len())
    }

    /// `v` snapped to the step from `min`, inside the range, keeping the step's decimals.
    fn snap(&self, v: f64) -> f64 {
        let snapped = self.min + ((v - self.min) / self.step).round() * self.step;
        let clamped = snapped.clamp(self.min, self.max);
        format!("{clamped:.*}", self.decimals()).parse().unwrap_or(clamped)
    }

    /// The value as typing starts from it.
    fn typed(&self) -> String {
        format!("{:.*}", self.decimals(), self.value)
    }

    fn input_key(&self) -> String {
        format!("{}-input", self.key)
    }
}

/// A draggable, typeable number field with a fill showing where the value sits in its range.
pub struct ScrubField<'a> {
    spec: Spec,
    state: &'a ScrubState,
    label: Option<String>,
    aria_label: Option<String>,
    unit: Option<String>,
    format: Option<fn(f64) -> String>,
    size: Size,
    disabled: bool,
    wire: Option<Wire>,
}

impl<'a> ScrubField<'a> {
    /// A field keyed `key` at `value` over `min..=max`, in steps of 1.
    pub fn new(key: impl Into<String>, value: f64, min: f64, max: f64, state: &'a ScrubState) -> ScrubField<'a> {
        ScrubField {
            spec: Spec {
                key: key.into(),
                value,
                min,
                max,
                step: 1.0,
                reset: None,
            },
            state,
            label: None,
            aria_label: None,
            unit: None,
            format: None,
            size: Size::Md,
            disabled: false,
            wire: None,
        }
    }

    pub fn step(mut self, step: f64) -> ScrubField<'a> {
        self.spec.step = step;
        self
    }

    /// Shown at the start of the field, and its accessible name.
    pub fn label(mut self, l: impl Into<String>) -> ScrubField<'a> {
        self.label = Some(l.into());
        self
    }

    /// The accessible name, when it differs from the label.
    pub fn aria_label(mut self, l: impl Into<String>) -> ScrubField<'a> {
        self.aria_label = Some(l.into());
        self
    }

    /// After the value: "px", "%".
    pub fn unit(mut self, u: impl Into<String>) -> ScrubField<'a> {
        self.unit = Some(u.into());
        self
    }

    /// Double-click goes back to it.
    pub fn default_value(mut self, v: f64) -> ScrubField<'a> {
        self.spec.reset = Some(v);
        self
    }

    /// How the value reads; the step's decimals by default.
    pub fn format(mut self, f: fn(f64) -> String) -> ScrubField<'a> {
        self.format = Some(f);
        self
    }

    pub fn size(mut self, s: Size) -> ScrubField<'a> {
        self.size = s;
        self
    }

    pub fn disabled(mut self, on: bool) -> ScrubField<'a> {
        self.disabled = on;
        self
    }

    /// Binds it to its state in the app's, and calls `f` with each new value.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut ScrubState + 'static,
        f: impl Fn(&mut S, f64) + 'static,
    ) -> ScrubField<'a> {
        let lens: Lens<S> = Rc::new(state);
        let f: OnValue<S> = Rc::new(f);
        self.wire = Some(Box::new(move |spec, root, typing| wire(spec, lens, f, root, typing)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let spec = self.spec;
        let typing = self.state.typing && !self.disabled;
        let node = Node::new(&["div", "iro-scrub"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-typing", typing)
            .attr("aria-disabled", self.disabled.then_some("true"));
        let l = Looks::of(within.computed(), node.clone());
        let shown = self.format.map_or_else(|| spec.typed(), |f| f(spec.value));
        let share = if spec.max > spec.min {
            ((spec.value.clamp(spec.min, spec.max) - spec.min) / (spec.max - spec.min)) as f32
        } else {
            0.0
        };

        // The fill runs from the start to the value, `inset` in from the field's edges. Its margins on both sides
        // keep it that far short of the end as it shrinks (the web's `max-width: calc(100% - 2 * inset)`).
        let fill = l.part(
            Node::new(&["span", "iro-scrub-fill"])
                .style("width", format!("{}%", share * 100.0))
                .style("max-width", "none"),
        );
        let inset = fill.rest.length("top", 0.0).unwrap_or(0.0);
        let mut bar = decorate(row(), &fill)
            .w_frac(share)
            .h_full()
            .ml(inset)
            .mr(inset)
            .justify_end()
            .items_center();
        // From a node without the fill's inline width, which the handle doesn't inherit.
        let handle = fill.part(Node::new(&["span", "iro-scrub-fill"]).pseudo("after"));
        if handle.rest.get("content").is_some_and(|c| &*c != "none") {
            let right = handle.rest.length("right", 0.0).unwrap_or(0.0);
            bar = bar.pr(right).child(decorate(el(), &handle));
        }
        let corner = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = l.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        let mut field = decorate(row(), &l)
            .child(row().pin(Some(0.0), Some(inset), Some(0.0), Some(inset)).child(bar))
            .clip_rounded(corner - border);
        let name = self.aria_label.clone().or(self.label.clone());

        let mut typed = None;
        if typing {
            // Its line, not the field's height, so the row can center it.
            let inp = l.part(Node::new(&["input", "iro-scrub-input"]).style("height", "auto"));
            let e = decorate(text_input(self.state.number.edit(), font(&inp.rest)), &inp)
                .key(spec.input_key())
                .single_line()
                .align(Align::End)
                .color(ink(&inp.rest, "color"))
                .selection_color(ink(&inp.rest, "--iro-selection"))
                .caret_color(
                    inp.rest
                        .color("caret-color")
                        .map_or_else(|| ink(&inp.rest, "color"), color),
                )
                .no_focus_ring();
            let h = Headless::new(&self.state.number)
                .min(spec.min)
                .max(spec.max)
                .step(spec.step)
                .select_all_on_focus(true)
                .label(name.clone().unwrap_or_else(|| "Value".into()));
            typed = Some((h, e));
        } else {
            let lab = l.part(Node::new(&["span", "iro-scrub-label"]));
            let val = l.part(Node::new(&["span", "iro-scrub-value"]));
            let mut v =
                decorate(row(), &val).child(text(shown.clone()).font(font(&val.rest)).color(ink(&val.rest, "color")));
            if let Some(u) = &self.unit {
                let unit = val.part(Node::new(&["span", "iro-scrub-unit"]));
                v = v.child(
                    decorate(row(), &unit)
                        .child(text(u.clone()).font(font(&unit.rest)).color(ink(&unit.rest, "color"))),
                );
            }
            let label = text(self.label.clone().unwrap_or_default())
                .font(font(&lab.rest))
                .color(ink(&lab.rest, "color"));
            field = field
                .child(decorate(row(), &lab).min_w(0.0).child(label).a11y_hidden())
                .child(row().grow(1.0))
                .child(v.a11y_hidden());
        }

        field = field
            .key(spec.key.clone())
            .role("slider")
            .range_value(spec.value, spec.min, spec.max)
            .a11y_value(match &self.unit {
                Some(u) => format!("{shown} {u}"),
                None => shown,
            });
        if let Some(n) = name {
            field = field.label(n);
        }
        if self.disabled {
            field = field.disabled(true);
        } else if !typing {
            field = keyboard_ring(field, within.computed(), node.clone());
        }

        field = match (self.wire, typed) {
            (Some(w), typed) if !self.disabled => w(&spec, field, typed),
            (_, Some((h, e))) => field.child(typing_row(h.input(e).build())),
            (_, None) => field,
        };
        // While it's typed in, `data-typing` gives it the focused field's edge and ring.
        col().items_stretch().child(field)
    }
}

/// The typing input across the field, its line centered in it.
fn typing_row(input: El) -> El {
    row().grow(1.0).h_full().items_center().child(input)
}

/// The keyboard focus the field shows when it isn't typed in: the style's outline (which `decorate` draws), or its
/// focus ring.
fn keyboard_ring(el: El, parent: &Rc<Computed>, node: Node) -> El {
    let focus = parent.child(node.state(Ps::Focus, true).state(Ps::FocusVisible, true));
    let outline = focus.get("outline-style").is_some_and(|s| &*s != "none")
        && focus.length("outline-width", 0.0).unwrap_or(0.0) > 0.0;
    if outline {
        return el;
    }
    match focus
        .get("box-shadow")
        .and_then(|v| iro_style::value::shadows(&v, focus.current()))
        .and_then(|s| s.into_iter().rev().find(|s| !s.inset && s.spread > 0.0))
    {
        Some(r) => el.focus_ring(r.spread, 0.0, color(r.color)),
        None => el,
    }
}

/// The handlers: the drag, the keys and click to type on the field; the typing's commit, Escape and the
/// double-click's second press on the input.
fn wire<S: 'static>(spec: &Spec, lens: Lens<S>, f: OnValue<S>, root: El, typing: Option<(Headless, El)>) -> El {
    let set: OnValue<S> = {
        let spec = spec.clone();
        Rc::new(move |s: &mut S, v: f64| f(s, spec.snap(v)))
    };
    // Leaves typing and gives the field its focus back.
    let close: Act<S> = {
        let (lens, key) = (lens.clone(), spec.key.clone());
        Rc::new(move |s: &mut S, tx: &mut Tx| {
            let st = lens(s);
            st.typing = false;
            st.opened = None;
            tx.focus(key.clone(), true);
        })
    };

    if let Some((h, input)) = typing {
        let (l, sp, set_, close_) = (lens.clone(), spec.clone(), set.clone(), close.clone());
        let input = input.on_input_press(move |s: &mut S, press: &InputPress, tx: &mut Tx| {
            let opened = l(s).opened.take();
            let double = opened.is_some_and(|t| press.clicks() == 1 && tx.clock() - t < DOUBLE);
            match sp.reset.filter(|_| double) {
                Some(v) => {
                    set_(s, v);
                    close_(s, tx);
                    true
                }
                None => false,
            }
        });
        let (l1, l2, l3) = (lens.clone(), lens.clone(), lens);
        let (set_, sp) = (set, spec.clone());
        let (c1, c2, c3) = (close.clone(), close.clone(), close);
        let h = h
            .input(input)
            .on_edit(move |s: &mut S| &mut l1(s).number)
            .on_commit_tx(move |s: &mut S, v: Option<f64>, tx: &mut Tx| {
                if let Some(v) = v {
                    set_(s, v);
                }
                c1(s, tx);
            })
            .on_focus_change(move |s: &mut S, focused, _: &mut Tx| {
                if !focused {
                    l2(s).typing = false;
                }
            })
            .on_key(move |s: &mut S, ev: &rune::KeyEvent, tx: &mut Tx| match ev.key {
                Key::Escape => {
                    // Leave without the typed text: the blur that follows would commit it.
                    l3(s).number.set_value_formatted(Some(sp.value), sp.typed());
                    c2(s, tx);
                    true
                }
                // The number field commits first; then the field takes the focus back.
                Key::Enter => {
                    c3(s, tx);
                    false
                }
                _ => false,
            });
        return root.child(typing_row(h.build()));
    }

    let open = {
        let (spec, lens) = (spec.clone(), lens);
        move |s: &mut S, tx: &mut Tx, by_click: bool| {
            let st = lens(s);
            st.typing = true;
            st.opened = by_click.then(|| tx.clock());
            st.number.set_value_formatted(Some(spec.value), spec.typed());
            tx.focus(spec.input_key(), true);
        }
    };
    let open = Rc::new(open);
    let span = spec.max - spec.min;
    let (set1, set2, set3) = (set.clone(), set.clone(), set);
    let (open1, open2) = (open.clone(), open);
    let (sp1, sp2, sp3) = (spec.clone(), spec.clone(), spec.clone());
    root.on_step(move |s: &mut S, delta, _| set1(s, sp1.value + f64::from(delta) * sp1.step))
        .on_step_limit(move |s: &mut S, to_max, _| set2(s, if to_max { sp2.max } else { sp2.min }))
        .on_key(move |s: &mut S, ev, tx: &mut Tx| {
            if ev.key == Key::Enter {
                open1(s, tx, false);
                return true;
            }
            false
        })
        .on_drag(move |s: &mut S, d: &mut Drag, tx: &mut Tx| match d.phase {
            Phase::Down => {
                d.data = sp3.value as f32;
                d.data_xy[0] = 0.0;
            }
            Phase::Move => {
                if d.data_xy[0] == 0.0 && d.dx.abs() < DRAG_START {
                    return;
                }
                d.data_xy[0] = 1.0;
                let fine = if d.press_mods.shift { FINE } else { 1.0 };
                let w = f64::from(d.w.max(1.0));
                set3(s, f64::from(d.data) + f64::from(d.dx) / w * span * fine);
            }
            // A press that didn't move is a click: it opens typing.
            Phase::Up => {
                if !d.cancelled && d.data_xy[0] == 0.0 {
                    open2(s, tx, true);
                }
            }
        })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn values_snap_to_the_step_and_stay_in_range() {
        let s = Spec {
            key: "z".into(),
            value: 0.35,
            min: 0.0,
            max: 1.0,
            step: 0.05,
            reset: None,
        };
        assert_eq!(s.snap(0.37), 0.35);
        assert_eq!(s.snap(0.38), 0.4);
        assert_eq!(s.snap(1.7), 1.0);
        assert_eq!(s.typed(), "0.35");
    }
}
