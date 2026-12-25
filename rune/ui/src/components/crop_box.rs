//! CropBox: a crop box over a picture, like an image editor's. Drag inside it to move it, drag a handle to resize it
//! (at a ratio when one is set), drag outside it to draw a new one; the arrow keys move it while it has focus (Shift
//! for bigger steps). The rest of the picture is dimmed; a rule-of-thirds grid shows while dragging, its size in
//! pixels while dragging or pointed at, and both turn red while it's under `min`. A drag shows on screen and is
//! committed on release, so one drag is one change. The picture itself never changes: the box is in its pixels.
//! `read_only` only shows the box. Mirrors `web/src/components/crop-box/CropBox.tsx`.
//! shortcut: the web holds a released box for 1.5 s while a parent that saves first catches up; here the app's state
//! changes in the release's own handler, so there's nothing to wait for. Add it if a parent ever answers later.

mod geometry;

use std::rc::Rc;

use iro_style::value::{call, shadows, split};
use iro_style::{Computed, Node};
use rune::{Cursor, Drag, El, Key, KeyEvent, Phase, Spring, Tx, el, row, text};

pub use geometry::CropRect;
use geometry::{Handle, MIN_CROP, move_rect, resize_rect, settle, span_rect};

use crate::Within;
use crate::paint::{Looks, color, decorate, font, ink, transition};

/// The size a crop should have at least.
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum MinCrop {
    /// Its short side.
    Side(f32),
    /// Its width and its height, each.
    Size(f32, f32),
}

impl MinCrop {
    fn under(self, w: f32, h: f32) -> bool {
        match self {
            MinCrop::Side(s) => w.min(h) < s,
            MinCrop::Size(mw, mh) => w < mw || h < mh,
        }
    }

    fn text(self) -> String {
        match self {
            MinCrop::Side(s) => format!("{s}"),
            MinCrop::Size(w, h) => format!("{w}×{h}"),
        }
    }
}

/// What a drag shows before it's committed, and the room the box was laid out in. The app keeps one per box.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct CropBoxState {
    draft: Option<CropRect>,
    room: Option<[f32; 2]>,
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut CropBoxState>;
type OnChange<S> = Rc<dyn Fn(&mut S, CropRect)>;
type Wire = Box<dyn FnOnce(El, Spec) -> El>;

/// What the handlers need of the box as it was built.
#[derive(Clone)]
struct Spec {
    size: [f32; 2],
    value: CropRect,
    shown: CropRect,
    ratio: Option<f32>,
    /// The room kept around the picture for the handles, and the root's padding (top, right, bottom, left).
    pad: f32,
    padding: [f32; 4],
    /// Each handle's grab area, in `Handle::ALL`'s order.
    handles: [[f32; 2]; 8],
}

impl Spec {
    /// The picture's scale and its top-left in the root, for a root `w` × `h`.
    fn fit(&self, w: f32, h: f32) -> (f32, [f32; 2]) {
        fit(self.size, self.pad, self.padding, w, h)
    }

    /// What a press at `p` (picture pixels) takes: a handle (corners above sides, as the style stacks them), the box,
    /// or neither, which draws a new one.
    fn target(&self, p: [f32; 2], scale: f32) -> Target {
        let r = self.shown;
        let corners = [Handle::Nw, Handle::Ne, Handle::Se, Handle::Sw];
        let order = corners.into_iter().chain([Handle::N, Handle::E, Handle::S, Handle::W]);
        for handle in order {
            let i = Handle::ALL.iter().position(|h| *h == handle).unwrap_or(0);
            let [fx, fy] = handle.spot();
            let [hw, hh] = self.handles[i].map(|v| v / 2.0 / scale);
            let (cx, cy) = (r.x + fx * r.w, r.y + fy * r.h);
            if (p[0] - cx).abs() <= hw && (p[1] - cy).abs() <= hh {
                return Target::Handle(handle);
            }
        }
        if p[0] >= r.x && p[0] <= r.x + r.w && p[1] >= r.y && p[1] <= r.y + r.h {
            Target::Move
        } else {
            Target::Draw
        }
    }
}

