//! InheritField: a setting that follows a base value until it's given its own (a stage's steps follow the main
//! settings). A link at the end of the label switches between the two; while it follows, the base value shows in a
//! dashed box in place of the control. Mirrors `web/src/components/inherit-field/InheritField.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, IntoPressHandler, row, text};

use super::chip::words;
use super::{Field, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

type Press = Box<dyn FnOnce(headless::Button) -> headless::Button>;

/// A field that follows a base value, with a link to give it its own:
/// `InheritField::new("steps", Field::new("Steps"), "28", s.own_steps).on_toggle(|s: &mut App| …)`.
pub struct InheritField {
    key: String,
    field: Field,
    inherited: String,
    overridden: bool,
    base_label: String,
    custom_label: String,
    toggle: Option<Press>,
}

impl InheritField {
    /// `inherited` is the base value it shows while it follows; `overridden` is true once it has its own, and the
    /// control shows.
    pub fn new(key: impl Into<String>, field: Field, inherited: impl Into<String>, overridden: bool) -> InheritField {
        InheritField {
            key: key.into(),
            field,
            inherited: inherited.into(),
            overridden,
            base_label: "Base".into(),
            custom_label: "Custom".into(),
            toggle: None,
        }
    }

    /// The link's text while it follows and once it has its own (default "Base" and "Custom").
    pub fn labels(mut self, base: impl Into<String>, custom: impl Into<String>) -> InheritField {
        self.base_label = base.into();
        self.custom_label = custom.into();
        self
    }

    /// What the link does: the app switches whether the field has its own value.
    pub fn on_toggle<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> InheritField {
        self.toggle = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    /// The field, with the control `control` builds in its body while it has its own value (as `Field::build`).
    pub fn build(
        self,
        within: &impl Within,
        control_names: &[&'static str],
        control: impl FnOnce(&Rc<Computed>, &str) -> El,
    ) -> El {
        let on = self.overridden;
        let (key, toggle) = (self.key, self.toggle);
        let words_now = if on { self.custom_label } else { self.base_label };
        let link = move |head: &Rc<Computed>| {
            let l = Looks::of(
                head,
                Node::new(&["button", "iro-inherit-field-link"]).flag("data-overridden", on),
            );
            let content = decorate(row(), &l)
                .child(glyph(
                    &l,
                    &["svg", "iro-icon", "iro-glyph"],
                    if on { &icons::UNLINK } else { &icons::LINK },
                    12.0,
                ))
                .child(words(&l, &l.rest, &words_now))
                .key(key)
                .help(if on {
                    "Use the base value again"
                } else {
                    "Set a value of its own"
                });
            let b = headless::Button::new(content).label(words_now.clone());
            match toggle {
                Some(press) => press(b).build(),
                None => b.build(),
            }
        };
        let field = self.field.action(link);
        if on {
            return field.build(within, control_names, control);
        }
        let inherited = self.inherited;
        field.build(within, &["div", "iro-inherit-field-value"], move |body, _| {
            let v = Looks::of(body, Node::new(&["div", "iro-inherit-field-value"]));
            decorate(row(), &v).child(
                text(inherited)
                    .font(font(&v.rest))
                    .color(ink(&v.rest, "color"))
                    .truncate(),
            )
        })
    }
}
