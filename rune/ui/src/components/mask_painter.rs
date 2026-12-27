//! MaskPainter: paint a mask over a picture: a brush and an eraser in picture pixels, undo, invert and clear. The mask
//! is kept at the picture's own size, as one alpha byte a pixel; it shows tinted (the state's `display`: a palette
//! color and an opacity, from the toolbar's palette button), or alone, as it's saved (Mask only, B).
//! `MaskPainterState::mask` gives the opaque black-and-white pixels to save, `to_png` the PNG. The picture sits in a
//! box of a fixed height: the wheel zooms around the pointer, a right or middle drag pans, Fit (or 0) shows all of it
//! again. Keys: [ and ] change the brush, X swaps brush and eraser, B shows the mask only, Ctrl+Z undoes (ADR-0017).
//! Mirrors `web/src/components/mask-painter/MaskPainter.tsx`.
//! shortcut: the web takes those keys anywhere on the page while the painter shows; here they work while the painter
//! or one of its tools has focus (a press in the box gives it focus). Upgrade when Rune has a window-wide key handler
//! for a part of the view.
//! shortcut: the tooltips of Mask only and Undo don't name their keys (B, Ctrl+Z): IconButton has no `shortcut` yet.
//! Add them when it does.

mod mask;

use std::collections::HashMap;
use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Color, Cursor, Drag, El, Key, KeyEvent, Phase, Pixels, PointerButton, Spring, Tx, col, el, row};
use rune_headless::Placement;

use super::{
    Button, IconButton, Popover, Segmented, SegmentedOption, SegmentedSize, Size, Slider, SliderSize, Variant,
};
use crate::paint::{Looks, decorate, ink, transition};
use crate::{Within, headless, icons};

const UNDO_STEPS: usize = 12;
const ZOOM_MAX: f32 = 16.0;

/// The palette's colors, as the `--iro-<color>` tokens name them.
pub const MASK_COLORS: [&str; 9] = [
    "accent", "blue", "purple", "pink", "red", "orange", "yellow", "green", "cyan",
];

/// How the mask shows while painting; the saved mask is always black and white.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct MaskDisplay {
    /// One of `MASK_COLORS`.
    pub color: &'static str,
    /// 0.1 to 1.
    pub opacity: f32,
}

impl Default for MaskDisplay {
    fn default() -> MaskDisplay {
        MaskDisplay {
            color: "accent",
            opacity: 0.55,
        }
    }
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum MaskTool {
    #[default]
    Brush,
    Eraser,
}

/// The mask, its undo steps and the tools, the view's zoom and pan, and where the pointer is. The app keeps one per
/// picture; painters showing the same picture share it.
pub struct MaskPainterState {
    width: usize,
    height: usize,
    alpha: Vec<u8>,
    undo: Vec<Vec<u8>>,
    /// The mask as white ink, what the view shows.
    ink: Pixels,
    pub tool: MaskTool,
    /// In picture pixels.
    pub brush: f32,
    /// Mask only: white on black, as it's saved.
    pub bw: bool,
    pub display: MaskDisplay,
    zoom: f32,
    /// The picture's middle from the box's, in widths and heights of the fitted picture.
    pan: [f32; 2],
    /// The last point of the stroke being painted, in picture pixels.
    last: Option<[f32; 2]>,
    /// The brush ring: the painter it's in, and its middle on the shown picture, in points.
    ring: Option<(String, [f32; 2])>,
    /// The painter whose palette is open.
    palette: Option<String>,
    /// Each painter's box size, for the wheel.
    rooms: HashMap<String, [f32; 2]>,
}

impl MaskPainterState {
    /// An empty mask for a picture `width` × `height` pixels.
    pub fn new(width: usize, height: usize) -> MaskPainterState {
        let s = MaskPainterState {
            width,
            height,
            alpha: vec![0; width * height],
            undo: Vec::new(),
            ink: Pixels::new(),
            tool: MaskTool::Brush,
            brush: mask::default_brush(width, height),
            bw: false,
            display: MaskDisplay::default(),
            zoom: 1.0,
            pan: [0.0, 0.0],
            last: None,
            ring: None,
            palette: None,
            rooms: HashMap::new(),
        };
        s.refresh();
        s
    }

