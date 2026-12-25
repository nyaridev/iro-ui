//! Notice: an inline message in a status tone, with what to do about it. Danger notices are announced as alerts.
//! Mirrors `web/src/components/notice/Notice.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Icon, col, row, text};

use super::{Button, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// The notice's tone; `Info` by default.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum NoticeTone {
    /// Something to know or pick.
    #[default]
    Info,
    Success,
    /// Something missing.
    Warning,
    /// Something broken.
    Danger,
}

impl NoticeTone {
    fn name(self) -> &'static str {
        match self {
            NoticeTone::Info => "info",
            NoticeTone::Success => "success",
            NoticeTone::Warning => "warning",
            NoticeTone::Danger => "danger",
        }
    }
}

type Build<'a> = Box<dyn FnOnce(&Rc<Computed>) -> El + 'a>;

/// An inline message: `Notice::new("Pick a folder to see the files in it.")`.
pub struct Notice<'a> {
    text: String,
    tone: NoticeTone,
    title: Option<String>,
    icon: Option<&'static Icon>,
    body: Option<Build<'a>>,
    actions: Vec<Button>,
}

impl<'a> Notice<'a> {
    pub fn new(text: impl Into<String>) -> Notice<'a> {
        Notice {
            text: text.into(),
            tone: NoticeTone::default(),
            title: None,
            icon: None,
            body: None,
            actions: Vec::new(),
        }
    }

    pub fn tone(mut self, t: NoticeTone) -> Notice<'a> {
        self.tone = t;
        self
    }

    pub fn title(mut self, t: impl Into<String>) -> Notice<'a> {
        self.title = Some(t.into());
        self
    }

    /// Replaces the tone's icon.
    pub fn icon(mut self, i: &'static Icon) -> Notice<'a> {
        self.icon = Some(i);
        self
    }

    /// What the text says, built in its look, in place of the plain text (a step with its progress).
    pub fn body(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Notice<'a> {
        self.body = Some(Box::new(f));
        self
    }

    /// The buttons that fix it, in their row's look.
    pub fn actions(mut self, buttons: impl IntoIterator<Item = Button>) -> Notice<'a> {
        self.actions.extend(buttons);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-notice"]).attr("data-tone", Some(self.tone.name())),
        );
        let icon = l.part(Node::new(&["span", "iro-notice-icon"]));
        let mark = match (self.icon, self.tone) {
            (Some(i), _) => mark(&icon, &icon, i),
            (None, NoticeTone::Info) => mark(&icon, &icon, &icons::INFO),
            (None, NoticeTone::Success) => mark(&icon, &icon, &icons::CHECK_CIRCLE),
            (None, NoticeTone::Warning) => mark(&icon, &icon, &icons::ALERT_TRIANGLE),
            // Errors carry both marks; the style shows one (`--iro-error-alert`, `--iro-error-cross`).
            (None, NoticeTone::Danger) => {
                let alert = icon.part(Node::new(&["span", "iro-notice-alert"]));
                if alert.rest.is("display", "none") {
                    let cross = icon.part(Node::new(&["span", "iro-notice-cross"]));
                    mark(&icon, &cross, &icons::CLOSE_CIRCLE)
                } else {
                    mark(&icon, &alert, &icons::ALERT_CIRCLE)
                }
            }
        };
        let b = l.part(Node::new(&["div", "iro-notice-body"]));
        let mut body = decorate(col(), &b);
        if let Some(t) = &self.title {
            let title = b.part(Node::new(&["strong", "iro-notice-title"]));
            body = body.child(prose(&title.rest, t));
        }
        let words = b.part(Node::new(&["div", "iro-notice-text"]));
        body = body.child(match self.body {
            Some(f) => f(&words.rest),
            None => prose(&words.rest, &self.text),
        });
        if !self.actions.is_empty() {
            let a = b.part(Node::new(&["div", "iro-notice-actions"]));
            let n = self.actions.len();
            let buttons = self
                .actions
                .into_iter()
                .enumerate()
                .map(|(i, b)| b.nth(i, n).build(&a.rest));
            body = body.child(decorate(row(), &a).flex_wrap().children(buttons));
        }
        let e = decorate(row(), &l).child(mark).child(body);
        let role = if self.tone == NoticeTone::Danger {
            "alert"
        } else {
            "status"
        };
        e.role(role)
    }
}

/// A glyph a size up from the text, in a box one text line tall, so it sits on the first line's middle.
fn mark(icon: &Looks, within: &Looks, i: &'static Icon) -> El {
    let line = font(&icon.rest).line_height;
    decorate(col(), icon)
        .h(line)
        .items_center()
        .justify_center()
        .child(glyph(within, &["svg", "iro-icon", "iro-glyph"], i, 16.0))
}

/// Wrapping text in its look's font and color.
fn prose(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color")).wrap()
}
