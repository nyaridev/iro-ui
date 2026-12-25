//! Confirmation: the assistant asks before it acts (runs a command, sends an email, deletes a file): what it wants to
//! do, the details, and Allow or Deny. Once answered, the buttons give way to the answer, so the history shows it.
//! Mirrors `web/src/components/confirmation/Confirmation.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, IntoPressHandler, col, row, text};

use super::{Button, Part, Size, Variant, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// Where the request stands.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ConfirmationState {
    /// Waiting: the buttons show.
    #[default]
    Pending,
    Allowed,
    Denied,
}

impl ConfirmationState {
    fn name(self) -> &'static str {
        match self {
            ConfirmationState::Pending => "pending",
            ConfirmationState::Allowed => "allowed",
            ConfirmationState::Denied => "denied",
        }
    }
}

type Press = Box<dyn FnOnce(Button) -> Button>;

/// An inline request to approve an action: `Confirmation::new("run", "Run a command", state).on_allow(…).on_deny(…)`.
pub struct Confirmation<'a> {
    key: String,
    title: String,
    state: ConfirmationState,
    body: Option<Part<'a>>,
    /// Allow, Deny, and the answers' words: Allowed, Denied.
    words: [String; 4],
    allow: Option<Press>,
    deny: Option<Press>,
}

impl<'a> Confirmation<'a> {
    /// `title` says what it wants to do.
    pub fn new(key: impl Into<String>, title: impl Into<String>, state: ConfirmationState) -> Confirmation<'a> {
        Confirmation {
            key: key.into(),
            title: title.into(),
            state,
            body: None,
            words: ["Allow", "Deny", "Allowed", "Denied"].map(String::from),
            allow: None,
            deny: None,
        }
    }

    /// The details (the command in a CodeBlock, the email's recipients), built in the body's look.
    pub fn body(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Confirmation<'a> {
        self.body = Some(Box::new(f));
        self
    }

    /// The buttons' words, in place of "Allow" and "Deny".
    pub fn labels(mut self, allow: impl Into<String>, deny: impl Into<String>) -> Confirmation<'a> {
        self.words[0] = allow.into();
        self.words[1] = deny.into();
        self
    }

    /// The answer's words, in place of "Allowed" and "Denied".
    pub fn answers(mut self, allowed: impl Into<String>, denied: impl Into<String>) -> Confirmation<'a> {
        self.words[2] = allowed.into();
        self.words[3] = denied.into();
        self
    }

    pub fn on_allow<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> Confirmation<'a> {
        self.allow = Some(Box::new(move |b: Button| b.on_press(f)));
        self
    }

    pub fn on_deny<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> Confirmation<'a> {
        self.deny = Some(Box::new(move |b: Button| b.on_press(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let pending = self.state == ConfirmationState::Pending;
        let n = 2 + usize::from(self.body.is_some());
        let l = Looks::of(
            within.computed(),
            Node::new(&["section", "iro-confirmation"]).attr("data-state", Some(self.state.name())),
        );
        let h = l.part(Node::new(&["header", "iro-confirmation-head"]).nth(0, n));
        let icon = h.part(Node::new(&["span", "iro-confirmation-icon"]));
        // `margin-top: calc((1lh - 1em) / 2)`: on the middle of the title's first line.
        let line = font(&h.rest).line_height;
        let mark = glyph(&icon, &["svg", "iro-icon", "iro-glyph"], &icons::ALERT_TRIANGLE, 16.0);
        let em = icon.rest.font_size();
        let title = h.part(Node::new(&["span", "iro-confirmation-title"]));
        let head = decorate(row(), &h)
            .child(decorate(row(), &icon).mt(((line - em) / 2.0).max(0.0)).child(mark))
            .child(
                text(self.title)
                    .font(font(&title.rest))
                    .color(ink(&title.rest, "color"))
                    .wrap()
                    .grow(1.0)
                    .min_w(0.0),
            );
        let body = self.body.map(|f| {
            let b = l.part(Node::new(&["div", "iro-confirmation-body"]).nth(1, n));
            decorate(col(), &b).child(f(&b.rest).w_full())
        });

        let [allow, deny, allowed, denied] = self.words;
        let mut beside = false;
        let end = if pending {
            let a = l.part(Node::new(&["div", "iro-confirmation-actions"]).nth(n - 1, n));
            let mut no = Button::new(deny)
                .size(Size::Sm)
                .key(format!("{}-deny", self.key))
                .nth(0, 2);
            if let Some(f) = self.deny {
                no = f(no);
            }
            let mut yes = Button::new(allow)
                .size(Size::Sm)
                .variant(Variant::Primary)
                .key(format!("{}-allow", self.key))
                .nth(1, 2);
            if let Some(f) = self.allow {
                yes = f(yes);
            }
            decorate(row(), &a).child(no.build(&a.rest)).child(yes.build(&a.rest))
        } else {
            let a = l.part(Node::new(&["div", "iro-confirmation-answer"]).nth(n - 1, n));
            beside = a.rest.is("grid-row", "1");
            let (i, words) = match self.state {
                ConfirmationState::Allowed => (&icons::CHECK_CIRCLE, allowed),
                _ => (&icons::CLOSE, denied),
            };
            decorate(row(), &a)
                .self_start()
                .child(glyph(&a, &["svg", "iro-icon", "iro-glyph"], i, 16.0))
                .child(text(words.clone()).font(font(&a.rest)).color(ink(&a.rest, "color")))
                .role("status")
                .label(words)
        };
        let e = decorate(col(), &l);
        let e = if beside {
            // Clean sets the answer at the end of the title's line (`grid-row: 1; grid-column: 2`).
            let gap = l.rest.length("column-gap", 0.0).unwrap_or(0.0);
            e.child(row().items_start().gap(gap).child(head.grow(1.0).min_w(0.0)).child(end))
                .children(body)
        } else {
            e.child(head).children(body).child(end)
        };
        e.key(self.key)
    }
}
