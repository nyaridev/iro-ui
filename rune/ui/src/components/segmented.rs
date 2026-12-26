//! Segmented: pick one of a few options in a row, a raised thumb under the picked one that slides when the pick
//! moves; arrow keys move and pick. Mirrors `web/src/components/segmented/Segmented.tsx` (a Base UI radio group).
//! The web measures where the thumb goes; here the picked option holds it, and Rune flies it from the last one
//! (`matched`).

use iro_style::{Node, Ps};
use rune::{El, Icon, el, row, text};
use rune_headless::{RadioGroup, RadioItem};

use super::glyph;
use crate::Within;
use crate::paint::{Looks, anim, decorate, font, ink, transition};

/// One option: a label, an icon, or both.
#[derive(Clone, Debug)]
pub struct SegmentedOption {
    pub value: String,
    pub label: Option<String>,
    pub icon: Option<&'static Icon>,
    /// The tooltip, and the accessible name of an icon-only option.
    pub title: Option<String>,
    pub disabled: bool,
}

impl SegmentedOption {
    pub fn new(value: impl Into<String>, label: impl Into<String>) -> SegmentedOption {
        SegmentedOption {
            value: value.into(),
            label: Some(label.into()),
            icon: None,
            title: None,
            disabled: false,
        }
    }

    /// An option with only an icon, named by `title`.
    pub fn icon_only(value: impl Into<String>, icon: &'static Icon, title: impl Into<String>) -> SegmentedOption {
        SegmentedOption {
            value: value.into(),
            label: None,
            icon: Some(icon),
            title: Some(title.into()),
            disabled: false,
        }
    }

    pub fn icon(mut self, i: &'static Icon) -> SegmentedOption {
        self.icon = Some(i);
        self
    }

    pub fn disabled(mut self, on: bool) -> SegmentedOption {
        self.disabled = on;
        self
    }
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum SegmentedSize {
    Sm,
    #[default]
    Md,
}

/// A row of options, one picked.
pub struct Segmented<'a> {
    key: String,
    options: &'a [SegmentedOption],
    value: &'a str,
    size: SegmentedSize,
    full: bool,
    disabled: bool,
    label: Option<String>,
    pick: Option<Box<dyn FnOnce(RadioGroup) -> RadioGroup>>,
}

impl<'a> Segmented<'a> {
    pub fn new(key: impl Into<String>, options: &'a [SegmentedOption], value: &'a str) -> Segmented<'a> {
        Segmented {
            key: key.into(),
            options,
            value,
            size: SegmentedSize::Md,
            full: false,
            disabled: false,
            label: None,
            pick: None,
        }
    }

    pub fn size(mut self, s: SegmentedSize) -> Segmented<'a> {
        self.size = s;
        self
    }

    /// As wide as its container, the options sharing the room.
    pub fn full(mut self, on: bool) -> Segmented<'a> {
        self.full = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> Segmented<'a> {
        self.disabled = on;
        self
    }

    /// The accessible name of the group.
    pub fn label(mut self, l: impl Into<String>) -> Segmented<'a> {
        self.label = Some(l.into());
        self
    }

    pub fn on_pick<S: 'static>(mut self, f: impl Fn(&mut S, &str) + 'static) -> Segmented<'a> {
        self.pick = Some(Box::new(move |g| g.on_select(move |s: &mut S, _, id: &str| f(s, id))));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let group = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-segmented"])
                .attr(
                    "data-size",
                    Some(if self.size == SegmentedSize::Sm { "sm" } else { "md" }),
                )
                .flag("data-full", self.full)
                .flag("data-disabled", self.disabled),
        );
        let mut container = decorate(row(), &group);
        if self.full {
            container = container.w_full();
        }
        // Timed as the web's front edge: the back one trails it there, which a flight can't.
        let thumb = group.part(Node::new(&["span", "iro-segmented-thumb"]).attr("data-toward", Some("end")));
        let mut g = RadioGroup::new(self.key.clone())
            .items_container(container)
            .disabled(self.disabled)
            .selected_id(Some(self.value));
        if let Some(l) = self.label {
            g = g.label(l);
        }
        for o in self.options {
            let off = self.disabled || o.disabled;
            let checked = o.value == self.value;
            let node = Node::new(&["button", "iro-segmented-option"])
                .flag("data-checked", checked)
                .flag("data-unchecked", !checked)
                .flag("data-disabled", off)
                .flag("data-icon-only", o.label.is_none())
                .state(Ps::Disabled, off);
            let option = Looks::of(&group.rest, node);
            let mut visual = decorate(row(), &option);
            if self.full {
                visual = visual.grow(1.0);
            }
            // Every option has the thumb's place, picked or not, so its icon and label keep theirs as the pick changes.
            let mut place = el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)).inert();
            if checked {
                // The thumb fills the picked option, under its content, and flies to the next pick. The option is
                // drawn before the others, so the thumb passes under their labels on its way.
                visual = visual.paint_order(-1);
                let t = decorate(el(), &thumb)
                    .absolute(0.0, 0.0)
                    .w_frac(1.0)
                    .h_frac(1.0)
                    .matched(format!("{}-thumb", self.key))
                    .matched_motion(anim(transition(&thumb.rest, "right")))
                    .matched_in_place();
                place = place.child(t);
            }
            visual = visual.child(place);
            if let Some(i) = o.icon {
                visual = visual.child(glyph(&option, &["svg", "iro-icon"], i, 16.0));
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
            }
            let name = o.label.clone().or(o.title.clone()).unwrap_or_else(|| o.value.clone());
            g = g.item(RadioItem::new(o.value.clone(), name).visual(visual).disabled(off));
        }
        if let Some(p) = self.pick {
            g = p(g);
        }
        g.build()
    }
}
