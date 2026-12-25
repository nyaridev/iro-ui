//! Message: one turn of a conversation. The reader's sit at the end on a tinted bubble; the assistant's span the
//! column beside its avatar, so long answers read like a page; system notes are centered and muted. While an answer
//! streams, a caret blinks at its end. Actions (copy, retry) show under it on hover and focus. Mirrors
//! `web/src/components/message/Message.tsx`.
//! shortcut: the newest two messages show at once, without the web's rise on arrival (`iro-message-arrive`, a
//! keyframe the cascade doesn't read); play it once the cascade reads keyframes.

use std::rc::Rc;

use iro_style::value::transitions;
use iro_style::{Computed, Node, Ps};
use rune::{Beat, Easing, El, Icon, InlineBox, LoopSpec, Sequence, StepPosition, col, el, row, text};

use super::attachment::Attachment;
use super::branch_picker::BranchPicker;
use super::glyph;
use super::prose::{Prose, Words};
use crate::Within;
use crate::paint::{Looks, anim, decorate, font, ink, transition};

/// Who a message is from.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum MessageFrom {
    User,
    #[default]
    Assistant,
    System,
}

impl MessageFrom {
    fn name(self) -> &'static str {
        match self {
            MessageFrom::User => "user",
            MessageFrom::Assistant => "assistant",
            MessageFrom::System => "system",
        }
    }
}

/// The words: text, Markdown set as a [`Prose`], or anything else.
pub enum MessageContent<'a> {
    Text(String),
    Prose(Prose<'a>),
    Part(El),
}

impl<'a> From<&str> for MessageContent<'a> {
    fn from(s: &str) -> MessageContent<'a> {
        MessageContent::Text(s.to_string())
    }
}

impl<'a> From<Prose<'a>> for MessageContent<'a> {
    fn from(p: Prose<'a>) -> MessageContent<'a> {
        MessageContent::Prose(p)
    }
}

enum Avatar {
    Icon(&'static Icon, f32),
    Part(El),
}

/// A chat message: `Message::new(MessageFrom::User, "Can you sum it up?")`.
pub struct Message<'a> {
    from: MessageFrom,
    content: MessageContent<'a>,
    avatar: Option<Avatar>,
    name: Option<String>,
    time: Option<String>,
    attachments: Vec<Attachment>,
    picker: Option<BranchPicker>,
    actions: Vec<El>,
    streaming: bool,
    nth: (usize, usize),
}

impl<'a> Message<'a> {
    pub fn new(from: MessageFrom, content: impl Into<MessageContent<'a>>) -> Message<'a> {
        Message {
            from,
            content: content.into(),
            avatar: None,
            name: None,
            time: None,
            attachments: Vec::new(),
            picker: None,
            actions: Vec::new(),
            streaming: false,
            nth: (0, 2),
        }
    }

    /// Beside an assistant's message: an icon at `size` points, in the avatar's color.
    pub fn icon(mut self, i: &'static Icon, size: f32) -> Message<'a> {
        self.avatar = Some(Avatar::Icon(i, size));
        self
    }

    /// Beside an assistant's message: an Avatar.
    pub fn avatar(mut self, a: El) -> Message<'a> {
        self.avatar = Some(Avatar::Part(a));
        self
    }

    /// Above the words: a name.
    pub fn name(mut self, n: impl Into<String>) -> Message<'a> {
        self.name = Some(n.into());
        self
    }

