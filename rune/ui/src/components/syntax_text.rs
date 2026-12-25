//! SyntaxText: a prompt shown in the prompt syntax's colors, without an editor (help pages, history). It paints the
//! same token classes as SyntaxEditor, nested as the web nests its spans (a LoRA's box around its name), so both read
//! alike; an error's reason shows on hover. Mirrors `web/src/components/syntax-text/SyntaxText.tsx`.

mod tokenize;

use std::ops::Range;
use std::rc::Rc;

use tokenize::{Token as SyntaxToken, tokenize as tokenize_prompt};

use iro_style::{Computed, Node};
use rune::{Color, El, Span, SpanBox, SpanStyle, TextDecoration, TextHelp, text};

use crate::Within;
use crate::paint::{color, font, ink};

/// What a prompt's tokens paint over its text, each part in the look its classes give.
#[derive(Default)]
pub(crate) struct Marks {
    pub spans: Vec<Span>,
    pub styles: Vec<SpanStyle>,
    /// Tinted boxes (a LoRA, a wildcard, an error), outermost first.
    pub boxes: Vec<(Range<usize>, SpanBox)>,
    pub lines: Vec<TextDecoration>,
    pub helps: Vec<TextHelp>,
    /// For a text input, which takes no boxes: each run gets its box's tint, padded at its ends.
    input: bool,
}

/// A box's tint and side padding, for a text input's runs.
type Tint = Option<(Color, f32)>;

impl Marks {
    /// The marks of `text` inside `code`, the element the text sits in (`iro-syntax-text`).
    pub fn of(text: &str, code: &Rc<Computed>) -> Marks {
        Marks::build(text, code, false)
    }

    /// The marks for a text input (the editor's), whose boxes are tints on its runs.
    pub fn of_input(text: &str, code: &Rc<Computed>) -> Marks {
        Marks::build(text, code, true)
    }

    fn build(text: &str, code: &Rc<Computed>, input: bool) -> Marks {
        let tokens: Vec<_> = tokenize_prompt(text).into_iter().filter(|t| t.to > t.from).collect();
        let mut marks = Marks {
            input,
            ..Marks::default()
        };
        marks.walk(code, code, &tokens, 0..text.len(), None);
        marks
    }

    /// `range` with its tokens as nested parts; the tokenizer sorts outer before inner, so the tokens after one that
    /// start inside it are its children (`SyntaxText.tsx`'s `render`).
    fn walk(
        &mut self,
        code: &Rc<Computed>,
        parent: &Rc<Computed>,
        tokens: &[SyntaxToken],
        range: Range<usize>,
        tint: Tint,
    ) {
        let mut at = range.start;
        let mut i = 0;
        while i < tokens.len() {
            let t = &tokens[i];
            let mut end = i + 1;
            while end < tokens.len() && tokens[end].from < t.to {
                end += 1;
            }
            if t.from > at {
                self.run(code, parent, at..t.from, tint);
            }
            let c = parent.child(Node::new(&t.classes()));
            let inner = self.part(&c, t).or(tint);
            self.walk(code, &c, &tokens[i + 1..end], t.from..t.to, inner);
            at = t.to;
            i = end;
        }
        if at < range.end {
            self.run(code, parent, at..range.end, tint);
        }
    }

    /// Text in a token's font and color, where it differs from the code's own.
    fn run(&mut self, code: &Rc<Computed>, c: &Rc<Computed>, r: Range<usize>, tint: Tint) {
        if Rc::ptr_eq(code, c) {
            return;
        }
        let (base, own) = (font(code), font(c));
        let mut span = Span::new(r.start, r.end).color(ink(c, "color"));
        if let Some((fill, pad)) = tint {
            span = span.bg(fill, pad);
        }
        if own.weight != base.weight {
            span = span.weight(own.weight);
        }
        if own.size != base.size {
            span = span.size(own.size);
        }
        self.spans.push(span);
        if own.family != base.family || own.tracking != base.tracking {
            self.styles.push(
                SpanStyle::new(r.start, r.end)
                    .family(own.family)
                    .letter_spacing(own.tracking),
            );
        }
    }

