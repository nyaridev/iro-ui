//! ResizeGrip: a handle that resizes the box it sits in. Where it sits says which way: the bottom edge for height, the
//! right edge for width, the corner for both; `side(ResizeSide::Start)` puts it on the top or left, for a box that
//! grows that way. It shows once the pointer is on that edge. Drag it, use the arrow keys (Shift: bigger steps), or double-click (Enter) to fit the box to its
//! content. The app holds the box's size; the grip says what it should become. Mirrors
//! `web/src/components/resize-grip/ResizeGrip.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Drag, El, Key, KeyEvent, Orientation, Phase, Tx, el, row};

use crate::Within;
use crate::paint::{Looks, anim, decorate, ink, transition};

const STEP: f32 = 16.0;
const LARGE_STEP: f32 = 64.0;
const MAX_FIT: [f32; 2] = [900.0, 360.0];

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ResizeAxis {
    X,
    #[default]
    Y,
    Both,
}

/// The edge it sits on: the end (right or bottom) or the start (left or top), which the box grows past.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ResizeSide {
    Start,
    #[default]
    End,
}

/// What the box should become. A `None` width or height leaves that side as it is on `To`, and gives the box its own
/// size back on `Fit`.
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Resize {
    /// A drag or a key.
    To { width: Option<f32>, height: Option<f32> },
    /// A double-click or Enter.
    Fit { width: Option<f32>, height: Option<f32> },
}

struct Spec {
    target: String,
    axis: ResizeAxis,
    grow: f32,
    fit: [Option<f32>; 2],
}

type Wire = Box<dyn FnOnce(El, Spec) -> El>;

/// The app's handler, shared by the drag and the keys.
type OnResize<S> = Rc<dyn Fn(&mut S, Resize)>;

/// A grip that resizes the box keyed `target`: `ResizeGrip::new("notes", ResizeAxis::Y).on_resize(…).build(look)`,
/// placed as the box's last child.
pub struct ResizeGrip {
    target: String,
    axis: ResizeAxis,
    side: ResizeSide,
    fit: Option<([f32; 2], [f32; 2])>,
    max_fit: [f32; 2],
    label: String,
    wire: Option<Wire>,
}

impl ResizeGrip {
    pub fn new(target: impl Into<String>, axis: ResizeAxis) -> ResizeGrip {
        ResizeGrip {
            target: target.into(),
            axis,
            side: ResizeSide::default(),
            fit: None,
            max_fit: MAX_FIT,
            label: "Resize".into(),
            wire: None,
        }
    }

    pub fn side(mut self, side: ResizeSide) -> ResizeGrip {
        self.side = side;
        self
    }

    /// The content's size and the box's own, borders included: a fit grows the box to the content where it's
    /// bigger. Without it, a fit gives the box its own size back.
    pub fn fit(mut self, content: [f32; 2], own: [f32; 2]) -> ResizeGrip {
        self.fit = Some((content, own));
        self
    }

    /// The largest size a fit picks.
    pub fn max_fit(mut self, max: [f32; 2]) -> ResizeGrip {
        self.max_fit = max;
        self
    }

    pub fn label(mut self, l: impl Into<String>) -> ResizeGrip {
        self.label = l.into();
        self
    }

