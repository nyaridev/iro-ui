//! Toasts: `Toasts::show` puts up a short message; a `Toaster`, built once in the app's view, draws them in a bottom
//! corner (the style picks which). Mirrors `web/src/components/toaster/Toaster.tsx` (Base UI's toasts). They close
//! on their own unless the pointer or the focus is on them; errors stay longer. The style draws them as a list or, as
//! clean does, as a pile that spreads into a list under the pointer.
//!
//! The app keeps one `Toasts` and calls `Toasts::poll` from its poll hook, so toasts close when their time is up.

use iro_style::Node;
use rune::{El, Tx, col, el, row, text};

use super::{Button, Size, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// How long a toast stays, in seconds: errors longer, so there's time to read what went wrong.
const TIMEOUT: f64 = 3.8;
const ERROR_TIMEOUT: f64 = 7.0;
/// Toasts shown at once; older ones wait.
const LIMIT: usize = 4;
/// In a pile, how far each toast behind the front one rises and how much smaller it draws, and how many show.
const RISE: f32 = 10.0;
const SHRINK: f32 = 0.05;
const PILE: usize = 3;

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ToastTone {
    #[default]
    Info,
    Success,
    Warning,
    Error,
}

/// What a toast says.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct Toast {
    pub title: String,
    pub description: Option<String>,
    pub tone: ToastTone,
    /// One button in the toast: Undo, Open, Retry. Pressing it closes the toast.
    pub action: Option<String>,
    /// Seconds before it closes on its own (3.8, errors 7); `Some(0.0)` keeps it until dismissed.
    pub timeout: Option<f64>,
}

impl Toast {
    pub fn new(title: impl Into<String>) -> Toast {
        Toast {
            title: title.into(),
            ..Toast::default()
        }
    }

    pub fn description(mut self, d: impl Into<String>) -> Toast {
        self.description = Some(d.into());
        self
    }

    pub fn tone(mut self, t: ToastTone) -> Toast {
        self.tone = t;
        self
    }

    pub fn action(mut self, label: impl Into<String>) -> Toast {
        self.action = Some(label.into());
        self
    }

    pub fn timeout(mut self, secs: f64) -> Toast {
        self.timeout = Some(secs);
        self
    }
}

/// A toast on screen: what it says, and when it closes (`None`: when dismissed).
#[derive(Clone, Debug, PartialEq)]
pub struct ShownToast {
    pub id: u64,
    pub toast: Toast,
    due: Option<f64>,
    /// While held, the time it had left.
    left: Option<f64>,
}

/// The toasts on screen, oldest first. The app keeps one.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct Toasts {
    list: Vec<ShownToast>,
    next: u64,
    hovered: bool,
    focused: bool,
}

impl Toasts {
    /// Shows a toast at `now` (seconds on the app's clock, `Tx::clock`); returns its id for `dismiss`. The next
    /// `poll` arms its time.
    pub fn show(&mut self, toast: Toast, now: f64) -> u64 {
        let secs = toast.timeout.unwrap_or(if toast.tone == ToastTone::Error {
            ERROR_TIMEOUT
        } else {
            TIMEOUT
        });
        let timed = (secs > 0.0).then_some(secs);
        self.next += 1;
        self.list.push(ShownToast {
            id: self.next,
            toast,
            due: timed.filter(|_| !self.held()).map(|s| now + s),
            left: timed.filter(|_| self.held()),
        });
        self.next
    }

    /// Closes a toast early.
    pub fn dismiss(&mut self, id: u64) {
        self.list.retain(|t| t.id != id);
    }

    /// The toasts, oldest first.
    pub fn list(&self) -> &[ShownToast] {
        &self.list
    }

    /// Whether the pointer or the focus is on them: their time stands still and a pile spreads.
    pub fn held(&self) -> bool {
        self.hovered || self.focused
    }

    /// Closes the toasts whose time is up; call it from the app's poll hook. Says whether any closed.
    pub fn poll(&mut self, now: f64, tx: &mut Tx) -> bool {
        let before = self.list.len();
        self.list.retain(|t| t.due.is_none_or(|due| due > now));
        self.arm(tx);
        self.list.len() != before
    }

    fn hold(&mut self, hovered: Option<bool>, focused: Option<bool>, tx: &mut Tx) {
        let was = self.held();
        self.hovered = hovered.unwrap_or(self.hovered);
        self.focused = focused.unwrap_or(self.focused);
        let now = tx.clock();
        match (was, self.held()) {
            (false, true) => {
                for t in &mut self.list {
                    t.left = t.due.take().map(|due| (due - now).max(0.0));
                }
            }
            (true, false) => {
                for t in &mut self.list {
                    t.due = t.left.take().map(|left| now + left);
                }
                self.arm(tx);
            }
            _ => {}
        }
    }

    fn arm(&self, tx: &mut Tx) {
        if let Some(due) = self.list.iter().filter_map(|t| t.due).reduce(f64::min) {
            tx.wake_at(due);
        }
    }
}

