//! Lightbox: pictures one at a time over a dimmed, blurred page, as large as the window allows. Mirrors
//! `web/src/components/lightbox/Lightbox.tsx` and `useZoom.ts`. Arrows, the arrow keys and the wheel beside the
//! picture step through them (wrapping at the ends; a wheel notch is one picture), a count shows where you are,
//! captions sit under the picture, and Esc or a press beside the picture closes it. The wheel on the picture zooms
//! around the pointer and a drag moves it; while zoomed in, the wheel anywhere zooms, and a double press fits it again
//! (ADR-0017). A picture with a sound plays as a video in its place. The app draws each picture (an `El` filling the
//! box the lightbox gives it) and keeps a [`LightboxState`].
//! shortcut: the window's width doesn't pick the narrow margins (the cascade skips `@container`), nothing fades in or
//! out, a zoom lands at once instead of easing, the buttons' tooltips don't show their keys (Esc, ←, →), and there's
//! no small-first `preview` nor `onOpenTab`; add them when the cascade reads container queries and Rune's overlays
//! take mount motion.

mod video;
mod zoom;

use std::rc::Rc;
use std::time::Duration;

use iro_style::Node;
use rune::{
    AudioClip, Drag, DragHandler, El, Key, KeyEvent, KeyHandler, LayoutHandler, Phase, PointerEvent, PointerHandler,
    Tx, TxHandler, WheelEvent, WheelHandler, col, el, row, text,
};

use super::audio_player::{Bind, bind};
use super::{AudioState, IconButton, IconSize};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};
use zoom::{FIT, ZoomView, wheel_step, zoom_at};

/// How long the pointer rests on a playing video before its bar goes away, in seconds.
const REST: f64 = 2.5;

/// One picture: what it shows (its name for screen readers), its caption, its size in pixels, and for a video its
/// sound, which also keeps its time.
#[derive(Clone, Debug)]
pub struct LightboxImage {
    alt: String,
    caption: Option<String>,
    width: f32,
    height: f32,
    sound: Option<AudioClip>,
}

impl LightboxImage {
    pub fn new(alt: impl Into<String>, width: f32, height: f32) -> LightboxImage {
        LightboxImage {
            alt: alt.into(),
            caption: None,
            width,
            height,
            sound: None,
        }
    }

    pub fn caption(mut self, c: impl Into<String>) -> LightboxImage {
        self.caption = Some(c.into());
        self
    }

    /// Plays in the picture's place, looped, with its own controls: the app draws each moment from
    /// [`LightboxState::video`]'s time, and `sound` plays along.
    pub fn video(mut self, sound: AudioClip) -> LightboxImage {
        self.sound = Some(sound);
        self
    }
}

/// Open or not, the picture shown, its zoom, and the video's sound and clock. Call [`LightboxState::poll`] from the
/// app's poll.
#[derive(Default)]
pub struct LightboxState {
    open: bool,
    index: usize,
    view: ZoomView,
    /// The view a drag started from, while dragging.
    grab: Option<ZoomView>,
    /// A trackpad's steps toward the next picture.
    carry: f32,
    /// The frame the picture sits in, in window points.
    frame: [f32; 4],
    /// When the pointer last moved on the video (NaN: at the next poll), and whether it has rested since.
    woke: f64,
    resting: bool,
    video: AudioState,
}

impl LightboxState {
    /// Opens it at `index`; a video starts playing.
    pub fn show(&mut self, index: usize, images: &[LightboxImage]) {
        self.open = true;
        self.turn_to(index, images.get(index).and_then(|i| i.sound.clone()));
    }

    pub fn close(&mut self) {
        self.open = false;
        self.grab = None;
        self.video.pause();
    }

    pub fn is_open(&self) -> bool {
        self.open
    }

    pub fn index(&self) -> usize {
        self.index
    }

    /// The video's sound and time.
    pub fn video(&self) -> &AudioState {
        &self.video
    }