/// The picture's scale and its top-left in a root `w` × `h` with `padding` (top, right, bottom, left), `pad` kept
/// around it for the handles.
fn fit(size: [f32; 2], pad: f32, padding: [f32; 4], w: f32, h: f32) -> (f32, [f32; 2]) {
    let [t, r, b, l] = padding;
    let (cw, ch) = (w - l - r, h - t - b);
    let scale = if cw > pad && ch > pad {
        ((cw - pad) / size[0]).min((ch - pad) / size[1])
    } else {
        0.0
    };
    let (sw, sh) = (size[0] * scale, size[1] * scale);
    (scale, [l + (cw - sw) / 2.0, t + (ch - sh) / 2.0])
}

#[derive(Clone, Copy, PartialEq)]
enum Target {
    Handle(Handle),
    Move,
    Draw,
}

impl Target {
    /// Kept in the drag's scratch between its phases.
    fn code(self) -> f32 {
        match self {
            Target::Handle(h) => Handle::ALL.iter().position(|x| *x == h).unwrap_or(0) as f32,
            Target::Move => 8.0,
            Target::Draw => 9.0,
        }
    }

    fn of(code: f32) -> Target {
        match code as usize {
            i @ 0..8 => Target::Handle(Handle::ALL[i]),
            8 => Target::Move,
            _ => Target::Draw,
        }
    }
}

/// A crop box over `picture` (the app's image, as large as the box allows), keyed `key`:
/// `CropBox::new("crop", picture, [512.0, 640.0], rect, &s.crop).on_change(…).build(look)`.
pub struct CropBox<'a> {
    key: String,
    picture: El,
    size: [f32; 2],
    value: CropRect,
    state: &'a CropBoxState,
    ratio: Option<f32>,
    min: Option<MinCrop>,
    read_only: bool,
    style: Vec<(&'static str, String)>,
    wire: Option<Wire>,
}

