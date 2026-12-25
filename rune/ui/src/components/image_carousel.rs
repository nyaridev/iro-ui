//! ImageCarousel: one large picture with previous and next buttons and an image strip under it. The arrow keys step
//! while the picture has focus, and both ends wrap. Pictures marked NSFW stay veiled until clicked while the blur is on;
//! a revealed one stays revealed until the app forgets it. A video shows its first frame. The stage shows the small
//! picture at once and the large one over it once it has pixels. Mirrors
//! `web/src/components/image-carousel/ImageCarousel.tsx`.

use std::rc::Rc;

use iro_style::value::{shadows, transitions};
use iro_style::{Computed, Node};
use rune::{El, Key, KeyEvent, Pixels, SurfaceFit, Transition, Tx, TxHandler, el, row};

use super::image_strip::{ImageStrip, ImageStripState};
use super::section_title::words;
use super::{IconButton, IconSize, IconVariant, Part, Veil, glyph};
use crate::paint::{Looks, anim, color, decorate};
use crate::{Within, icons};

/// One picture: the small one for the strip (and the stage until the large one has pixels), the large one for the
/// stage.
#[derive(Clone, Debug)]
pub struct ImageCarouselImage {
    pub thumb: Pixels,
    pub full: Pixels,
    pub nsfw: bool,
    pub video: bool,
}

/// What a carousel keeps, held by the app: the picture on the stage, which NSFW pictures were clicked open, and its
/// strip's scroll. A new set of pictures, or switching the blur, starts from a new state, as on the web.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct ImageCarouselState {
    pub index: usize,
    pub revealed: Vec<usize>,
    strip: ImageStripState,
}

/// The tile under the stage, as the strip is told (`tile={{ width: 44, height: 56 }}`).
const TILE: (f32, f32) = (44.0, 56.0);

type Go = Rc<dyn Fn(isize) -> TxHandler>;
type Wire<'a> = Box<dyn FnOnce(&str, usize) -> Wired<'a> + 'a>;

/// The handlers, wired to the app's state.
struct Wired<'a> {
    go: Go,
    stage: Box<dyn FnOnce(El) -> El>,
    reveal: Box<dyn Fn(Veil) -> Veil>,
    strip: Box<dyn FnOnce(ImageStrip<'a>) -> ImageStrip<'a> + 'a>,
}

/// A picture stage with wrap-around buttons and a strip of every picture: `ImageCarousel::new("shots", &s.shots,
/// &images).label("Sample images").state(|s: &mut App| &mut s.shots).build(look)`.
pub struct ImageCarousel<'a> {
    key: String,
    state: ImageCarouselState,
    images: &'a [ImageCarouselImage],
    label: String,
    blur_nsfw: bool,
    ratio: f32,
    empty: Option<Part<'a>>,
    previous: String,
    next: String,
    wire: Option<Wire<'a>>,
}

