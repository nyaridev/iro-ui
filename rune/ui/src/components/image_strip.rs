//! ImageStrip: the strip of small pictures under a picture: a previous and a next button on its sides as tall as the
//! strip (past the last picture comes the first, and the other way round), and every picture as a tile between them,
//! the one on show framed in the accent. Only the tiles in view are drawn, so it takes any number. The mouse wheel
//! scrolls it sideways, and the picked tile scrolls into view. Tiles never take focus. Mirrors
//! `web/src/components/image-strip/ImageStrip.tsx`; its sums are `window.ts`'s.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Pixels, ScrollPos, SurfaceFit, Tx, TxHandler, el, row};

use super::{IconButton, IconSize, IconVariant};
use crate::paint::{Looks, decorate, transition};
use crate::{Within, headless, icons};

/// Points between tiles.
pub const GAP: f32 = 6.0;
/// Tiles drawn past each end of the view.
const OVERSCAN: usize = 8;

/// What a strip keeps between frames, held by the app: where it's scrolled to and how wide its view is.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct ImageStripState {
    scroll: f32,
    view: f32,
    max: f32,
}

impl ImageStripState {
    /// Scrolls the strip keyed `key` so tile `index` of `count`, `tile_width` wide, shows: for an index the app
    /// changed itself (the strip's own buttons and tiles do this already).
    pub fn reveal(&self, tx: &mut Tx, key: &str, index: usize, count: usize, tile_width: f32) {
        if index < count
            && let Some(to) = scroll_for(index, count, self.scroll, self.view, tile_width + GAP, self.max)
        {
            tx.scroll_to_x(scroller_key(key), to);
        }
    }
}

fn scroller_key(key: &str) -> String {
    format!("{key}-scroller")
}

type Go = Rc<dyn Fn(usize) -> TxHandler>;
/// What lies over a tile's picture.
pub(crate) type Over<'a> = Box<dyn Fn(&Rc<Computed>, usize) -> Option<El> + 'a>;

/// The handlers, wired to the app's state.
struct Wired {
    go: Go,
    scroller: Box<dyn FnOnce(El) -> El>,
}

/// A row of picture tiles with wrap-around side buttons: `ImageStrip::new("strip", &s.strip, 30, s.index)
/// .pictures(|i| Some(thumbs[i % 4].clone())).tile_label(|i| format!("Sample {}", i + 1))
/// .on_pick(|s: &mut App| &mut s.strip, |s: &mut App, i| s.index = i).build(look)`.
pub struct ImageStrip<'a> {
    key: String,
    state: ImageStripState,
    count: usize,
    index: usize,
    tile: (f32, f32),
    picture: Box<dyn Fn(usize) -> Option<Pixels> + 'a>,
    tile_label: Box<dyn Fn(usize) -> String + 'a>,
    tile_title: Option<Box<dyn Fn(usize) -> Option<String> + 'a>>,
    previous: String,
    next: String,
    wire: Option<Box<dyn FnOnce(String, f32) -> Wired + 'a>>,
    /// What ImageCarousel adds: which tiles' pictures are veiled, and what lies over a tile's picture.
    pub(crate) veiled: Option<Box<dyn Fn(usize) -> bool + 'a>>,
    pub(crate) over: Option<Over<'a>>,
}