    /// Keeps painting on a saved mask: black-and-white RGBA at the picture's size.
    pub fn load(&mut self, saved: &[u8]) {
        if saved.len() == self.alpha.len() * 4 {
            self.alpha = mask::mask_to_alpha(saved);
            self.undo.clear();
            self.refresh();
        }
    }

    pub fn is_empty(&self) -> bool {
        !mask::has_ink(&self.alpha)
    }

    pub fn can_undo(&self) -> bool {
        !self.undo.is_empty()
    }

    /// The picture's size in pixels.
    pub fn size(&self) -> [usize; 2] {
        [self.width, self.height]
    }

    /// The mask as opaque black-and-white RGBA at the picture's size (white: paint here).
    pub fn mask(&self) -> Vec<u8> {
        mask::alpha_to_mask(&self.alpha)
    }

    /// The mask as a PNG.
    pub fn to_png(&self) -> Option<Vec<u8>> {
        Pixels::from_rgba(self.width as u32, self.height as u32, self.mask())
            .to_png()
            .ok()
    }

    fn max_brush(&self) -> f32 {
        (self.width.min(self.height) as f32 / 4.0).round().max(16.0)
    }

    fn refresh(&self) {
        self.ink
            .set(self.width as u32, self.height as u32, mask::alpha_to_ink(&self.alpha));
    }

    fn snapshot(&mut self) {
        self.undo.push(self.alpha.clone());
        if self.undo.len() > UNDO_STEPS {
            self.undo.remove(0);
        }
    }

    fn stroke(&mut self, from: [f32; 2], to: [f32; 2]) {
        let erase = self.tool == MaskTool::Eraser;
        mask::stroke(&mut self.alpha, self.width, from, to, self.brush, erase);
        self.refresh();
    }

    /// Steps back once; whether there was a step.
    fn step_back(&mut self) -> bool {
        let Some(prev) = self.undo.pop() else {
            return false;
        };
        self.alpha = prev;
        self.refresh();
        true
    }

    fn invert(&mut self) -> bool {
        self.snapshot();
        mask::invert(&mut self.alpha);
        self.refresh();
        true
    }

    fn clear(&mut self) -> bool {
        self.snapshot();
        self.alpha.fill(0);
        self.refresh();
        true
    }

    fn fit_view(&mut self) -> bool {
        self.zoom = 1.0;
        self.pan = [0.0, 0.0];
        false
    }

    /// The picture's fitted size (at zoom 1) in a box with `room` inside its border.
    fn fit(&self, room: [f32; 2]) -> [f32; 2] {
        let (pw, ph) = (self.width as f32, self.height as f32);
        let scale = (room[0] / pw).min(room[1] / ph).max(0.0);
        [pw * scale, ph * scale]
    }

