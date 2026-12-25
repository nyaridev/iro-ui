//! CodeBlock: code to read and copy, in the mono font on a sunken well, with optional line numbers, marked lines and a
//! title bar with the file name and language. It colors nothing itself: an app with a highlighter passes its colored
//! lines, and `code` stays what the copy button copies. Mirrors `web/src/components/code-block/CodeBlock.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Color, El, ScrollSpec, Span, col, el, rich, row, text};

use super::{CopyButton, CopyState};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink, own_focus_ring};

/// The code's lines, whatever the line endings, without the empty one a final newline would leave.
pub fn lines_of(code: &str) -> Vec<&str> {
    let mut lines: Vec<&str> = code.split("\r\n").flat_map(|l| l.split(['\r', '\n'])).collect();
    if lines.len() > 1 && lines.last() == Some(&"") {
        lines.pop();
    }
    lines
}

/// A block of code with a copy button: `CodeBlock::new("app", SOURCE, &state).title("src/App.tsx").line_numbers()`.
pub struct CodeBlock<'a> {
    key: String,
    code: String,
    language: Option<String>,
    title: Option<String>,
    numbers: bool,
    highlight: Vec<usize>,
    colors: Option<&'a [Vec<Span>]>,
    max_height: Option<f32>,
    wrap: bool,
    copy: CopyButton<'a>,
    copied: bool,
}

impl<'a> CodeBlock<'a> {
    /// `state` is its copy button's, kept by the app.
    pub fn new(key: impl Into<String>, code: impl Into<String>, state: &'a CopyState) -> CodeBlock<'a> {
        let (key, code) = (key.into(), code.into());
        let copy = CopyButton::new(format!("{key}-copy"), code.clone(), state).label("Copy code");
        CodeBlock {
            key,
            code,
            language: None,
            title: None,
            numbers: false,
            highlight: Vec::new(),
            colors: None,
            max_height: None,
            wrap: false,
            copy,
            copied: state.copied(),
        }
    }

    /// Shown in the title bar: "tsx", "bash".
    pub fn language(mut self, l: impl Into<String>) -> CodeBlock<'a> {
        self.language = Some(l.into());
        self
    }

