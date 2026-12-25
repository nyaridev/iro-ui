//! Tour: a guided tour, one card at a time next to a highlighted part of the page. Mirrors
//! `web/src/components/tour/Tour.tsx`. Steps point at keyed elements that `Tour::target` marks, which report where
//! they are; the rest of the window dims but stays visible. → goes on, ← goes back, Esc skips, and the focus starts
//! on Next, so Enter goes on. A modal dialog, so focus stays on the card.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, Key, KeyEvent, Shadow, Tx, col, el, row, text};

use super::{Button, Size, Variant, Wire};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless};

const CARD_WIDTH: f32 = 320.0;
/// Room between the target and the highlight's edge, and between the highlight and the card.
const PAD: f32 = 6.0;
const GAP: f32 = 12.0;
const EDGE: f32 = 8.0;
/// The card's height before it has been laid out (`Tour.tsx`'s first guess).
const FIRST_HEIGHT: f32 = 170.0;

/// Where the card goes next to its target.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum TourPlacement {
    #[default]
    Bottom,
    Top,
    Right,
    Left,
}

/// One step: the key of the part to highlight (when nothing has that key, the card sits in the middle), its title
/// and text, and where the card goes.
#[derive(Clone, Debug, PartialEq)]
pub struct TourStep {
    pub target: String,
    pub title: String,
    pub text: String,
    pub placement: TourPlacement,
}

impl TourStep {
    pub fn new(target: impl Into<String>, title: impl Into<String>, text: impl Into<String>) -> TourStep {
        TourStep {
            target: target.into(),
            title: title.into(),
            text: text.into(),
            placement: TourPlacement::Bottom,
        }
    }

    pub fn placement(mut self, p: TourPlacement) -> TourStep {
        self.placement = p;
        self
    }
}

/// Whether the tour is open, the step it's on, and where its targets and card were laid out. The app keeps one per
/// tour.
#[derive(Clone, Debug, Default)]
pub struct TourState {
    pub open: bool,
    pub index: usize,
    boxes: Vec<(String, [f32; 4])>,
    card: Option<f32>,
}

impl TourState {
    /// Opens it at the first step, with the focus on Next (`key` is the tour's).
    pub fn open(&mut self, key: &str, tx: &mut Tx) {
        self.open = true;
        self.index = 0;
        tx.focus_when_shown(next_key(key), false);
    }

    fn seen(&mut self, key: &str, rect: [f32; 4]) {
        match self.boxes.iter_mut().find(|(k, _)| k == key) {
            Some((_, r)) => *r = rect,
            None => self.boxes.push((key.to_string(), rect)),
        }
    }

    // shortcut: a target that leaves the page keeps its last box (layout reports only where things are), so a step
    // whose target has gone lights where it was; read `Cx::window_layout` instead once components can reach `Cx`.
    fn box_of(&self, key: &str) -> Option<[f32; 4]> {
        let r = self.boxes.iter().find(|(k, _)| k == key)?.1;
        (r[2] > 0.0 || r[3] > 0.0).then_some(r)
    }
}

fn next_key(key: &str) -> String {
    format!("{key}-next")
}

/// Where the card goes: beside the target as asked, above when it doesn't fit below, always in the window
/// (`Tour.tsx`'s `cardPlace`). Returns `[left, top, width]`.
fn card_place(window: (f32, f32), target: Option<[f32; 4]>, placement: TourPlacement, height: f32) -> [f32; 3] {
    let (w, h) = window;
    // Narrower than the window on a phone.
    let card = CARD_WIDTH.min(w - 2.0 * EDGE);
    let Some([x, y, bw, bh]) = target else {
        return [w / 2.0 - card / 2.0, h / 2.0 - height / 2.0, card];
    };
    let above = y - PAD - GAP - height;
    let (left, mut top) = match placement {
        TourPlacement::Bottom => (x, y + bh + PAD + GAP),
        TourPlacement::Top => (x, above),
        TourPlacement::Right => (x + bw + PAD + GAP, y),
        TourPlacement::Left => (x - PAD - GAP - card, y),
    };
    if top + height > h - EDGE && placement != TourPlacement::Top {
        top = above;
    }
    [
        left.max(EDGE).min(w - card - EDGE),
        top.max(EDGE).min(h - height - EDGE),
        card,
    ]
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut TourState>;
type Close<S> = Rc<dyn Fn(&mut S, bool)>;

/// What `build` hands the app's handlers once its state type is known: the dialog, the card and the three buttons.
type Wiring<'a> = Wire<'a, (headless::Dialog, El), (Button, Option<Button>, Button)>;

/// A step-by-step tour over the page. Shown while its state is open.
pub struct Tour<'a> {
    key: String,
    state: &'a TourState,
    steps: &'a [TourStep],
    wire: Option<Wiring<'a>>,
}