    /// Zooms by the wheel's `dy` around `at`, a point from the box's middle in points; the picture point under it
    /// stays under it.
    fn wheel(&mut self, dy: f32, at: [f32; 2], fit: [f32; 2]) {
        let next = (self.zoom * (-dy * 0.0015).exp()).clamp(1.0, ZOOM_MAX);
        let c = [at[0] / fit[0].max(1.0), at[1] / fit[1].max(1.0)];
        let q = [(c[0] - self.pan[0]) / self.zoom, (c[1] - self.pan[1]) / self.zoom];
        self.zoom = next;
        self.pan = bounded([c[0] - q[0] * next, c[1] - q[1] * next], next);
    }
}

/// Keeps some of the picture in view: the pan stays within half the zoomed picture.
fn bounded(p: [f32; 2], zoom: f32) -> [f32; 2] {
    if zoom <= 1.0 {
        return [0.0, 0.0];
    }
    let h = zoom / 2.0;
    [p[0].clamp(-h, h), p[1].clamp(-h, h)]
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut MaskPainterState>;
type OnChange<S> = Rc<dyn Fn(&mut S, bool)>;

/// The app's side: its state, and what hears whether anything is painted after each change.
struct Hooks<S> {
    lens: Lens<S>,
    f: OnChange<S>,
}

impl<S: 'static> Hooks<S> {
    /// A press that changes the state; `g` says whether it changed the mask.
    fn act(&self, g: impl Fn(&mut MaskPainterState) -> bool + 'static) -> impl Fn(&mut S) + 'static {
        let (lens, f) = (self.lens.clone(), self.f.clone());
        move |s: &mut S| {
            let st = lens(s);
            if g(st) {
                let painted = !st.is_empty();
                f(s, painted);
            }
        }
    }
}

type Wire<'a> = Box<dyn FnOnce(MaskPainter<'a>, &Rc<Computed>, &mut Vec<El>) -> El + 'a>;

/// A mask painter over `picture` (the app's image, drawn to fill the box it's given), on the state the app keeps.
pub struct MaskPainter<'a> {
    key: String,
    picture: El,
    state: &'a MaskPainterState,
    max_height: f32,
    palette: bool,
    label: String,
    wire: Option<Wire<'a>>,
}

impl<'a> MaskPainter<'a> {
    pub fn new(key: impl Into<String>, picture: El, state: &'a MaskPainterState) -> MaskPainter<'a> {
        MaskPainter {
            key: key.into(),
            picture,
            state,
            max_height: 420.0,
            palette: false,
            label: "The mask: painted parts are redrawn".into(),
            wire: None,
        }
    }

    /// The picture box's height, in points (default 420).
    pub fn max_height(mut self, h: f32) -> MaskPainter<'a> {
        self.max_height = h;
        self
    }