    /// A file name or title for the title bar.
    pub fn title(mut self, t: impl Into<String>) -> CodeBlock<'a> {
        self.title = Some(t.into());
        self
    }

    pub fn line_numbers(mut self) -> CodeBlock<'a> {
        self.numbers = true;
        self
    }

    /// Lines to mark, counted from 1.
    pub fn highlight(mut self, lines: impl IntoIterator<Item = usize>) -> CodeBlock<'a> {
        self.highlight = lines.into_iter().collect();
        self
    }

    /// Colors from the app's own highlighter: for each line of `code`, spans over that line's bytes.
    pub fn colors(mut self, lines: &'a [Vec<Span>]) -> CodeBlock<'a> {
        self.colors = Some(lines);
        self
    }

    /// Height in points past which it scrolls.
    pub fn max_height(mut self, h: f32) -> CodeBlock<'a> {
        self.max_height = Some(h);
        self
    }

    /// Wraps long lines instead of scrolling sideways.
    pub fn wrap(mut self) -> CodeBlock<'a> {
        self.wrap = true;
        self
    }

    /// Name and tooltip of the copy button (default "Copy code").
    pub fn copy_label(mut self, l: impl Into<String>) -> CodeBlock<'a> {
        self.copy = self.copy.label(l);
        self
    }

    /// Binds its copy button to its state in the app's.
    pub fn on_copy<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut CopyState + Clone + 'static,
    ) -> CodeBlock<'a> {
        self.copy = self.copy.on_copy(state);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let (key, capped) = (self.key.clone(), self.max_height.is_some());
        let lines = lines_of(&self.code);
        let digits = lines.len().to_string().len();
        let copy = Node::new(&["button", "iro-icon-button", "iro-copy-button"])
            .attr("data-variant", Some("ghost"))
            .attr("data-size", Some("sm"));
        let mut node = Node::new(&["figure", "iro-code-block"])
            .flag("data-numbers", self.numbers)
            .flag("data-wrap", self.wrap)
            .style("--code-digits", digits.to_string());
        // Clean keeps the button in sight while it shows its check (`:has([data-copied])`).
        if self.copied {
            node = node.has(copy.clone().flag("data-copied", true));
        }
        let l = Looks::of(within.computed(), node);
        let head = self.title.is_some() || self.language.is_some();
        let head_node = Node::new(&["figcaption", "iro-code-block-head"]);
        let mut pre_node = Node::new(&["pre", "iro-code-block-pre"]);
        if head {
            pre_node.prev = Some(Box::new(head_node.clone()));
        }
        let pre = l.part(pre_node.clone());

        let mut view = match self.wrap {
            true => col().scroll(ScrollSpec::default()),
            false => col().scroll_xy(),
        };
        view = decorate(view, &pre)
            .key(format!("{}-code", self.key))
            .focusable(true)
            .child(self.body(&pre, &lines));
        view = own_focus_ring(view, &l.rest, pre_node);
        if let Some(h) = self.max_height {
            // `max-height` is the content box's, as the browser's default box sizing has it.
            let pad = pre.rest.length("padding-top", 0.0).unwrap_or(0.0)
                + pre.rest.length("padding-bottom", 0.0).unwrap_or(0.0);
            view = view.max_h(h + pad);
        }
        let mut well = col().w_full().child(view.w_full());

        let mut e = decorate(col(), &l).clip_rounded(l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0));
        if head {
            let h = l.part(head_node);
            // Clean's fade under the name, over the code that scrolls up beneath it (`::after`).
            let after = h.rest.child(h.rest.node().pseudo("after"));
            if after.get("content").is_some() {
                well = well.child(fade(&after, &l.rest, true));
            }
            e = e.child(self.head(&h, copy));
        } else {
            e = e.child(self.bare_copy(&l, copy));
        }
        // shortcut: the cascade doesn't match `[style*="max-height"]`, so clean's fade over the last line is drawn
        // when the block's `::after` moves at all (only clean's does); match it once the selector is taught.
        let after = l.rest.child(l.rest.node().pseudo("after"));
        if capped && after.get("transition").is_some() {
            let base = l.rest.child(Node::new(&["div"]).style("height", "var(--iro-space-4)"));
            well = well.child(fade(&base, &l.rest, false).group_opacity(1.0, 0.0));
        }
        e.child(well).key(key)
    }

    /// The title bar: the name, the language and the copy button.
    fn head(self, h: &Looks, copy: Node) -> El {
        let mut bar = decorate(row(), h);
        let title = Node::new(&["span", "iro-code-block-title"]);
        if let Some(t) = &self.title {
            let c = h.part(title.clone());
            bar = bar.child(decorate(row(), &c).child(words(&c.rest, t).truncate()));
        }
        if let Some(lang) = &self.language {
            let mut node = Node::new(&["span", "iro-code-block-language"]);
            if self.title.is_some() {
                node.prev = Some(Box::new(title));
            }
            let c = h.part(node);
            // `margin-left: auto`: the room before it, unless it grows into that room itself (clean's `flex: 1`).
            if c.rest.is("margin-left", "auto") && c.rest.number("flex-grow").unwrap_or(0.0) <= 0.0 {
                bar = bar.child(el().grow(1.0));
            }
            // shortcut: clean slides the language aside as the button comes in; here it waits beside the button's
            // place, as it sits under the pointer. Slide it once Rune has a hover offset.
            bar = bar.child(decorate(row(), &c).child(words(&c.rest, lang)));
        }
        bar.child(reveal(self.copy.build(&h.rest), h, copy))
    }

    /// Without a title bar, the copy button over the first line's end.
    // shortcut: CopyButton takes no class, so the button lacks `iro-code-block-copy`; its place and clean's fill
    // under it are drawn by the row that holds it. Pass the class once CopyButton takes one.
    fn bare_copy(self, l: &Looks, copy: Node) -> El {
        let mut names = copy.names.clone();
        names.push("iro-code-block-copy");
        let at = l.rest.child(Node { names, ..copy.clone() });
        let (top, right) = (
            at.length("top", 0.0).unwrap_or(0.0),
            at.length("right", 0.0).unwrap_or(0.0),
        );
        let button = reveal(self.copy.build(&l.rest), l, copy);
        let mut under = el().child(button);
        let fill = ink(&at, "background-color");
        if fill.a > 0.0 {
            under = under
                .fill(fill)
                .radius(at.length("border-top-left-radius", 0.0).unwrap_or(0.0));
        }
        row()
            .absolute(0.0, top)
            .w_frac(1.0)
            .justify_end()
            .pr(right)
            .child(under)
    }

    /// The lines, each a row that marked lines fill from edge to edge.
    fn body(&self, pre: &Looks, lines: &[&str]) -> El {
        let code = pre.part(Node::new(&["code"]));
        let marked = |i: usize| self.highlight.contains(&(i + 1));
        let mut column = decorate(col(), &code);
        for (i, line) in lines.iter().enumerate() {
            let node = Node::new(&["span", "iro-code-block-line"])
                .attr("data-line", Some((i + 1).to_string()))
                .flag("data-marked", marked(i));
            let c = code.part(node);
            let mut r = decorate(row(), &c).items_start();
            // Clean joins neighbouring marked lines into one shape (`:has(+ [data-marked])`, `[data-marked] + …`).
            if marked(i) {
                let radius = c.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
                let (top, bottom) = (
                    if i > 0 && marked(i - 1) { 0.0 } else { radius },
                    if marked(i + 1) { 0.0 } else { radius },
                );
                r = r.corners([top, top, bottom, bottom]);
            }
            let before = c.rest.child(c.rest.node().pseudo("before"));
            if before.get("content").is_some() {
                r = r.child(number(&before, i + 1, lines.len()));
            }
            // An empty line keeps its height.
            let words = if line.is_empty() { "\u{200b}" } else { line };
            let spans = self.colors.and_then(|c| c.get(i)).cloned().unwrap_or_default();
            let t = rich(words.to_string(), spans)
                .font(font(&c.rest))
                .color(ink(&c.rest, "color"));
            r = r.child(match self.wrap {
                true => t.wrap_anywhere().grow(1.0).min_w(0.0),
                false => t.single_line(),
            });
            column = column.child(r);
        }
        column
    }
}