impl<'a> ImageCarousel<'a> {
    pub fn new(
        key: impl Into<String>,
        state: &ImageCarouselState,
        images: &'a [ImageCarouselImage],
    ) -> ImageCarousel<'a> {
        ImageCarousel {
            key: key.into(),
            state: state.clone(),
            images,
            label: String::new(),
            blur_nsfw: true,
            ratio: 4.0 / 5.0,
            empty: None,
            previous: "Previous image".into(),
            next: "Next image".into(),
            wire: None,
        }
    }

    /// What it shows, for screen readers: "Sample images".
    pub fn label(mut self, l: impl Into<String>) -> ImageCarousel<'a> {
        self.label = l.into();
        self
    }

    /// Veil NSFW pictures until clicked (default on).
    pub fn blur_nsfw(mut self, on: bool) -> ImageCarousel<'a> {
        self.blur_nsfw = on;
        self
    }

    /// Width over height of the stage (default 4 / 5).
    pub fn ratio(mut self, r: f32) -> ImageCarousel<'a> {
        self.ratio = r;
        self
    }

    /// Shown in the stage when there are no pictures.
    pub fn empty(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> ImageCarousel<'a> {
        self.empty = Some(Box::new(f));
        self
    }

    pub fn previous_label(mut self, l: impl Into<String>) -> ImageCarousel<'a> {
        self.previous = l.into();
        self
    }

    pub fn next_label(mut self, l: impl Into<String>) -> ImageCarousel<'a> {
        self.next = l.into();
        self
    }

    /// Where its state lives in the app's: the buttons, the keys, the strip and the veil change it.
    pub fn state<S: 'static>(
        mut self,
        lens: impl Fn(&mut S) -> &mut ImageCarouselState + 'static,
    ) -> ImageCarousel<'a> {
        let count = self.images.len();
        self.wire = Some(Box::new(move |strip_key: &str, at: usize| {
            let lens = Rc::new(lens);
            let (stepped, strip_key) = (lens.clone(), strip_key.to_string());
            // Steps from the picture on show, wrapping at both ends, and brings its tile into view.
            let step = Rc::new(move |s: &mut S, tx: &mut Tx, by: isize| {
                let state = stepped(s);
                let to = (state.index as isize + by).rem_euclid(count.max(1) as isize) as usize;
                state.index = to;
                state.strip.reveal(tx, &strip_key, to, count, TILE.0);
            });
            let pressed = step.clone();
            let go: Go = Rc::new(move |by| {
                let pressed = pressed.clone();
                TxHandler::new(move |s: &mut S, tx: &mut Tx| pressed(s, tx, by))
            });
            let stage = Box::new(move |e: El| {
                e.on_key(move |s: &mut S, k: &KeyEvent, tx: &mut Tx| match k.key {
                    Key::Right => {
                        step(s, tx, 1);
                        true
                    }
                    Key::Left => {
                        step(s, tx, -1);
                        true
                    }
                    _ => false,
                })
            });
            let (opened, scrolled, picked) = (lens.clone(), lens.clone(), lens);
            let reveal = Box::new(move |v: Veil| {
                let opened = opened.clone();
                v.on_reveal(move |s: &mut S| opened(s).revealed.push(at))
            });
            let strip = Box::new(move |st: ImageStrip<'a>| {
                st.on_pick(
                    move |s: &mut S| &mut scrolled(s).strip,
                    move |s: &mut S, i| picked(s).index = i,
                )
            });
            Wired {
                go,
                stage,
                reveal,
                strip,
            }
        }));
        self
    }

    pub fn build(mut self, within: &impl Within) -> El {
        let count = self.images.len();
        let ratio = self.ratio.to_string();
        let Some(at) = count.checked_sub(1).map(|last| self.state.index.min(last)) else {
            let l = Looks::of(
                within.computed(),
                Node::new(&["div", "iro-image-carousel-empty"]).style("--image-carousel-ratio", ratio),
            );
            let corner = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
            let mut e = decorate(el(), &l).aspect_ratio(self.ratio).clip_rounded(corner);
            if let Some(f) = self.empty.take() {
                e = e.child(f(&l.rest));
            }
            return e;
        };
        let strip_key = format!("{}-strip", self.key);
        let wired = self.wire.take().map(|w| w(&strip_key, at));
        let (blur, images, revealed) = (self.blur_nsfw, self.images, self.state.revealed.clone());
        let veiled = move |i: usize| images.get(i).is_some_and(|p| p.nsfw) && blur && !revealed.contains(&i);
        let current = &images[at];

        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-image-carousel"]).style("--image-carousel-ratio", ratio),
        );
        let s = l.part(Node::new(&["section", "iro-image-carousel-stage"]));
        let corner = s.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = s.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        let mut stage = decorate(el(), &s)
            .key(format!("{}-stage", self.key))
            .aspect_ratio(self.ratio)
            .clip_rounded((corner - border).max(0.0))
            .focusable(true)
            .role("region")
            .role_description("carousel")
            .label(self.label.clone());
        if let Some(h) = s.rest.length("max-height", 0.0) {
            stage = stage.max_h(h);
        }
        let mut v = Veil::new(veiled(at));
        if let Some(w) = &wired {
            v = (w.reveal)(v);
        }
        stage = stage.child(
            v.build(&s.rest, |c| picture(c, current))
                .key(format!("{}-veil-{at}", self.key))
                .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)),
        );
        let go = wired.as_ref().map(|w| w.go.clone());
        if count > 1 {
            stage = stage
                .child(self.step(&s, go.as_ref(), "previous", &icons::CHEVRON_LEFT, &self.previous, -1))
                .child(self.step(&s, go.as_ref(), "next", &icons::CHEVRON_RIGHT, &self.next, 1));
        }
        stage = stage.child(bar(&s, current.video, at, count));
        let mut wire_strip = None;
        if let Some(w) = wired {
            stage = (w.stage)(stage);
            wire_strip = Some(w.strip);
        }
        let mut e = decorate(rune::col(), &l).items_stretch().child(stage);
        if count > 1 {
            e = e.child(self.strip(&l.rest, &strip_key, at, wire_strip, veiled));
        }
        e
    }

    /// A side button: shown while the stage is pointed at, centred on its side.
    fn step(
        &self,
        s: &Looks,
        go: Option<&Go>,
        side: &'static str,
        icon: &'static rune::Icon,
        label: &str,
        by: isize,
    ) -> El {
        let node = Node::new(&["button", "iro-icon-button", "iro-image-carousel-step"])
            .attr("data-variant", Some("secondary"))
            .attr("data-size", Some("sm"))
            .attr("data-side", Some(side));
        let b = Looks::of(&s.rest, node);
        let (w, h) = (
            b.rest.length("width", 0.0).unwrap_or(28.0),
            b.rest.length("height", 0.0).unwrap_or(28.0),
        );
        let rest = b.rest.number("opacity").unwrap_or(1.0);
        let mut button = IconButton::new(icon, label)
            .variant(IconVariant::Secondary)
            .size(IconSize::Sm)
            .tooltip(false)
            .markup(
                "iro-image-carousel-step",
                vec![("data-side", side.to_string())],
                &["svg", "iro-icon"],
            );
        if let Some(go) = go {
            button = button.on_press(go(by));
        }
        // shortcut: clean's arrows also come in from a 4 pt blur and 6 pt out on their side; add it with the other
        // hover-group motion that isn't opacity.
        let mut e = button.build(&s.rest).opacity(1.0).group_opacity(rest, 1.0);
        let inset = b.rest.length(if by < 0 { "left" } else { "right" }, 0.0).unwrap_or(8.0);
        e = if by < 0 {
            e.absolute_frac(0.0, 0.5).offset(inset, -h / 2.0)
        } else {
            e.absolute_frac(1.0, 0.5).offset(-inset - w, -h / 2.0)
        };
        e
    }

    /// The strip of every picture under the stage.
    fn strip(
        &self,
        within: &Rc<Computed>,
        key: &str,
        at: usize,
        wire: Option<Box<dyn FnOnce(ImageStrip<'a>) -> ImageStrip<'a> + 'a>>,
        veiled: impl Fn(usize) -> bool + 'a,
    ) -> El {
        let images = self.images;
        let mut st = ImageStrip::new(key, &self.state.strip, images.len(), at)
            .tile(TILE.0, TILE.1)
            .pictures(move |i| images.get(i).map(|p| p.thumb.clone()))
            .tile_label(move |i| format!("Image {}{}", i + 1, if images[i].nsfw { " (NSFW)" } else { "" }));
        st.veiled = Some(Box::new(veiled));
        st.over = Some(Box::new(move |tile: &Rc<Computed>, i: usize| {
            images[i].video.then(|| tile_play(tile))
        }));
        if let Some(w) = wire {
            st = w(st);
        }
        st.build(within)
    }
}

