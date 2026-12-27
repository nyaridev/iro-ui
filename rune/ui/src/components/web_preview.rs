//! WebPreview: a page shown in a small browser frame: reload, the address, open in a new tab, and the page. With
//! `on_navigate` the address can be edited and Enter hands the new one to the app, and back and forward step through
//! the addresses it has shown. Mirrors `web/src/components/web-preview/WebPreview.tsx`.
//!
//! shortcut: Rune hosts no web view, so the page is the app's own element (the web's `html`, a generated page) in
//! place of a sandboxed iframe, and without one the frame stays empty; reload replays the page's fade-in but keeps
//! what the app holds for it. Clean's reload glyph doesn't go round once when pressed. Load the address in a native
//! web view once Rune hosts one.

use std::rc::Rc;

use iro_style::Node;
use rune::{Align, El, TextEdit, Transition, Tx, TxHandler, col, row, text_input};

use super::test_results::dot;
use super::{IconButton, IconSize};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// What a preview keeps between frames, in the app's state: the address bar's text, the addresses shown, and how
/// many times it reloaded.
#[derive(Default)]
pub struct WebPreviewState {
    pub address: TextEdit,
    trail: Vec<String>,
    at: usize,
    loads: u32,
}

impl WebPreviewState {
    /// Showing `address` first: a URL, or `about:srcdoc` for a generated page.
    pub fn new(address: impl Into<String>) -> WebPreviewState {
        let address = address.into();
        WebPreviewState {
            address: TextEdit::new(address.clone()),
            trail: vec![address],
            at: 0,
            loads: 0,
        }
    }

    /// The address shown.
    pub fn current(&self) -> &str {
        self.trail.get(self.at).map_or("", String::as_str)
    }

    /// Shows a new address: it drops what was ahead of the current one, as browsers do.
    pub fn visit(&mut self, address: &str) {
        if address == self.current() {
            return;
        }
        self.trail.truncate(self.at + 1);
        self.trail.push(address.to_string());
        self.at = self.trail.len() - 1;
        self.address = TextEdit::new(address);
    }

    /// Back (`-1`) or forward (`1`) through the addresses shown; the one it lands on, if it moved.
    fn step(&mut self, by: isize) -> Option<String> {
        let at = self.at.checked_add_signed(by).filter(|at| *at < self.trail.len())?;
        self.at = at;
        self.address = TextEdit::new(self.trail[at].clone());
        Some(self.trail[at].clone())
    }
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut WebPreviewState>;
type Navigate<S> = Rc<dyn Fn(&mut S, &str)>;

/// What the bar's controls do, in the app's state.
trait Wire {
    fn editing(&self) -> bool;
    fn step(&self, b: IconButton, by: isize) -> IconButton;
    fn reload(&self, b: IconButton) -> IconButton;
    fn address(&self, e: El) -> El;
}

struct Wiring<S> {
    state: Lens<S>,
    navigate: Option<Navigate<S>>,
}

impl<S: 'static> Wire for Wiring<S> {
    fn editing(&self) -> bool {
        self.navigate.is_some()
    }

    fn step(&self, b: IconButton, by: isize) -> IconButton {
        let (state, Some(go)) = (self.state.clone(), self.navigate.clone()) else {
            return b;
        };
        b.on_press(move |s: &mut S| {
            if let Some(url) = state(s).step(by) {
                go(s, &url);
            }
        })
    }

    fn reload(&self, b: IconButton) -> IconButton {
        let state = self.state.clone();
        b.on_press(move |s: &mut S| state(s).loads += 1)
    }

    fn address(&self, e: El) -> El {
        let state = self.state.clone();
        let e = e.on_edit({
            let state = state.clone();
            move |s: &mut S| &mut state(s).address
        });
        let Some(go) = self.navigate.clone() else {
            return e;
        };
        e.on_submit(move |s: &mut S, _: &mut Tx| {
            let st = state(s);
            let url = st.address.text.trim().to_string();
            st.visit(&url);
            go(s, &url);
        })
    }
}

/// A page in a browser-like frame: `WebPreview::new("site", "Preview", &state).page(…).on_navigate(…)`.
pub struct WebPreview<'a> {
    key: String,
    title: String,
    state: &'a WebPreviewState,
    page: Option<El>,
    height: f32,
    wire: Option<Box<dyn Wire>>,
}

impl<'a> WebPreview<'a> {
    /// `title` names the page for screen readers.
    pub fn new(key: impl Into<String>, title: impl Into<String>, state: &'a WebPreviewState) -> WebPreview<'a> {
        WebPreview {
            key: key.into(),
            title: title.into(),
            state,
            page: None,
            height: 360.0,
            wire: None,
        }
    }

    /// The page: the app draws it, and it fills the frame.
    pub fn page(mut self, page: El) -> WebPreview<'a> {
        self.page = Some(page);
        self
    }

