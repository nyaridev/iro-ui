//! ImageCompare: two pictures in one box, to see what changed between them. Flip shows one at a time and a click (or
//! Space while focused) switches, so the eye catches the difference in place; the slider puts B under A with a line
//! dragged (or moved with ← →) to reveal one or the other; side by side puts them next to each other. Both fit the same
//! box, so pictures of one size line up exactly, and a corner tag says which is which. Give it a height. Its dialog
//! holds the three ways and a line on the one picked. Mirrors `web/src/components/image-compare/ImageCompare.tsx` and
//! `ImageCompareDialog.tsx`.

use std::rc::Rc;

use iro_style::value::{call, number, split, transitions};
use iro_style::{Computed, Node};
use rune::{Anim, AnimExt, Curve, El, Pixels, SurfaceFit, TxHandler, el, row};

use super::section_title::words;
use super::{Dialog, Segmented, SegmentedOption, SegmentedSize, glyph};
use crate::paint::{Looks, anim, decorate, transition};
use crate::{Within, headless, icons};

/// The way to compare.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ImageCompareMode {
    #[default]
    Flip,
    Slider,
    Side,
}

impl ImageCompareMode {
    /// Its name on the web (`data-mode`), which a Segmented picks it by.
    pub fn name(self) -> &'static str {
        match self {
            ImageCompareMode::Flip => "flip",
            ImageCompareMode::Slider => "slider",
            ImageCompareMode::Side => "side",
        }
    }

    pub fn of(name: &str) -> Option<ImageCompareMode> {
        [ImageCompareMode::Flip, ImageCompareMode::Slider, ImageCompareMode::Side]
            .into_iter()
            .find(|m| m.name() == name)
    }
}

/// One of the two pictures.
#[derive(Clone, Debug)]
pub struct ImageCompareSide {
    pub picture: Pixels,
    /// Its tag and accessible name: "A · euler".
    pub label: String,
}

/// What a compare box keeps, held by the app: which picture flip shows, where the slider's line is (0–100) and whether
/// it's being dragged.
#[derive(Clone, Debug, PartialEq)]
pub struct ImageCompareState {
    pub show_b: bool,
    pub at: f32,
    dragging: bool,
}

impl Default for ImageCompareState {
    fn default() -> ImageCompareState {
        ImageCompareState {
            show_b: false,
            at: 50.0,
            dragging: false,
        }
    }
}

type Lens<S> = Rc<dyn Fn(&mut S) -> &mut ImageCompareState>;

/// The handlers, wired to the app's state.
struct Wired {
    flip: TxHandler,
    slide: Box<dyn FnOnce(headless::Slider) -> headless::Slider>,
}

/// Two pictures in one box: `ImageCompare::new("compare", &s.compare, &a, &b, ImageCompareMode::Slider)
/// .state(|s: &mut App| &mut s.compare).build(look).h(320.0)`.
pub struct ImageCompare<'a> {
    key: String,
    state: ImageCompareState,
    a: &'a ImageCompareSide,
    b: &'a ImageCompareSide,
    mode: ImageCompareMode,
    handle_label: String,
    class: Option<&'static str>,
    wire: Option<Box<dyn FnOnce() -> Wired + 'a>>,
}