impl<'a> CropBox<'a> {
    /// `size` is the picture's width and height in pixels, upright; `value` the crop in them.
    pub fn new(
        key: impl Into<String>,
        picture: El,
        size: [f32; 2],
        value: CropRect,
        state: &'a CropBoxState,
    ) -> CropBox<'a> {
        CropBox {
            key: key.into(),
            picture,
            size,
            value,
            state,
            ratio: None,
            min: None,
            read_only: false,
            style: Vec::new(),
            wire: None,
        }
    }

    /// Width over height to keep; `None` is free.
    pub fn ratio(mut self, r: Option<f32>) -> CropBox<'a> {
        self.ratio = r;
        self
    }

    /// The size the crop should have at least.
    pub fn min(mut self, m: MinCrop) -> CropBox<'a> {
        self.min = Some(m);
        self
    }

    /// Only shows the box.
    pub fn read_only(mut self, on: bool) -> CropBox<'a> {
        self.read_only = on;
        self
    }

    /// An inline style property, as the web's `style` prop sets one (`padding`, `background`).
    pub fn css(mut self, prop: &'static str, value: impl Into<String>) -> CropBox<'a> {
        self.style.push((prop, value.into()));
        self
    }

    /// Binds it to its state in the app's, and calls `f` with each committed crop: a released drag or an arrow key.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut CropBoxState + 'static,
        f: impl Fn(&mut S, CropRect) + 'static,
    ) -> CropBox<'a> {
        let lens: Lens<S> = Rc::new(state);
        let f: OnChange<S> = Rc::new(f);
        self.wire = Some(Box::new(move |e, spec| wire(e, spec, lens, f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let ro = self.read_only;
        let shown = self.state.draft.unwrap_or(self.value);
        let dragging = self.state.draft.is_some();
        let (w, h) = (shown.w.round(), shown.h.round());
        let under = self.min.is_some_and(|m| m.under(w, h));
        let mut node = Node::new(&["div", "iro-crop-box"])
            .flag("data-readonly", ro)
            .flag("data-dragging", dragging)
            .flag("data-under", under);
        for (prop, value) in &self.style {
            node = node.style(prop, value.clone());
        }
        let l = Looks::of(within.computed(), node);
        let [sw, sh] = self.size;
        let pad = if ro { 0.0 } else { 12.0 };
        let padding =
            ["top", "right", "bottom", "left"].map(|s| l.rest.length(&format!("padding-{s}"), 0.0).unwrap_or(0.0));
        // The scale it's shown at, once the room is known.
        let scale = self
            .state
            .room
            .map_or(0.0, |[w, h]| fit(self.size, pad, padding, w, h).0);
        let frac = |r: CropRect| [r.x / sw, r.y / sh, 1.0 - (r.x + r.w) / sw, 1.0 - (r.y + r.h) / sh];
        let [fl, ft, fr, fb] = frac(shown);
        // Keys and a new ratio glide the box (clean); a drag follows the pointer exactly.
        let rect_l = l.part(Node::new(&["div", "iro-crop-box-rect"]));
        let glide = transition(&rect_l.rest, "left").map(|(d, _)| Spring::new(d, 0.0));
        let glides = |e: El| match glide {
            Some(s) => e.motion(s),
            None => e,
        };

        // The dimmed rest of the picture: four bands around the box (the web's huge outline, clipped to it).
        let dim = l
            .part(Node::new(&["div", "iro-crop-box-dim"]))
            .part(Node::new(&["div"]));
        let shade = ink(&dim.rest, "outline-color");
        let band = |pin: [Option<f32>; 4]| glides(el().pin_frac(pin[0], pin[1], pin[2], pin[3]).fill(shade));
        let bands = [
            [Some(0.0), Some(0.0), Some(0.0), Some(1.0 - ft)],
            [Some(0.0), Some(1.0 - fb), Some(0.0), Some(0.0)],
            [Some(0.0), Some(ft), Some(1.0 - fl), Some(fb)],
            [Some(1.0 - fr), Some(ft), Some(0.0), Some(fb)],
        ];

        let mut rect = glides(decorate(el(), &rect_l).pin_frac(Some(fl), Some(ft), Some(fr), Some(fb)));
        let mut handles = [[0.0; 2]; 8];
        if !ro {
            rect = rect.cursor(Cursor::Move);
            if dragging {
                for n in [1.0, 2.0] {
                    for axis in ["x", "y"] {
                        let g = rect_l.part(Node::new(&["span", "iro-crop-box-grid"]).attr("data-axis", Some(axis)));
                        // Keyed: they come and go ahead of the handles.
                        let line = decorate(el(), &g).key(format!("{}-grid-{axis}{n}", self.key));
                        rect = rect.child(if axis == "x" {
                            line.pin_frac(Some(n / 3.0), Some(0.0), None, Some(0.0))
                        } else {
                            line.pin_frac(Some(0.0), Some(n / 3.0), Some(0.0), None)
                        });
                    }
                }
            }
            for (i, handle) in Handle::ALL.into_iter().enumerate() {
                let (mark, size) = handle_el(&rect_l, handle);
                handles[i] = size;
                rect = rect.child(mark);
            }
            rect = rect.child(size_chip(&rect_l, scale, self.size, shown, under, self.min));
        }

        let picture = el()
            .aspect_fit(sw / sh)
            .child(self.picture.pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)))
            .children(bands.map(band))
            .child(rect);
        // The picture as large as it fits, centered, with room around it for the handles.
        let room = row()
            .w_full()
            .h_full()
            .padding(pad / 2.0)
            .items_center()
            .justify_center()
            .child(picture);
        let label = if ro {
            format!("Cropped to {w} × {h} px")
        } else {
            let below = match self.min {
                Some(m) if under => format!(", under {} px", m.text()),
                _ => String::new(),
            };
            format!("Crop box, {w} × {h} px{below}. Drag to move or resize it, or draw a new one; arrow keys move it.")
        };
        let mut root = decorate(row(), &l).key(self.key).role("group").label(label).child(room);
        if ro {
            return root;
        }
        root = root.focusable(true).cursor(Cursor::Crosshair);
        match self.wire {
            Some(w) => w(
                root,
                Spec {
                    size: self.size,
                    value: self.value,
                    shown,
                    ratio: self.ratio,
                    pad,
                    padding,
                    handles,
                },
            ),
            None => root,
        }
    }
}