/// The picture on the stage: the small one at once, the large one over it once it has pixels, contained.
fn picture(c: &Rc<Computed>, image: &ImageCarouselImage) -> El {
    let p = c.child(Node::new(&["span", "iro-image-carousel-picture"]).flag("data-fade", true));
    let fill = || el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0));
    let mut e = fill().child(fill().pixels_fit(&image.thumb, SurfaceFit::Fit));
    if image.full.size() != (0, 0) {
        e = e.child(
            fill()
                .pixels_fit(&image.full, SurfaceFit::Fit)
                .transition(Transition::none()),
        );
    }
    arrival(e.a11y_hidden(), &p)
}

/// Each next picture comes in on the stage's animation: a fade, or clean's sharpening (from a 16 pt blur and 6 %
/// larger, both times `--iro-travel`).
// shortcut: the cascade doesn't read keyframes (`iro-image-carousel-in`, `iro-clean-carousel-sharpen`), so their
// start is drawn from the styles' recipes; read them once it does.
fn arrival(e: El, c: &Computed) -> El {
    let list = c.get("animation").map(|a| transitions(&a, None)).unwrap_or_default();
    let Some(first) = list.first() else {
        return e.transition(Transition::none());
    };
    let curve = anim(Some((first.duration, first.ease.clone())));
    let travel = c.number("--iro-travel").unwrap_or(1.0);
    if list.iter().any(|a| a.property.contains("sharpen")) {
        let mut t = Transition::blur(16.0 * travel);
        if travel > 0.0 {
            t = t.combined(Transition::scale(1.0 + 0.06 * travel));
        }
        return e
            .transition(t)
            .transition_motion(curve, anim(None))
            .transition_opacity_motion(curve, anim(None));
    }
    e.transition(Transition::opacity())
        .transition_opacity_motion(curve, anim(None))
}

