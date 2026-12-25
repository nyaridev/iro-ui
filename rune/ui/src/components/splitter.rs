//! Splitter: the line between two side-by-side panes. Drag it to change the start pane's share of the row, focus it
//! and use ← → (Shift for bigger steps), or double-click to reset. Mirrors
//! `web/src/components/splitter/Splitter.tsx`.

use std::rc::Rc;

use iro_style::Node;
use rune::{Drag, El, Key, KeyEvent, Orientation, Phase, Tx, el, row};

use crate::Within;
use crate::paint::{Looks, decorate, ink};

const STEP: f32 = 0.02;
const LARGE_STEP: f32 = 0.05;

/// What a splitter tells its app.
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum ShareChange {
    /// The share follows the drag or a key.
    Moved(f32),
    /// The drag or key press ended here: a share to save.
    Committed(f32),
    /// A double-click: usually the default share back.
    Reset,
}

/// Smallest and largest share of the row the start pane may take, and the fewest points either pane keeps.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct ShareLimits {
    pub min: f32,
    pub max: f32,
    pub min_start: f32,
    pub min_end: f32,
}

impl Default for ShareLimits {
    fn default() -> ShareLimits {
        ShareLimits {
            min: 0.2,
            max: 0.8,
            min_start: 0.0,
            min_end: 0.0,
        }
    }
}

/// `share` kept inside `limits` for a row `width` points wide. The point limits win over the share limits; when the
/// row is too narrow for both, the start pane keeps its minimum.
pub fn clamp_share(share: f32, width: f32, limits: ShareLimits) -> f32 {
    let ShareLimits {
        min,
        max,
        min_start,
        min_end,
    } = limits;
    let low = if width > 0.0 { min.max(min_start / width) } else { min };
    let high = if width > 0.0 {
        max.min(1.0 - min_end / width)
    } else {
        max
    };
    share.max(low).min(low.max(high))
}

struct Spec {
    row: String,
    share: f32,
    limits: ShareLimits,
}

type Wire = Box<dyn FnOnce(El, Spec) -> El>;

/// The app's handler, shared by the drag and the keys.
type OnChange<S> = Rc<dyn Fn(&mut S, ShareChange)>;

/// A divider between two panes of the row keyed `row`: `Splitter::new("panes", s.share).on_change(…).build(look)`.
pub struct Splitter {
    row: String,
    share: f32,
    limits: ShareLimits,
    label: String,
    wire: Option<Wire>,
}

impl Splitter {
    /// Shares are fractions of the width of the element keyed `row`, the row both panes sit in.
    pub fn new(row: impl Into<String>, share: f32) -> Splitter {
        Splitter {
            row: row.into(),
            share,
            limits: ShareLimits::default(),
            label: "Resize panes".into(),
            wire: None,
        }
    }

    pub fn limits(mut self, limits: ShareLimits) -> Splitter {
        self.limits = limits;
        self
    }

    pub fn label(mut self, l: impl Into<String>) -> Splitter {
        self.label = l.into();
        self
    }