    /// The frame's height in points (default 360).
    pub fn height(mut self, h: f32) -> WebPreview<'a> {
        self.height = h;
        self
    }

    /// Binds reload to the preview's state in the app's; the address bar stays read-only.
    pub fn on_state<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut WebPreviewState + 'static,
    ) -> WebPreview<'a> {
        self.wire = Some(Box::new(Wiring::<S> {
            state: Rc::new(state),
            navigate: None,
        }));
        self
    }

    /// Makes the address editable: `go` gets the address typed in, or the one back or forward leads to.
    pub fn on_navigate<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut WebPreviewState + 'static,
        go: impl Fn(&mut S, &str) + 'static,
    ) -> WebPreview<'a> {
        self.wire = Some(Box::new(Wiring::<S> {
            state: Rc::new(state),
            navigate: Some(Rc::new(go)),
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-web-preview"]));
        let editing = self.wire.as_ref().is_some_and(|w| w.editing());
        let b = l.part(Node::new(&["div", "iro-web-preview-bar"]));
        let mut bar = decorate(row(), &b).children(dot(&b));
        let button = |icon, label: &str, name: &str| {
            IconButton::new(icon, label)
                .key(format!("{}-{name}", self.key))
                .size(IconSize::Sm)
        };
        if editing {
            let back = button(&icons::ARROW_LEFT, "Back", "back").disabled(self.state.at == 0);
            let ahead = self.state.at + 1 >= self.state.trail.len();
            let forward = button(&icons::ARROW_RIGHT, "Forward", "forward").disabled(ahead);
            let (back, forward) = match &self.wire {
                Some(w) => (w.step(back, -1), w.step(forward, 1)),
                None => (back, forward),
            };
            bar = bar.child(back.build(&b.rest)).child(forward.build(&b.rest));
        }
        let mut reload = button(&icons::REFRESH, "Reload", "reload");
        if let Some(w) = &self.wire {
            reload = w.reload(reload);
        }
        bar = bar.child(reload.build(&b.rest));

        // Its `flex: 1` goes on the column its focus ring sits on: on the box inside, the 0 basis would be a height.
        let node = Node::new(&["input", "iro-web-preview-address"])
            .flag("readonly", !editing)
            .style("flex-grow", "0")
            .style("flex-basis", "auto");
        let a = Looks::of(&b.rest, node.clone());
        let center = a.rest.is("text-align", "center");
        let mut input = text_input(&self.state.address, font(&a.rest))
            .key(format!("{}-address", self.key))
            .single_line()
            .grow(1.0)
            .min_w(0.0)
            .color(ink(&a.rest, "color"))
            .selection_color(ink(&a.rest, "--iro-selection"))
            .no_focus_ring()
            .read_only(!editing)
            .label("Address");
        if center {
            input = input.align(Align::Center);
        }
        if let Some(w) = &self.wire {
            input = w.address(input);
        }
        let field = decorate(row(), &a).items_center().child(input);
        bar = bar.child(
            super::field_ring::focus_within(
                super::field_ring::FieldId::new(&self.key, self.state),
                &b.rest,
                node,
                &a,
                field,
            )
            .grow(1.0)
            .min_w(0.0),
        );
        let current = self.state.current();
        if self.page.is_none() && (current.starts_with("https://") || current.starts_with("http://")) {
            let url = current.to_string();
            let open = button(&icons::EXTERNAL_LINK, "Open in a new tab", "open").on_press(TxHandler::any(
                move |tx: &mut Tx| {
                    // Nothing useful to show if the system refuses it.
                    let _ = tx.open_url(&url);
                },
            ));
            bar = bar.child(open.build(&b.rest));
        }

        let f = l.part(Node::new(&["iframe", "iro-web-preview-frame"]));
        let fade = transition_of(&f);
        let mut frame = decorate(col(), &f)
            .h(self.height)
            .items_stretch()
            .clip_rounded(0.0)
            .role("document")
            .label(self.title)
            .key(format!("{}-page-{}", self.key, self.state.loads));
        if let Some(page) = self.page {
            frame = frame.child(page.grow(1.0));
        }
        if let Some(t) = fade {
            frame = frame.transition(t);
        }
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = l.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        decorate(col(), &l)
            .items_stretch()
            .child(bar)
            .child(frame)
            .clip_rounded((radius - border).max(0.0))
            .key(self.key)
    }
}

/// Clean's page fading in each time it loads (`iro-fade-in`).
fn transition_of(f: &Looks) -> Option<Transition> {
    f.rest
        .get("animation")
        .is_some_and(|a| a.contains("iro-fade-in"))
        .then(Transition::opacity)
}

#[cfg(test)]
mod tests {
    use super::WebPreviewState;

    #[test]
    fn a_new_address_drops_what_was_ahead() {
        let mut s = WebPreviewState::new("a");
        s.visit("b");
        s.visit("c");
        assert_eq!(s.step(-1).as_deref(), Some("b"));
        assert_eq!(s.step(-1).as_deref(), Some("a"));
        assert_eq!(s.step(-1), None);
        s.visit("d");
        assert_eq!(s.step(1), None);
        assert_eq!(s.step(-1).as_deref(), Some("a"));
        assert_eq!(s.current(), "a");
    }
}
