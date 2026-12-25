//! ImageFramer: a picture placed on a canvas of another size, the canvas at its aspect ratio with a rule-of-thirds
//! grid and the picture where the frame puts it. Drag or the arrow keys move it within the room it has (Shift for
//! bigger steps); + and − zoom; 0 centers it. A drag shows on screen and is committed on release, so one drag is one
//! change. Mirrors `web/src/components/image-framer/ImageFramer.tsx`.
//! shortcut: clean brightens the grid while the canvas has keyboard focus too; here only under the pointer and while
//! dragged. Upgrade once Rune lights a part from its group's focus.

mod frame;

use std::rc::Rc;

use iro_style::Node;
use rune::{Cursor, Drag, El, Key, KeyEvent, Phase, Spring, Tx, col, el};

pub use frame::{FrameResize, ImageFrame, MAX_ZOOM, frame_placement, frame_room};

use crate::Within;
use crate::paint::{Looks, decorate, transition};

/// What a drag shows before it's committed. The app keeps one per framer.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct ImageFramerState {
    draft: Option<ImageFrame>,
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut ImageFramerState>;
type OnChange<S> = Rc<dyn Fn(&mut S, ImageFrame)>;
type Wire = Box<dyn FnOnce(El, Spec) -> El>;

#[derive(Clone, Copy)]
struct Spec {
    image: [f32; 2],
    canvas: [f32; 2],
    frame: ImageFrame,
    movable: bool,
}

/// The frame moved by a distance in canvas pixels.
fn moved(image: [f32; 2], canvas: [f32; 2], from: ImageFrame, dx: f32, dy: f32) -> ImageFrame {
    let [rw, rh] = frame_room(image, canvas, from);
    ImageFrame {
        x: if rw > 0.5 {
            (from.x + dx / rw).clamp(-1.0, 1.0)
        } else {
            from.x
        },
        y: if rh > 0.5 {
            (from.y + dy / rh).clamp(-1.0, 1.0)
        } else {
            from.y
        },
        ..from
    }
}

/// A picture on a canvas: `ImageFramer::new("framer", picture, [512.0, 640.0], [1216.0, 832.0], frame, &s.framer)`.
pub struct ImageFramer<'a> {
    key: String,
    picture: El,
    image: [f32; 2],
    canvas: [f32; 2],
    frame: ImageFrame,
    state: &'a ImageFramerState,
    alt: String,
    overlay: Option<El>,
    fill: Option<String>,
    max_height: f32,
    wire: Option<Wire>,
}