    /// Shows the palette button, which changes the state's `display`.
    pub fn palette(mut self, on: bool) -> MaskPainter<'a> {
        self.palette = on;
        self
    }

    /// The mask's accessible name.
    pub fn label(mut self, l: impl Into<String>) -> MaskPainter<'a> {
        self.label = l.into();
        self
    }

    /// Binds it to its state in the app's; after each stroke, undo, invert or clear, `f` hears whether anything is
    /// painted.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut MaskPainterState + 'static,
        f: impl Fn(&mut S, bool) + 'static,
    ) -> MaskPainter<'a> {
        let hooks = Hooks {
            lens: Rc::new(state),
            f: Rc::new(f),
        };
        self.wire = Some(Box::new(move |p, c, layer| p.view(c, layer, Some(&hooks))));
        self
    }

    /// The painter in place, and its palette in `layer` while open.
    pub fn build(mut self, within: &impl Within, layer: &mut Vec<El>) -> El {
        match self.wire.take() {
            Some(w) => w(self, within.computed(), layer),
            None => self.view::<()>(within.computed(), layer, None),
        }
    }

    fn view<S: 'static>(self, within: &Rc<Computed>, layer: &mut Vec<El>, hooks: Option<&Hooks<S>>) -> El {
        let l = Looks::of(within, Node::new(&["div", "iro-mask-painter"]));
        let tools = decorate(row(), &l.part(Node::new(&["div", "iro-mask-painter-tools"])))
            .flex_wrap()
            .child(self.tool_picker(&l, hooks))
            .child(self.brush_slider(&l, hooks))
            .child(self.actions(&l, layer, hooks));
        let key = self.key.clone();
        let root = decorate(col(), &l).key(key).child(tools).child(self.canvas(&l, hooks));
        match hooks {
            Some(h) => keys(root, h),
            None => root,
        }
    }

    fn tool_picker<S: 'static>(&self, l: &Looks, hooks: Option<&Hooks<S>>) -> El {
        let option = |value: &str, label: &str, icon| {
            let mut o = SegmentedOption::new(value, label).icon(icon);
            o.title = Some(format!("{label} (X swaps)"));
            o
        };
        let tools = [
            option("brush", "Brush", &icons::PENCIL),
            option("eraser", "Eraser", &icons::ERASER),
        ];
        let value = match self.state.tool {
            MaskTool::Brush => "brush",
            MaskTool::Eraser => "eraser",
        };
        let mut s = Segmented::new(format!("{}-tool", self.key), &tools, value)
            .size(SegmentedSize::Sm)
            .label("Tool");
        if let Some(h) = hooks {
            let lens = h.lens.clone();
            s = s.on_pick(move |s: &mut S, v: &str| {
                lens(s).tool = if v == "eraser" {
                    MaskTool::Eraser
                } else {
                    MaskTool::Brush
                };
            });
        }
        s.build(&l.rest)
    }

    fn brush_slider<S: 'static>(&self, l: &Looks, hooks: Option<&Hooks<S>>) -> El {
        let st = self.state;
        let brush = l.part(Node::new(&["div", "iro-slider", "iro-mask-painter-brush"]));
        let mut s = Slider::new(format!("{}-brush", self.key), st.brush)
            .range(1.0, st.max_brush())
            .size(SliderSize::Sm)
            .aria_label("Brush size")
            .unit("px");
        if let Some(h) = hooks {
            let lens = h.lens.clone();
            s = s.on_change(move |s: &mut S, v: f32| lens(s).brush = v);
        }
        decorate(col(), &brush).max_w_frac(1.0).child(s.build(&l.rest))
    }

    /// Fit, Mask only, the palette, Undo, Invert and Clear, at the toolbar's end.
    fn actions<S: 'static>(&self, l: &Looks, layer: &mut Vec<El>, hooks: Option<&Hooks<S>>) -> El {
        let st = self.state;
        let a = l.part(Node::new(&["span", "iro-mask-painter-actions"]));
        let c = &a.rest;
        let key = |name: &str| format!("{}-{name}", self.key);
        let wire = |b: IconButton, g: fn(&mut MaskPainterState) -> bool| match hooks {
            Some(h) => b.on_press(h.act(g)),
            None => b,
        };
        // `margin-left: auto`: whatever the row leaves, at its start.
        let mut out = decorate(row(), &a).grow(1.0).justify_end();
        if st.zoom > 1.0 {
            let mut fit = Button::new(format!("Fit · {}%", (st.zoom * 100.0).round()))
                .key(key("fit"))
                .size(Size::Sm)
                .variant(Variant::Ghost)
                .icon(&icons::ASPECT_RATIO);
            if let Some(h) = hooks {
                fit = fit.on_press(h.act(MaskPainterState::fit_view));
            }
            out = out.child(fit.build(c));
        }
        let bw = IconButton::new(&icons::CONTRAST, "Mask only")
            .key(key("bw"))
            .active(st.bw);
        out = out.child(
            wire(bw, |st| {
                st.bw = !st.bw;
                false
            })
            .build(c),
        );
        if self.palette {
            out = out.child(self.palette_popover(c, layer, hooks));
        }
        let undo = IconButton::new(&icons::UNDO, "Undo")
            .key(key("undo"))
            .disabled(!st.can_undo());
        out = out.child(wire(undo, MaskPainterState::step_back).build(c));
        let invert = IconButton::new(&icons::SWAP_HORIZONTAL, "Invert the mask").key(key("invert"));
        out = out.child(wire(invert, MaskPainterState::invert).build(c));
        let clear = IconButton::new(&icons::TRASH, "Clear the mask").key(key("clear"));
        out.child(wire(clear, MaskPainterState::clear).build(c))
    }

    /// The palette button, and its popover: round swatches (a ring around the picked one) and the opacity.
    fn palette_popover<S: 'static>(&self, c: &Rc<Computed>, layer: &mut Vec<El>, hooks: Option<&Hooks<S>>) -> El {
        let st = self.state;
        let open = st.palette.as_deref() == Some(self.key.as_str());
        let trigger = IconButton::new(&icons::PALETTE, "Mask color")
            .key(format!("{}-palette-button", self.key))
            .build(c);
        let mut p = Popover::new(format!("{}-palette", self.key), open, trigger).placement(Placement::BottomEnd);
        if let Some(h) = hooks {
            let (lens, me) = (h.lens.clone(), self.key.clone());
            p = p.on_toggle(move |s: &mut S, on: bool| lens(s).palette = on.then(|| me.clone()));
        }
        let display = st.display;
        let key = self.key.clone();
        let lens = hooks.map(|h| h.lens.clone());
        p.content(move |panel| {
            let d = Looks::of(panel, Node::new(&["div", "iro-mask-painter-display"]));
            let colors = d.part(Node::new(&["div", "iro-mask-painter-colors"]));
            let mut swatches = decorate(row(), &colors).flex_wrap();
            for color in MASK_COLORS {
                let name = if color == "accent" { "The accent" } else { color };
                let picked = color == display.color;
                let node = Node::new(&["button", "iro-mask-painter-color"])
                    .attr("aria-pressed", Some(picked.to_string()))
                    .style("background-color", format!("var(--iro-{color})"));
                let sw = Looks::of(&colors.rest, node);
                let face = decorate(el(), &sw)
                    .key(format!("{key}-{color}"))
                    .cursor(Cursor::Pointer);
                let mut b = headless::Button::new(face).label(name).pressed(picked);
                if let Some(lens) = &lens {
                    let lens = lens.clone();
                    b = b.on_press(move |s: &mut S| lens(s).display.color = color);
                }
                swatches = swatches.child(b.build());
            }
            let mut opacity = Slider::new(format!("{key}-opacity"), (display.opacity * 100.0).round())
                .range(10.0, 100.0)
                .label("Opacity")
                .size(SliderSize::Sm)
                .unit("%");
            if let Some(lens) = lens {
                opacity = opacity.on_change(move |s: &mut S, v: f32| lens(s).display.opacity = v / 100.0);
            }
            decorate(col(), &d).child(swatches).child(opacity.build(&d.rest))
        })
        .build(c, layer)
    }

    /// The sunken box: the picture and the tinted mask, fitted and zoomed, and the brush's ring.
    fn canvas<S: 'static>(self, l: &Looks, hooks: Option<&Hooks<S>>) -> El {
        let st = self.state;
        let bx = l.part(Node::new(&["div", "iro-mask-painter-box"]).style("height", format!("{}px", self.max_height)));
        let border = bx.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        let radius = bx.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let sheet_l = bx.part(Node::new(&["div", "iro-mask-painter-sheet"]));
        let z = st.zoom;
        let [left, top] = [0.5 - z / 2.0 + st.pan[0], 0.5 - z / 2.0 + st.pan[1]];
        let mut sheet = el().key(format!("{}-sheet", self.key)).pin_frac(
            Some(left),
            Some(top),
            Some(1.0 - left - z),
            Some(1.0 - top - z),
        );
        // The wheel's zoom and Fit glide (clean); a drag pans exactly.
        if let Some((d, _)) = transition(&sheet_l.rest, "transform") {
            sheet = sheet.motion(Spring::new(d, 0.0));
        }
        let fill = |e: El| e.pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0));
        let mut mask = fill(el()).pixels(&st.ink).role("img").label(self.label.clone());
        if st.bw {
            // The mask as it's saved: white on black.
            sheet = sheet.child(fill(el()).fill(Color::BLACK));
        } else {
            sheet = sheet.child(fill(self.picture));
            mask = mask
                .pixels_tint(ink(&sheet_l.rest, &format!("--iro-{}", st.display.color)))
                .opacity(st.display.opacity);
        }
        if let Some(h) = hooks {
            mask = paint(mask, h, &self.key);
        }
        sheet = sheet.child(mask);
        if let Some((_, [x, y])) = st.ring.as_ref().filter(|(k, _)| *k == self.key) {
            // The fitted picture's points per picture pixel, at this zoom.
            let room = st.rooms.get(&self.key).copied().unwrap_or_default();
            let fit = st.fit([room[0] - 2.0 * border, room[1] - 2.0 * border]);
            let d = st.brush * fit[0] * z / st.width as f32;
            let ring = bx.part(
                Node::new(&["span", "iro-mask-painter-cursor"])
                    .style("width", format!("{d}px"))
                    .style("height", format!("{d}px")),
            );
            sheet = sheet.child(decorate(el(), &ring).a11y_hidden().pin(
                Some(x - d / 2.0),
                Some(y - d / 2.0),
                None,
                None,
            ));
        }
        let frame = el()
            .aspect_fit(st.width as f32 / st.height as f32)
            .max_h(self.max_height)
            .child(sheet);
        let b = decorate(col(), &bx)
            .key(format!("{}-box", self.key))
            .clip_rounded((radius - border).max(0.0))
            .child(frame)
            .focusable(true);
        match hooks {
            Some(h) => pan(b, h, self.key, border),
            None => b,
        }
    }
}