    /// Another picture starts fitted; a video starts over and plays.
    fn turn_to(&mut self, index: usize, sound: Option<AudioClip>) {
        self.index = index;
        self.view = FIT;
        self.grab = None;
        self.video.pause();
        self.video = AudioState::default();
        if let Some(clip) = sound {
            self.video = AudioState::new(clip).looping().every_frame();
            self.video.play();
        }
        self.wake();
    }

    fn go(&mut self, step: i32, sounds: &[Option<AudioClip>]) {
        let n = sounds.len() as i32;
        let next = (self.index as i32 + step).rem_euclid(n) as usize;
        self.turn_to(next, sounds[next].clone());
    }

    fn wake(&mut self) {
        self.woke = f64::NAN;
        self.resting = false;
    }

    /// For the app's `poll`: moves the video on and puts its bar away once the pointer rests; true when it changed.
    pub fn poll(&mut self, clock: f64, tx: &mut Tx) -> bool {
        if !self.open {
            return false;
        }
        let mut changed = self.video.poll(clock, tx);
        if self.video.duration() > 0.0 && !self.resting {
            if self.woke.is_nan() {
                self.woke = clock;
            }
            let left = self.woke + REST - clock;
            if left <= 0.0 {
                self.resting = true;
                changed = true;
            } else {
                tx.wake_after(Duration::from_secs_f64(left));
            }
        }
        changed
    }

    /// The wheel: on the picture (or anywhere while zoomed in) it zooms around the pointer at `x`, `y` in window
    /// points; beside it, it steps.
    fn wheel(&mut self, e: &WheelEvent, size: [f32; 2], sounds: &[Option<AudioClip>]) {
        // The web's deltas: pixels, positive toward the page's end; a mouse notch is a browser's 100.
        let lines = e.ticks.is_some();
        let dy = e.ticks.map_or(-e.dy, |t| -t * 100.0);
        let [fx, fy, fw, fh] = self.frame;
        let (cx, cy) = (fx + fw / 2.0, fy + fh / 2.0);
        let v = self.view;
        let on = (e.x - cx - v.x).abs() <= size[0] * v.scale / 2.0 && (e.y - cy - v.y).abs() <= size[1] * v.scale / 2.0;
        if on || v.scale > 1.0 {
            self.view = zoom_at(v, dy, e.x - cx, e.y - cy);
            return;
        }
        if sounds.len() < 2 {
            return;
        }
        let delta = if dy != 0.0 { dy } else { -e.dx };
        let (dir, carry) = wheel_step(delta, lines, self.carry);
        self.carry = carry;
        if dir != 0 {
            self.go(dir, sounds);
        }
    }

    /// A drag on the zoomed picture moves it; a double press fits it.
    fn drag(&mut self, d: &Drag, tx: &mut Tx) {
        match d.phase {
            Phase::Down if d.clicks == 2 => self.view = FIT,
            Phase::Down if self.view.scale > 1.0 => self.grab = Some(self.view),
            Phase::Move => {
                if let Some(from) = self.grab {
                    tx.instant();
                    self.view = ZoomView {
                        x: from.x + d.dx,
                        y: from.y + d.dy,
                        ..from
                    };
                }
            }
            Phase::Up => self.grab = None,
            _ => {}
        }
    }
}

/// The size the picture shows at: fitted to the frame, never past its own pixels.
fn box_for(image: &LightboxImage, frame: [f32; 4]) -> [f32; 2] {
    let (w, h) = (image.width.max(1.0), image.height.max(1.0));
    let scale = (frame[2] / w).min(frame[3] / h).min(1.0);
    [w * scale, h * scale]
}

/// The app's handlers on the lightbox, made from its lens; erased, so `build` needs no state type.
trait Lift {
    fn press(&self, f: Box<dyn Fn(&mut LightboxState)>) -> TxHandler;
    fn key(&self, f: OnKey) -> KeyHandler;
    fn wheel(&self, f: OnWheel) -> WheelHandler;
    fn drag(&self) -> DragHandler;
    fn layout(&self) -> LayoutHandler;
    fn pointer(&self, f: Box<dyn Fn(&mut LightboxState)>) -> PointerHandler;
    fn controls(&self) -> Bind;
}