impl<'a> ImageFramer<'a> {
    /// `image` and `canvas` are sizes in pixels; `picture` is the app's image, stretched to where the frame puts it.
    pub fn new(
        key: impl Into<String>,
        picture: El,
        image: [f32; 2],
        canvas: [f32; 2],
        frame: ImageFrame,
        state: &'a ImageFramerState,
    ) -> ImageFramer<'a> {
        ImageFramer {
            key: key.into(),
            picture,
            image,
            canvas,
            frame,
            state,
            alt: "The picture".into(),
            overlay: None,
            fill: None,
            max_height: 300.0,
            wire: None,
        }
    }

    /// What the picture is, for its accessible name.
    pub fn alt(mut self, a: impl Into<String>) -> ImageFramer<'a> {
        self.alt = a.into();
        self
    }

    /// Drawn over the picture and placed with it (a mask).
    pub fn overlay(mut self, o: El) -> ImageFramer<'a> {
        self.overlay = Some(o);
        self
    }

    /// What shows where the picture doesn't cover the canvas (a CSS color).
    pub fn fill(mut self, f: impl Into<String>) -> ImageFramer<'a> {
        self.fill = Some(f.into());
        self
    }

    /// The canvas's height at most, in points (default 300); it's never wider than its container.
    pub fn max_height(mut self, h: f32) -> ImageFramer<'a> {
        self.max_height = h;
        self
    }

    /// Binds it to its state in the app's, and calls `f` with each committed frame: a released drag or a key.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut ImageFramerState + 'static,
        f: impl Fn(&mut S, ImageFrame) + 'static,
    ) -> ImageFramer<'a> {
        let lens: Lens<S> = Rc::new(state);
        let f: OnChange<S> = Rc::new(f);
        self.wire = Some(Box::new(move |e, spec| wire(e, spec, lens, f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let shown = self.state.draft.unwrap_or(self.frame);
        let dragging = self.state.draft.is_some();
        let [cw, ch] = self.canvas;
        let [left, top, w, h] = frame_placement(self.image, self.canvas, shown);
        let [rw, rh] = frame_room(self.image, self.canvas, shown);
        let movable = shown.resize != FrameResize::Stretch && (rw > 0.5 || rh > 0.5);
        let mut node = Node::new(&["div", "iro-image-framer"]).flag("data-movable", movable);
        if let Some(f) = &self.fill {
            node = node.style("background-color", f.clone());
        }
        let l = Looks::of(within.computed(), node);
        let border = l.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);

        let mut picture = el()
            .pin_frac(
                Some(left / cw),
                Some(top / ch),
                Some(1.0 - (left + w) / cw),
                Some(1.0 - (top + h) / ch),
            )
            .child(self.picture.pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)));
        if let Some(o) = self.overlay {
            picture = picture.child(o.pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)));
        }
        let pic = l.part(Node::new(&["div", "iro-image-framer-picture"]));
        // Keys, a zoom and a new fit glide (clean); a drag follows the pointer exactly.
        if let Some((d, _)) = transition(&pic.rest, "left").filter(|_| !dragging) {
            picture = picture.motion(Spring::new(d, 0.0));
        }

        // Rule of thirds: faint at rest, brighter under the pointer, brightest while dragged (`:active`).
        let grid = l.part(Node::new(&["div", "iro-image-framer-grid"]));
        let mut lines = el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0));
        for axis in ["x", "y"] {
            for n in [1.0, 2.0] {
                let span = grid.part(Node::new(&["span"]).attr("data-axis", Some(axis)));
                let line = decorate(el(), &span);
                lines = lines.child(if axis == "x" {
                    line.pin_frac(Some(n / 3.0), Some(0.0), None, Some(0.0))
                } else {
                    line.pin_frac(Some(0.0), Some(n / 3.0), Some(0.0), None)
                });
            }
        }
        let opacity = |c: &iro_style::Computed| c.number("opacity").unwrap_or(1.0);
        let (rest, hover) = if dragging {
            (opacity(&grid.active), opacity(&grid.active))
        } else {
            (opacity(&grid.rest), opacity(&grid.hover))
        };
        if rest < 1.0 || hover < 1.0 {
            lines = lines.opacity(1.0).group_opacity(rest, hover);
        }

        let ratio = cw / ch;
        let mut root = decorate(el(), &l)
            .key(self.key)
            .aspect_fit(ratio)
            .max_w(self.max_height * ratio)
            .max_h(self.max_height)
            .clip_rounded((radius - border).max(0.0))
            .child(picture)
            .child(lines)
            .focusable(true)
            .role("group")
            .label(format!(
                "{} on the {}×{} canvas. Arrow keys move it, plus and minus zoom, 0 centers it.",
                self.alt, cw, ch
            ));
        if movable {
            root = root.cursor(if dragging { Cursor::Grabbing } else { Cursor::Grab });
        }
        if let Some(w) = self.wire {
            root = w(
                root,
                Spec {
                    image: self.image,
                    canvas: self.canvas,
                    frame: self.frame,
                    movable,
                },
            );
        }
        // `margin-inline: auto`: centered in its container.
        col().w_full().items_center().child(root)
    }
}

fn wire<S: 'static>(e: El, spec: Spec, lens: Lens<S>, f: OnChange<S>) -> El {
    let (drag_lens, drag_f) = (lens, f.clone());
    let Spec {
        image,
        canvas,
        frame,
        movable,
    } = spec;
    e.on_drag(move |s: &mut S, d: &mut Drag, tx: &mut Tx| {
        if !movable {
            return;
        }
        match d.phase {
            // Moves are measured from the frame the drag began on, so it never drifts.
            Phase::Down => d.data_rect = [frame.zoom, frame.x, frame.y, 0.0],
            Phase::Move => {
                tx.instant();
                let [zoom, x, y, _] = d.data_rect;
                let from = ImageFrame { zoom, x, y, ..frame };
                let per_point = if d.w > 0.0 { canvas[0] / d.w } else { 0.0 };
                let (dx, dy) = ((d.x - d.start_x) * per_point, (d.y - d.start_y) * per_point);
                drag_lens(s).draft = Some(moved(image, canvas, from, dx, dy));
            }
            Phase::Up => {
                if let Some(draft) = drag_lens(s).draft.take()
                    && !d.cancelled()
                {
                    drag_f(s, draft);
                }
            }
        }
    })
    .on_key(move |s: &mut S, k: &KeyEvent, _: &mut Tx| {
        let step = if k.mods.shift { 0.25 } else { 0.05 } * canvas[0].max(canvas[1]);
        let zoomable = frame.resize != FrameResize::Stretch;
        let zoom = |by: f32| ImageFrame {
            zoom: (frame.zoom + by).clamp(1.0, MAX_ZOOM),
            ..frame
        };
        let next = match &k.key {
            Key::Left if movable => moved(image, canvas, frame, -step, 0.0),
            Key::Right if movable => moved(image, canvas, frame, step, 0.0),
            Key::Up if movable => moved(image, canvas, frame, 0.0, -step),
            Key::Down if movable => moved(image, canvas, frame, 0.0, step),
            Key::Text(t) if zoomable && (t == "+" || t == "=") => zoom(0.1),
            Key::Text(t) if zoomable && t == "-" => zoom(-0.1),
            Key::Text(t) if t == "0" => ImageFrame {
                zoom: 1.0,
                x: 0.0,
                y: 0.0,
                ..frame
            },
            _ => return false,
        };
        f(s, next);
        true
    })
}
