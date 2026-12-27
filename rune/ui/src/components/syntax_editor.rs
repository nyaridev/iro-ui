//! SyntaxEditor: a prompt editor that colors the prompt syntax as you type (SyntaxText's classes, from the same
//! tokenizer), in TextArea's box with a resize grip in the corner. Ctrl+Enter (⌘ Enter on a Mac) submits. Mirrors
//! `web/src/components/syntax-editor/SyntaxEditor.tsx`, which is CodeMirror on the web; here it's Rune's own text input.
//!
//! The app keeps the prompt in a `TextEdit` made with `with_return_inserts_newline(true)`, so Return starts a line and
//! Ctrl+Enter submits, as on the web.

use iro_style::{Node, Ps};
use rune::{El, ScrollSpec, TextEdit, Tx, col, text_input};

use super::syntax_text::Marks;
use super::{Resize, ResizeAxis, ResizeGrip};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// A row's height at the editor's line height, plus the text's padding, for `min_rows` (`SyntaxEditor.tsx`).
const ROW: f32 = 22.0;
const PAD: f32 = 20.0;

/// The text to put between `before` and `after` so a prompt's tags stay comma separated: "a" + "b" → ", b";
/// "a," + "b" → " b"; "a" + "b" + " c" → ", b, " (`join.ts`).
pub fn join_at_cursor(before: &str, text: &str, after: &str) -> String {
    let t = text.trim();
    let t = t.strip_prefix(',').map_or(t, str::trim_start);
    let t = t.strip_suffix(',').unwrap_or(t);
    if t.is_empty() {
        return String::new();
    }
    let lead = if before.trim().is_empty() {
        ""
    } else if before.trim_end().ends_with(',') {
        if before.ends_with(char::is_whitespace) { "" } else { " " }
    } else {
        ", "
    };
    let trail = if !after.trim().is_empty() && !after.trim_start().starts_with(',') {
        ", "
    } else {
        ""
    };
    format!("{lead}{t}{trail}")
}

/// A prompt editor: `SyntaxEditor::new("prompt", &s.prompt, "Prompt").on_edit(…).on_submit(…).build(look)`.
pub struct SyntaxEditor<'a> {
    edit: &'a TextEdit,
    key: String,
    label: String,
    placeholder: Option<String>,
    min_rows: usize,
    height: Option<f32>,
    bind: Option<Box<dyn FnOnce(El) -> El + 'a>>,
    submit: Option<Box<dyn FnOnce(El) -> El + 'a>>,
    resize: Option<Box<dyn FnOnce(ResizeGrip) -> ResizeGrip + 'a>>,
}