/// A handle, and the size of its grab area: the box at its spot on the box's edge, and (clean) its mark, the bracket
/// or bar its `::before` draws.
fn handle_el(rect: &Looks, handle: Handle) -> (El, [f32; 2]) {
    let node = Node::new(&["span", "iro-crop-box-handle"]).attr("data-handle", Some(handle.name()));
    let h = rect.part(node.clone());
    let (w, ht) = (
        h.rest.length("width", 0.0).unwrap_or(10.0),
        h.rest.length("height", 0.0).unwrap_or(10.0),
    );
    let [fx, fy] = handle.spot();
    let cursor = match handle {
        Handle::N | Handle::S => Cursor::ResizeNs,
        Handle::E | Handle::W => Cursor::ResizeEw,
        Handle::Ne | Handle::Sw => Cursor::ResizeNesw,
        Handle::Nw | Handle::Se => Cursor::ResizeNwse,
    };
    let mut e = decorate(el(), &h)
        .pin_frac(Some(fx), Some(fy), None, None)
        .ml(-w / 2.0)
        .mt(-ht / 2.0)
        .cursor(cursor);
    let before = h.part(node.pseudo("before"));
    if before.rest.get("content").is_some_and(|c| &*c != "none") {
        let at = |side: &str| {
            before
                .rest
                .get(side)
                .filter(|v| &**v != "auto")
                .and_then(|_| before.rest.length(side, 0.0))
        };
        let mut mark = decorate(el(), &before).pin(at("left"), at("top"), at("right"), at("bottom"));
        if let Some(s) = drop_shadow(&before.rest) {
            mark = mark.drop_shadow(s.x, s.y, s.blur, color(s.color));
        }
        e = e.child(mark);
    }
    (e, [w, ht])
}

/// `filter: drop-shadow(…)`'s shadow.
fn drop_shadow(c: &Computed) -> Option<iro_style::value::Shadow> {
    let f = c.get("filter")?;
    split(&f, None).iter().find_map(|one| match call(one)? {
        ("drop-shadow", a) => shadows(a, c.current())?.into_iter().next(),
        _ => None,
    })
}

/// The size on its chip: inside the box at its bottom left, or under it (over it at the picture's bottom) when the
/// box is small, kept from running off the picture's end. Quiet until it matters: dragging, under `min`, or pointed at.
fn size_chip(rect: &Looks, scale: f32, size: [f32; 2], shown: CropRect, under: bool, min: Option<MinCrop>) -> El {
    let (pw, ph) = (size[0] * scale, size[1] * scale);
    let measured = scale > 0.0;
    let tight = measured && (shown.w * scale < 120.0 || shown.h * scale < 44.0);
    let low = (shown.y + shown.h) * scale > ph - 24.0;
    let end = measured && shown.x * scale > pw - 110.0;
    let place = if !tight {
        "inside"
    } else if low {
        "above"
    } else {
        "below"
    };
    let c = rect.part(
        Node::new(&["span", "iro-crop-box-size"])
            .attr("data-place", Some(place))
            .flag("data-end", end),
    );
    let mut words = format!("{} × {}", shown.w.round(), shown.h.round());
    if let Some(m) = min.filter(|_| under) {
        words.push_str(&format!(" < {}", m.text()));
    }
    let len = |side: &str| c.rest.length(side, 0.0);
    let mut chip = decorate(row(), &c)
        .items_center()
        .child(text(words).font(font(&c.rest)).color(ink(&c.rest, "color")))
        .a11y_hidden();
    chip = match place {
        "inside" => chip.pin(len("left"), None, None, len("bottom")),
        _ => {
            let side = if end {
                chip.pin(None, None, Some(0.0), None)
            } else {
                chip.pin(Some(0.0), None, None, None)
            };
            if place == "below" {
                side.top_frac(1.0)
            } else {
                side.bottom_frac(1.0)
            }
        }
    };
    let rest = c.rest.number("opacity").unwrap_or(1.0);
    let hover = c.hover.number("opacity").unwrap_or(1.0);
    if rest < 1.0 {
        chip = chip.opacity(1.0).group_opacity(rest, hover);
    }
    chip
}

