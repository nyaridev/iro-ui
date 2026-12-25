//! Snippet: a one-line command to copy ("pnpm add iro-ui"), after a "$" prompt, with a copy button at the end. For
//! more than a line, use CodeBlock. Mirrors `web/src/components/snippet/Snippet.tsx`.

use iro_style::{Node, Ps};
use rune::{El, Span, col, rich, row};

use super::{CopyButton, CopyState};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink, own_focus_ring};

/// A one-line command with a copy button: `Snippet::new("install", "pnpm add iro-ui", &state).on_copy(…)`.
pub struct Snippet<'a> {
    key: String,
    code: String,
    prompt: bool,
    copy: CopyButton<'a>,
}

impl<'a> Snippet<'a> {
    /// `state` is its copy button's, kept by the app.
    pub fn new(key: impl Into<String>, code: impl Into<String>, state: &'a CopyState) -> Snippet<'a> {
        let (key, code) = (key.into(), code.into());
        let copy = CopyButton::new(format!("{key}-copy"), code.clone(), state).label("Copy command");
        Snippet {
            key,
            code,
            prompt: true,
            copy,
        }
    }

    /// The "$" before it (default on); off for things that aren't commands.
    pub fn prompt(mut self, on: bool) -> Snippet<'a> {
        self.prompt = on;
        self
    }

    /// Name and tooltip of the copy button (default "Copy command").
    pub fn copy_label(mut self, l: impl Into<String>) -> Snippet<'a> {
        self.copy = self.copy.label(l);
        self
    }

    /// Binds its copy button to its state in the app's.
    pub fn on_copy<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut CopyState + Clone + 'static,
    ) -> Snippet<'a> {
        self.copy = self.copy.on_copy(state);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["div", "iro-snippet"]).flag("data-prompt", self.prompt);
        let code = Node::new(&["code", "iro-snippet-code"]);
        let l = Looks::of(within.computed(), node.clone());
        let c = Looks::of(&l.rest, code.clone());
        let line = line(&c, &self.code);
        let mut view = decorate(col(), &c)
            .scroll_x()
            .focusable(true)
            .key(format!("{}-code", self.key))
            .child(line);
        // Clean's fade at the end (`mask-image`), as wide as the padding that keeps the last letters clear of it.
        if c.rest.get("mask-image").is_some() {
            view = view.clip_fade_x_edges(0.0, c.rest.length("padding-right", 0.0).unwrap_or(0.0));
        }
        view = own_focus_ring(view, &l.rest, code.clone());
        let mut e = decorate(row(), &l).child(view).child(self.copy.build(&l.rest));
        // A style that rings the whole sheet while the text has focus (`:has(> code:focus-visible)`).
        // shortcut: Rune's ring around focus inside also shows for pointer focus, where the web's waits for the
        // keyboard; take a keyboard-only one once Rune has it.
        let focused = within
            .computed()
            .child(node.has(code.state(Ps::Focus, true).state(Ps::FocusVisible, true)));
        if focused.get("outline-style").is_some_and(|s| &*s != "none") {
            let width = focused.length("outline-width", 0.0).unwrap_or(0.0);
            let offset = focused.length("outline-offset", 0.0).unwrap_or(0.0);
            e = e
                .focus_within_ring(width, offset, ink(&focused, "outline-color"))
                .focus_within_ring_except(format!("{}-copy", self.key));
        }
        e.key(self.key)
    }
}

/// The command on one line, after the muted prompt (`::before`, one `ch` from the text) when the style shows it.
fn line(c: &Looks, code: &str) -> El {
    let before = c.rest.child(c.rest.node().pseudo("before"));
    let prompt = before.get("content").filter(|v| v.len() > 2);
    let mut words = String::new();
    let mut spans = Vec::new();
    if let Some(p) = &prompt {
        // `content: "$"`; the margin of `1ch` is a space in the mono font.
        let p = p.trim_matches('"');
        words.push_str(p);
        spans.push(Span::new(0, p.len()).color(ink(&before, "color")));
        words.push(' ');
    }
    words.push_str(code);
    rich(words, spans)
        .single_line()
        .font(font(&c.rest))
        .color(ink(&c.rest, "color"))
}
