//! Conversation: the scrolling column of messages. It stays at the bottom while messages arrive or an answer grows,
//! unless the reader has scrolled up to read; then a "Latest" button takes them back down. Mirrors
//! `web/src/components/conversation/Conversation.tsx`; Rune's `stick_bottom` viewport does the following the web
//! builds by hand.
//! shortcut: "Latest" takes its round corners and shadow from the style, but not clean's popup fill and line
//! (Button takes no class of a component built on it), and shows at once, without its fade in (a keyframe the
//! cascade doesn't read); add both once Button takes a class and the cascade reads keyframes.

use iro_style::Node;
use rune::{El, ScrollSpec, TxHandler, col, row};

use super::button::{Button, Size};
use super::message::Message;
use crate::Within;
use crate::icons;
use crate::paint::{Looks, decorate};

/// How far above the bottom still counts as at it, in points.
const SLACK: f32 = 48.0;

type Away = Box<dyn FnOnce(El) -> El>;

/// A scrolling list of messages that follows the newest one: `Conversation::new("chat", messages, away)`.
pub struct Conversation<'a> {
    key: String,
    messages: Vec<Message<'a>>,
    away: bool,
    busy: bool,
    label: String,
    latest: String,
    on_away: Option<Away>,
}

impl<'a> Conversation<'a> {
    /// `away`: the reader has scrolled up, so "Latest" shows; [`Self::on_away`] keeps it.
    pub fn new(key: impl Into<String>, messages: Vec<Message<'a>>, away: bool) -> Conversation<'a> {
        Conversation {
            key: key.into(),
            messages,
            away,
            busy: false,
            label: "Conversation".into(),
            latest: "Latest".into(),
            on_away: None,
        }
    }

    /// An answer is streaming: screen readers wait for it to finish before reading it.
    pub fn busy(mut self, on: bool) -> Conversation<'a> {
        self.busy = on;
        self
    }

    /// Its name for screen readers (default "Conversation").
    pub fn label(mut self, l: impl Into<String>) -> Conversation<'a> {
        self.label = l.into();
        self
    }

    /// The text of the button back to the newest message (default "Latest").
    pub fn latest_label(mut self, l: impl Into<String>) -> Conversation<'a> {
        self.latest = l.into();
        self
    }

    /// Called with whether the reader is away from the bottom, when that changes.
    pub fn on_away<S: 'static>(mut self, f: impl Fn(&mut S, bool) + 'static) -> Conversation<'a> {
        self.on_away = Some(Box::new(move |e| e.on_scroll_tail_gap(SLACK, f)));
        self
    }

    /// `layer` takes the citations' cards.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-conversation"]));
        let scroller = l.part(Node::new(&["div", "iro-conversation-scroller"]));
        let content = scroller.part(Node::new(&["div", "iro-conversation-content"]));
        let n = self.messages.len();
        let messages = self
            .messages
            .into_iter()
            .enumerate()
            .map(|(i, m)| m.nth(i, n).build(&content.rest, layer).w_full());
        let inside = decorate(col(), &content).w_full().self_center().children(messages);
        let mut s = decorate(col(), &scroller)
            .scroll(ScrollSpec::stick_bottom())
            .key(self.key.clone())
            .role("log")
            .label(self.label)
            .busy(self.busy)
            .focusable(true)
            .child(inside);
        // Clean dissolves the column at its top and bottom, over the content's padding.
        if scroller.rest.get("mask-image").is_some_and(|m| m.contains("gradient")) {
            let fade = content.rest.length("padding-top", 0.0).unwrap_or(0.0);
            s = s.clip_fade_linear(0.0, fade, 0.0, fade);
        }
        if let Some(wire) = self.on_away {
            s = wire(s);
        }
        let mut e = decorate(col(), &l).child(s);
        if self.away {
            let b = l
                .rest
                .child(Node::new(&["button", "iro-button", "iro-conversation-latest"]).attr("data-size", Some("sm")));
            let key = self.key;
            let mut latest = Button::new(self.latest)
                .size(Size::Sm)
                .icon(&icons::ARROW_DOWN)
                .key(format!("{key}-latest"))
                .on_press(TxHandler::any(move |tx| tx.scroll_to_bottom(key.clone())));
            for prop in ["border-radius", "box-shadow"] {
                if let Some(v) = b.get(prop) {
                    latest = latest.css(prop, v.to_string());
                }
            }
            let bottom = b.length("bottom", 0.0).unwrap_or(0.0);
            e = e.child(
                row()
                    .justify_center()
                    .pin(Some(0.0), None, Some(0.0), Some(bottom))
                    .paint_order(1)
                    .child(latest.build(&l.rest)),
            );
        }
        e
    }
}