type OnKey = Box<dyn Fn(&mut LightboxState, &KeyEvent) -> bool>;
type OnWheel = Box<dyn Fn(&mut LightboxState, WheelEvent)>;
type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut LightboxState>;

struct Lifted<S>(Lens<S>);

impl<S: 'static> Lift for Lifted<S> {
    fn press(&self, f: Box<dyn Fn(&mut LightboxState)>) -> TxHandler {
        let l = self.0.clone();
        TxHandler::new(move |s: &mut S, _: &mut Tx| f(l(s)))
    }

    fn key(&self, f: OnKey) -> KeyHandler {
        let l = self.0.clone();
        KeyHandler::new(move |s: &mut S, k: &KeyEvent, _: &mut Tx| f(l(s), k))
    }

    fn wheel(&self, f: OnWheel) -> WheelHandler {
        let l = self.0.clone();
        WheelHandler::new(move |s: &mut S, e: WheelEvent, _: &mut Tx| {
            f(l(s), e);
            true
        })
    }

    fn drag(&self) -> DragHandler {
        let l = self.0.clone();
        DragHandler::new(move |s: &mut S, d: &mut Drag, tx: &mut Tx| l(s).drag(d, tx))
    }

    fn layout(&self) -> LayoutHandler {
        let l = self.0.clone();
        LayoutHandler::new(move |s: &mut S, rect: [f32; 4], _: &mut Tx| l(s).frame = rect)
    }

    fn pointer(&self, f: Box<dyn Fn(&mut LightboxState)>) -> PointerHandler {
        let l = self.0.clone();
        PointerHandler::new(move |s: &mut S, _: PointerEvent, _: &mut Tx| f(l(s)))
    }

    fn controls(&self) -> Bind {
        let l = self.0.clone();
        bind(move |s: &mut S| &mut l(s).video)
    }
}

type Picture<'a> = Box<dyn Fn(usize) -> El + 'a>;
type Actions<'a> = Box<dyn FnOnce(usize, &Looks) -> Vec<El> + 'a>;

/// A full-window viewer for a set of pictures, shown while its state is open.
pub struct Lightbox<'a> {
    key: String,
    state: &'a LightboxState,
    images: &'a [LightboxImage],
    picture: Option<Picture<'a>>,
    actions: Option<Actions<'a>>,
    close_label: String,
    previous_label: String,
    next_label: String,
    lift: Option<Rc<dyn Lift>>,
}