    /// A token's own box: its tint and inset edge, its wavy underline, and its reason on hover. For an input, the
    /// tint its runs take.
    fn part(&mut self, c: &Rc<Computed>, t: &SyntaxToken) -> Tint {
        let r = t.from..t.to;
        let fill = ink(c, "background-color");
        let edge = c
            .get("box-shadow")
            .and_then(|v| iro_style::value::shadows(&v, c.current()))
            .and_then(|s| s.into_iter().find(|s| s.inset));
        let px = |p: &str| c.length(p, 0.0).unwrap_or(0.0);
        let mut tint = None;
        if self.input {
            // shortcut: an input's runs take a tint without its inset edge, and its reasons don't show on hover; draw
            // them once Rune's inputs take span boxes and range tooltips.
            tint = (fill.a > 0.0).then(|| (fill, px("padding-left")));
        } else if fill.a > 0.0 || edge.is_some() {
            let mut b = SpanBox::new()
                .bg(fill)
                .pad_x(px("padding-left"), px("padding-right"))
                .pad_y(px("padding-top"), px("padding-bottom"))
                .corners(
                    ["top-left", "top-right", "bottom-right", "bottom-left"].map(|k| px(&format!("border-{k}-radius"))),
                );
            if let Some(s) = edge {
                b = b.border(color(s.color), s.spread);
            }
            self.boxes.push((r.clone(), b));
        }
        if let Some(line) = c.get("text-decoration").filter(|v| v.contains("underline")) {
            let parts = iro_style::value::split(&line, None);
            let mut d = TextDecoration::underline(r.clone());
            if parts.contains(&"wavy") {
                d = d.wavy();
            }
            if let Some(col) = parts.iter().find_map(|p| iro_style::color::color(p, c.current())) {
                d = d.color(color(col));
            }
            if let Some(t) = c.length("text-decoration-thickness", 0.0) {
                d = d.thickness(t);
            }
            if let Some(o) = c.length("text-underline-offset", 0.0) {
                d = d.offset(o);
            }
            self.lines.push(d);
        }
        if let Some(m) = &t.message {
            self.helps.push(TextHelp::new(r, m.clone()));
        }
        tint
    }
}

/// A prompt in the syntax's colors, read-only: `SyntaxText::new("(golden hour:1.3)").build(look)`.
pub struct SyntaxText {
    text: String,
    style: Vec<(&'static str, String)>,
}

impl SyntaxText {
    pub fn new(text: impl Into<String>) -> SyntaxText {
        SyntaxText {
            text: text.into(),
            style: Vec::new(),
        }
    }

    /// An inline style property, as the web's `style` prop sets one (`font-size`).
    pub fn css(mut self, prop: &'static str, value: impl Into<String>) -> SyntaxText {
        self.style.push((prop, value.into()));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let mut node = Node::new(&["code", "iro-syntax-text"]);
        for (prop, value) in self.style {
            node = node.style(prop, value);
        }
        let c = within.computed().child(node);
        let marks = Marks::of(&self.text, &c);
        // shortcut: the boxes don't nest (Rune keeps a text's boxes apart), so a box inside another (an error inside a
        // wildcard) is left out; keep both once Rune can stack them.
        let mut boxes: Vec<(Range<usize>, SpanBox)> = Vec::new();
        for (r, b) in marks.boxes {
            if boxes.iter().all(|(o, _)| r.start >= o.end || r.end <= o.start) {
                boxes.push((r, b));
            }
        }
        text(self.text)
            .font(font(&c))
            .color(ink(&c, "color"))
            .wrap_anywhere()
            .spans(marks.spans)
            .span_styles(marks.styles)
            .span_boxes(boxes)
            .text_decorations(marks.lines)
            .text_helps(marks.helps)
    }
}