impl<'a> ImageStrip<'a> {
    /// `count` pictures, `index` the one on show.
    pub fn new(key: impl Into<String>, state: &ImageStripState, count: usize, index: usize) -> ImageStrip<'a> {
        ImageStrip {
            key: key.into(),
            state: state.clone(),
            count,
            index,
            tile: (64.0, 64.0),
            picture: Box::new(|_| None),
            tile_label: Box::new(|i| format!("Image {}", i + 1)),
            tile_title: None,
            previous: "Previous image".into(),
            next: "Next image".into(),
            wire: None,
            veiled: None,
            over: None,
        }
    }

    /// A tile's picture; it fills the tile, and the strip draws the frame.
    pub fn pictures(mut self, f: impl Fn(usize) -> Option<Pixels> + 'a) -> ImageStrip<'a> {
        self.picture = Box::new(f);
        self
    }

    /// A tile's accessible name: "Image 3" by default.
    pub fn tile_label(mut self, f: impl Fn(usize) -> String + 'a) -> ImageStrip<'a> {
        self.tile_label = Box::new(f);
        self
    }

    /// A tile's tooltip.
    pub fn tile_title(mut self, f: impl Fn(usize) -> Option<String> + 'a) -> ImageStrip<'a> {
        self.tile_title = Some(Box::new(f));
        self
    }

    /// A tile's size in points (default 64 × 64); the strip is as tall as a tile.
    pub fn tile(mut self, width: f32, height: f32) -> ImageStrip<'a> {
        self.tile = (width, height);
        self
    }

    pub fn previous_label(mut self, l: impl Into<String>) -> ImageStrip<'a> {
        self.previous = l.into();
        self
    }

    pub fn next_label(mut self, l: impl Into<String>) -> ImageStrip<'a> {
        self.next = l.into();
        self
    }

    /// Where its state lives in the app's, and what picking a picture does: the side buttons and the tiles pick,
    /// and the picked tile scrolls into view.
    pub fn on_pick<S: 'static>(
        mut self,
        state: impl Fn(&mut S) -> &mut ImageStripState + 'static,
        pick: impl Fn(&mut S, usize) + 'static,
    ) -> ImageStrip<'a> {
        let (count, step) = (self.count, self.tile.0 + GAP);
        self.wire = Some(Box::new(move |key: String, _| {
            let state = Rc::new(state);
            let pick = Rc::new(pick);
            let (to_state, scroller) = (state.clone(), scroller_key(&key));
            let go: Go = Rc::new(move |to: usize| {
                let (state, pick, scroller) = (to_state.clone(), pick.clone(), scroller.clone());
                TxHandler::new(move |s: &mut S, tx: &mut Tx| {
                    pick(s, to);
                    let v = state(s);
                    if let Some(x) = scroll_for(to, count, v.scroll, v.view, step, v.max) {
                        tx.scroll_to_x(scroller.clone(), x);
                    }
                })
            });
            let scroller = Box::new(move |e: El| {
                e.on_scroll_offset_state(move |s: &mut S, p: ScrollPos, tx: &mut Tx| {
                    let v = state(s);
                    let now = ImageStripState {
                        scroll: p.offset[0],
                        view: p.viewport[0],
                        max: p.max[0],
                    };
                    // Only a new range of tiles needs the view again.
                    let shown = |v: &ImageStripState| tile_range(count, v.scroll, v.view, step);
                    if *v != now {
                        let redraw = shown(v) != shown(&now);
                        *v = now;
                        if !redraw {
                            tx.live_only();
                        }
                    }
                })
            });
            Wired { go, scroller }
        }));
        self
    }

    pub fn build(mut self, within: &impl Within) -> El {
        let (tw, th) = self.tile;
        let step = tw + GAP;
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-image-strip"]));
        let wired = self.wire.take().map(|w| w(self.key.clone(), step));
        let go = wired.as_ref().map(|w| w.go.clone());
        let count = self.count;
        let side = |icon, label: &str, dir: isize| {
            let mut b = IconButton::new(icon, label)
                .size(IconSize::Tall)
                .variant(IconVariant::Secondary)
                .tooltip(false)
                .disabled(count < 2);
            if let Some(go) = &go
                && count > 0
            {
                // Past the last picture comes the first, and the other way round.
                b = b.on_press(go((self.index as isize + dir).rem_euclid(count as isize) as usize));
            }
            b.build(&l.rest)
        };

        let track_width = (count as f32 * step - GAP).max(0.0);
        // Centered while the tiles don't fill it (`margin-inline: auto`).
        let mut track = el()
            .w(track_width)
            .h(th)
            .ml(((self.state.view - track_width) / 2.0).max(0.0));
        if let Some((first, last)) = tile_range(count, self.state.scroll, self.state.view, step) {
            for at in first..=last {
                track = track.child(self.tile_at(&l, at, go.as_ref()).absolute(at as f32 * step, 0.0));
            }
        }
        let mut scroller = row()
            .key(scroller_key(&self.key))
            .scroll_x()
            .scroll_x_wheel(true)
            .grow(1.0)
            .min_w(0.0)
            .child(track);
        if let Some(w) = wired {
            scroller = (w.scroller)(scroller);
        }
        decorate(row(), &l)
            .items_stretch()
            .h(th)
            .child(side(&icons::CHEVRON_LEFT, &self.previous, -1))
            .child(scroller)
            .child(side(&icons::CHEVRON_RIGHT, &self.next, 1))
    }

    /// Tile `at`: its picture in the strip's frame, pressed while it's the one on show.
    fn tile_at(&self, l: &Looks, at: usize, go: Option<&Go>) -> El {
        let (tw, th) = self.tile;
        let active = at == self.index;
        let picture = (self.picture)(at);
        let veiled = self.veiled.as_ref().is_some_and(|v| v(at));
        let img = Node::new(&["img"]).flag("data-veiled", veiled);
        let mut node = Node::new(&["button", "iro-image-strip-tile"])
            .attr("aria-pressed", Some(active.to_string()))
            .style("width", format!("{tw}px"))
            .style("height", format!("{th}px"));
        if picture.is_some() {
            node = node.has(img.clone());
        }
        // The tile is a part of its button, so its hover and press are the button's.
        let mut t = Looks::of(&l.rest, node);
        t.group = true;
        let rest = t.rest.number("opacity").unwrap_or(1.0);
        let hover = t.hover.number("opacity").unwrap_or(1.0);
        let corner = t.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let mut face = decorate(el(), &t).opacity(1.0).clip_rounded(corner);
        if (rest - hover).abs() > 1e-3 || rest < 1.0 {
            face = face.group_opacity(rest, hover);
        }
        if let Some((d, e)) = transition(&t.rest, "opacity") {
            face = face.group_motion(
                crate::paint::anim(Some((d, e.clone()))),
                crate::paint::anim(Some((d, e))),
            );
        }
        if let Some(p) = &picture {
            face = face.child(picture_in(&t, img, p));
        }
        if let Some(over) = &self.over
            && let Some(e) = over(&t.rest, at)
        {
            face = face.child(e);
        }
        let content = el().w(tw).h(th).hover_group().child(face).label((self.tile_label)(at));
        let content = match self.tile_title.as_ref().and_then(|f| f(at)) {
            Some(title) => content.help(title),
            None => content,
        };
        let mut b = headless::Button::new(content).pressed(active);
        if let Some(go) = go {
            b = b.on_press(go(at));
        }
        b.build().focusable(false)
    }
}

