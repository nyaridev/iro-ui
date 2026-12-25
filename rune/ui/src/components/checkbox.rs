//! Checkbox: on, off or mixed, optionally with a label and a description that are part of the click target.
//! Mirrors `web/src/components/checkbox/Checkbox.tsx` (Base UI's checkbox: `data-checked`, `data-indeterminate`).

use iro_style::{Node, Ps};
use rune::{El, col, row, text};

use super::glyph;
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// A checkbox, optionally with a label.
pub struct Checkbox {
    checked: bool,
    indeterminate: bool,
    key: Option<String>,
    label: Option<String>,
    description: Option<String>,
    aria_label: Option<String>,
    disabled: bool,
    toggle: Option<Box<dyn FnOnce(headless::Checkbox) -> headless::Checkbox>>,
}

impl Checkbox {
    pub fn new(checked: bool) -> Checkbox {
        Checkbox {
            checked,
            indeterminate: false,
            key: None,
            label: None,
            description: None,
            aria_label: None,
            disabled: false,
            toggle: None,
        }
    }

    pub fn key(mut self, key: impl Into<String>) -> Checkbox {
        self.key = Some(key.into());
        self
    }

    /// Mixed: some of what it stands for is on.
    pub fn indeterminate(mut self, on: bool) -> Checkbox {
        self.indeterminate = on;
        self
    }

    /// Text beside it; clicking it toggles too.
    pub fn label(mut self, l: impl Into<String>) -> Checkbox {
        self.label = Some(l.into());
        self
    }

    /// A quieter line under the label.
    pub fn description(mut self, d: impl Into<String>) -> Checkbox {
        self.description = Some(d.into());
        self
    }

    /// The accessible name when there's no `label`.
    pub fn aria_label(mut self, l: impl Into<String>) -> Checkbox {
        self.aria_label = Some(l.into());
        self
    }

    pub fn disabled(mut self, on: bool) -> Checkbox {
        self.disabled = on;
        self
    }

    pub fn on_toggle<S: 'static>(mut self, f: impl Fn(&mut S) + 'static) -> Checkbox {
        self.toggle = Some(Box::new(move |c| c.on_toggle(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let on = self.checked || self.indeterminate;
        let flags = |n: Node| {
            n.flag("data-checked", self.checked && !self.indeterminate)
                .flag("data-unchecked", !on)
                .flag("data-indeterminate", self.indeterminate)
                .flag("data-disabled", self.disabled)
        };
        let boxed = flags(Node::new(&["span", "iro-checkbox"])).state(Ps::Disabled, self.disabled);
        let (wrap, l) = match &self.label {
            Some(_) => {
                let wrap = Looks::of(
                    within.computed(),
                    Node::new(&["label", "iro-checkbox-label"]).flag("data-disabled", self.disabled),
                );
                let l = wrap.part(boxed);
                (Some(wrap), l)
            }
            None => (None, Looks::of(within.computed(), boxed)),
        };
        let mut b = decorate(row(), &l);
        // Base UI mounts the indicator only while on.
        if on {
            let mark = l.part(flags(Node::new(&["span", "iro-checkbox-indicator"])));
            let i = if self.indeterminate {
                &icons::MINUS
            } else {
                &icons::CHECK
            };
            b = b.child(decorate(row(), &mark).child(glyph(&mark, &["svg", "iro-icon", "iro-glyph"], i, 12.0)));
        }
        let root = match (wrap, &self.label) {
            (Some(w), Some(label)) => {
                let words = w.part(Node::new(&["span", "iro-checkbox-text"]));
                let mut t = col().child(
                    text(label.clone())
                        .font(font(&words.rest))
                        .color(ink(&words.rest, "color")),
                );
                if let Some(d) = &self.description {
                    let desc = words.part(Node::new(&["span", "iro-checkbox-description"]));
                    t = t.child(text(d.clone()).font(font(&desc.rest)).color(ink(&desc.rest, "color")));
                }
                decorate(row(), &w).child(b).child(decorate(t, &words))
            }
            _ => b,
        };
        let root = match self.key {
            Some(k) => root.key(k),
            None => root,
        };
        let mut c = headless::Checkbox::new(self.checked, root)
            .indeterminate(self.indeterminate)
            .disabled(self.disabled);
        if let Some(name) = self.label.or(self.aria_label) {
            c = c.label(name);
        }
        if let Some(t) = self.toggle {
            c = t(c);
        }
        c.build()
    }
}