    /// Beside the name: "2 min ago".
    pub fn time(mut self, t: impl Into<String>) -> Message<'a> {
        self.time = Some(t.into());
        self
    }

    /// Above the words: Attachment chips.
    pub fn attachments(mut self, chips: Vec<Attachment>) -> Message<'a> {
        self.attachments = chips;
        self
    }

    /// Under the words, shown on hover and focus: copy, retry, rate.
    pub fn actions(mut self, buttons: Vec<El>) -> Message<'a> {
        self.actions = buttons;
        self
    }

    /// A BranchPicker before the actions; it always shows, since which version you're reading is news.
    pub fn branch_picker(mut self, picker: BranchPicker) -> Message<'a> {
        self.picker = Some(picker);
        self
    }

    /// Shows a blinking caret after the words.
    pub fn streaming(mut self, on: bool) -> Message<'a> {
        self.streaming = on;
        self
    }

    /// Its place among the messages it's listed with: the last one keeps its actions in view.
    pub fn nth(mut self, i: usize, n: usize) -> Message<'a> {
        self.nth = (i, n);
        self
    }

    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let node = Node::new(&["article", "iro-message"])
            .attr("data-from", Some(self.from.name()))
            .flag("data-streaming", self.streaming)
            .nth(self.nth.0, self.nth.1);
        let l = Looks::of(within.computed(), node.clone());
        let mut e = decorate(row(), &l).hover_group().role("article");
        if let (MessageFrom::Assistant, Some(a)) = (self.from, self.avatar) {
            let mark = l.part(Node::new(&["div", "iro-message-avatar"]));
            let face = match a {
                Avatar::Icon(i, size) => glyph(&mark, &["svg", "iro-icon"], i, size),
                Avatar::Part(a) => a,
            };
            let mut a = decorate(row(), &mark).items_center().justify_center().child(face);
            // Clean's is as tall as the first line (`1lh`), which the cascade leaves to the element.
            if let Some(lines) = mark
                .rest
                .get("height")
                .and_then(|h| h.strip_suffix("lh")?.parse::<f32>().ok())
            {
                a = a.h(lines * font(&mark.rest).line_height);
            }
            e = e.child(a);
        }

        let main = l.part(Node::new(&["div", "iro-message-main"]));
        let mut m = decorate(col(), &main);
        if self.name.is_some() || self.time.is_some() {
            let head = main.part(Node::new(&["header", "iro-message-head"]));
            let mut h = decorate(row(), &head).items_baseline();
            for (s, class) in [(self.name, "iro-message-name"), (self.time, "iro-message-time")] {
                if let Some(s) = s {
                    let c = head.rest.child(Node::new(&["span", class]));
                    h = h.child(text(s).font(font(&c)).color(ink(&c, "color")));
                }
            }
            m = m.child(h);
        }
        if !self.attachments.is_empty() {
            let chips = main.part(Node::new(&["div", "iro-message-attachments"]));
            let chips_in = chips.rest.clone();
            m = m.child(
                decorate(row(), &chips)
                    .flex_wrap()
                    .children(self.attachments.into_iter().map(|a| a.build(&chips_in))),
            );
        }

        let content = main.part(Node::new(&["div", "iro-message-content"]));
        let prose = match &self.content {
            MessageContent::Prose(p) => Some(p.node()),
            _ => None,
        };
        let caret = self.streaming.then(|| caret(&content.rest, prose));

        let words = match self.content {
            MessageContent::Text(s) => {
                let mut w = Words::new().plain(&s);
                w.trailing = caret;
                w.build(&content.rest, layer).wrap()
            }
            MessageContent::Prose(mut p) => {
                if let Some((c, slot)) = caret {
                    p = p.trailing(c, slot);
                }
                p.build(&content.rest, layer).w_full()
            }
            MessageContent::Part(part) => match caret {
                // shortcut: after a part of the app's own the caret sits on a line of its own; fine for streaming
                // text, which comes as text or prose.
                Some((c, slot)) => col().child(part).child(c.w(slot.width()).h(slot.height())),
                None => part,
            },
        };
        m = m.child(decorate(col(), &content).child(words));

        if self.picker.is_some() || !self.actions.is_empty() {
            let bar = main.part(Node::new(&["div", "iro-message-actions"]));
            let mut b = decorate(row(), &bar);
            if let Some(p) = self.picker.and_then(|p| p.build(&bar.rest)) {
                b = b.child(p);
            }
            // A button among the actions at rest, and while the message is hovered or holds focus.
            let button = |message: &Rc<Computed>| {
                message
                    .child(Node::new(&["div", "iro-message-main"]))
                    .child(Node::new(&["div", "iro-message-actions"]))
                    .child(Node::new(&["button", "iro-icon-button"]))
            };
            let rest = button(&l.rest);
            let lit = button(&within.computed().child(node.state(Ps::Hover, true)));
            let (low, high) = (
                rest.number("opacity").unwrap_or(1.0),
                lit.number("opacity").unwrap_or(1.0),
            );
            for a in self.actions {
                b = b.child(if low < high {
                    a.group_opacity(low, high)
                        .group_motion(anim(transition(&lit, "opacity")), anim(transition(&rest, "opacity")))
                } else {
                    a
                });
            }
            m = m.child(b);
        }
        e.child(m)
    }
}

/// The caret after the last word (`.iro-message-content::after`, or a Prose's last block's), and its slot in the
/// line: a blinking bar, or clean's breathing dot.
fn caret(content: &Rc<Computed>, prose: Option<Node>) -> (El, InlineBox) {
    let last = if let Some(prose) = prose {
        content.child(prose).child(Node::new(&["p"]).nth(0, 1))
    } else {
        content.clone()
    };
    let c = last.child(last.node().clone().pseudo("after"));
    let (w, h) = (
        c.length("width", 0.0).unwrap_or(0.0),
        c.length("height", 0.0).unwrap_or(0.0),
    );
    let ml = c.length("margin-left", 0.0).unwrap_or(0.0);
    // How far the slot's top sits above the line's baseline: `text-bottom` sets its foot on the letters' descent; a
    // length lifts its foot off the baseline.
    // shortcut: the descent is taken as a quarter of the font size, the usual share; read the font's own once Rune
    // gives a font's metrics to a view.
    let baseline = match c.get("vertical-align").as_deref() {
        Some("text-bottom") => h - 0.25 * last.font_size(),
        _ => h + c.length("vertical-align", 0.0).unwrap_or(0.0),
    };
    let radius = c.length("border-top-left-radius", w).unwrap_or(0.0);
    let mut dot = el().w(w).h(h).fill(ink(&c, "background-color")).radius(radius);
    if let Some(a) = c.get("animation").filter(|a| !transitions(a, None).is_empty()) {
        // Their keyframes, which the cascade doesn't read, at the web's fixed timing: clean's dot fades and shrinks
        // there and back; the bar shows for half of each second.
        const BREATHE: &[Beat] = &[Beat::new(0.0), Beat::new(0.9).opacity(0.35).scale(0.7), Beat::new(1.8)];
        const STEPS: Easing = Easing::Steps(2, StepPosition::None);
        const BLINK: &[Beat] = &[
            Beat::new(0.0),
            Beat::new(0.5).opacity(0.0).easing(STEPS),
            Beat::new(1.0).easing(STEPS),
        ];
        let beats = if a.contains("clean-message-live") {
            BREATHE
        } else {
            BLINK
        };
        dot = dot.looping(LoopSpec::sequence(Sequence::new(beats).repeating()));
    }
    // The slot holds the margin as padding: what fills a slot takes its whole width.
    (row().pl(ml).child(dot), InlineBox::new(w + ml, h).baseline(baseline))
}