/// A tile's picture, covering it inside its frame (clean draws it in by two points on the picked one).
fn picture_in(tile: &Looks, img: Node, p: &Pixels) -> El {
    let i = tile.part(img);
    let c = &i.rest;
    // `inset` counts from the tile's padding box, inside its border, as a pin does.
    let inset = |side: &str| Some(c.length(side, 0.0).unwrap_or(0.0));
    let corner = c.length("border-top-left-radius", 0.0).unwrap_or(0.0);
    let mut pic = el()
        .pin(inset("left"), inset("top"), inset("right"), inset("bottom"))
        .pixels_fit(p, SurfaceFit::Fill)
        .radius(corner)
        .a11y_hidden();
    if let Some((d, _)) = transition(c, "inset") {
        pic = pic.motion(rune::Spring::new(d, 0.0));
    }
    veil(pic, c)
}

/// A veiled picture's tile is blurred too (`filter: blur(12px) saturate(0.5); scale: 1.25`).
fn veil(pic: El, c: &Computed) -> El {
    let filter = c.get("filter").unwrap_or_default();
    let mut pic = pic;
    for f in iro_style::value::split(&filter, None) {
        match iro_style::value::call(f) {
            Some(("blur", a)) => pic = pic.blur(iro_style::value::length(a, 0.0, 0.0).unwrap_or(0.0)),
            Some(("saturate", a)) => pic = pic.saturate(iro_style::value::number(a).unwrap_or(1.0)),
            _ => {}
        }
    }
    match c.number("scale") {
        Some(s) if (s - 1.0).abs() > 1e-3 => pic.scale(s),
        _ => pic,
    }
}

/// The first and last tile to draw (both drawn), or none when there are none: those in view and `OVERSCAN` past
/// each end. Each tile takes `step` points (its width and the gap after it).
fn tile_range(count: usize, scroll: f32, view: f32, step: f32) -> Option<(usize, usize)> {
    if count == 0 {
        return None;
    }
    let last_tile = count as f32 - 1.0;
    let first = (scroll / step).floor().clamp(0.0, last_tile);
    let last = (((scroll + view) / step).ceil() - 1.0).max(first).min(last_tile);
    Some((
        (first as usize).saturating_sub(OVERSCAN),
        (last as usize + OVERSCAN).min(count - 1),
    ))
}

/// Where to scroll so tile `index` shows, or none when it already does: past the right edge it lines up on the right
/// (the last tile scrolls all the way), before the left edge on the left. `max` is the furthest it can scroll.
fn scroll_for(index: usize, count: usize, scroll: f32, view: f32, step: f32, max: f32) -> Option<f32> {
    let start = index as f32 * step;
    let end = start + step;
    let clamp = |to: f32| to.clamp(0.0, max.max(0.0));
    if end >= scroll + view {
        return Some(if index + 1 == count {
            clamp(max)
        } else {
            clamp(end - view)
        });
    }
    if start <= scroll {
        return Some(clamp(start));
    }
    None
}

#[cfg(test)]
mod tests {
    use super::*;

    // As `window.test.ts`.
    #[test]
    fn draws_the_tiles_in_view_and_a_few_past_them() {
        assert_eq!(tile_range(0, 0.0, 300.0, 70.0), None);
        assert_eq!(tile_range(30, 0.0, 300.0, 70.0), Some((0, 12)));
        assert_eq!(tile_range(30, 700.0, 300.0, 70.0), Some((2, 22)));
        assert_eq!(tile_range(30, 5000.0, 300.0, 70.0), Some((21, 29)));
        assert_eq!(tile_range(3, 0.0, 300.0, 70.0), Some((0, 2)));
    }

    #[test]
    fn scrolls_a_tile_into_view_only_when_it_is_out() {
        // View 0–300 of 30 tiles 70 apart; at most 1794.
        assert_eq!(scroll_for(2, 30, 0.0, 300.0, 70.0, 1794.0), None);
        assert_eq!(scroll_for(5, 30, 0.0, 300.0, 70.0, 1794.0), Some(120.0));
        assert_eq!(scroll_for(29, 30, 0.0, 300.0, 70.0, 1794.0), Some(1794.0));
        assert_eq!(scroll_for(1, 30, 500.0, 300.0, 70.0, 1794.0), Some(70.0));
    }
}
