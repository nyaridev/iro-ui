//! ResizeGrip: a handle that resizes the box it sits in. Where it sits says which way: bottom center for height, the
//! right edge for width, the corner for both; `side(ResizeSide::Start)` puts it on the top or left, for a box that
//! grows that way. Drag it, use the arrow keys (Shift: bigger steps), or double-click (Enter) to fit the box to its
//! content. The app holds the box's size; the grip says what it should become. Mirrors
//! `web/src/components/resize-grip/ResizeGrip.tsx`.

use std::rc::Rc;

use iro_style::Node;
use rune::{Drag, El, Key, KeyEvent, Orientation, Phase, Tx, col, el, row};

use crate::Within;
use crate::paint::{Looks, decorate};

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
        let axis = match self.axis {
            ResizeAxis::X => "x",
            ResizeAxis::Y => "y",
            ResizeAxis::Both => "both",
        };
        let side = match self.side {
            ResizeSide::Start => "start",
            ResizeSide::End => "end",
        };
        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-resize-grip"])
                .attr("data-axis", Some(axis))
                .attr("data-side", Some(side)),
        );
        let m = l.part(Node::new(&["span", "iro-resize-grip-mark"]));
        let mut mark = decorate(el(), &m);
        if let Some(rest) = m.rest.number("opacity").filter(|o| *o < 1.0) {
            let shown = m.hover.number("opacity").unwrap_or(1.0);
            mark = mark.opacity(1.0).group_opacity(rest, shown);
        }
        // shortcut: clean shows the mark while the pointer is anywhere over its box and stretches it under the pointer;
        // here it shows over the grip and keeps its length. Upgrade once Rune can light a part from an outer group.
        let start = self.side == ResizeSide::Start;
        let mut grip = decorate(row(), &l).child(mark).items_center().justify_center();
        if self.axis == ResizeAxis::Both {
            // The corner's mark sits in its corner (`place-self: end` or `start`).
            grip = if start {
                grip.items_start().justify_start()
            } else {
                grip.items_end().justify_end()
            };
        }
        let reset = if self.fit.is_some() {
            "fits the content"
        } else {
            "goes back to the default size"
        };
        grip = grip
            .focusable(true)
            .role("separator")
            .orientation(if self.axis == ResizeAxis::X {
                Orientation::Vertical
            } else {
                Orientation::Horizontal
            })
            .label(format!("{}. Double-click or Enter {reset}", self.label))
            .help(format!("Drag to resize; a double-click {reset}"));
        if let Some(w) = self.wire {
            let fit = match self.fit {
                Some((content, own)) => [0, 1].map(|i| (content[i] > own[i]).then(|| content[i].min(self.max_fit[i]))),
                None => [None, None],
            };
            let grow = if start { -1.0 } else { 1.0 };
            let spec = Spec {
                target: self.target,
                axis: self.axis,
                grow,
                fit,
            };
            grip = w(grip, spec);
        }
        // Out of flow on its box's edge, centered along it: a strip pinned to that edge holds it.
        let (first, last) = if start { (Some(0.0), None) } else { (None, Some(0.0)) };
        match self.axis {
            ResizeAxis::Y => row()
                .pin(Some(0.0), first, Some(0.0), last)
                .justify_center()
                .child(grip),
            ResizeAxis::X => col()
                .pin(first, Some(0.0), last, Some(0.0))
                .justify_center()
                .child(grip),
            ResizeAxis::Both => grip.pin(first, first, last, last),
        }
    }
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