/// The mask's pointer: a primary drag paints (or erases) a stroke, and the ring follows the pointer.
fn paint<S: 'static>(mask: El, h: &Hooks<S>, key: &str) -> El {
    let (lens, f) = (h.lens.clone(), h.f.clone());
    let (move_lens, hover_lens) = (lens.clone(), lens.clone());
    let (move_key, drag_key) = (key.to_string(), key.to_string());
    let image = |st: &MaskPainterState, x: f32, y: f32, w: f32, h: f32| {
        mask::to_image_point(x, y, [0.0, 0.0, w, h], st.width as f32, st.height as f32)
    };
    mask.cursor(Cursor::Hidden)
        .on_pointer_move_local(move |s: &mut S, e, _: &mut Tx| {
            let st = move_lens(s);
            if !e.pressing {
                st.ring = Some((move_key.clone(), [e.x, e.y]));
            }
        })
        .on_hover_change(move |s: &mut S, over, _: &mut Tx| {
            let st = hover_lens(s);
            if !over && st.last.is_none() {
                st.ring = None;
            }
        })
        .on_drag(move |s: &mut S, d: &mut Drag, tx: &mut Tx| {
            let st = lens(s);
            if tx.button() != PointerButton::Primary {
                return;
            }
            let p = image(st, d.x, d.y, d.w, d.h);
            match d.phase {
                Phase::Down => {
                    st.snapshot();
                    st.stroke(p, p);
                    st.last = Some(p);
                }
                Phase::Move => {
                    tx.instant();
                    let Some(last) = st.last else { return };
                    st.stroke(last, p);
                    st.last = Some(p);
                }
                Phase::Up => {
                    if st.last.take().is_some() {
                        let painted = !st.is_empty();
                        f(s, painted);
                    }
                    return;
                }
            }
            st.ring = Some((drag_key.clone(), [d.x, d.y]));
        })
}