/// A line's number (`::before`, `content: attr(data-line)`), right-aligned in room for the largest.
fn number(before: &Rc<Computed>, n: usize, count: usize) -> El {
    let f = font(before);
    // `calc(var(--code-digits) * 1ch)`; a mono digit is about 0.6 em wide where the cascade can't say.
    let digits = count.to_string().len() as f32;
    let width = before.length("width", 0.0).unwrap_or(digits * 0.6 * f.size);
    row()
        .w(width)
        .mr(before.length("margin-right", 0.0).unwrap_or(0.0))
        .justify_end()
        .child(text(n.to_string()).font(f).color(ink(before, "color")))
        .a11y_hidden()
}

/// Shows the copy button only under the pointer where the style hides it at rest (clean, with a fine pointer).
fn reveal(button: El, parent: &Looks, copy: Node) -> El {
    let rest = parent.rest.child(copy.clone()).number("opacity").unwrap_or(1.0);
    let hover = parent.hover.child(copy).number("opacity").unwrap_or(1.0);
    if rest < hover {
        button.opacity(1.0).group_opacity(rest, hover)
    } else {
        button
    }
}

/// A fade of the well's fill: from it at the top when `down`, into it at the bottom otherwise. `c` gives its height.
fn fade(c: &Computed, block: &Computed, down: bool) -> El {
    let fill = ink(block, "background-color");
    let clear = Color { a: 0.0, ..fill };
    let h = c.length("height", 0.0).unwrap_or(0.0);
    let (from, to) = if down { (fill, clear) } else { (clear, fill) };
    let band = el()
        .w_frac(1.0)
        .h(h)
        .linear_gradient(180f32.to_radians(), [(0.0, from), (1.0, to)])
        .inert()
        .a11y_hidden();
    let place = col().absolute(0.0, 0.0).w_frac(1.0).h_frac(1.0).inert().child(band);
    if down { place } else { place.justify_end() }
}

fn words(c: &Computed, s: &str) -> El {
    let t = text(s.to_string()).font(font(c)).color(ink(c, "color"));
    if c.is("text-transform", "uppercase") {
        t.text_case(rune::TextCase::Uppercase)
    } else {
        t
    }
}

#[cfg(test)]
mod tests {
    use super::lines_of;

    #[test]
    fn splits_on_every_line_ending_dropping_the_final_empty_line() {
        assert_eq!(lines_of("a\r\nb\rc\n"), ["a", "b", "c"]);
        assert_eq!(lines_of("a\n\nb"), ["a", "", "b"]);
        assert_eq!(lines_of(""), [""]);
    }
}
