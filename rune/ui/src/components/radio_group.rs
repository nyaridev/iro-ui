//! RadioGroup: pick one of a few options, each with a label and an optional description; arrow keys move and pick.
//! Mirrors `web/src/components/radio-group/RadioGroup.tsx` (Base UI's radio: `data-checked` on the dot's ring).

use iro_style::{Node, Ps};
use rune::{El, col, row, text};
use rune_headless::{RadioGroup as Group, RadioItem};

use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// One option.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct RadioOption {
    pub value: String,
    pub label: String,
    pub description: Option<String>,
    pub disabled: bool,
}

impl RadioOption {
    pub fn new(value: impl Into<String>, label: impl Into<String>) -> RadioOption {
        RadioOption {
            value: value.into(),
            label: label.into(),
            description: None,
            disabled: false,
        }
    }

    pub fn description(mut self, d: impl Into<String>) -> RadioOption {
        self.description = Some(d.into());
        self
    }

    pub fn disabled(mut self, on: bool) -> RadioOption {
        self.disabled = on;
        self
    }
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Orientation {
    #[default]
    Vertical,
    Horizontal,
}

/// A group of radio options.
pub struct RadioGroup<'a> {
    key: String,
    options: &'a [RadioOption],
    value: Option<&'a str>,
    orientation: Orientation,
    disabled: bool,
    label: Option<String>,
    pick: Option<Box<dyn FnOnce(Group) -> Group>>,
}

impl<'a> RadioGroup<'a> {
    pub fn new(key: impl Into<String>, options: &'a [RadioOption]) -> RadioGroup<'a> {
        RadioGroup {
            key: key.into(),
            options,
            value: None,
            orientation: Orientation::Vertical,
            disabled: false,
            label: None,
            pick: None,
        }
    }

    pub fn value(mut self, v: Option<&'a str>) -> RadioGroup<'a> {
        self.value = v;
        self
    }

    pub fn orientation(mut self, o: Orientation) -> RadioGroup<'a> {
        self.orientation = o;
        self
    }

    pub fn disabled(mut self, on: bool) -> RadioGroup<'a> {
        self.disabled = on;
        self
    }

    /// The accessible name of the group.
    pub fn label(mut self, l: impl Into<String>) -> RadioGroup<'a> {
        self.label = Some(l.into());
        self
    }

    pub fn on_pick<S: 'static>(mut self, f: impl Fn(&mut S, &str) + 'static) -> RadioGroup<'a> {
        self.pick = Some(Box::new(move |g| g.on_select(move |s: &mut S, _, id: &str| f(s, id))));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let horizontal = self.orientation == Orientation::Horizontal;
        let group = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-radio-group"]).attr(
                "data-orientation",
                Some(if horizontal { "horizontal" } else { "vertical" }),
            ),
        );
        let container = decorate(if horizontal { row() } else { col() }, &group);
        let mut g = Group::new(self.key)
            .items_container(container)
            .disabled(self.disabled)
            .selected_id(self.value);
        if let Some(l) = self.label {
            g = g.label(l);
        }
        for o in self.options {
            let off = self.disabled || o.disabled;
            let checked = self.value == Some(o.value.as_str());
            let flags = |n: Node| {
                n.flag("data-checked", checked)
                    .flag("data-unchecked", !checked)
                    .flag("data-disabled", off)
            };
            let wrap = group.part(Node::new(&["label", "iro-radio-label"]).flag("data-disabled", off));
            let wrap = Looks { group: false, ..wrap };
            let ring = wrap.part(flags(Node::new(&["span", "iro-radio"])).state(Ps::Disabled, off));
            let mut dot = decorate(row(), &ring);
            if checked {
                let mark = ring.part(flags(Node::new(&["span", "iro-radio-indicator"])));
                dot = dot.child(decorate(row(), &mark));
            }
            let words = wrap.part(Node::new(&["span", "iro-radio-text"]));
            let mut t = col().child(
                text(o.label.clone())
                    .font(font(&words.rest))
                    .color(ink(&words.rest, "color")),
            );
            if let Some(d) = &o.description {
                let desc = words.part(Node::new(&["span", "iro-radio-description"]));
                t = t.child(text(d.clone()).font(font(&desc.rest)).color(ink(&desc.rest, "color")));
            }
            let visual = decorate(row(), &wrap).child(dot).child(decorate(t, &words));
            let mut item = RadioItem::new(o.value.clone(), o.label.clone())
                .visual(visual)
                .disabled(off);
            if let Some(d) = &o.description {
                item = item.description(d.clone());
            }
            g = g.item(item);
        }
        if let Some(p) = self.pick {
            g = p(g);
        }
        g.build()
    }
}