type Lens<S> = std::rc::Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut Toasts>;
/// Puts the app's handlers on one part of a toast.
type Wiring = std::rc::Rc<dyn Fn(El, &ShownToast, Part) -> El>;

/// Draws the toasts. Build it once in the app's view, into the layer.
pub struct Toaster<'a> {
    key: String,
    toasts: &'a Toasts,
    close_label: String,
    offset: f32,
    across: Option<(f32, f32)>,
    wire: Option<Wiring>,
}

/// Which part of a toast a handler goes on.
#[derive(Clone, Copy, PartialEq, Eq)]
enum Part {
    Region,
    Close,
    Action,
}

impl<'a> Toaster<'a> {
    pub fn new(key: impl Into<String>, toasts: &'a Toasts) -> Toaster<'a> {
        Toaster {
            key: key.into(),
            toasts,
            close_label: "Dismiss".into(),
            offset: 0.0,
            across: None,
            wire: None,
        }
    }

    /// Each toast's × button's accessible name (default "Dismiss").
    pub fn close_label(mut self, l: impl Into<String>) -> Toaster<'a> {
        self.close_label = l.into();
        self
    }

    /// How much further in, in points, the toasts sit from the bottom and their corner's side.
    pub fn offset(mut self, points: f32) -> Toaster<'a> {
        self.offset = points;
        self
    }

    /// The stretch of the window's width, from `x` and `w` wide, whose bottom corner they sit in (default: all of
    /// it), for a view drawn beside others.
    pub fn across(mut self, x: f32, w: f32) -> Toaster<'a> {
        self.across = Some((x, w));
        self
    }

    /// Where the toasts live in the app's state, and what a toast's action does (it closes the toast first).
    pub fn on_change<S: 'static>(
        mut self,
        toasts: impl for<'b> Fn(&'b mut S) -> &'b mut Toasts + 'static,
        act: impl Fn(&mut S, &ShownToast, &mut Tx) + Clone + 'static,
    ) -> Toaster<'a> {
        let lens: Lens<S> = std::rc::Rc::new(toasts);
        self.wire = Some(std::rc::Rc::new(move |e, t: &ShownToast, part| {
            let (lens, id) = (lens.clone(), t.id);
            match part {
                Part::Region => {
                    let focus = lens.clone();
                    e.on_hover_change(move |s: &mut S, on, tx: &mut Tx| lens(s).hold(Some(on), None, tx))
                        .on_focus_within_change(move |s: &mut S, on, tx: &mut Tx| focus(s).hold(None, Some(on), tx))
                }
                Part::Close => e.on_press(move |s: &mut S| lens(s).dismiss(id)),
                Part::Action => {
                    let (shown, act) = (t.clone(), act.clone());
                    e.on_press(move |s: &mut S, tx: &mut Tx| {
                        lens(s).dismiss(id);
                        act(s, &shown, tx);
                    })
                }
            }
        }));
        self
    }

    /// Mounts the toasts in `layer`, if there are any.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) {
        // The newest few, newest first, as Base UI lists them.
        let shown: Vec<&ShownToast> = self.toasts.list.iter().rev().take(LIMIT).collect();
        let Some(front) = shown.first().copied() else {
            return;
        };
        let page = within.computed();
        let region = Looks::of(page, Node::new(&["div", "iro-toaster"]));
        let r = &region.rest;
        let width = r.length("width", 0.0).unwrap_or(352.0);
        let gap = r.length("row-gap", 0.0).unwrap_or(8.0);
        let bottom = r.length("bottom", 0.0).unwrap_or(16.0) + self.offset;
        // `inset-inline: <start> <end>`: the side with a length is the corner's. The cascade hands the whole pair to
        // both `left` and `right`, so it's read here as the pair.
        let pair = r.get("left").unwrap_or_default();
        let mut sides = pair
            .split_whitespace()
            .map(|v| iro_style::value::dim(v).map(|d| d.px(r.font_size(), 0.0)));
        let start = sides.next().flatten();
        let end = sides.next().unwrap_or(start);
        let inset = start.or(end).unwrap_or(16.0) + self.offset;
        let at_start = start.is_some();
        let wired = |e: El, t: &ShownToast, part: Part| -> El {
            match &self.wire {
                Some(w) => w(e, t, part),
                None => e,
            }
        };
        let card = |t: &ShownToast, index: usize| {
            let tone = match t.toast.tone {
                ToastTone::Info => "info",
                ToastTone::Success => "success",
                ToastTone::Warning => "warning",
                ToastTone::Error => "error",
            };
            let node = Node::new(&["div", "iro-toast"])
                .attr("data-tone", Some(tone))
                .style("--toast-index", index.to_string());
            region.part(node)
        };
        let piled = card(front, 0).rest.is("position", "absolute") && !self.toasts.held();
        let full = |t: &ShownToast| {
            let l = card(t, 0);
            decorate(col(), &l)
                .w_full()
                .key(format!("{}-{}", self.key, t.id))
                .role("status")
                .label(t.toast.title.clone())
                .child(self.content(&l, t, &wired))
        };
        let body = if piled {
            // The front toast sets the pile's height; the two behind it are as tall, risen and smaller, their contents
            // hidden.
            let mut pile = col();
            for (i, t) in shown.iter().enumerate().skip(1).take(PILE - 1).rev() {
                let (shift, grow) = (RISE * i as f32, 1.0 - SHRINK * i as f32);
                pile = pile.child(
                    decorate(el(), &card(t, i))
                        .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                        .transform_matrix([grow, 0.0, 0.0, grow, 0.0, -shift])
                        .origin(0.5, 0.0)
                        .a11y_hidden(),
                );
            }
            pile.child(full(front))
        } else {
            col().gap(gap).children(shown.iter().rev().map(|t| full(t)))
        };
        let place = wired(col().w(width).child(body), front, Part::Region)
            .key(self.key.clone())
            .label("Notifications");
        // The region sits in the bottom corner of a window-sized box, as a dialog's panel sits in one.
        let mut window = row().absolute(0.0, 0.0).w_full().h_full().items_end().pb(bottom);
        window = match (self.across, at_start) {
            (Some((x, _)), true) => window.pl(x + inset),
            (Some((x, w)), false) => window.pl(x + w - inset - width),
            (None, true) => window.pl(inset),
            (None, false) => window.justify_end().pr(inset),
        };
        layer.push(window.child(place));
    }

    fn content(&self, l: &Looks, t: &ShownToast, wired: &dyn Fn(El, &ShownToast, Part) -> El) -> El {
        let c = l.part(Node::new(&["div", "iro-toast-content"]));
        let icon = c.part(Node::new(&["span", "iro-toast-icon"]));
        let mark = match t.toast.tone {
            ToastTone::Info => &icons::INFO,
            ToastTone::Success => &icons::CHECK_CIRCLE,
            ToastTone::Warning => &icons::ALERT_TRIANGLE,
            // The style shows one: an alert or a cross.
            ToastTone::Error => {
                let cross = icon.part(Node::new(&["span", "iro-toast-cross"]));
                if cross.rest.is("display", "none") {
                    &icons::ALERT_CIRCLE
                } else {
                    &icons::CLOSE_CIRCLE
                }
            }
        };
        // The glyph is a line high (`height: 1lh`), centered on the title's first line.
        let style = font(&icon.rest);
        let line = if style.line_height > 0.0 {
            style.line_height
        } else {
            style.size * 1.25
        };
        let lead = decorate(row(), &icon).h(line).items_center().child(glyph(
            &icon,
            &["svg", "iro-icon", "iro-glyph"],
            mark,
            16.0,
        ));
        let words = c.part(Node::new(&["div", "iro-toast-text"]));
        let title = words.part(Node::new(&["h2", "iro-toast-title"]));
        let mut block = decorate(col(), &words).grow(1.0).shrink().child(
            text(t.toast.title.clone())
                .font(font(&title.rest))
                .color(ink(&title.rest, "color"))
                .wrap(),
        );
        if let Some(d) = &t.toast.description {
            let p = words.part(Node::new(&["p", "iro-toast-description"]));
            block = block.child(text(d.clone()).font(font(&p.rest)).color(ink(&p.rest, "color")).wrap());
        }
        let mut e = decorate(row(), &c).child(lead);
        if let Some(label) = &t.toast.action {
            // The style shows the action once: under the message as a link, or beside it as a button.
            let link = words.part(Node::new(&["button", "iro-toast-link"]));
            if !link.rest.is("display", "none") {
                let lk = decorate(row(), &link)
                    .key(format!("{}-{}-action", self.key, t.id))
                    .focusable(true)
                    .role("button")
                    .label(label.clone())
                    .child(
                        text(label.clone())
                            .font(font(&link.rest))
                            .color(ink(&link.rest, "color")),
                    );
                block = block.child(wired(lk, t, Part::Action));
            }
            e = e.child(block);
            let side = c.part(Node::new(&["button", "iro-button", "iro-toast-button"]));
            if !side.rest.is("display", "none") {
                let m = |s: &str| side.rest.length(s, 0.0).unwrap_or(0.0);
                let button = Button::new(label.clone())
                    .key(format!("{}-{}-button", self.key, t.id))
                    .size(Size::Sm)
                    .build(&c.rest)
                    .mt(m("margin-top"))
                    .mb(m("margin-bottom"));
                e = e.child(wired(button, t, Part::Action));
            }
        } else {
            e = e.child(block);
        }
        let x = c.part(Node::new(&["button", "iro-toast-close"]));
        if !x.rest.is("display", "none") {
            let m = |s: &str| x.rest.length(s, 0.0).unwrap_or(0.0);
            let close = decorate(row(), &x)
                .key(format!("{}-{}-close", self.key, t.id))
                .items_center()
                .justify_center()
                .mt(m("margin-top"))
                .mb(m("margin-bottom"))
                .focusable(true)
                .role("button")
                .label(self.close_label.clone())
                .child(glyph(&x, &["svg", "iro-icon", "iro-glyph"], &icons::CLOSE, 12.0));
            e = e.child(wired(close, t, Part::Close));
        }
        e
    }
}