impl<'a> ImageCompare<'a> {
    pub fn new(
        key: impl Into<String>,
        state: &ImageCompareState,
        a: &'a ImageCompareSide,
        b: &'a ImageCompareSide,
        mode: ImageCompareMode,
    ) -> ImageCompare<'a> {
        ImageCompare {
            key: key.into(),
            state: state.clone(),
            a,
            b,
            mode,
            handle_label: "Where the images meet".into(),
            class: None,
            wire: None,
        }
    }

    /// The slider's accessible name.
    pub fn handle_label(mut self, l: impl Into<String>) -> ImageCompare<'a> {
        self.handle_label = l.into();
        self
    }

    /// Where its state lives in the app's: a flip and the slider change it.
    pub fn state<S: 'static>(mut self, lens: impl Fn(&mut S) -> &mut ImageCompareState + 'static) -> ImageCompare<'a> {
        self.wire = Some(wire(Rc::new(lens)));
        self
    }

    /// One more class on the box (the dialog's).
    fn class(mut self, c: &'static str) -> ImageCompare<'a> {
        self.class = Some(c);
        self
    }

    pub fn build(mut self, within: &impl Within) -> El {
        let mut names = vec!["div", "iro-image-compare"];
        names.extend(self.class);
        let l = Looks::of(
            within.computed(),
            Node::new(&names).attr("data-mode", Some(self.mode.name())),
        );
        let corner = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let wired = self.wire.take().map(|w| w());
        let inner = match self.mode {
            ImageCompareMode::Side => self.side(&l),
            ImageCompareMode::Flip => self.flip(&l, wired.map(|w| w.flip)),
            ImageCompareMode::Slider => self.slider(&l, wired.map(|w| w.slide)),
        };
        decorate(rune::col(), &l)
            .items_stretch()
            .clip_rounded(corner)
            .child(inner.grow(1.0).min_h(0.0))
    }

    fn side(&self, l: &Looks) -> El {
        let s = l.part(Node::new(&["div", "iro-image-compare-side"]));
        // shortcut: always two columns; the web stacks them in a box under 30rem wide (a container query), which
        // wants the box's width before its layout.
        let mut e = decorate(row(), &s).items_stretch();
        for side in [self.a, self.b] {
            let c = s.part(Node::new(&["div", "iro-image-compare-cell"]));
            e = e.child(
                decorate(el(), &c)
                    .grow(1.0)
                    .flex_basis(0.0)
                    .min_w(0.0)
                    .child(picture(&side.picture).role("img").label(side.label.clone()))
                    .child(tag(&c, &side.label, false)),
            );
        }
        e
    }

    fn flip(&self, l: &Looks, flip: Option<TxHandler>) -> El {
        let show_b = self.state.show_b;
        let f = l.part(Node::new(&["button", "iro-image-compare-flip"]));
        let a = Node::new(&["img"]).flag("data-hidden", show_b);
        let mut b = Node::new(&["img"]).flag("data-hidden", !show_b);
        b.prev = Some(Box::new(a.clone()));
        let shown = if show_b { self.b } else { self.a };
        let content = decorate(el(), &f)
            .child(shown_or_not(&f, a, &self.a.picture).key(format!("{}-a", self.key)))
            .child(shown_or_not(&f, b, &self.b.picture).key(format!("{}-b", self.key)))
            .child(tag(&f, &shown.label, false))
            .child(tag(&f, "Click to switch", true));
        // Named by its tags, so the name holds the text on screen.
        let content = content.label(format!("{} Click to switch", shown.label));
        let mut button = headless::Button::new(content);
        if let Some(h) = flip {
            button = button.on_press(h);
        }
        button.build().key(format!("{}-flip", self.key))
    }

    fn slider(&self, l: &Looks, slide: Option<Box<dyn FnOnce(headless::Slider) -> headless::Slider>>) -> El {
        let at = self.state.at.clamp(0.0, 100.0);
        let s = Looks::of(
            &l.rest,
            Node::new(&["div", "iro-image-compare-slider"]).flag("data-dragging", self.state.dragging),
        );
        let h = s.part(Node::new(&["div", "iro-image-compare-handle"]).style("left", format!("{at}%")));
        let width = h.rest.length("width", 0.0).unwrap_or(24.0);
        let line = h.part(Node::new(&["span", "iro-image-compare-line"]));
        let grip = h.part(Node::new(&["span", "iro-image-compare-grip"]));
        let mut g = decorate(row(), &grip).absolute_frac(0.5, 0.5);
        let (gw, gh) = (
            grip.rest.length("width", 0.0).unwrap_or(20.0),
            grip.rest.length("height", 0.0).unwrap_or(32.0),
        );
        g = g.offset(-gw / 2.0, -gh / 2.0);
        if let Some(scale) = scale(&grip.hover).filter(|s| (*s - 1.0).abs() > 1e-3) {
            g = g.group_scale(scale);
        }
        let mut icon = glyph(&grip, &["svg", "iro-icon"], &icons::SWAP_HORIZONTAL, 12.0);
        let svg = grip.rest.child(Node::new(&["svg"]));
        if let Some(o) = svg.number("opacity") {
            icon = icon.opacity(o).opacity_motion(anim(transition(&svg, "opacity")));
        }
        // shortcut: clean's grip narrows from its round to a slip at once where the web eases its width; ease it
        // once sizes animate from the cascade here.
        let handle = el()
            .w(width)
            .h_full()
            .absolute_frac(at / 100.0, 0.0)
            .offset(-width / 2.0, 0.0)
            .inert()
            .child(
                decorate(el(), &line)
                    .h_full()
                    .absolute_frac(0.5, 0.0)
                    .offset(-line.rest.length("width", 0.0).unwrap_or(2.0) / 2.0, 0.0),
            )
            .child(g.key(format!("{}-grip", self.key)).child(icon));
        // A shows left of the line, B under it to the right (`clip-path: inset(0 <100 - at>% 0 0)`).
        // shortcut: clean glides the line when the keys move it; the mask that clips A doesn't animate here, so the
        // line doesn't either. Glide both once a mask can.
        let f = at / 100.0;
        let a = picture(&self.a.picture).mask_linear(
            std::f32::consts::FRAC_PI_2,
            [(0.0, 1.0), (f, 1.0), (f, 0.0), (1.0, 0.0)],
        );
        let content = decorate(el(), &s)
            .child(picture(&self.b.picture))
            .child(a)
            .child(handle)
            .child(tag(&s, &self.a.label, false))
            .child(tag(&s, &self.b.label, true));
        // The whole box is the slider: a press jumps the line there and a drag carries it, as the web's box does.
        let mut slider = headless::Slider::new(format!("{}-slider", self.key), at)
            .range(0.0..=100.0)
            .keyboard_step(2.0)
            .knobless(true)
            .label(self.handle_label.clone())
            .content(content);
        if let Some(w) = slide {
            slider = w(slider);
        }
        slider.build()
    }
}

