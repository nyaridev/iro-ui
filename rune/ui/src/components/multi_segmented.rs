//! MultiSegmented: Segmented's look for picking several. Each picked option is raised on its own; there's no sliding
//! thumb. `all_label` adds a first segment that clears the picks and reads as picked while none is. Mirrors
//! `web/src/components/multi-segmented/MultiSegmented.tsx`: a group of toggle buttons in Segmented's classes.

use std::rc::Rc;

use iro_style::{Node, Ps};
use rune::{El, Tx, el, row, text};

use super::{SegmentedOption, SegmentedSize, glyph};
use crate::Within;
use crate::headless;
use crate::paint::{Looks, decorate, font, ink};

type Pick<S> = Rc<dyn Fn(&mut S, Vec<String>)>;
/// Wires one segment's press to the picks it leaves.
type Wire<'a> = Box<dyn Fn(headless::Button, Vec<String>) -> headless::Button + 'a>;

/// A row of toggle segments where any number can be picked.
pub struct MultiSegmented<'a> {
    key: String,
    options: &'a [SegmentedOption],
    value: &'a [String],
    all: Option<String>,
    size: SegmentedSize,
    disabled: bool,
    label: Option<String>,
    wire: Option<Wire<'a>>,
}

impl<'a> MultiSegmented<'a> {
    /// `value` holds the picked options' values.
    pub fn new(key: impl Into<String>, options: &'a [SegmentedOption], value: &'a [String]) -> MultiSegmented<'a> {
        MultiSegmented {
            key: key.into(),
            options,
            value,
            all: None,
            size: SegmentedSize::Md,
            disabled: false,
            label: None,
            wire: None,
        }
    }

    /// A first segment meaning "all" (no picks): "Any", "All".
    pub fn all_label(mut self, l: impl Into<String>) -> MultiSegmented<'a> {
        self.all = Some(l.into());
        self
    }

    pub fn size(mut self, s: SegmentedSize) -> MultiSegmented<'a> {
        self.size = s;
        self
    }

    pub fn disabled(mut self, on: bool) -> MultiSegmented<'a> {
        self.disabled = on;
        self
    }

    /// What the choice is about, for screen readers.
    pub fn label(mut self, l: impl Into<String>) -> MultiSegmented<'a> {
        self.label = Some(l.into());
        self
    }

    /// Calls `f` with the picks a press leaves.
    pub fn on_change<S: 'static>(mut self, f: impl Fn(&mut S, Vec<String>) + 'static) -> MultiSegmented<'a> {
        let f: Pick<S> = Rc::new(f);
        self.wire = Some(Box::new(move |b, next| {
            let f = f.clone();
            b.on_press(move |s: &mut S, _: &mut Tx| f(s, next.clone()))
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let group = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-segmented", "iro-multi-segmented"]).attr(
                "data-size",
                Some(if self.size == SegmentedSize::Sm { "sm" } else { "md" }),
            ),
        );
        let mut row_el = decorate(row(), &group).flex_wrap().role("group");
        if let Some(l) = &self.label {
            row_el = row_el.label(l.clone());
        }
        let toggled = |v: &str| -> Vec<String> {
            if self.value.iter().any(|p| p == v) {
                self.value.iter().filter(|p| *p != v).cloned().collect()
            } else {
                self.value.iter().cloned().chain([v.to_string()]).collect()
            }
        };
        let all = self.all.as_ref().map(|l| {
            let o = SegmentedOption::new("", l.clone());
            (o, self.value.is_empty(), Vec::new())
        });
        let options = self.options.iter().map(|o| {
            let picked = self.value.contains(&o.value);
            (o.clone(), picked, toggled(&o.value))
        });
        for (i, (o, picked, next)) in all.into_iter().chain(options).enumerate() {
            let off = self.disabled || o.disabled;
            let node = Node::new(&["button", "iro-segmented-option"])
                .attr("aria-pressed", Some(picked.to_string()))
                .flag("data-icon-only", o.label.is_none())
                .state(Ps::Disabled, off);
            let option = Looks::of(&group.rest, node.clone());
            let mut visual = decorate(row(), &option).hover_group().key(format!("{}-{i}", self.key));
            // clean's raised pill is the option's `::before`, under its content.
            let pill = option.part(node.pseudo("before"));
            if pill.rest.get("content").is_some_and(|c| &*c != "none") {
                visual = visual.child(decorate(el(), &pill).absolute(0.0, 0.0).w_frac(1.0).h_frac(1.0));
            }
            if let Some(icon) = o.icon {
                visual = visual.child(glyph(&option, &["svg", "iro-icon"], icon, 16.0));
            }
            if let Some(label) = &o.label {
                visual = visual.child(
                    text(label.clone())
                        .font(font(&option.rest))
                        .color(ink(&option.rest, "color")),
                );
            }
            if let Some(title) = &o.title {
                visual = visual.help(title.clone());
                if o.label.is_none() {
                    visual = visual.label(title.clone());
                }
            }
            let mut b = headless::Button::new(visual).pressed(picked).disabled(off);
            if let Some(w) = &self.wire {
                b = w(b, next);
            }
            row_el = row_el.child(b.build());
        }
        row_el
    }
}