impl<'a> SyntaxEditor<'a> {
    /// An editor over `edit`, keyed `key`; `label` is its accessible name.
    pub fn new(key: impl Into<String>, edit: &'a TextEdit, label: impl Into<String>) -> SyntaxEditor<'a> {
        SyntaxEditor {
            edit,
            key: key.into(),
            label: label.into(),
            placeholder: None,
            min_rows: 3,
            height: None,
            bind: None,
            submit: None,
            resize: None,
        }
    }

    /// Binds it to the `TextEdit` in the app's state, so typing changes it.
    pub fn on_edit<S: 'static>(
        mut self,
        f: impl for<'b> Fn(&'b mut S) -> &'b mut TextEdit + 'static,
    ) -> SyntaxEditor<'a> {
        self.bind = Some(Box::new(move |e| e.on_edit(f)));
        self
    }

    pub fn placeholder(mut self, p: impl Into<String>) -> SyntaxEditor<'a> {
        self.placeholder = Some(p.into());
        self
    }

    /// The height it starts at, in rows of text (default 3).
    pub fn min_rows(mut self, rows: usize) -> SyntaxEditor<'a> {
        self.min_rows = rows;
        self
    }

    /// The box's height, as the app keeps it from the grip; `None` is its own.
    pub fn height(mut self, h: Option<f32>) -> SyntaxEditor<'a> {
        self.height = h;
        self
    }

    /// Ctrl+Enter (⌘ Enter on a Mac).
    pub fn on_submit<S: 'static>(mut self, f: impl Fn(&mut S, &mut Tx) + 'static) -> SyntaxEditor<'a> {
        self.submit = Some(Box::new(move |e| e.on_submit(f)));
        self
    }

    /// What the grip says the box's height should become; without it the grip doesn't show.
    pub fn on_resize<S: 'static>(mut self, f: impl Fn(&mut S, Resize) + 'static) -> SyntaxEditor<'a> {
        self.resize = Some(Box::new(move |g| g.on_resize(f)));
        self
    }

    /// Inserts `text` at the cursor of `edit`, with ", " between it and the text around it.
    pub fn insert(edit: &mut TextEdit, text: &str) {
        let (from, to) = edit.range();
        let joined = join_at_cursor(&edit.text[..from], text, &edit.text[to..]);
        edit.insert(&joined);
    }

    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["div", "iro-syntax-editor"]);
        let l = Looks::of(within.computed(), node.clone());
        let content_node = Node::new(&["div", "cm-content"]);
        let focused = within
            .computed()
            .child(node.has(content_node.clone().state(Ps::Focus, true)));
        // CodeMirror's theme (`SyntaxEditor.tsx`), which lives outside the CSS: the editor's size, the UI font at 1.65.
        let content = l.rest.child(
            content_node
                .style("color", "var(--iro-fg)")
                .style("font-family", "var(--iro-font-ui)")
                .style("font-size", "var(--iro-syntax-editor-size)")
                .style("line-height", "1.65"),
        );
        let space = content.length("--iro-space-1", 0.0).unwrap_or(4.0);
        let marks = Marks::of_input(&self.edit.text, &content);
        let mut input = text_input(self.edit, font(&content))
            .key(self.key.clone())
            .w_full()
            .px(space * 3.0)
            .py(space * 2.5)
            .color(ink(&content, "color"))
            .caret_color(ink(&content, "--iro-accent-ink"))
            .selection_color(ink(&content, "--iro-selection"))
            .no_focus_ring()
            .label(self.label.clone())
            .spans(marks.spans)
            .span_styles(marks.styles)
            .text_decorations(marks.lines);
        if let Some(p) = &self.placeholder {
            input = input.placeholder(p.clone(), ink(&content, "--iro-fg-4"));
        }
        if let Some(bind) = self.bind {
            input = bind(input);
        }
        if let Some(submit) = self.submit {
            input = submit(input);
        }
        let min = self.min_rows as f32 * ROW + PAD;
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let host = col()
            .w_full()
            .h_full()
            .clip_rounded(radius)
            .scroll(ScrollSpec::default())
            .child(input);
        let mut boxed = decorate(col(), &l)
            .key(format!("{}-box", self.key))
            .w_full()
            .min_h(min)
            .h(self.height.unwrap_or(min).max(min))
            .child(host);
        if let Some(wire) = self.resize {
            // shortcut: a double-click gives the box its starting height back, where the web fits it to the text;
            // fit it once the input reports its text's height.
            boxed = boxed.child(
                wire(ResizeGrip::new(format!("{}-box", self.key), ResizeAxis::Y))
                    .label(format!("Resize {}", self.label.to_lowercase()))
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

#[cfg(test)]
mod tests {
    use super::join_at_cursor;

    // The web's `join.test.ts`, case for case.
    #[test]
    fn keeps_tags_comma_separated_around_the_cursor() {
        assert_eq!(join_at_cursor("", "masterpiece", ""), "masterpiece");
        assert_eq!(join_at_cursor("a cat", "best quality", ""), ", best quality");
        assert_eq!(join_at_cursor("a cat,", "smile", ""), " smile");
        assert_eq!(join_at_cursor("a cat, ", "smile", ""), "smile");
        assert_eq!(join_at_cursor("", "smile", " outdoors"), "smile, ");
        assert_eq!(join_at_cursor("a, ", ", smile,", ", b"), "smile");
        assert_eq!(join_at_cursor("a", "  ", "b"), "");
    }
}