    pub fn on_resize<S: 'static>(mut self, f: impl Fn(&mut S, Resize) + 'static) -> ResizeGrip {
        self.wire = Some(Box::new(move |e, spec| wire(e, spec, f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let mut grip = resize_handle(within, self.axis, self.side);
        let reset = if self.fit.is_some() {
            "fits the content"
        } else {
            "goes back to the default size"
        };
        grip = grip
            .label(format!("{}. Double-click or Enter {reset}", self.label))
            .help(format!("Drag to resize; a double-click {reset}"));
        if let Some(w) = self.wire {
            let fit = match self.fit {
                Some((content, own)) => [0, 1].map(|i| (content[i] > own[i]).then(|| content[i].min(self.max_fit[i]))),
                None => [None, None],
            };
            let grow = if self.side == ResizeSide::Start { -1.0 } else { 1.0 };
            let spec = Spec {
                target: self.target,
                axis: self.axis,
                grow,
                fit,
            };
            grip = w(grip, spec);
        }
        grip
    }
}

/// The handle alone, for a box that resizes in a way of its own: give it a label, `on_drag` and `on_key`, and make it
/// the last child of the box.
pub fn resize_handle(within: &impl Within, axis: ResizeAxis, side: ResizeSide) -> El {
    let start = side == ResizeSide::Start;
    let l = Looks::of(
        within.computed(),
        Node::new(&["div", "iro-resize-grip"])
            .attr("data-axis", Some(["x", "y", "both"][axis as usize]))
            .attr("data-side", Some(if start { "start" } else { "end" })),
    );
    let m = l.part(Node::new(&["span", "iro-resize-grip-mark"]));
    let faded = |c: &Computed, prop: &str| anim(transition(c, prop));
    let shown = m.rest.number("opacity").unwrap_or(1.0);
    let mut mark = decorate(el(), &m)
        .opacity(1.0)
        .group_opacity(shown, m.hover.number("opacity").unwrap_or(1.0))
        .group_motion(faded(&m.hover, "opacity"), faded(&m.rest, "opacity"))
        .group_press()
        .press_motion(faded(&m.active, "background-color"), faded(&m.rest, "background-color"));
    mark = match axis {
        ResizeAxis::Both => mark.press_border(ink(&m.active, "border-bottom-color")),
        _ => mark.press_fill(ink(&m.active, "background-color")),
    };
    if let Some((x, y)) = m.active.get("transform").and_then(|t| stretched(&t)) {
        mark = mark.group_press_scale_xy(x, y);
    }
    let grip = decorate(row(), &l)
        .hover_group()
        .press_group()
        .items_center()
        .justify_center()
        .focusable(true)
        .role("separator")
        .orientation(if axis == ResizeAxis::X {
            Orientation::Vertical
        } else {
            Orientation::Horizontal
        })
        .child(mark);
    let (first, last) = if start { (Some(0.0), None) } else { (None, Some(0.0)) };
    // Out of flow, along its box's whole edge or in its corner.
    match axis {
        ResizeAxis::Y => grip.pin(Some(0.0), first, Some(0.0), last),
        ResizeAxis::X => grip.pin(first, Some(0.0), last, Some(0.0)),
        // The corner's mark sits in its corner (`place-self: end` or `start`).
        ResizeAxis::Both if start => grip.items_start().justify_start().pin(first, first, last, last),
        ResizeAxis::Both => grip.items_end().justify_end().pin(first, first, last, last),
    }
}

/// `scaleX(…)` or `scaleY(…)`, as both ways.
fn stretched(transform: &str) -> Option<(f32, f32)> {
    let (axis, rest) = transform.trim().strip_prefix("scale")?.split_at_checked(1)?;
    let by = iro_style::value::number(rest.strip_prefix('(')?.strip_suffix(')')?)?;
    Some(if axis == "X" { (by, 1.0) } else { (1.0, by) })
}

/// The size after a drag or key moved the edge by `[dx, dy]`, measured against the box as it stands.
fn report<S: 'static>(tx: &mut Tx, f: &OnResize<S>, spec: &Spec, by: [f32; 2]) {
    let (f, axis, grow) = (f.clone(), spec.axis, spec.grow);
    tx.read_layout(spec.target.clone(), move |s: &mut S, rect, _| {
        let Some([_, _, w, h]) = rect else { return };
        let width = (axis != ResizeAxis::Y).then(|| (w + grow * by[0]).max(0.0));
        let height = (axis != ResizeAxis::X).then(|| (h + grow * by[1]).max(0.0));
        f(s, Resize::To { width, height });
    });
}

fn wire<S: 'static>(e: El, spec: Spec, f: impl Fn(&mut S, Resize) + 'static) -> El {
    let f: OnResize<S> = Rc::new(f);
    let spec = Rc::new(spec);
    let fit = Resize::Fit {
        width: spec.fit[0],
        height: spec.fit[1],
    };
    let (drag_f, drag_spec) = (f.clone(), spec.clone());
    e.on_drag(move |s: &mut S, d: &mut Drag, tx: &mut Tx| match d.phase {
        Phase::Down if d.clicks == 2 => drag_f(s, fit),
        // The grip rides the edge it moves, so the edge follows by however far the pointer has left the spot in the
        // grip it was pressed at.
        Phase::Move => {
            tx.instant();
            report(tx, &drag_f, &drag_spec, [d.x - d.start_x, d.y - d.start_y]);
        }
        _ => {}
    })
    .on_key(move |s: &mut S, k: &KeyEvent, tx: &mut Tx| {
        if k.key == Key::Enter {
            f(s, fit);
            return true;
        }
        let step = if k.mods.shift { LARGE_STEP } else { STEP };
        let by = match k.key {
            Key::Up => [0.0, -step],
            Key::Down => [0.0, step],
            Key::Left => [-step, 0.0],
            Key::Right => [step, 0.0],
            _ => return false,
        };
        if (by[0] != 0.0 && spec.axis == ResizeAxis::Y) || (by[1] != 0.0 && spec.axis == ResizeAxis::X) {
            return false;
        }
        report(tx, &f, &spec, by);
        true
    })
}
