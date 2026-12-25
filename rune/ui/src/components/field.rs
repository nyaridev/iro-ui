//! Field: a label above (or beside) a control, with a hint, or an error that marks the control invalid. Mirrors
//! `web/src/components/field/Field.tsx` (Base UI's field: `data-disabled`, `data-invalid`).

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, col, row, text};

use super::glyph;
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum FieldLayout {
    #[default]
    Top,
    Left,
}

/// A labelled control. The control is built inside the field's body, so it takes the field's values
/// (`build(|body| TextField::new(…).build(body))`).
pub struct Field {
    label: String,
    hint: Option<String>,
    error: Option<String>,
    layout: FieldLayout,
    disabled: bool,
    action: Option<Action>,
}

/// What sits at the end of the label's line, built in its look.
type Action = Box<dyn FnOnce(&Rc<Computed>) -> El>;

impl Field {
    pub fn new(label: impl Into<String>) -> Field {
        Field {
            label: label.into(),
            hint: None,
            error: None,
            layout: FieldLayout::Top,
            disabled: false,
            action: None,
        }
    }

    /// A quiet line under the control.
    pub fn hint(mut self, h: impl Into<String>) -> Field {
        self.hint = Some(h.into());
        self
    }

    /// What's wrong, in place of the hint; the control should take `invalid` too.
    pub fn error(mut self, e: impl Into<String>) -> Field {
        self.error = Some(e.into());
        self
    }

    /// The label beside the control, at the style's label width.
    pub fn layout(mut self, l: FieldLayout) -> Field {
        self.layout = l;
        self
    }

    pub fn disabled(mut self, on: bool) -> Field {
        self.disabled = on;
        self
    }

    /// Something at the end of the label's line (a small "Reset" button), built in that line's look.
    pub fn action(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'static) -> Field {
        self.action = Some(Box::new(f));
        self
    }

    /// The field around the control `control` builds in its body, from the body's values and the field's label (its
    /// accessible name, as Base UI's field gives it on the web). `control_names` are the control's classes, for the
    /// field's `:has()` rules (a Select's label sits closer).
    pub fn build(
        self,
        within: &impl Within,
        control_names: &[&'static str],
        control: impl FnOnce(&Rc<Computed>, &str) -> El,
    ) -> El {
        let left = self.layout == FieldLayout::Left;
        let body_node = Node::new(&["div", "iro-field-body"]).has(Node::new(control_names));
        let root = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-field"])
                .attr("data-layout", Some(if left { "left" } else { "top" }))
                .flag("data-disabled", self.disabled)
                .flag("data-invalid", self.error.is_some())
                .has(body_node.clone()),
        );
        // With an action, the label and the action share a line (`.iro-field-head`).
        let head = self
            .action
            .is_some()
            .then(|| root.part(Node::new(&["div", "iro-field-head"])));
        let label = head
            .as_ref()
            .unwrap_or(&root)
            .part(Node::new(&["label", "iro-field-label"]));
        let mut label_el = decorate(row(), &label).child(
            text(self.label.clone())
                .font(font(&label.rest))
                .color(ink(&label.rest, "color")),
        );
        if let (Some(head), Some(action)) = (head, self.action) {
            label_el = decorate(row(), &head).child(label_el).child(action(&head.rest));
        }
        let body = root.part(body_node);
        let mut body_el = decorate(col(), &body).child(control(&body.rest, &self.label));
        if let Some(e) = &self.error {
            let err = body.part(Node::new(&["div", "iro-field-error"]));
            body_el = body_el.child(
                decorate(row(), &err)
                    .child(glyph(
                        &err,
                        &["svg", "iro-icon", "iro-glyph"],
                        &icons::ALERT_CIRCLE,
                        14.0,
                    ))
                    .child(text(e.clone()).font(font(&err.rest)).color(ink(&err.rest, "color")))
                    .role("alert"),
            );
        } else if let Some(h) = &self.hint {
            let hint = body.part(Node::new(&["div", "iro-field-hint"]));
            body_el = body_el.child(
                decorate(row(), &hint).child(text(h.clone()).font(font(&hint.rest)).color(ink(&hint.rest, "color"))),
            );
        }
        decorate(if left { row() } else { col() }, &root)
            .child(label_el)
            .child(body_el)
    }
}