/// The box's pointer: a right or middle drag pans, the wheel zooms around the pointer.
fn pan<S: 'static>(b: El, h: &Hooks<S>, key: String, border: f32) -> El {
    let (lens, layout_lens, wheel_lens) = (h.lens.clone(), h.lens.clone(), h.lens.clone());
    let (layout_key, wheel_key) = (key.clone(), key);
    let inner = move |w: f32, h: f32| [w - 2.0 * border, h - 2.0 * border];
    b.pointer_buttons([PointerButton::Secondary, PointerButton::Middle])
        .on_layout_tx(move |s: &mut S, [_, _, w, h]: [f32; 4], tx: &mut Tx| {
            layout_lens(s).rooms.insert(layout_key.clone(), [w, h]);
            // Only the pointer reads it, and that runs the view itself.
            tx.live_only();
        })
        .on_drag(move |s: &mut S, d: &mut Drag, tx: &mut Tx| {
            let st = lens(s);
            if tx.button() == PointerButton::Primary {
                return;
            }
            match d.phase {
                Phase::Down => {
                    d.data_xy = st.pan;
                    st.ring = None;
                }
                Phase::Move => {
                    tx.instant();
                    let fit = st.fit(inner(d.w, d.h));
                    let to = [
                        d.data_xy[0] + d.dx / fit[0].max(1.0),
                        d.data_xy[1] + d.dy / fit[1].max(1.0),
                    ];
                    st.pan = bounded(to, st.zoom);
                }
                Phase::Up => {}
            }
        })
        .on_wheel(move |s: &mut S, e, _: &mut Tx| {
            let st = wheel_lens(s);
            let [w, h] = st.rooms.get(&wheel_key).copied().unwrap_or_default();
            let fit = st.fit(inner(w, h));
            st.wheel(e.dy, [e.x - w / 2.0, e.y - h / 2.0], fit);
            true
        })
}

