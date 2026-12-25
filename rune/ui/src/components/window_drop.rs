//! WindowDrop: files dragged over the app show an overlay over the whole window, and dropping them anywhere hands
//! them to the app. Mirrors `web/src/components/window-drop/WindowDrop.tsx`. Apps that track drags themselves set
//! `open` instead.
//! shortcut: the overlay doesn't fade in, clean's edge doesn't draw in, its words don't come into focus and its dots
//! don't drift; upgrade with mount animations on Rune overlays.

use std::path::PathBuf;
use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Icon, Tx, col, el, text};

use super::drop_zone::texture;
use super::glyph;
use crate::Within;
use crate::icons;
use crate::paint::{Looks, decorate, font, ink};

/// Whether files are being dragged over the app, and the size clean's texture was drawn for.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct WindowDropState {
    pub dragging: bool,
    size: Option<(f32, f32)>,
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut WindowDropState>;
type Take<S> = Rc<dyn Fn(&mut S, Vec<PathBuf>)>;

/// The app's handlers on the body (drags and drops) and on clean's texture (its size).
struct Wire<'a> {
    body: Box<dyn Fn(El) -> El + 'a>,
    dots: Box<dyn Fn(El) -> El + 'a>,
}

/// A drop overlay over the whole window; build it once, around the app's body.
pub struct WindowDrop<'a> {
    state: &'a WindowDropState,
    title: String,
    hint: Option<String>,
    icon: &'static Icon,
    open: Option<bool>,
    disabled: bool,
    wire: Option<Wire<'a>>,
}

impl<'a> WindowDrop<'a> {
    pub fn new(state: &'a WindowDropState) -> WindowDrop<'a> {
        WindowDrop {
            state,
            title: "Drop to add".into(),
            hint: None,
            icon: &icons::UPLOAD,
            open: None,
            disabled: false,
            wire: None,
        }
    }

    pub fn title(mut self, t: impl Into<String>) -> WindowDrop<'a> {
        self.title = t.into();
        self
    }

    pub fn hint(mut self, h: impl Into<String>) -> WindowDrop<'a> {
        self.hint = Some(h.into());
        self
    }

    pub fn icon(mut self, i: &'static Icon) -> WindowDrop<'a> {
        self.icon = i;
        self
    }

    /// Shows the overlay whatever the drag says; for drags the app tracks itself.
    pub fn open(mut self, on: bool) -> WindowDrop<'a> {
        self.open = Some(on);
        self
    }

    /// Ignore drags for now (a job is running).
    pub fn disabled(mut self, on: bool) -> WindowDrop<'a> {
        self.disabled = on;
        self
    }

    /// Binds it to its state in the app's; `take` hears the dropped files.
    pub fn on_files<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut WindowDropState + 'static,
        take: impl Fn(&mut S, Vec<PathBuf>) + 'static,
    ) -> WindowDrop<'a> {
        let lens: Lens<S> = Rc::new(state);
        let take: Take<S> = Rc::new(take);
        let (l1, l2, l3) = (lens.clone(), lens.clone(), lens);
        self.wire = Some(Wire {
            body: Box::new(move |body| {
                let (l1, l2, take) = (l1.clone(), l2.clone(), take.clone());
                body.on_drop_hover_within(move |s: &mut S, over, _: &mut Tx| l1(s).dragging = over)
                    .on_drop_files(move |s: &mut S, files: &[PathBuf], _: &mut Tx| {
                        l2(s).dragging = false;
                        if !files.is_empty() {
                            take(s, files.to_vec());
                        }
                    })
            }),
            dots: Box::new(move |dots| {
                let lens = l3.clone();
                dots.on_layout(move |s: &mut S, r: [f32; 4]| {
                    let size = Some((r[2], r[3]));
                    let st = lens(s);
                    if st.size != size {
                        st.size = size;
                    }
                })
            }),
        });
        self
    }

    /// `body` with the drags heard on it; the overlay goes in `layer` while it shows.
    pub fn build(self, within: &impl Within, body: El, layer: &mut Vec<El>) -> El {
        let wire = self.wire.as_ref().filter(|_| !self.disabled);
        let body = match wire {
            Some(w) => (w.body)(body),
            None => body,
        };
        if !self.open.unwrap_or(self.state.dragging && !self.disabled) {
            return body;
        }
        let node = Node::new(&["div", "iro-window-drop"]);
        let l = Looks::of(within.computed(), node.clone());
        let mut overlay = decorate(el(), &l)
            .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
            .role("status")
            .label(self.title.clone());
        if let Some(b) = l.rest.get("backdrop-filter").and_then(|f| blur(&f)) {
            overlay = overlay.backdrop_blur(b);
        }
        // The dashed frame is the overlay's `::before`; clean's dots are its `::after`.
        let frame = l.part(node.pseudo("before"));
        overlay = overlay.child(inset(decorate(el(), &frame), &frame.rest));
        let after = l.part(node.pseudo("after"));
        if after.rest.get("content").is_some_and(|c| &*c != "none") {
            let mut dots = inset(decorate(el(), &after), &after.rest);
            if let Some((w, h)) = self.state.size {
                dots = dots.pixels(&texture(&after.rest, w, h, true));
            }
            if let Some(w) = &self.wire {
                dots = (w.dots)(dots);
            }
            overlay = overlay.child(dots);
        }
        let card = l.part(Node::new(&["div", "iro-window-drop-card"]));
        let tile = card.part(Node::new(&["span", "iro-window-drop-icon"]));
        let mut words = decorate(col(), &card).items_center().child(
            decorate(rune::row(), &tile)
                .justify_center()
                .items_center()
                .child(glyph(&tile, &["svg", "iro-glyph"], self.icon, 16.0)),
        );
        let title = card.part(Node::new(&["strong", "iro-window-drop-title"]));
        words = words.child(line(&title.rest, &self.title));
        if let Some(h) = &self.hint {
            let hint = card.part(Node::new(&["span", "iro-window-drop-hint"]));
            words = words.child(line(&hint.rest, h));
        }
        layer.push(overlay.child(col().w_full().h_full().items_center().justify_center().child(words)));
        body
    }
}

fn line(c: &Computed, t: &str) -> El {
    text(t).font(font(c)).color(ink(c, "color")).align(rune::Align::Center)
}

/// An absolute part placed by its `inset`.
fn inset(e: El, c: &Computed) -> El {
    let side = |s: &str| c.length(s, 0.0).or(Some(0.0));
    e.pin(side("left"), side("top"), side("right"), side("bottom"))
}

/// The radius of a `blur(10px)` filter.
fn blur(filter: &str) -> Option<f32> {
    filter
        .trim()
        .strip_prefix("blur(")?
        .strip_suffix(')')?
        .trim()
        .strip_suffix("px")?
        .trim()
        .parse()
        .ok()
}

#[cfg(test)]
mod tests {
    #[test]
    fn a_blur_filter_gives_its_radius() {
        assert_eq!(super::blur("blur(10px)"), Some(10.0));
        assert_eq!(super::blur("none"), None);
    }
}
