//! Sheet: a full-height panel against the window's left or right edge, over a dimmed page, holding the focus until it
//! closes. Mirrors `web/src/components/sheet/Sheet.tsx` (Base UI's dialog): a header with the title, its actions and
//! the ×, then the body, which scrolls. Without a title it's a bare panel its body fills. Esc and a press outside
//! close it. A resizable sheet has a grip along its inner edge.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Key, KeyEvent, Phase, ScrollSpec, Tx, col, el, row, text};

use super::{IconButton, IconSize, Part, Wire};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// The grip's arrow-key steps, as the web's ResizeGrip.
const STEP: f32 = 16.0;
const LARGE_STEP: f32 = 64.0;

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum SheetSide {
    Left,
    #[default]
    Right,
}

/// Wires the grip: the grip, the sheet's width now and its least width in, the wired grip out.
type Grip<'a> = Box<dyn FnOnce(El, f32, f32) -> El + 'a>;

/// A side panel, shown while `open`. Its body is built inside it, so it takes its values.
pub struct Sheet<'a> {
    key: String,
    open: bool,
    side: SheetSide,
    title: Option<String>,
    label: Option<String>,
    bare: bool,
    width: Option<f32>,
    close_label: String,
    actions: Option<Part<'a>>,
    body: Option<Part<'a>>,
    close: Option<Wire<'a, headless::Dialog, IconButton>>,
    grip: Option<Grip<'a>>,
}

