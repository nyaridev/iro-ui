//! Carousel: slides in a row that scroll sideways and snap into place: swipe or scroll them, or use the arrows and dots.
//! It's Rune's own scrolling with scroll snap, as the web's is the browser's; the buttons only scroll it. Mirrors
//! `web/src/components/carousel/Carousel.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Current, El, Key, KeyEvent, ScrollSnapAlign, ScrollSnapType, Spring, Tx, TxHandler, col, el, row};

use super::{IconButton, IconSize, IconVariant};
use crate::paint::{Looks, decorate, own_focus_ring, transition};
use crate::{Within, headless, icons};

/// What a carousel keeps between frames, held by the app: the first slide in view, and how wide its row is, which
/// sizes the slides.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct CarouselState {
    pub index: usize,
    width: f32,
}

type Go = Rc<dyn Fn(usize) -> TxHandler>;

/// The handlers, once the style's gap is known: the arrows' and dots' press, and the row's own.
struct Wired {
    go: Go,
    track: Box<dyn FnOnce(El) -> El>,
}

type Wire = Box<dyn FnOnce(f32) -> Wired>;

/// Slides with arrows and dots: `Carousel::new("news", &s.news, 5).label("What's new")
/// .state(|s: &mut App| &mut s.news).build(look, |c, i| slide(c, i))`.
pub struct Carousel {
    key: String,
    index: usize,
    width: f32,
    count: usize,
    label: String,
    per_view: usize,
    dots: bool,
    previous: String,
    next: String,
    wire: Option<Wire>,
}

impl Carousel {
    /// `count` slides, `state` saying which is first in view.
    pub fn new(key: impl Into<String>, state: &CarouselState, count: usize) -> Carousel {
        Carousel {
            key: key.into(),
            index: state.index,
            width: state.width,
            count,
            label: String::new(),
            per_view: 1,
            dots: true,
            previous: "Previous slide".into(),
            next: "Next slide".into(),
            wire: None,
        }
    }

    /// What it shows, for screen readers: "Featured projects".
    pub fn label(mut self, l: impl Into<String>) -> Carousel {
        self.label = l.into();
        self
    }

    /// How many slides show at once (default 1).
    pub fn per_view(mut self, n: usize) -> Carousel {
        self.per_view = n.max(1);
        self
    }

    /// Dots under the slides, one per position (default on).
    pub fn dots(mut self, on: bool) -> Carousel {
        self.dots = on;
        self
    }

    pub fn previous_label(mut self, l: impl Into<String>) -> Carousel {
        self.previous = l.into();
        self
    }

    pub fn next_label(mut self, l: impl Into<String>) -> Carousel {
        self.next = l.into();
        self
    }