/// The painter's keys: [ and ] change the brush, X swaps the tools, B shows the mask only, Ctrl+Z undoes, 0 fits.
fn keys<S: 'static>(root: El, h: &Hooks<S>) -> El {
    let (lens, f) = (h.lens.clone(), h.f.clone());
    root.on_key(move |s: &mut S, k: &KeyEvent, _: &mut Tx| {
        let st = lens(s);
        let plain = !k.mods.cmd && !k.mods.alt && !k.mods.ctrl;
        match &k.key {
            Key::Command('z') => {
                if st.step_back() {
                    let painted = !st.is_empty();
                    f(s, painted);
                }
            }
            Key::Text(t) if t == "[" || t == "]" => {
                let step = (st.brush * 0.15).round().max(1.0);
                let by = if t == "]" { step } else { -step };
                st.brush = (st.brush + by).clamp(1.0, st.max_brush());
            }
            Key::Text(t) if plain && t.eq_ignore_ascii_case("x") => {
                st.tool = match st.tool {
                    MaskTool::Brush => MaskTool::Eraser,
                    MaskTool::Eraser => MaskTool::Brush,
                };
            }
            Key::Text(t) if plain && t.eq_ignore_ascii_case("b") => st.bw = !st.bw,
            Key::Text(t) if plain && t == "0" => {
                st.fit_view();
            }
            _ => return false,
        }
        true
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_wheel_zooms_around_the_pointer_and_the_pan_stays_bounded() {
        let mut st = MaskPainterState::new(512, 640);
        let fit = [336.0, 420.0];
        // Zooming in at the middle keeps the middle.
        st.wheel(-200.0, [0.0, 0.0], fit);
        assert!(st.zoom > 1.0 && st.pan == [0.0, 0.0]);
        // Off the middle, the picture point under the pointer stays under it.
        let at = [84.0, 105.0];
        let c = [at[0] / fit[0], at[1] / fit[1]];
        let q = (c[0] - st.pan[0]) / st.zoom;
        st.wheel(-200.0, at, fit);
        assert!(((c[0] - st.pan[0]) / st.zoom - q).abs() < 1e-5);
        assert_eq!(bounded([9.0, -9.0], 2.0), [1.0, -1.0]);
        assert_eq!(bounded([0.3, 0.3], 1.0), [0.0, 0.0]);
    }

    #[test]
    fn undo_keeps_twelve_steps() {
        let mut st = MaskPainterState::new(32, 32);
        for _ in 0..20 {
            st.snapshot();
            st.stroke([16.0, 16.0], [16.0, 16.0]);
        }
        assert_eq!(st.undo.len(), UNDO_STEPS);
        assert!(st.clear() && st.is_empty());
        assert!(st.step_back() && !st.is_empty());
    }
}
