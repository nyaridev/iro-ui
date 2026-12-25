//! Drawer: a card that slides up from the bottom edge, the phone-friendly Dialog. Mirrors
//! `web/src/components/drawer/Drawer.tsx` (Base UI's drawer): a grab handle, the title, a description, the body
//! (which scrolls) and a footer. It follows the pointer while dragged and closes when pulled down past half its
//! height or flicked; Esc and a press outside close it too.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Phase, ScrollSpec, Tx, col, el, row, text};

use super::{Part, Wire};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless};

/// Base UI's drawer: a release this fast (points a second) closes it however far it was pulled.
const FLICK: f32 = 500.0;
/// The least pull that closes it, for a short drawer.
const LEAST_PULL: f32 = 10.0;
/// A pull upward moves it this much of the way: it gives a little, then holds.
const UP_GIVE: f32 = 0.2;

/// Whether the drawer is open, and how far it's being pulled (points, down positive). The app keeps one per drawer.
#[derive(Clone, Copy, Debug, Default, PartialEq)]
pub struct DrawerState {
    pub open: bool,
    pub pull: f32,
}

impl DrawerState {
    pub fn close(&mut self) {
        *self = DrawerState::default();
    }
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut DrawerState>;

/// A bottom panel, shown while its state is open. Its body and footer are built inside it, so they take its values.
pub struct Drawer<'a> {
    key: String,
    state: DrawerState,
    title: String,
    description: Option<String>,
    body: Option<Part<'a>>,
    footer: Option<Part<'a>>,
    wire: Option<Wire<'a, headless::Dialog, El>>,
}

impl<'a> Drawer<'a> {
    pub fn new(key: impl Into<String>, state: DrawerState, title: impl Into<String>) -> Drawer<'a> {
        Drawer {
            key: key.into(),
            state,
            title: title.into(),
            description: None,
            body: None,
            footer: None,
            wire: None,
        }
    }

    /// A line under the title; screen readers read it with the title.
    pub fn description(mut self, d: impl Into<String>) -> Drawer<'a> {
        self.description = Some(d.into());
        self
    }

    pub fn body(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Drawer<'a> {
        self.body = Some(Box::new(f));
        self
    }

    /// The buttons along the bottom.
    pub fn footer(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Drawer<'a> {
        self.footer = Some(Box::new(f));
        self
    }

    /// Where its state lives in the app's: dragging and closing (Esc, a press outside, a pull) write it there.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut DrawerState + 'static,
    ) -> Drawer<'a> {
        let lens: Lens<S> = Rc::new(state);
        self.wire = Some(Box::new(move |d, panel| {
            let close = lens.clone();
            let d = d.on_close(move |s: &mut S| close(s).close());
            let panel = panel.on_drag(move |s: &mut S, g, _: &mut Tx| {
                let st = lens(s);
                match g.phase {
                    Phase::Down => st.pull = 0.0,
                    Phase::Move => st.pull = if g.dy > 0.0 { g.dy } else { g.dy * UP_GIVE },
                    Phase::Up => {
                        if st.pull > (g.h * 0.5).max(LEAST_PULL) || g.velocity()[1] >= FLICK {
                            st.close();
                        } else {
                            st.pull = 0.0;
                        }
                    }
                }
            });
            (d, panel)
        }));
        self
    }

    /// Mounts it in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) {
        if !self.state.open {
            return;
        }
        let page = within.computed();
        let viewport = Looks::of(page, Node::new(&["div", "iro-drawer-viewport"]));
        let l = viewport.part(Node::new(&["div", "iro-drawer"]));
        // The panel shrinks to the window, never closer than the CSS's `max-height: calc(100% - 16px)` leaves.
        let gap = l.rest.length("--iro-space-4", 0.0).unwrap_or(16.0);
        let handle = decorate(el(), &l.part(Node::new(&["span", "iro-drawer-handle"]))).a11y_hidden();
        // Its parts keep their content's height (`flex: 1` would size them from 0, so the card would leave them out),
        // and the body shrinks and scrolls once the card meets the window.
        let c = l.part(Node::new(&["div", "iro-drawer-content"]).style("flex-grow", "0"));
        let t = c.part(Node::new(&["h2", "iro-drawer-title"]));
        let mut content = decorate(col(), &c).shrink().child(
            decorate(row(), &t).child(
                text(self.title.clone())
                    .font(font(&t.rest))
                    .color(ink(&t.rest, "color"))
                    .wrap(),
            ),
        );
        if let Some(desc) = &self.description {
            let p = c.part(Node::new(&["p", "iro-drawer-description"]));
            content = content.child(
                decorate(row(), &p).child(
                    text(desc.clone())
                        .font(font(&p.rest))
                        .color(ink(&p.rest, "color"))
                        .wrap(),
                ),
            );
        }
        if let Some(body) = self.body {
            let b = c.part(Node::new(&["div", "iro-drawer-body"]).style("flex-grow", "0"));
            content = content.child(
                decorate(col(), &b)
                    .shrink()
                    .scroll(ScrollSpec::default())
                    .child(body(&b.rest)),
            );
        }
        if let Some(footer) = self.footer {
            let f = c.part(Node::new(&["footer", "iro-drawer-footer"]));
            content = content.child(decorate(row(), &f).wrap().child(footer(&f.rest)));
        }
        // `width: min(100%, 40rem)`: as wide as the window lets it, up to its cap.
        let most = l.rest.length("width", f32::INFINITY).unwrap_or(640.0);
        let mut panel = decorate(col(), &l)
            .w_full()
            .max_w(most)
            .shrink()
            .mt(gap)
            .mb(-self.state.pull)
            .child(row().justify_center().child(handle))
            .child(content);
        let mut d = headless::Dialog::new(self.key);
        if let Some(wire) = self.wire {
            (d, panel) = wire(d, panel);
        }
        // shortcut: no safe-area inset under it (the web adds `env(safe-area-inset-bottom)`), so the bottom keeps the
        // other sides' gap; read the inset once Rune reports one.
        let edge = viewport.rest.length("padding-top", 0.0).unwrap_or(8.0);
        let place = decorate(col(), &viewport).pb(edge).items_center().justify_end();
        let scrim = decorate(el(), &Looks::of(page, Node::new(&["div", "iro-dialog-backdrop"])));
        d = d
            .open(true)
            .scrim(scrim)
            .layer_box(place)
            .content(panel)
            .label(self.title);
        if let Some(desc) = self.description {
            d = d.description(desc);
        }
        d.build(layer);
    }
}