    /// Where its state lives in the app's: the arrows, the dots, the arrow keys and a swipe that settles all move it.
    pub fn state<S: 'static>(mut self, lens: impl Fn(&mut S) -> &mut CarouselState + 'static) -> Carousel {
        let lens = Rc::new(lens);
        let (track, prefix) = (self.track_key(), self.slide_prefix());
        let (index, last) = (self.index, self.last());
        let per_view = self.per_view as f32;
        self.wire = Some(Box::new(move |gap: f32| {
            // Picks the slide at once and scrolls the row to it: a slide and a gap per step.
            let to_slide = lens.clone();
            let move_to = Rc::new(move |s: &mut S, tx: &mut Tx, to: usize| {
                let state = to_slide(s);
                let to = to.min(last);
                state.index = to;
                let step = (state.width + gap) / per_view;
                tx.scroll_to_x(track.clone(), to as f32 * step);
            });
            let pressed = move_to.clone();
            let go: Go = Rc::new(move |to: usize| {
                let pressed = pressed.clone();
                TxHandler::new(move |s: &mut S, tx: &mut Tx| pressed(s, tx, to))
            });
            let (sized, snapped) = (lens.clone(), lens);
            let track = Box::new(move |e: El| {
                // The slides take their width at once, rather than growing to it.
                e.on_layout_tx(move |s: &mut S, [_, _, w, _], tx: &mut Tx| {
                    let state = sized(s);
                    if state.width != w {
                        state.width = w;
                        tx.instant();
                    }
                })
                .on_scroll_snap(move |s: &mut S, key: Option<&str>| {
                    if let Some(i) = key.and_then(|k| k.strip_prefix(&prefix)).and_then(|i| i.parse().ok()) {
                        snapped(s).index = usize::min(i, last);
                    }
                })
                // Rune's sideways rows leave the arrow keys alone; the web's track scrolls on them.
                .chain_on_key(move |s: &mut S, k: &KeyEvent, tx: &mut Tx| match k.key {
                    Key::Left if index > 0 => {
                        move_to(s, tx, index - 1);
                        true
                    }
                    Key::Right if index < last => {
                        move_to(s, tx, index + 1);
                        true
                    }
                    _ => false,
                })
            });
            Wired { go, track }
        }));
        self
    }

    fn track_key(&self) -> String {
        format!("{}-track", self.key)
    }

    fn slide_prefix(&self) -> String {
        format!("{}-slide-", self.key)
    }

    /// The last position: the first slide in view once the row is scrolled to its end.
    fn last(&self) -> usize {
        self.count.saturating_sub(self.per_view)
    }

    pub fn build(mut self, within: &impl Within, slide: impl Fn(&Rc<Computed>, usize) -> El) -> El {
        let n = self.per_view as f32;
        let l = Looks::of(
            within.computed(),
            Node::new(&["section", "iro-carousel"]).style("--carousel-per-view", n.to_string()),
        );
        let c = &l.rest;
        let track = l.part(Node::new(&["div", "iro-carousel-track"]));
        let gap = track.rest.length("column-gap", 0.0).unwrap_or(0.0);
        let wired = self.wire.take().map(|w| w(gap));
        // (100% − (n − 1) gap) / n, once the row has been laid out and its width is known.
        let width = (self.width - (n - 1.0) * gap) / n;
        let mut strip = row()
            .key(self.track_key())
            .scroll_x()
            .scroll_snap_type(ScrollSnapType::x_mandatory())
            .gap(gap)
            .focusable(true)
            .label(self.label.clone());
        strip = own_focus_ring(strip, c, Node::new(&["div", "iro-carousel-track"]));
        for i in 0..self.count {
            let s = track.part(Node::new(&["div", "iro-carousel-slide"]));
            let mut one = col()
                .key(format!("{}{i}", self.slide_prefix()))
                .items_stretch()
                .scroll_snap_align(ScrollSnapAlign::Start)
                .role("group")
                .label(format!("{} of {}", i + 1, self.count))
                .child(slide(&s.rest, i));
            if width > 0.0 {
                one = one.w(width);
            }
            strip = strip.child(one);
        }
        let go = wired.as_ref().map(|w| w.go.clone());
        if let Some(w) = wired {
            strip = (w.track)(strip);
        }

        let controls = l.part(Node::new(&["div", "iro-carousel-controls"]));
        let arrow = |icon, label: &str, off: bool, to: usize| {
            let mut b = IconButton::new(icon, label)
                .size(IconSize::Sm)
                .variant(IconVariant::Secondary)
                .tooltip(false)
                .disabled(off);
            if let Some(go) = &go {
                b = b.on_press(go(to));
            }
            b.build(&controls.rest)
        };
        let mut bar = decorate(row(), &controls).child(arrow(
            &icons::CHEVRON_LEFT,
            &self.previous,
            self.index == 0,
            self.index.saturating_sub(1),
        ));
        if self.dots {
            let dots = controls.part(Node::new(&["div", "iro-carousel-dots"]));
            let mut d = decorate(row(), &dots);
            for i in 0..=self.last() {
                let on = i == self.index;
                let dot = Looks::of(
                    &dots.rest,
                    Node::new(&["button", "iro-carousel-dot"]).attr("aria-current", on.then_some("true")),
                );
                let mark = Looks::of(&dot.rest, dot.rest.node().pseudo("before"));
                let mark = Looks {
                    hover: dot.hover.child(dot.hover.node().pseudo("before")),
                    group: true,
                    ..mark
                };
                let mut m = decorate(el(), &mark);
                if let Some((d, _)) = transition(&mark.rest, "width").filter(|(d, _)| *d > 0.0) {
                    m = m.motion(Spring::new(d, 0.0));
                }
                let face = decorate(row(), &dot)
                    .hover_group()
                    .label(format!("Go to slide {}", i + 1))
                    .child(m);
                let face = if on { face.current(Current::True) } else { face };
                let mut b = headless::Button::new(face);
                if let Some(go) = &go {
                    b = b.on_press(go(i));
                }
                d = d.child(b.build());
            }
            bar = bar.child(d);
        }
        bar = bar.child(arrow(
            &icons::CHEVRON_RIGHT,
            &self.next,
            self.index >= self.last(),
            self.index + 1,
        ));
        decorate(col(), &l)
            .items_stretch()
            .role("region")
            .label(self.label.clone())
            .child(strip)
            .child(bar)
    }
}
