//! TextArea: a text box of several lines that grows with its text, up to `max_rows`. Mirrors
//! `web/src/components/text-area/TextArea.tsx`.
//! shortcut: no resize grip yet (it's ResizeGrip, which comes with the layout parts).

use iro_style::{Node, Ps};
use rune::{El, ScrollSpec, TextEdit, col, text_input};

use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// A multi-line text box. The app keeps the text in a `TextEdit` and lends it through `on_edit`.
pub struct TextArea<'a> {
    edit: &'a TextEdit,
    key: String,
    placeholder: Option<String>,
    label: Option<String>,
    invalid: bool,
    mono: bool,
    disabled: bool,
    max_rows: usize,
    bind: Option<Box<dyn FnOnce(El) -> El + 'a>>,
}

impl<'a> TextArea<'a> {
    /// A box over `edit`, keyed `key`.
    pub fn new(key: impl Into<String>, edit: &'a TextEdit) -> TextArea<'a> {
        TextArea {
            edit,
            key: key.into(),
            placeholder: None,
            label: None,
            invalid: false,
            mono: false,
            disabled: false,
            max_rows: 12,
            bind: None,
        }
    }

    /// Binds it to the `TextEdit` in the app's state, so typing changes it.
    pub fn on_edit<S: 'static>(mut self, f: impl for<'b> Fn(&'b mut S) -> &'b mut TextEdit + 'static) -> TextArea<'a> {
        self.bind = Some(Box::new(move |e| e.on_edit(f)));
        self
    }

    pub fn placeholder(mut self, p: impl Into<String>) -> TextArea<'a> {
        self.placeholder = Some(p.into());
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> TextArea<'a> {
        self.label = Some(l.into());
        self
    }

    pub fn invalid(mut self, on: bool) -> TextArea<'a> {
        self.invalid = on;
        self
    }

    /// Monospace text: logs, code.
    pub fn mono(mut self, on: bool) -> TextArea<'a> {
        self.mono = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> TextArea<'a> {
        self.disabled = on;
        self
    }

    /// The most lines it grows to before it scrolls (default 12).
    pub fn max_rows(mut self, rows: usize) -> TextArea<'a> {
        self.max_rows = rows;
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["textarea", "iro-text-area"])
            .attr("aria-invalid", self.invalid.then_some("true"))
            .flag("data-invalid", self.invalid)
            .flag("data-mono", self.mono)
            .state(Ps::Disabled, self.disabled);
        let l = Looks::of(within.computed(), node.clone());
        // Focused, it takes the edge and ring `:focus-visible` gives, drawn as rings while the text has focus.
        let focused = within
            .computed()
            .child(node.state(Ps::Focus, true).state(Ps::FocusVisible, true));
        let style = font(&l.rest);
        let line = if style.line_height > 0.0 {
            style.line_height
        } else {
            style.size * 1.25
        };
        let pad = |p: &str| l.rest.length(p, 0.0).unwrap_or(0.0);
        let most = line * self.max_rows as f32 + pad("padding-top") + pad("padding-bottom") + 2.0;
        let mut input = text_input(self.edit, style)
            .key(self.key)
            .w_full()
            .color(ink(&l.rest, "color"))
            .caret_color(ink(&l.rest, "color"))
            .no_focus_ring()
            .disabled(self.disabled);
        if let Some(p) = &self.placeholder {
            let ph = l.rest.child(l.rest.node().pseudo("placeholder"));
            input = input.placeholder(p.clone(), ink(&ph, "color"));
        }
        if let Some(name) = self.label.or(self.placeholder) {
            input = input.label(name);
        }
        if let Some(bind) = self.bind
            && !self.disabled
        {
            input = bind(input);
        }
        // The box grows with the text to `max_rows`, then scrolls; it opens at the top, as the web does.
        let mut boxed = decorate(col(), &l)
            .w_full()
            .max_h(most)
            .scroll(ScrollSpec::default())
            .child(input);
        if let Some(r) = focused
            .get("box-shadow")
            .and_then(|v| iro_style::value::shadows(&v, focused.current()))
            .and_then(|s| s.into_iter().rev().find(|s| !s.inset && s.spread > 0.0))
        {
            boxed = boxed.focus_within_ring(r.spread, 0.0, crate::paint::color(r.color));
        }
        let width = l.rest.length("border-top-width", 0.0).unwrap_or(1.0);
        let corner = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        match focused.color("border-top-color") {
            Some(c) => col()
                .w_full()
                .radius(corner)
                .focus_within_ring(width, -width, crate::paint::color(c))
                .child(boxed),
            None => boxed,
        }
    }
}