/// The handlers for the app's state behind `lens`.
fn wire<'a, S: 'static>(lens: Lens<S>) -> Box<dyn FnOnce() -> Wired + 'a> {
    Box::new(move || {
        let flipped = lens.clone();
        Wired {
            flip: TxHandler::new(move |s: &mut S, _: &mut rune::Tx| {
                let st = flipped(s);
                st.show_b = !st.show_b;
            }),
            slide: Box::new(move |slider: headless::Slider| {
                slider.on_change(move |s: &mut S, v: f32, done: bool| {
                    let st = lens(s);
                    st.at = v.clamp(0.0, 100.0);
                    st.dragging = !done;
                })
            }),
        }
    })
}

/// A picture filling the box, contained.
fn picture(p: &Pixels) -> El {
    el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
        .pixels_fit(p, SurfaceFit::Fit)
        .a11y_hidden()
}

/// One of flip's two pictures, both kept so switching is instant: hidden at once, or as its style fades it (clean's
/// B dissolves over A, and A leaves only once covered).
fn shown_or_not(parent: &Looks, node: Node, p: &Pixels) -> El {
    let c = parent.rest.child(node.clone());
    let hidden = node.attrs.iter().any(|(k, _)| *k == "data-hidden");
    let gone = hidden && (c.is("visibility", "hidden") || c.number("opacity") == Some(0.0));
    let fade = transition(&c, "opacity");
    let motion: Anim = match fade {
        Some(t) => anim(Some(t)),
        None => {
            let wait = c
                .get("transition")
                .map(|t| transitions(&t, None))
                .unwrap_or_default()
                .into_iter()
                .find(|t| t.property == "visibility")
                .map_or(0.0, |t| t.delay);
            Curve::Instant.delay(if gone { wait } else { 0.0 })
        }
    };
    picture(p).opacity(if gone { 0.0 } else { 1.0 }).opacity_motion(motion)
}

/// A dark tag in a top corner, `end` for the right.
fn tag(parent: &Looks, label: &str, end: bool) -> El {
    let t = parent.part(Node::new(&["span", "iro-image-compare-tag"]).flag("data-end", end));
    let side = |s: &str| t.rest.length(s, 0.0);
    let mut e = decorate(row(), &t)
        .items_center()
        .pin(side("left"), side("top"), side("right"), None)
        .inert()
        .child(words(&t.rest, label));
    if let Some(b) = t.rest.get("backdrop-filter").and_then(|f| blur(&f)) {
        e = e.backdrop_blur(b);
    }
    e
}

pub(super) fn blur(filter: &str) -> Option<f32> {
    match call(filter.trim())? {
        ("blur", a) => iro_style::value::length(a, 0.0, 0.0),
        _ => None,
    }
}

/// `transform: scale(…)`.
pub(super) fn scale(c: &Computed) -> Option<f32> {
    let t = c.get("transform")?;
    split(&t, None).iter().find_map(|f| match call(f)? {
        ("scale", a) => number(a),
        _ => None,
    })
}

// ── Dialog ────────────────────────────────

/// What the dialog keeps: the way picked (flip first) and its box's state.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct ImageCompareDialogState {
    pub mode: ImageCompareMode,
    pub compare: ImageCompareState,
}

