//! InlineInput: a borderless text input for dense lists and titles edited in place. It reads like text and shows a
//! field only on hover and focus; `Size::Lg` is a heading as wide as its text, `bar` a raised bar as wide as its row.
//! Mirrors `web/src/components/inline-input/InlineInput.tsx`.
//! shortcut: focused, it takes the field's edge and ring but not the field's fill (Rune paints no fill for focus);
//! upgrade when Rune can.

use iro_style::{Node, Ps};
use rune::{El, TextEdit, col, row, text_input};

use super::Size;
use crate::Within;
use crate::paint::{Looks, color, decorate, font, ink};

type Bind = Box<dyn FnOnce(El) -> El>;

/// A text input that looks like plain text until it's pointed at or focused.
pub struct InlineInput<'a> {
    key: String,
    edit: &'a TextEdit,
    label: Option<String>,
    muted: bool,
    mono: bool,
    size: Size,
    bar: bool,
    full: bool,
    disabled: bool,
    bind: Option<Bind>,
}

impl<'a> InlineInput<'a> {
    pub fn new(key: impl Into<String>, edit: &'a TextEdit) -> InlineInput<'a> {
        InlineInput {
            key: key.into(),
            edit,
            label: None,
            muted: false,
            mono: false,
            size: Size::Md,
            bar: false,
            full: false,
            disabled: false,
            bind: None,
        }
    }

    /// Its accessible name.
    pub fn label(mut self, l: impl Into<String>) -> InlineInput<'a> {
        self.label = Some(l.into());
        self
    }

    /// Dimmed: comments, disabled lines.
    pub fn muted(mut self, on: bool) -> InlineInput<'a> {
        self.muted = on;
        self
    }

    /// Monospace: lines of a list, paths.
    pub fn mono(mut self, on: bool) -> InlineInput<'a> {
        self.mono = on;
        self
    }

    /// `Lg`: a title edited in place. Other sizes read as `Md`.
    pub fn size(mut self, s: Size) -> InlineInput<'a> {
        self.size = s;
        self
    }

    /// A raised bar the width of its row, always looking like a field (a unit's name).
    pub fn bar(mut self, on: bool) -> InlineInput<'a> {
        self.bar = on;
        self
    }

    /// As wide as its row, not its text (a line of a list).
    pub fn full(mut self, on: bool) -> InlineInput<'a> {
        self.full = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> InlineInput<'a> {
        self.disabled = on;
        self
    }

    /// Binds it to the `TextEdit` in the app's state, so typing changes it.
    pub fn on_edit<S: 'static>(
        mut self,
        f: impl for<'b> Fn(&'b mut S) -> &'b mut TextEdit + 'static,
    ) -> InlineInput<'a> {
        self.bind = Some(Box::new(move |e| e.on_edit(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let mut node = Node::new(&["input", "iro-inline-input"])
            .flag("data-muted", self.muted)
            .flag("data-mono", self.mono)
            .attr("data-size", Some(if self.size == Size::Lg { "lg" } else { "md" }))
            .attr("data-variant", Some(if self.bar { "bar" } else { "inline" }))
            .state(Ps::Disabled, self.disabled);
        if self.full {
            node = node.style("width", "100%");
        }
        let l = Looks::of(within.computed(), node.clone());
        let mut input = text_input(self.edit, font(&l.rest))
            .key(self.key)
            .single_line()
            .min_w(0.0)
            .color(ink(&l.rest, "color"))
            .caret_color(l.rest.color("caret-color").map_or_else(|| ink(&l.rest, "color"), color))
            .no_focus_ring()
            .disabled(self.disabled);
        // As wide as its text (`field-sizing: content`), unless it fills its row.
        if self.full || self.bar {
            input = input.grow(1.0);
        }
        if let Some(name) = self.label {
            input = input.label(name);
        }
        if let Some(bind) = self.bind
            && !self.disabled
        {
            input = bind(input);
        }
        // The box is the input's own; it shows focus as an edge laid over its border, then the style's ring.
        let mut boxed = decorate(row(), &l).items_center().no_focus_ring().child(input);
        let focused = within.computed().child(node.state(Ps::Focus, true));
        let ring = focused
            .get("box-shadow")
            .and_then(|v| iro_style::value::shadows(&v, focused.current()))
            .and_then(|s| s.into_iter().rev().find(|s| !s.inset && s.spread > 0.0));
        if let Some(r) = ring {
            boxed = boxed.focus_within_ring(r.spread, 0.0, color(r.color));
        }
        let width = l.rest.length("border-top-width", 0.0).unwrap_or(1.0);
        let corner = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let edge = focused.color("border-top-color").map(color);
        let mut out = match edge {
            Some(c) if width > 0.0 => col().radius(corner).focus_within_ring(width, -width, c).child(boxed),
            _ => col().child(boxed),
        };
        if self.full || self.bar {
            out = out.w_full();
        }
        out
    }
}
