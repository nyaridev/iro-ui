//! TextArea: a text box of several lines that grows with its text, up to `max_rows`, with a grip under it that
//! resizes it once the app takes `on_resize`. Mirrors `web/src/components/text-area/TextArea.tsx`.

use iro_style::{Node, Ps};
use rune::{El, ScrollSpec, TextEdit, col, text_input};

use super::{Resize, ResizeAxis, ResizeGrip};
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
    height: Option<f32>,
    bind: Option<Box<dyn FnOnce(El) -> El + 'a>>,
    resize: Option<Box<dyn FnOnce(ResizeGrip) -> ResizeGrip + 'a>>,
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
            height: None,
            bind: None,
            resize: None,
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

    /// A height of its own, borders included, where it stays whatever the text; `None` grows with the text.
    pub fn height(mut self, h: Option<f32>) -> TextArea<'a> {
        self.height = h;
        self
    }

    /// What the grip under it says its height should become; without it the grip doesn't show. On a fit, give it
    /// `height(None)`: it fits its text and grows with it again, as the web's does.
    pub fn on_resize<S: 'static>(mut self, f: impl Fn(&mut S, Resize) + 'static) -> TextArea<'a> {
        self.resize = Some(Box::new(move |g| g.on_resize(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["textarea", "iro-text-area"])
            .attr("aria-invalid", self.invalid.then_some("true"))
            .flag("data-invalid", self.invalid)
            .flag("data-mono", self.mono)
            .flag("data-resizable", self.resize.is_some())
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
        let mut input = text_input(self.edit, style)
            .key(self.key.clone())
            .w_full()
            .color(ink(&l.rest, "color"))
            .selection_color(ink(&l.rest, "--iro-selection"))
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
        // The text scrolls past `max_rows`, or past the height the app gave it; it opens at the top, as the web does.
        let rows = line * self.max_rows as f32;
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let text = col()
            .w_full()
            .clip_rounded(radius)
            .scroll(ScrollSpec::default())
            .child(input);
        let mut boxed = decorate(col(), &l).key(format!("{}-box", self.key)).w_full();
        boxed = match self.height {
            Some(h) => boxed.h(h).child(text.h_full()),
            None => boxed.child(text.max_h(rows)),
        };
        if let Some(wire) = self.resize {
            boxed = boxed.child(
                wire(ResizeGrip::new(format!("{}-box", self.key), ResizeAxis::Y))
                    .label("Resize the text box")
                    .build(&l.rest),
            );
        }
        super::field_ring::focus_rings(
            super::field_ring::FieldId::new(&self.key, self.edit),
            &l.rest,
            &focused,
            boxed,
        )
        .w_full()
    }
}