    pub fn on_change<S: 'static>(mut self, f: impl Fn(&mut S, ShareChange) + 'static) -> Splitter {
        self.wire = Some(Box::new(move |e, spec| wire(e, spec, f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-splitter"]));
        let line = l.part(Node::new(&["span", "iro-splitter-line"]));
        let mut mark = decorate(el(), &line).self_stretch();
        // Clean shows its line only near the pointer and the keyboard, so its rest opacity comes back with them.
        if let Some(rest) = line.rest.number("opacity").filter(|o| *o < 1.0) {
            let shown = line.hover.number("opacity").unwrap_or(1.0);
            mark = mark.opacity(1.0).group_opacity(rest, shown);
        }
        // Focused from the keyboard, the line widens in the focus color: a ring from its middle out to the new width.
        let (rest_w, focus_w) = (line.rest.length("width", 0.0), line.focus.length("width", 0.0));
        if let (Some(rw), Some(fw)) = (rest_w, focus_w) {
            mark = mark.focus_ring(fw / 2.0, -rw / 2.0, ink(&line.focus, "background-color"));
        }
        // shortcut: clean's line grows from 60% tall as it shows and darkens while dragged; Rune's group scale is
        // uniform and a part has no press of its own color here. Draw them when it takes `scaleY` and group presses.
        let pct = (self.share * 100.0).round();
        let mut root = decorate(row(), &l)
            .self_stretch()
            .child(mark)
            .focusable(true)
            .role("separator")
            .orientation(Orientation::Vertical)
            .label(self.label)
            .a11y_value(format!("{pct}%"));
        if let Some(w) = self.wire {
            root = w(
                root,
                Spec {
                    row: self.row,
                    share: self.share,
                    limits: self.limits,
                },
            );
        }
        root
    }
}

/// Hands `f` the share for a step of `by` from `from`, measured against the row's width as it stands.
fn report<S: 'static>(
    tx: &mut Tx,
    f: &OnChange<S>,
    row: &str,
    limits: ShareLimits,
    from: f32,
    by: impl Fn(f32) -> f32 + 'static,
    done: bool,
) {
    let f = f.clone();
    tx.read_layout(row.to_owned(), move |s: &mut S, rect, _| {
        let width = rect.map_or(0.0, |r| r[2]);
        let next = clamp_share(from + by(width), width, limits);
        f(s, ShareChange::Moved(next));
        if done {
            f(s, ShareChange::Committed(next));
        }
    });
}

fn wire<S: 'static>(e: El, spec: Spec, f: impl Fn(&mut S, ShareChange) + 'static) -> El {
    let f: OnChange<S> = Rc::new(f);
    let Spec { row, share, limits } = spec;
    let (drag_f, drag_row) = (f.clone(), row.clone());
    e.on_drag(move |s: &mut S, d: &mut Drag, tx: &mut Tx| match d.phase {
        Phase::Down if d.clicks == 2 => {
            d.data = f32::NAN;
            drag_f(s, ShareChange::Reset);
        }
        // Moves are measured from where the drag began, so the line never jumps to the pointer.
        Phase::Down => d.data = share,
        _ if d.data.is_nan() => {}
        Phase::Move => {
            tx.instant();
            let dx = d.dx;
            report(
                tx,
                &drag_f,
                &drag_row,
                limits,
                d.data,
                move |w| if w > 0.0 { dx / w } else { 0.0 },
                false,
            );
        }
        Phase::Up if d.cancelled() => report(tx, &drag_f, &drag_row, limits, d.data, |_| 0.0, true),
        Phase::Up => {
            let dx = d.dx;
            report(
                tx,
                &drag_f,
                &drag_row,
                limits,
                d.data,
                move |w| if w > 0.0 { dx / w } else { 0.0 },
                true,
            );
        }
    })
    .on_key(move |_: &mut S, k: &KeyEvent, tx: &mut Tx| {
        let step = if k.mods.shift { LARGE_STEP } else { STEP };
        let by = match k.key {
            Key::Left => -step,
            Key::Right => step,
            _ => return false,
        };
        report(tx, &f, &row, limits, share, move |_| by, true);
        true
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    const LIMITS: ShareLimits = ShareLimits {
        min: 0.2,
        max: 0.8,
        min_start: 300.0,
        min_end: 200.0,
    };

    #[test]
    fn share_limits_hold_on_a_wide_row() {
        assert_eq!(clamp_share(0.5, 2000.0, LIMITS), 0.5);
        assert_eq!(clamp_share(0.05, 2000.0, LIMITS), 0.2);
        assert_eq!(clamp_share(0.95, 2000.0, LIMITS), 0.8);
    }

    #[test]
    fn point_limits_win_on_a_narrow_row() {
        assert_eq!(clamp_share(0.2, 1000.0, LIMITS), 0.3);
        assert_eq!(clamp_share(0.9, 1000.0, LIMITS), 0.8);
        assert_eq!(clamp_share(0.9, 800.0, LIMITS), 0.75);
    }

    #[test]
    fn too_narrow_for_both_keeps_the_start_minimum() {
        assert_eq!(clamp_share(0.5, 400.0, LIMITS), 0.75);
    }

    #[test]
    fn an_unmeasured_row_uses_the_share_limits() {
        assert_eq!(clamp_share(0.9, 0.0, LIMITS), 0.8);
    }
}