/// The video tag and the counter, on dark chips along the bottom.
fn bar(s: &Looks, video: bool, at: usize, count: usize) -> El {
    let b = s.part(Node::new(&["div", "iro-image-carousel-bar"]));
    let inset = |side: &str| Some(b.rest.length(side, 0.0).unwrap_or(8.0));
    let mut e = decorate(row(), &b)
        .items_center()
        .pin(inset("left"), None, inset("right"), inset("bottom"))
        .inert();
    if video {
        let v = b.part(Node::new(&["span", "iro-image-carousel-video"]));
        e = e.child(
            decorate(row(), &v)
                .items_center()
                .child(glyph(&v, &["svg", "iro-glyph"], &icons::PLAY, 10.0).a11y_hidden())
                .child(words(&v.rest, "Video · first frame")),
        );
    }
    let n = b.part(Node::new(&["span", "iro-image-carousel-count"]));
    // `margin-left: auto`: the counter keeps to the end.
    e.child(el().grow(1.0)).child(
        decorate(row(), &n)
            .items_center()
            .child(words(&n.rest, &format!("{} / {}", at + 1, count))),
    )
}

/// The play mark in a video's tile, with its drop shadow.
fn tile_play(tile: &Rc<Computed>) -> El {
    let p = Looks::of(tile, Node::new(&["span", "iro-image-carousel-tile-play"]));
    let inset = |side: &str| Some(p.rest.length(side, 0.0).unwrap_or(4.0));
    let mut icon = glyph(&p, &["svg", "iro-glyph"], &icons::PLAY, 10.0);
    if let Some(filter) = p.rest.get("filter")
        && let Some(args) = filter
            .trim()
            .strip_prefix("drop-shadow(")
            .and_then(|f| f.strip_suffix(')'))
        && let Some(d) = shadows(args, p.rest.current()).and_then(|s| s.into_iter().next())
    {
        icon = icon.drop_shadow(d.x, d.y, d.blur, color(d.color));
    }
    row()
        .pin(None, None, inset("right"), inset("bottom"))
        .inert()
        .child(icon)
}