/// How each way works.
fn hint(mode: ImageCompareMode) -> &'static str {
    match mode {
        ImageCompareMode::Flip => "Click the image (or press Space) to switch between them and see what changes.",
        ImageCompareMode::Slider => "Drag the line, or move it with ← →.",
        ImageCompareMode::Side => "A on the left, B on the right.",
    }
}

type DialogLens<S> = Rc<dyn Fn(&mut S) -> &mut ImageCompareDialogState>;
type DialogWire<'a> =
    Box<dyn for<'s> FnOnce(Segmented<'s>, ImageCompare<'a>) -> (Segmented<'s>, ImageCompare<'a>) + 'a>;

/// Two pictures to compare in a dialog, with a choice of how: `ImageCompareDialog::new("compare", open, &s.dialog,
/// &a, &b).state(|s: &mut App| &mut s.dialog).on_close(|s: &mut App| s.open = false).build(look, layer)`.
pub struct ImageCompareDialog<'a> {
    key: String,
    open: bool,
    state: ImageCompareDialogState,
    a: &'a ImageCompareSide,
    b: &'a ImageCompareSide,
    title: String,
    dialog: Box<dyn FnOnce(Dialog<'a>) -> Dialog<'a> + 'a>,
    wire: Option<DialogWire<'a>>,
}

impl<'a> ImageCompareDialog<'a> {
    pub fn new(
        key: impl Into<String>,
        open: bool,
        state: &ImageCompareDialogState,
        a: &'a ImageCompareSide,
        b: &'a ImageCompareSide,
    ) -> ImageCompareDialog<'a> {
        ImageCompareDialog {
            key: key.into(),
            open,
            state: state.clone(),
            a,
            b,
            title: "Compare two images".into(),
            dialog: Box::new(|d| d),
            wire: None,
        }
    }

    pub fn title(mut self, t: impl Into<String>) -> ImageCompareDialog<'a> {
        self.title = t.into();
        self
    }

    /// Where its state lives in the app's.
    pub fn state<S: 'static>(
        mut self,
        lens: impl Fn(&mut S) -> &mut ImageCompareDialogState + 'static,
    ) -> ImageCompareDialog<'a> {
        let lens: DialogLens<S> = Rc::new(lens);
        self.wire = Some(Box::new(move |seg, compare| {
            let picked = lens.clone();
            let seg = seg.on_pick(move |s: &mut S, v: &str| {
                if let Some(m) = ImageCompareMode::of(v) {
                    picked(s).mode = m;
                }
            });
            (seg, compare.state(move |s: &mut S| &mut lens(s).compare))
        }));
        self
    }

    /// Closing it: Escape, the close button or a click outside.
    pub fn on_close<S: 'static>(mut self, f: impl Fn(&mut S) + Clone + 'static) -> ImageCompareDialog<'a> {
        self.dialog = Box::new(move |d| d.on_close(f));
        self
    }

    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) {
        let ImageCompareDialog {
            key,
            open,
            state,
            a,
            b,
            title,
            dialog,
            wire,
        } = self;
        let modes = [
            SegmentedOption::new("flip", "Flip"),
            SegmentedOption::new("slider", "Slider"),
            SegmentedOption::new("side", "Side by side"),
        ];
        let body_key = key.clone();
        let d = Dialog::new(key, open)
            .title(title)
            .width(1200.0)
            .body(move |c: &Rc<Computed>| {
                let l = Looks::of(c, Node::new(&["div", "iro-image-compare-dialog"]));
                let seg = Segmented::new(format!("{body_key}-mode"), &modes, state.mode.name())
                    .size(SegmentedSize::Sm)
                    .label("How to compare");
                let compare = ImageCompare::new(format!("{body_key}-box"), &state.compare, a, b, state.mode)
                    .class("iro-image-compare-dialog-box");
                let (seg, compare) = match wire {
                    Some(w) => w(seg, compare),
                    None => (seg, compare),
                };
                let p = l.part(Node::new(&["p", "iro-image-compare-hint"]));
                decorate(rune::col(), &l)
                    .items_stretch()
                    .child(row().child(seg.build(&l.rest)))
                    .child(compare.build(&l.rest))
                    .child(decorate(el(), &p).child(words(&p.rest, hint(state.mode))))
            });
        dialog(d).build(within, layer);
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn names_each_way() {
        for m in [ImageCompareMode::Flip, ImageCompareMode::Slider, ImageCompareMode::Side] {
            assert_eq!(ImageCompareMode::of(m.name()), Some(m));
        }
        assert_eq!(ImageCompareMode::of("grid"), None);
    }
}
