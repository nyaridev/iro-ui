//! Queue: messages typed while an answer was still coming, waiting to be sent in order. Each can be sent now or taken
//! out; the heading counts them. Mirrors `web/src/components/queue/Queue.tsx`.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, col, el, row, text};

use super::section_title::words;
use super::{IconButton, IconSize};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// One waiting message.
pub struct QueueItem {
    pub id: String,
    pub text: String,
}

impl QueueItem {
    pub fn new(id: impl Into<String>, text: impl Into<String>) -> QueueItem {
        QueueItem {
            id: id.into(),
            text: text.into(),
        }
    }
}

type Pick = Rc<dyn Fn(&str) -> Box<dyn FnOnce(IconButton) -> IconButton>>;

/// A list of messages waiting to be sent: `Queue::new("queue", &items).on_remove(…).on_send_now(…)`.
pub struct Queue<'a> {
    key: String,
    items: &'a [QueueItem],
    label: Option<String>,
    remove: Option<Pick>,
    send: Option<Pick>,
}

impl<'a> Queue<'a> {
    pub fn new(key: impl Into<String>, items: &'a [QueueItem]) -> Queue<'a> {
        Queue {
            key: key.into(),
            items,
            label: None,
            remove: None,
            send: None,
        }
    }

    /// The heading's words, in place of "2 queued".
    pub fn label(mut self, l: impl Into<String>) -> Queue<'a> {
        self.label = Some(l.into());
        self
    }

    /// Called with a message's id when it's taken out.
    pub fn on_remove<S: 'static>(mut self, f: impl Fn(&mut S, &str) + Clone + 'static) -> Queue<'a> {
        self.remove = Some(pick(f));
        self
    }

    /// Adds a "send now" button to each, called with its id.
    pub fn on_send_now<S: 'static>(mut self, f: impl Fn(&mut S, &str) + Clone + 'static) -> Queue<'a> {
        self.send = Some(pick(f));
        self
    }

    /// Nothing at all while the queue is empty.
    pub fn build(self, within: &impl Within) -> El {
        if self.items.is_empty() {
            return el();
        }
        let label = self.label.unwrap_or_else(|| format!("{} queued", self.items.len()));
        let l = Looks::of(within.computed(), Node::new(&["section", "iro-queue"]));
        let title = l.part(Node::new(&["span", "iro-queue-title"]).nth(0, 2));
        let list = l.part(Node::new(&["ol", "iro-queue-list"]).nth(1, 2));
        let mut rows = decorate(col(), &list);
        let n = self.items.len();
        let buttons = 1 + usize::from(self.send.is_some());
        for (i, item) in self.items.iter().enumerate() {
            let li = Looks::of(&list.rest, Node::new(&["li"]).nth(i, n));
            let t = li.part(Node::new(&["span", "iro-queue-text"]).nth(0, 1 + buttons));
            let words = text(item.text.clone())
                .font(font(&t.rest))
                .color(ink(&t.rest, "color"))
                .truncate();
            let mut r = decorate(row(), &li).child(decorate(row(), &t).child(words).help(item.text.clone()));
            let button = |at: usize, icon, name: String, key: &str, wire: &Option<Pick>| {
                let mut b = IconButton::new(icon, name)
                    .size(IconSize::Sm)
                    .tooltip(false)
                    .key(format!("{}-{key}-{}", self.key, item.id));
                if let Some(w) = wire {
                    b = w(&item.id)(b);
                }
                b.build(&li.rest.slot(at, 1 + buttons, None))
            };
            if self.send.is_some() {
                r = r.child(button(
                    1,
                    &icons::ARROW_UP,
                    format!("Send now: {}", item.text),
                    "send",
                    &self.send,
                ));
            }
            r = r.child(button(
                buttons,
                &icons::CLOSE,
                format!("Remove: {}", item.text),
                "remove",
                &self.remove,
            ));
            rows = rows.child(r);
        }
        decorate(col(), &l)
            .child(words(&title.rest, &label).a11y_hidden())
            .child(rows)
            .role("region")
            .label(label)
            .key(self.key)
    }
}

/// A handler for each message, given its id.
fn pick<S: 'static>(f: impl Fn(&mut S, &str) + Clone + 'static) -> Pick {
    Rc::new(move |id: &str| {
        let (f, id) = (f.clone(), id.to_string());
        Box::new(move |b: IconButton| b.on_press(move |s: &mut S| f(s, &id)))
    })
}