fn wire<S: 'static>(e: El, spec: Spec, lens: Lens<S>, f: OnChange<S>) -> El {
    let spec = Rc::new(spec);
    let (drag_lens, drag_f, drag_spec) = (lens.clone(), f.clone(), spec.clone());
    let measure = lens.clone();
    e.on_layout(move |s: &mut S, r: [f32; 4]| {
        let st = measure(s);
        let room = Some([r[2], r[3]]);
        if st.room != room {
            st.room = room;
        }
    })
    .on_drag(move |s: &mut S, d: &mut Drag, tx: &mut Tx| {
        let spec = &drag_spec;
        let (scale, origin) = spec.fit(d.w, d.h);
        if scale <= 0.0 {
            return;
        }
        let at = |x: f32, y: f32| [(x - origin[0]) / scale, (y - origin[1]) / scale];
        match d.phase {
            Phase::Down => {
                let p = at(d.x, d.y);
                let target = spec.target(p, scale);
                d.data = target.code();
                // From the box as it shows, and for a new box, from the press.
                let r = spec.shown;
                d.data_rect = [r.x, r.y, r.w, r.h];
                d.data_xy = p;
            }
            Phase::Move => {
                tx.instant();
                let [x, y, w, h] = d.data_rect;
                let from = CropRect { x, y, w, h };
                let p = at(d.x, d.y);
                let (dx, dy) = (p[0] - d.data_xy[0], p[1] - d.data_xy[1]);
                let draft = match Target::of(d.data) {
                    Target::Draw => span_rect(d.data_xy, p, spec.size, spec.ratio, MIN_CROP),
                    Target::Move => move_rect(from, dx, dy, spec.size),
                    Target::Handle(handle) => resize_rect(from, handle, dx, dy, spec.size, spec.ratio, MIN_CROP),
                };
                drag_lens(s).draft = Some(draft);
            }
            Phase::Up => {
                let Some(draft) = drag_lens(s).draft.take() else {
                    return;
                };
                if !d.cancelled() {
                    drag_f(s, settle(draft, spec.size));
                }
            }
        }
    })
    .on_key(move |s: &mut S, k: &KeyEvent, _: &mut Tx| {
        let step = (spec.size[0].max(spec.size[1]) / 200.0).round().max(1.0) * if k.mods.shift { 10.0 } else { 1.0 };
        let (dx, dy) = match k.key {
            Key::Left => (-step, 0.0),
            Key::Right => (step, 0.0),
            Key::Up => (0.0, -step),
            Key::Down => (0.0, step),
            _ => return false,
        };
        f(s, settle(move_rect(spec.value, dx, dy, spec.size), spec.size));
        true
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn spec() -> Spec {
        Spec {
            size: [512.0, 640.0],
            value: CropRect::new(56.0, 80.0, 400.0, 400.0),
            shown: CropRect::new(56.0, 80.0, 400.0, 400.0),
            ratio: None,
            pad: 12.0,
            padding: [8.0; 4],
            handles: [[24.0, 24.0]; 8],
        }
    }

    #[test]
    fn fits_the_picture_in_the_room_left_for_the_handles() {
        // The web Lab's box: 376 × 288 with 8 of padding shows the picture 208 × 260.
        let (scale, origin) = spec().fit(376.0, 288.0);
        assert!((scale * 640.0 - 260.0).abs() < 1e-3, "{scale}");
        assert!(
            (origin[0] - 84.0).abs() < 1e-3 && (origin[1] - 14.0).abs() < 1e-3,
            "{origin:?}"
        );
    }

    #[test]
    fn a_press_takes_a_corner_before_a_side_then_the_box_then_draws() {
        let s = spec();
        let scale = 0.40625;
        assert!(s.target([56.0, 80.0], scale) == Target::Handle(Handle::Nw));
        assert!(s.target([256.0, 480.0], scale) == Target::Handle(Handle::S));
        assert!(s.target([256.0, 280.0], scale) == Target::Move);
        assert!(s.target([10.0, 600.0], scale) == Target::Draw);
    }
}
