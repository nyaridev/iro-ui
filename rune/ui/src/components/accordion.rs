//! Accordion: a stack of headed sections (questions, settings groups) where opening one can close the others. For one
//! section on its own, use Collapsible. Mirrors `web/src/components/accordion/Accordion.tsx` (Base UI's accordion).

use std::rc::Rc;

use iro_style::{Node, Ps};
use rune::{El, col, row};

use super::collapsible::{chevron, unfold};
use super::section_title::words;
use crate::paint::{Looks, decorate};
use crate::{Within, headless};

/// One section: its header and what opens under it.
#[derive(Clone, Debug)]
pub struct AccordionItem {
    value: String,
    title: String,
    content: String,
    disabled: bool,
}

impl AccordionItem {
    /// `value` names the section in the open list; unique within the accordion.
    pub fn new(value: impl Into<String>, title: impl Into<String>, content: impl Into<String>) -> AccordionItem {
        AccordionItem {
            value: value.into(),
            title: title.into(),
            content: content.into(),
            disabled: false,
        }
    }

    pub fn disabled(mut self, on: bool) -> AccordionItem {
        self.disabled = on;
        self
    }
}

type Change = Rc<dyn Fn(headless::Disclosure, Vec<String>) -> headless::Disclosure>;

/// Sections with headers that open and close their bodies: `Accordion::new("faq", &items, &open)`.
pub struct Accordion<'a> {
    key: String,
    items: &'a [AccordionItem],
    open: &'a [String],
    multiple: bool,
    change: Option<Change>,
}

impl<'a> Accordion<'a> {
    /// `open` holds the values of the open sections; the app keeps it and takes the new list in `on_change`.
    pub fn new(key: impl Into<String>, items: &'a [AccordionItem], open: &'a [String]) -> Accordion<'a> {
        Accordion {
            key: key.into(),
            items,
            open,
            multiple: false,
            change: None,
        }
    }

    /// Lets more than one section stay open.
    pub fn multiple(mut self, on: bool) -> Accordion<'a> {
        self.multiple = on;
        self
    }

    /// Takes the open sections after a header is pressed.
    pub fn on_change<S: 'static>(mut self, f: impl Fn(&mut S, Vec<String>) + 'static) -> Accordion<'a> {
        let f = Rc::new(f);
        self.change = Some(Rc::new(move |d: headless::Disclosure, next: Vec<String>| {
            let f = f.clone();
            d.on_toggle(move |s: &mut S| f(s, next.clone()))
        }));
        self
    }

    /// The open list after pressing `value`'s header.
    fn next(&self, value: &str) -> Vec<String> {
        if self.open.iter().any(|v| v == value) {
            self.open.iter().filter(|v| *v != value).cloned().collect()
        } else if self.multiple {
            self.open.iter().cloned().chain([value.to_string()]).collect()
        } else {
            vec![value.to_string()]
        }
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-accordion"]));
        let n = self.items.len();
        let mut e = decorate(col(), &l);
        for (i, item) in self.items.iter().enumerate() {
            let open = self.open.contains(&item.value);
            let it = l.part(
                Node::new(&["div", "iro-accordion-item"])
                    .nth(i, n)
                    .flag("data-open", open)
                    .flag("data-disabled", item.disabled),
            );
            let h = it.part(Node::new(&["h3", "iro-accordion-header"]));
            let t = Looks::of(
                &h.rest,
                Node::new(&["button", "iro-accordion-trigger"])
                    .flag("data-panel-open", open)
                    .flag("data-disabled", item.disabled)
                    .state(Ps::Disabled, item.disabled),
            );
            let title = t.part(Node::new(&["span", "iro-accordion-title"]));
            let face = decorate(row(), &t)
                .w_full()
                .child(decorate(words(&title.rest, &item.title), &title).wrap())
                .child(chevron(&t, open));
            let key = format!("{}-{}", self.key, item.value);
            let mut d = headless::Disclosure::new(key.clone(), open)
                .label(item.title.clone())
                .disabled(item.disabled)
                .trigger(face);
            if let Some(c) = &self.change {
                d = c(d, self.next(&item.value));
            }
            if open {
                let p = it.part(Node::new(&["div", "iro-accordion-panel"]));
                let b = p.part(Node::new(&["div", "iro-accordion-body"]));
                let body = decorate(col(), &b).child(words(&b.rest, &item.content).wrap());
                d = d.content(unfold(decorate(col(), &p), &p.rest, body, &b.rest));
            }
            let (trigger, panel) = d.build_parts();
            let header = decorate(col(), &h).child(trigger);
            e = e.child(decorate(col(), &it).child(header).children(panel).key(key));
        }
        e
    }
}

#[cfg(test)]
mod tests {
    use super::{Accordion, AccordionItem};

    #[test]
    fn one_at_a_time_replaces_and_many_add() {
        let items = [AccordionItem::new("a", "A", ""), AccordionItem::new("b", "B", "")];
        let open = vec!["a".to_string()];
        let one = Accordion::new("x", &items, &open);
        assert_eq!(one.next("b"), ["b"]);
        assert!(one.next("a").is_empty());
        let many = Accordion::new("x", &items, &open).multiple(true);
        assert_eq!(many.next("b"), ["a", "b"]);
    }
}