impl<'a> Tour<'a> {
    pub fn new(key: impl Into<String>, state: &'a TourState, steps: &'a [TourStep]) -> Tour<'a> {
        Tour {
            key: key.into(),
            state,
            steps,
            wire: None,
        }
    }

    /// Keys `e` as a step's target and has it report where it is to the tour's state.
    pub fn target<S: 'static>(
        e: El,
        key: impl Into<String>,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut TourState + 'static,
    ) -> El {
        let key = key.into();
        e.key(key.clone()).on_layout(move |s: &mut S, r| state(s).seen(&key, r))
    }

    /// Where its state lives in the app's, and what closing does: `finished` is true after the last step, false when
    /// skipped.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut TourState + 'static,
        close: impl Fn(&mut S, bool) + 'static,
    ) -> Tour<'a> {
        let lens: Lens<S> = Rc::new(state);
        let close: Close<S> = Rc::new(close);
        let count = self.steps.len();
        self.wire = Some(Box::new(move |(d, card), (skip, back, next)| {
            let end = move |lens: &Lens<S>, close: &Close<S>, s: &mut S, finished: bool| {
                lens(s).open = false;
                close(s, finished);
            };
            let go = {
                let (lens, close) = (lens.clone(), close.clone());
                Rc::new(move |s: &mut S, by: isize| {
                    let st = lens(s);
                    let at = st.index as isize + by;
                    if at >= count as isize {
                        end(&lens, &close, s, true);
                    } else {
                        st.index = at.max(0) as usize;
                    }
                })
            };
            let (l, c) = (lens.clone(), close.clone());
            let d = d.on_close(move |s: &mut S| end(&l, &c, s, false));
            let keys = go.clone();
            let card = card
                .on_key(move |s: &mut S, k: &KeyEvent, _: &mut Tx| {
                    match k.key {
                        Key::Right => keys(s, 1),
                        Key::Left => keys(s, -1),
                        // Enter on a focused button is that button's own.
                        _ => return false,
                    }
                    true
                })
                .on_layout({
                    let lens = lens.clone();
                    move |s: &mut S, r: [f32; 4]| lens(s).card = Some(r[3])
                });
            let (l, c) = (lens.clone(), close.clone());
            let skip = skip.on_press(move |s: &mut S| end(&l, &c, s, false));
            let back = back.map(|b| {
                let go = go.clone();
                b.on_press(move |s: &mut S| go(s, -1))
            });
            let next = next.on_press(move |s: &mut S| go(s, 1));
            ((d, card), (skip, back, next))
        }));
        self
    }

    /// Mounts it in `layer` while open.
    pub fn build(mut self, within: &impl Within, layer: &mut Vec<El>) {
        let Some(step) = self.steps.get(self.state.index).filter(|_| self.state.open) else {
            return;
        };
        let page = within.computed();
        let screen = page.child(Node::new(&["div"]).style("width", "100vw").style("height", "100vh"));
        let window = (
            screen.length("width", 0.0).unwrap_or(1440.0),
            screen.length("height", 0.0).unwrap_or(960.0),
        );
        let target = self.state.box_of(&step.target);

        // The dim: one big shadow around the lit box, or the whole window when there's none.
        let spot = Looks::of(
            page,
            Node::new(&["div", "iro-tour-spotlight"]).flag("data-empty", target.is_none()),
        );
        let dim = ink(page, "--iro-overlay");
        let mut dimmer = el().absolute(0.0, 0.0).w_full().h_full().a11y_hidden();
        dimmer = match target {
            Some([x, y, w, h]) => {
                let r = &spot.rest;
                let ow = if r.is("outline-style", "solid") {
                    r.length("outline-width", 0.0).unwrap_or(0.0)
                } else {
                    0.0
                };
                let radius = r.length("border-top-left-radius", 0.0).unwrap_or(8.0);
                // The outline sits outside the box, and the shadow starts under it.
                let lit = el()
                    .absolute(x - PAD - ow, y - PAD - ow)
                    .w(w + 2.0 * (PAD + ow))
                    .h(h + 2.0 * (PAD + ow))
                    .radius(radius + ow)
                    .border(ow, ink(r, "outline-color"))
                    .box_shadow(Shadow {
                        x: 0.0,
                        y: 0.0,
                        blur: 0.0,
                        spread: window.0.max(window.1) * 2.0,
                        color: dim,
                        inset: false,
                    });
                dimmer.child(lit)
            }
            None => dimmer.fill(dim),
        };
        layer.push(dimmer);

        // The card: the count and dots, the title and text, and the buttons.
        let l = Looks::of(page, Node::new(&["div", "iro-tour"]));
        let height = self.state.card.unwrap_or(FIRST_HEIGHT);
        let [left, top, width] = card_place(window, target, step.placement, height);
        let count = self.steps.len();
        let p = l.part(Node::new(&["div", "iro-tour-progress"]));
        let n = p.part(Node::new(&["span", "iro-tour-count"]));
        let dots = p.part(Node::new(&["span", "iro-tour-dots"]));
        let marks = (0..count).map(|at| {
            let d = dots.part(Node::new(&["span", "iro-tour-dot"]).flag("data-current", at == self.state.index));
            decorate(el(), &d)
        });
        // The dots' `margin-left: auto`: the count takes the room before them.
        let progress = decorate(row(), &p)
            .child(
                decorate(row(), &n).grow(1.0).child(
                    text(format!("{} / {count}", self.state.index + 1))
                        .font(font(&n.rest))
                        .color(ink(&n.rest, "color")),
                ),
            )
            .child(decorate(row(), &dots).children(marks));
        let t = l.part(Node::new(&["h2", "iro-tour-title"]));
        let title = decorate(row(), &t).child(
            text(step.title.clone())
                .font(font(&t.rest))
                .color(ink(&t.rest, "color"))
                .wrap(),
        );
        let x = l.part(Node::new(&["div", "iro-tour-text"]));
        let words = decorate(row(), &x).child(
            text(step.text.clone())
                .font(font(&x.rest))
                .color(ink(&x.rest, "color"))
                .wrap(),
        );

        let a = l.part(Node::new(&["div", "iro-tour-actions"]));
        let moves = a.part(Node::new(&["span", "iro-tour-moves"]));
        let last = self.state.index + 1 >= count;
        let skip = Button::new("Skip the tour")
            .key(format!("{}-skip", self.key))
            .size(Size::Sm)
            .variant(Variant::Ghost);
        let back = (self.state.index > 0).then(|| {
            Button::new("Back")
                .key(format!("{}-back", self.key))
                .size(Size::Sm)
                .variant(Variant::Secondary)
        });
        let next = Button::new(if last { "Done" } else { "Next" })
            .key(next_key(&self.key))
            .size(Size::Sm)
            .variant(Variant::Primary);
        let card = decorate(col(), &l)
            .absolute(left, top)
            .w(width)
            .child(progress)
            .child(title)
            .child(words);
        let mut d = headless::Dialog::new(self.key.clone()).click_outside(false);
        let ((wired, card), (skip, back, next)) = match self.wire.take() {
            Some(wire) => wire((d, card), (skip, back, next)),
            None => ((d, card), (skip, back, next)),
        };
        d = wired;
        // Moves' `margin-left: auto`: Skip takes the room before them.
        let actions = decorate(row(), &a)
            .child(row().grow(1.0).child(skip.build(&a.rest)))
            .child(
                decorate(row(), &moves)
                    .children(back.map(|b| b.build(&moves.rest)))
                    .child(next.build(&moves.rest)),
            );
        let card = card.child(actions);
        d.open(true)
            .layer_box(el())
            .content(card)
            .label(step.title.clone())
            .description(step.text.clone())
            .build(layer);
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    const WINDOW: (f32, f32) = (1000.0, 800.0);

    #[test]
    fn the_card_goes_below_its_target_and_above_when_it_doesnt_fit() {
        let below = card_place(WINDOW, Some([100.0, 100.0, 80.0, 30.0]), TourPlacement::Bottom, 150.0);
        assert_eq!(below, [100.0, 148.0, 320.0]);
        let flipped = card_place(WINDOW, Some([100.0, 700.0, 80.0, 30.0]), TourPlacement::Bottom, 150.0);
        assert_eq!(flipped[1], 700.0 - 18.0 - 150.0);
    }

    #[test]
    fn the_card_stays_in_the_window_and_centers_without_a_target() {
        let right = card_place(WINDOW, Some([900.0, 100.0, 80.0, 30.0]), TourPlacement::Right, 150.0);
        assert_eq!(right[0], 1000.0 - 320.0 - 8.0);
        assert_eq!(
            card_place(WINDOW, None, TourPlacement::Bottom, 100.0),
            [340.0, 350.0, 320.0]
        );
    }
}