impl<'a> Lightbox<'a> {
    pub fn new(key: impl Into<String>, state: &'a LightboxState, images: &'a [LightboxImage]) -> Lightbox<'a> {
        Lightbox {
            key: key.into(),
            state,
            images,
            picture: None,
            actions: None,
            close_label: "Close".into(),
            previous_label: "Previous".into(),
            next_label: "Next".into(),
            lift: None,
        }
    }

    /// Draws picture `index`, filling the box it's given.
    pub fn picture(mut self, f: impl Fn(usize) -> El + 'a) -> Lightbox<'a> {
        self.picture = Some(Box::new(f));
        self
    }

    /// Buttons for the picture on show, in the top bar beside Close ("Add to gallery"), built inside the bar's tools.
    pub fn actions(mut self, f: impl FnOnce(usize, &Looks) -> Vec<El> + 'a) -> Lightbox<'a> {
        self.actions = Some(Box::new(f));
        self
    }

    pub fn labels(
        mut self,
        close: impl Into<String>,
        previous: impl Into<String>,
        next: impl Into<String>,
    ) -> Lightbox<'a> {
        (self.close_label, self.previous_label, self.next_label) = (close.into(), previous.into(), next.into());
        self
    }

    /// Binds it to its state in the app's.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut LightboxState + 'static,
    ) -> Lightbox<'a> {
        self.lift = Some(Rc::new(Lifted::<S>(Rc::new(state))));
        self
    }

    /// Mounts it in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) {
        let st = self.state;
        let count = self.images.len();
        if !st.open || count == 0 {
            return;
        }
        let current = st.index.min(count - 1);
        let image = &self.images[current];
        let sounds: Rc<[Option<AudioClip>]> = self.images.iter().map(|i| i.sound.clone()).collect();
        let lift = self.lift.as_deref();
        let glyph = &["svg", "iro-icon", "iro-glyph"];
        let root = within.computed();

        let backdrop = Looks::of(root, Node::new(&["div", "iro-lightbox-backdrop"]));
        let mut scrim = decorate(el(), &backdrop);
        if let Some(b) = backdrop.rest.get("backdrop-filter").and_then(|f| blur(&f)) {
            scrim = scrim.backdrop_blur(b);
        }
        let l = Looks::of(root, Node::new(&["div", "iro-lightbox"]));

        // The bar: the count, and the tools (the app's actions and Close).
        let bar = l.part(Node::new(&["header", "iro-lightbox-bar"]).nth(0, 2));
        let mut top = decorate(row(), &bar).w_full();
        if bar.rest.is("position", "absolute") {
            top = top.pin(Some(0.0), Some(0.0), Some(0.0), None);
        }
        let tally = bar.part(Node::new(&["span", "iro-lightbox-count"]).nth(0, 3));
        if count > 1 && !tally.rest.is("display", "none") {
            top = top.child(decorate(row(), &tally).child(words(&tally, format!("{} / {count}", current + 1))));
        }
        let tools = bar.part(Node::new(&["div", "iro-lightbox-tools"]).nth(2, 3));
        let mut close = IconButton::new(&icons::CLOSE, self.close_label.clone())
            .key(format!("{}-close", self.key))
            .markup("iro-lightbox-close", Vec::new(), glyph);
        if let Some(lift) = lift {
            close = close.on_press(lift.press(Box::new(LightboxState::close)));
        }
        let mut kit = decorate(row(), &tools);
        if let Some(actions) = self.actions {
            kit = kit.children(actions(current, &tools));
        }
        // `margin-left: auto` on the tools.
        top = top.child(el().grow(1.0)).child(kit.child(close.build(&tools.rest)));

        // The stage: the picture in its frame, the caption under it.
        let stage = l.part(Node::new(&["figure", "iro-lightbox-stage"]).nth(1, 2));
        let frame = stage.part(Node::new(&["div", "iro-lightbox-frame"]).nth(0, 2));
        let size = box_for(image, st.frame);
        let drawn = self.picture.as_ref().map_or_else(el, |p| p(current));
        let mut holder = decorate(row(), &frame).grow(1.0).min_h(0.0).w_full();
        if st.frame[2] > 0.0 {
            holder = holder.child(if image.sound.is_some() {
                video::video(&frame, st, &self.key, drawn, size, lift)
            } else {
                picture(&frame, st, drawn, size, lift)
            });
        }
        if let Some(lift) = lift {
            holder = holder.on_layout_handler(lift.layout());
        }
        let mut figure = decorate(col(), &stage)
            .grow(1.0)
            .min_h(0.0)
            .w_full()
            .items_center()
            .child(holder);
        if let Some(c) = &image.caption {
            let cap = stage.part(Node::new(&["figcaption", "iro-lightbox-caption"]).nth(1, 2));
            let mut words = decorate(row(), &cap).child(words(&cap, c.clone()).wrap());
            // A press on the caption isn't one beside the picture.
            if let Some(lift) = lift {
                words = words.on_background_press(lift.press(Box::new(|_| {})));
            }
            figure = figure.child(words);
        }

        let mut panel = col().w_full().h_full().child(top).child(figure);
        if count > 1 {
            for (side, step, icon, label) in [
                ("previous", -1, &icons::CHEVRON_LEFT, &self.previous_label),
                ("next", 1, &icons::CHEVRON_RIGHT, &self.next_label),
            ] {
                let attrs = vec![("data-side", side.to_string())];
                let at = l.rest.child(
                    Node::new(&["button", "iro-icon-button", "iro-lightbox-step"])
                        .attr("data-size", Some("lg"))
                        .attr("data-side", Some(side)),
                );
                let inset = at.length(if step < 0 { "left" } else { "right" }, 0.0).unwrap_or(0.0);
                let mut b = IconButton::new(icon, label.clone())
                    .key(format!("{}-{side}", self.key))
                    .size(IconSize::Lg)
                    .markup("iro-lightbox-step", attrs, glyph);
                if let Some(lift) = lift {
                    let sounds = sounds.clone();
                    b = b.on_press(lift.press(Box::new(move |lb| lb.go(step, &sounds))));
                }
                // `top: calc(50% - control-lg / 2)`: centered down the window.
                let (left, right) = if step < 0 {
                    (Some(inset), None)
                } else {
                    (None, Some(inset))
                };
                panel = panel.child(
                    col()
                        .pin(left, Some(0.0), right, Some(0.0))
                        .justify_center()
                        .child(b.build(&l.rest)),
                );
            }
        }

        let mut d = headless::Dialog::new(self.key.clone())
            .open(true)
            .scrim(scrim)
            .label(image.alt.clone());
        if let Some(lift) = lift {
            let (wheel_sounds, key_sounds) = (sounds.clone(), sounds);
            panel = panel
                .on_background_press(lift.press(Box::new(LightboxState::close)))
                .on_wheel_handler(lift.wheel(Box::new(move |lb, e| lb.wheel(&e, size, &wheel_sounds))));
            d = d
                .on_close_handler(lift.press(Box::new(LightboxState::close)))
                .on_key_handler(lift.key(Box::new(move |lb, k| {
                    let step = match k.key {
                        Key::Left => -1,
                        Key::Right => 1,
                        _ => return false,
                    };
                    if key_sounds.len() > 1 {
                        lb.go(step, &key_sounds);
                    }
                    true
                })));
        }
        d.content(panel).build(layer);
    }
}