impl<'a> Sheet<'a> {
    pub fn new(key: impl Into<String>, open: bool) -> Sheet<'a> {
        Sheet {
            key: key.into(),
            open,
            side: SheetSide::Right,
            title: None,
            label: None,
            bare: false,
            width: None,
            close_label: "Close".into(),
            actions: None,
            body: None,
            close: None,
            grip: None,
        }
    }

    pub fn side(mut self, s: SheetSide) -> Sheet<'a> {
        self.side = s;
        self
    }

    /// The heading, with the actions and the × beside it.
    pub fn title(mut self, t: impl Into<String>) -> Sheet<'a> {
        self.title = Some(t.into());
        self
    }

    /// The panel's accessible name when there's no title.
    pub fn label(mut self, l: impl Into<String>) -> Sheet<'a> {
        self.label = Some(l.into());
        self
    }

    /// No padding or scrolling of its own: the body fills the panel (a sidebar with its own header).
    pub fn bare(mut self) -> Sheet<'a> {
        self.bare = true;
        self
    }

    /// A width of its own, in points (the one the user picked); `None` keeps the style's.
    pub fn width(mut self, w: Option<f32>) -> Sheet<'a> {
        self.width = w;
        self
    }

    /// The ×'s accessible name (default "Close").
    pub fn close_label(mut self, l: impl Into<String>) -> Sheet<'a> {
        self.close_label = l.into();
        self
    }

    /// Buttons in the header, just before the ×.
    pub fn actions(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Sheet<'a> {
        self.actions = Some(Box::new(f));
        self
    }

    pub fn body(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Sheet<'a> {
        self.body = Some(Box::new(f));
        self
    }

    /// What closing does (the ×, Esc, a press outside).
    pub fn on_close<S: 'static>(mut self, f: impl Fn(&mut S) + Clone + 'static) -> Sheet<'a> {
        self.close = Some(Box::new(move |d, x| {
            (d.on_close(f.clone()), x.on_press(move |s: &mut S| f(s)))
        }));
        self
    }

    /// Makes it resizable: a drag on the grip or its arrow keys (Shift: bigger steps) give the new width, a
    /// double-click or Enter `None`, back to the style's.
    pub fn on_resize<S: 'static>(mut self, f: impl Fn(&mut S, Option<f32>) + Clone + 'static) -> Sheet<'a> {
        // From the start edge (a sheet on the right), moving away from the panel makes it bigger.
        let grow = if self.side == SheetSide::Right { -1.0 } else { 1.0 };
        self.grip = Some(Box::new(move |grip: El, now: f32, least: f32| {
            let drag = f.clone();
            let fit = move |w: f32| Some(w.max(least).round());
            grip.on_drag(move |s: &mut S, d, _: &mut Tx| match d.phase {
                Phase::Down if d.clicks == 2 => drag(s, None),
                Phase::Down => d.data = now,
                Phase::Move if d.clicks < 2 => drag(s, fit(d.data + grow * d.dx)),
                _ => {}
            })
            .on_key(move |s: &mut S, k: &KeyEvent, _: &mut Tx| {
                let step = if k.mods.shift { LARGE_STEP } else { STEP };
                match k.key {
                    Key::Left => f(s, fit(now - grow * step)),
                    Key::Right => f(s, fit(now + grow * step)),
                    Key::Enter => f(s, None),
                    _ => return false,
                }
                true
            })
        }));
        self
    }

    /// Mounts it in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) {
        if !self.open {
            return;
        }
        let page = within.computed();
        let side = match self.side {
            SheetSide::Left => "left",
            SheetSide::Right => "right",
        };
        let resizable = self.grip.is_some();
        let mut node = Node::new(&["div", "iro-sheet"])
            .attr("data-side", Some(side))
            .flag("data-resizable", resizable);
        if let Some(w) = self.width.filter(|_| resizable) {
            node = node.style("width", format!("{w}px"));
        }
        let l = Looks::of(page, node);
        let now = l.rest.length("width", 0.0).unwrap_or(320.0);
        let least = l.rest.length("min-width", 0.0).unwrap_or(0.0);
        let mut panel = decorate(col(), &l).shrink();
        let mut x = IconButton::new(&icons::CLOSE, self.close_label.clone())
            .size(IconSize::Sm)
            .tooltip(false);
        let mut d = headless::Dialog::new(self.key.clone());
        if let Some(close) = self.close {
            (d, x) = close(d, x);
        }
        if let Some(title) = &self.title {
            let head = l.part(Node::new(&["header", "iro-sheet-header"]));
            let t = head.part(Node::new(&["h2", "iro-sheet-title"]));
            let mut h = decorate(row(), &head).child(
                decorate(row(), &t).child(
                    text(title.clone())
                        .font(font(&t.rest))
                        .color(ink(&t.rest, "color"))
                        .truncate(),
                ),
            );
            if let Some(actions) = self.actions {
                let a = head.part(Node::new(&["div", "iro-sheet-actions"]));
                h = h.child(decorate(row(), &a).child(actions(&a.rest)));
            }
            panel = panel.child(h.child(x.build(&head.rest)));
        }
        let first = self.title.is_none();
        let b = l.part(
            Node::new(&["div", "iro-sheet-body"])
                .flag("data-bare", self.bare)
                .nth(usize::from(!first), usize::from(!first) + 1),
        );
        let content = self.body.map(|body| body(&b.rest)).unwrap_or_else(el);
        let mut body = decorate(col(), &b);
        body = if self.bare {
            body.child(content.grow(1.0))
        } else {
            // `scrollbar-gutter: stable`: the room the scrollbar takes stays kept, so the content is as wide as on the
            // web, scrolling or not. shortcut: clean's `.iro-sheet-header + .iro-sheet-body` (a 4px top under the
            // header) can't match, as the cascade knows no siblings, so clean's body starts 12px lower than the
            // web's; drop this once the cascade knows siblings.
            let gutter = b.rest.length("--iro-scrollbar-size", 0.0).unwrap_or(0.0);
            body.scroll(ScrollSpec::default()).child(content.mr(gutter))
        };
        panel = panel.child(body);
        if let Some(wire) = self.grip {
            let g = l.part(
                Node::new(&["div", "iro-resize-grip"])
                    .attr("data-axis", Some("x"))
                    .attr("data-side", Some(if side == "right" { "start" } else { "end" })),
            );
            let mark = decorate(el(), &g.part(Node::new(&["span", "iro-resize-grip-mark"])));
            let edge = if side == "right" {
                (Some(0.0), None)
            } else {
                (None, Some(0.0))
            };
            // shortcut: drawn inline until ResizeGrip is here, in its rest look (clean's mark shows only on hover on
            // the web); switch to it after the merge.
            let grip = decorate(el(), &g)
                .key(format!("{}-grip", self.key))
                .pin(Some(0.0), edge.1, None, edge.0)
                .h_full()
                .items_center()
                .justify_center()
                .focusable(true)
                .role("separator")
                .label("Panel width. Double-click or Enter goes back to the default size")
                .child(mark);
            panel = panel.child(wire(grip, now, least));
        }
        // The panel sits inside the window by the style's `top`, `bottom` and side offsets.
        let inset = |s: &str| l.rest.length(s, 0.0).unwrap_or(0.0);
        let mut place = row()
            .pt(inset("top"))
            .pb(inset("bottom"))
            .pl(inset("left"))
            .pr(inset("right"))
            .items_stretch();
        if self.side == SheetSide::Right {
            place = place.justify_end();
        }
        let scrim = decorate(el(), &Looks::of(page, Node::new(&["div", "iro-dialog-backdrop"])));
        d = d.open(true).scrim(scrim).layer_box(place).content(panel);
        if let Some(name) = self.title.or(self.label) {
            d = d.label(name);
        }
        d.build(layer);
    }
}