/// The picture at its box, zoomed and moved by the view.
fn picture(frame: &Looks, st: &LightboxState, drawn: El, size: [f32; 2], lift: Option<&dyn Lift>) -> El {
    let img = frame.part(Node::new(&["img", "iro-lightbox-img"]).flag("data-dragging", st.grab.is_some()));
    let r = img.rest.length("border-top-left-radius", size[0]).unwrap_or(0.0);
    let v = st.view;
    let mut p = decorate(col(), &img)
        .size(size[0], size[1])
        .clip_rounded(r)
        .child(drawn.w_full().h_full())
        .offset(v.x, v.y)
        .scale(v.scale);
    if let Some(lift) = lift {
        p = p.on_drag_handler(lift.drag());
    }
    p
}

fn words(l: &Looks, s: impl Into<String>) -> El {
    text(s.into()).font(font(&l.rest)).color(ink(&l.rest, "color"))
}

/// The radius of a `blur(16px)` filter.
fn blur(filter: &str) -> Option<f32> {
    filter
        .trim()
        .strip_prefix("blur(")?
        .strip_suffix(')')?
        .trim()
        .strip_suffix("px")?
        .parse()
        .ok()
}

#[cfg(test)]
mod tests {
    use super::{LightboxImage, box_for};

    #[test]
    fn fits_a_picture_to_the_frame_but_never_past_its_own_pixels() {
        let tall = LightboxImage::new("Tall", 832.0, 1216.0);
        assert_eq!(box_for(&tall, [0.0, 0.0, 880.0, 608.0]), [416.0, 608.0]);
        let small = LightboxImage::new("Small", 320.0, 200.0);
        assert_eq!(box_for(&small, [0.0, 0.0, 880.0, 608.0]), [320.0, 200.0]);
    }
}
