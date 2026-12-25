//! Prose: long-form text an app renders from Markdown or a CMS (headings, paragraphs, lists, links, quotes, code,
//! tables), set so it reads well in every style. Mirrors `web/src/components/prose/Prose.tsx`. The web styles the
//! HTML put inside it; here the app hands it the blocks, and runs of text as [`Words`].
//!
//! shortcut: `prose.css` picks its elements by `:not([class*="iro-"])`, which the cascade can't read yet
//! (`untranslated.md`), so its rules are laid in here as each element's inline style (`BASE`), out of the way of a
//! style's own rules (see [`Flow`]); teach the cascade `[attr*=]` and read them from the sheet.

use std::ops::Range;
use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{DecorationLine, El, InlineBox, Link, LinkPaint, Span, SpanBox, TextDecoration, col, el, rich, row, text};

use super::Citation;
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// `Md` (default) for articles and docs, `Sm` for chat replies and side panels.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ProseSize {
    Sm,
    #[default]
    Md,
}

enum Mark {
    Strong,
    Em,
    Code,
    Link(String),
}

/// A run of text with its marks (`strong`, `em`, `code`, links) and Citation markers:
/// `Words::new().plain("Pick a ").strong("style").plain(" for the whole app.")`.
#[derive(Default)]
pub struct Words<'a> {
    text: String,
    marks: Vec<(Range<usize>, Mark)>,
    citations: Vec<(usize, Citation<'a>)>,
    /// Something drawn after the last word: a streaming Message's caret.
    pub(crate) trailing: Option<(El, InlineBox)>,
}

impl<'a> Words<'a> {
    pub fn new() -> Words<'a> {
        Words::default()
    }

    fn push(mut self, s: &str, mark: Option<Mark>) -> Words<'a> {
        let start = self.text.len();
        self.text.push_str(s);
        if let Some(m) = mark {
            self.marks.push((start..self.text.len(), m));
        }
        self
    }

    /// Plain text.
    pub fn plain(self, s: &str) -> Words<'a> {
        self.push(s, None)
    }

    pub fn strong(self, s: &str) -> Words<'a> {
        self.push(s, Some(Mark::Strong))
    }

    pub fn em(self, s: &str) -> Words<'a> {
        self.push(s, Some(Mark::Em))
    }

    /// Inline code.
    pub fn code(self, s: &str) -> Words<'a> {
        self.push(s, Some(Mark::Code))
    }

    /// A link to `href`.
    pub fn link(self, s: &str, href: impl Into<String>) -> Words<'a> {
        self.push(s, Some(Mark::Link(href.into())))
    }

    /// A Citation marker here, in the line.
    pub fn citation(mut self, c: Citation<'a>) -> Words<'a> {
        self.citations.push((self.text.len(), c));
        self
    }

    /// The text alone, in the font and color of what it's in (a `<p>` outside a Prose). `layer` takes the
    /// citations' cards.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let c = within.computed().clone();
        self.paint(
            &Flow {
                at: c.clone(),
                classed: c,
            },
            layer,
        )
    }

    fn paint(self, f: &Flow, layer: &mut Vec<El>) -> El {
        let c = &f.at;
        let mut spans = Vec::new();
        let mut lines = Vec::new();
        let mut boxes = Vec::new();
        let mut links = Vec::new();
        for (r, mark) in &self.marks {
            let span = Span::new(r.start, r.end);
            match mark {
                Mark::Strong => {
                    let s = f.child(Node::new(&["strong"]), STRONG).at;
                    spans.push(Span {
                        weight: Some(font(&s).weight),
                        color: Some(ink(&s, "color")),
                        ..span
                    });
                }
                Mark::Em => spans.push(Span { italic: true, ..span }),
                Mark::Code => {
                    let s = code(f).at;
                    spans.push(Span {
                        size: Some(s.font_size()),
                        color: Some(ink(&s, "color")),
                        ..span
                    });
                    boxes.push((r.clone(), font(&s).family, span_box(&s)));
                }
                Mark::Link(href) => {
                    let a = f.child(Node::new(&["a"]), LINK).at;
                    let hover = f.at.child(a.node().clone().state(iro_style::Ps::Hover, true));
                    spans.push(Span {
                        color: Some(ink(&a, "color")),
                        ..span
                    });
                    let mut line = TextDecoration::new(r.clone(), DecorationLine::Underline)
                        .color(ink(&a, "text-decoration-color"))
                        .offset(a.length("text-underline-offset", 0.0).unwrap_or(0.0));
                    if let Some(t) = a.length("text-decoration-thickness", 0.0) {
                        line = line.thickness(t);
                    }
                    lines.push(line);
                    let paint = LinkPaint::new().underline(ink(&hover, "text-decoration-color"));
                    links.push(Link::new(r.clone(), href.clone()).href(href.clone()).hover(paint));
                }
            }
        }
        let len = self.text.len();
        let mut e = rich(self.text, spans)
            .font(font(c))
            .color(ink(c, "color"))
            .text_decorations(lines);
        for (r, family, b) in boxes {
            e = e.span_family(r.clone(), family).span_box(r, b);
        }
        for l in links {
            e = e.link(l);
        }
        for (at, cite) in self.citations {
            let (child, slot) = cite.inline(c, layer);
            e = e.inline(at, slot, child);
        }
        if let Some((child, slot)) = self.trailing {
            e = e.inline(len, slot, child);
        }
        e
    }
}

impl<'a> From<&str> for Words<'a> {
    fn from(s: &str) -> Words<'a> {
        Words::new().plain(s)
    }
}

/// A list item: its words, and a list inside it.
pub struct Item<'a> {
    words: Words<'a>,
    nested: Option<Block<'a>>,
}

impl<'a> Item<'a> {
    pub fn new(words: impl Into<Words<'a>>) -> Item<'a> {
        Item {
            words: words.into(),
            nested: None,
        }
    }

    /// A list under the item's words.
    pub fn nested(mut self, list: Block<'a>) -> Item<'a> {
        self.nested = Some(list);
        self
    }
}

/// One block of the text, as the rendered HTML's elements.
pub enum Block<'a> {
    /// `h1` to `h4`.
    Heading(u8, Words<'a>),
    Paragraph(Words<'a>),
    /// A bulleted list (`ul`).
    List(Vec<Item<'a>>),
    /// A numbered list (`ol`).
    Numbered(Vec<Item<'a>>),
    Quote(Words<'a>),
    /// A `pre` of code.
    Code(String),
    /// A table's head row and body rows.
    Table(Vec<String>, Vec<Vec<String>>),
    /// An `hr`.
    Rule,
    /// One of iro-ui's components (a code block, sources): it keeps its own look and gets the gap under it.
    Part(El),
}

/// Styles the text it's given: `Prose::new(blocks).size(ProseSize::Sm).build(&look, layer)`.
pub struct Prose<'a> {
    blocks: Vec<Block<'a>>,
    size: ProseSize,
    trailing: Option<(El, InlineBox)>,
}

impl<'a> Prose<'a> {
    pub fn new(blocks: Vec<Block<'a>>) -> Prose<'a> {
        Prose {
            blocks,
            size: ProseSize::Md,
            trailing: None,
        }
    }

    pub fn size(mut self, s: ProseSize) -> Prose<'a> {
        self.size = s;
        self
    }

    /// Something drawn after the last block's last word: a streaming Message's caret.
    pub(crate) fn trailing(mut self, child: El, slot: InlineBox) -> Prose<'a> {
        self.trailing = Some((child, slot));
        self
    }

    /// Its element, for what's styled inside it (a streaming Message's caret).
    pub(crate) fn node(&self) -> Node {
        let size = match self.size {
            ProseSize::Sm => "sm",
            ProseSize::Md => "md",
        };
        Node::new(&["div", "iro-prose"]).attr("data-size", Some(size))
    }

    /// `layer` takes the citations' cards.
    pub fn build(mut self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let l = Looks::of(within.computed(), self.node());
        let root = Flow {
            at: l.rest.clone(),
            classed: l.rest.clone(),
        };
        if let Some(t) = self.trailing.take() {
            match self.blocks.last_mut() {
                Some(Block::Heading(_, w) | Block::Paragraph(w) | Block::Quote(w)) => w.trailing = Some(t),
                // shortcut: after a list, table or code the caret sits on a line of its own at the start, where the
                // web's `::after` would follow the block's box; fine for streaming text, which ends in a paragraph.
                _ => self.blocks.push(Block::Part(t.0.w(t.1.width()).h(t.1.height()))),
            }
        }
        let n = self.blocks.len();
        let mut out = decorate(col(), &l).items_stretch();
        let (mut below, mut foot): (f32, f32) = (0.0, 0.0);
        for (i, b) in self.blocks.into_iter().enumerate() {
            let laid = block(b, &root, i, n, self.size, layer);
            // Margins between blocks collapse, as on the web: the larger of the two. The first and the last block
            // keep none at the prose's edges (`.iro-prose > :first-child`).
            let gap = if i == 0 { 0.0 } else { below.max(laid.top) };
            (below, foot) = (laid.bottom, laid.foot);
            out = out.child(laid.el.mt(gap).mb(0.0));
        }
        // A last list's last item keeps its margin below, inside whatever holds the prose (a message's words).
        out.pb(foot)
    }
}

// ── The base rules ────────────────────────

type Base = &'static [(&'static str, &'static str)];

const BLOCK: Base = &[("margin-top", "0"), ("margin-bottom", "var(--prose-gap)")];
const HEADING: Base = &[
    ("margin-top", "calc(var(--prose-gap) * 1.75)"),
    ("margin-bottom", "calc(var(--prose-gap) * 0.5)"),
    ("color", "var(--iro-fg)"),
    ("font-family", "var(--iro-font-display)"),
    ("font-weight", "700"),
    ("line-height", "var(--iro-leading-tight)"),
];
const STRONG: Base = &[("color", "var(--iro-fg)"), ("font-weight", "600")];
const LINK: Base = &[
    ("color", "var(--iro-accent-ink)"),
    (
        "text-decoration-color",
        "color-mix(in oklab, var(--iro-accent-ink) 40%, transparent)",
    ),
    ("text-underline-offset", "3px"),
];
const LIST: Base = &[
    ("margin-top", "0"),
    ("margin-bottom", "var(--prose-gap)"),
    ("padding-left", "1.5em"),
];
const NESTED_LIST: Base = &[
    ("margin-top", "0.3em"),
    ("margin-bottom", "0.3em"),
    ("padding-left", "1.5em"),
];
const ITEM: Base = &[("margin-top", "0.3em"), ("margin-bottom", "0.3em")];
const QUOTE: Base = &[
    ("margin-top", "0"),
    ("margin-bottom", "var(--prose-gap)"),
    ("padding-top", "0.1em"),
    ("padding-bottom", "0.1em"),
    ("padding-left", "1em"),
    ("color", "var(--iro-fg-3)"),
    ("border-left-width", "3px"),
    ("border-left-style", "solid"),
    ("border-left-color", "var(--iro-line-strong)"),
];
const CODE: Base = &[
    ("padding-top", "0.1em"),
    ("padding-right", "0.35em"),
    ("padding-bottom", "0.1em"),
    ("padding-left", "0.35em"),
    ("color", "var(--iro-fg)"),
    ("font-family", "var(--iro-font-mono)"),
    ("font-size", "0.875em"),
    ("background-color", "var(--iro-field)"),
    ("border-top-width", "1px"),
    ("border-top-style", "solid"),
    ("border-top-color", "var(--iro-line)"),
    ("border-top-left-radius", "var(--iro-radius-xs)"),
];
const PRE: Base = &[
    ("margin-top", "0"),
    ("margin-bottom", "var(--prose-gap)"),
    ("padding-top", "var(--iro-space-3)"),
    ("padding-right", "var(--iro-space-4)"),
    ("padding-bottom", "var(--iro-space-3)"),
    ("padding-left", "var(--iro-space-4)"),
    ("font-size", "var(--iro-text-xs)"),
    ("line-height", "1.65"),
    ("background-color", "var(--iro-sunken)"),
    ("border-top-width", "1px"),
    ("border-right-width", "1px"),
    ("border-bottom-width", "1px"),
    ("border-left-width", "1px"),
    ("border-top-style", "solid"),
    ("border-right-style", "solid"),
    ("border-bottom-style", "solid"),
    ("border-left-style", "solid"),
    ("border-top-color", "var(--iro-line)"),
    ("border-right-color", "var(--iro-line)"),
    ("border-bottom-color", "var(--iro-line)"),
    ("border-left-color", "var(--iro-line)"),
    ("border-top-left-radius", "var(--iro-radius-md)"),
    ("border-top-right-radius", "var(--iro-radius-md)"),
    ("border-bottom-right-radius", "var(--iro-radius-md)"),
    ("border-bottom-left-radius", "var(--iro-radius-md)"),
];
/// `pre code`: the code's font and ink, without the inline box.
const PRE_CODE: Base = &[("color", "var(--iro-fg)"), ("font-family", "var(--iro-font-mono)")];
const TABLE: Base = &[
    ("margin-top", "0"),
    ("margin-bottom", "var(--prose-gap)"),
    ("width", "100%"),
    ("font-size", "var(--iro-text-sm)"),
];
const CELL: Base = &[
    ("padding-top", "var(--iro-space-2)"),
    ("padding-right", "var(--iro-space-3)"),
    ("padding-bottom", "var(--iro-space-2)"),
    ("padding-left", "var(--iro-space-3)"),
    ("border-bottom-width", "1px"),
    ("border-bottom-style", "solid"),
    ("border-bottom-color", "var(--iro-line)"),
];
const HEAD_CELL: Base = &[
    ("padding-top", "var(--iro-space-2)"),
    ("padding-right", "var(--iro-space-3)"),
    ("padding-bottom", "var(--iro-space-2)"),
    ("padding-left", "var(--iro-space-3)"),
    ("border-bottom-width", "1px"),
    ("border-bottom-style", "solid"),
    ("border-bottom-color", "var(--iro-line-strong)"),
    ("color", "var(--iro-fg)"),
    ("font-weight", "600"),
];
const RULE: Base = &[
    ("height", "1px"),
    ("margin-top", "calc(var(--prose-gap) * 2)"),
    ("margin-bottom", "calc(var(--prose-gap) * 2)"),
    ("background-color", "var(--iro-line)"),
];

/// A heading's size: `h1` to `h4`, in each size of the prose.
fn heading_size(level: u8, size: ProseSize) -> (&'static str, &'static str) {
    let token = match (size, level) {
        (ProseSize::Md, 1) => "var(--iro-text-3xl)",
        (ProseSize::Md, 2) => "var(--iro-text-2xl)",
        (ProseSize::Md, 3) => "var(--iro-text-xl)",
        (ProseSize::Md, _) => "var(--iro-text-lg)",
        (ProseSize::Sm, 1) => "var(--iro-text-xl)",
        (ProseSize::Sm, 2) => "var(--iro-text-lg)",
        (ProseSize::Sm, _) => "var(--iro-text-base)",
    };
    ("font-size", token)
}

/// An element of the text, and the same element as if it and everything up to the prose had a class. A style's own
/// rules take only elements without one (`:not([class])`), so where the two differ, the style set the property, and
/// the base rule laid in as inline style stays out of its way; elsewhere the base rule holds, as `:where()` makes it
/// weigh less than a style's rule on the web.
#[derive(Clone)]
struct Flow {
    at: Rc<Computed>,
    classed: Rc<Computed>,
}

impl Flow {
    fn child(&self, node: Node, base: &[(&'static str, &'static str)]) -> Flow {
        let tagged = node.clone().attr("class", Some(""));
        let plain = self.at.child(node.clone());
        let probe = self.classed.child(tagged.clone());
        let (mut at, mut classed) = (node, tagged);
        for &(p, v) in base {
            if plain.get(p) == probe.get(p) {
                at = at.style(p, v);
                classed = classed.style(p, v);
            }
        }
        Flow {
            at: self.at.child(at),
            classed: self.classed.child(classed),
        }
    }

    fn looks(&self) -> Looks {
        Looks::of(
            self.at.parent().expect("a prose element has a parent"),
            self.at.node().clone(),
        )
    }

    fn px(&self, prop: &str) -> f32 {
        self.at.length(prop, 0.0).unwrap_or(0.0)
    }
}

/// Inline code. shortcut: clean's own `code:not([class], pre > code)` holds a `:not()` the cascade can't read, so
/// its values are laid in here while the style defines `--clean-picked`; drop it once the cascade reads it.
fn code(f: &Flow) -> Flow {
    let c = f.child(Node::new(&["code"]), CODE);
    if c.at.get("--clean-picked").is_none() {
        return c;
    }
    let mut node = c.at.node().clone();
    for (p, v) in [
        ("padding-top", "0.15em"),
        ("padding-right", "0.4em"),
        ("padding-bottom", "0.15em"),
        ("padding-left", "0.4em"),
        ("background-color", "var(--clean-picked)"),
        ("border-top-width", "0"),
    ] {
        node = node.style(p, v);
    }
    Flow {
        at: f.at.child(node),
        classed: c.classed,
    }
}

/// Inline code's box: its fill, padding, edge and corners.
fn span_box(c: &Computed) -> SpanBox {
    let px = |p: &str| c.length(p, 0.0).unwrap_or(0.0);
    let mut b = SpanBox::new()
        .bg(ink(c, "background-color"))
        .pad_x(px("padding-left"), px("padding-right"))
        .pad_y(px("padding-top"), px("padding-bottom"))
        .radius(px("border-top-left-radius"));
    let edge = px("border-top-width");
    if edge > 0.0 && !c.is("border-top-style", "none") {
        b = b.border(ink(c, "border-top-color"), edge);
    }
    b
}

/// A block laid out, with the margins it brings above and below for the next to collapse with.
struct Laid {
    el: El,
    top: f32,
    bottom: f32,
    /// The margin under its last line of its own, which comes out through its foot when nothing below takes it:
    /// a list's last item's.
    foot: f32,
}

fn block(b: Block, root: &Flow, i: usize, n: usize, size: ProseSize, layer: &mut Vec<El>) -> Laid {
    let placed = |tag: &'static str| Node::new(&[tag]).nth(i, n);
    let laid = |f: &Flow, el: El| Laid {
        el,
        top: f.px("margin-top"),
        bottom: f.px("margin-bottom"),
        foot: 0.0,
    };
    match b {
        Block::Heading(level, words) => {
            let tag = ["h1", "h2", "h3", "h4"][usize::from(level.clamp(1, 4) - 1)];
            let mut base = HEADING.to_vec();
            base.push(heading_size(level, size));
            let f = root.child(placed(tag), &base);
            let e = words.paint(&f, layer).wrap();
            laid(&f, e.role("heading").level(u32::from(level)))
        }
        Block::Paragraph(words) => {
            let f = root.child(placed("p"), BLOCK);
            let e = words.paint(&f, layer).wrap();
            laid(&f, e)
        }
        Block::Quote(words) => {
            let f = root.child(placed("blockquote"), QUOTE);
            let e = decorate(col(), &f.looks()).child(words.paint(&f, layer).wrap());
            laid(&f, e)
        }
        Block::List(items) => list(root.child(placed("ul"), LIST), false, items, 0, layer),
        Block::Numbered(items) => list(root.child(placed("ol"), LIST), true, items, 0, layer),
        Block::Code(source) => {
            let f = root.child(placed("pre"), PRE);
            let c = f.child(Node::new(&["code"]), PRE_CODE).at;
            let e = decorate(col(), &f.looks())
                .clip_rounded(f.px("border-top-left-radius"))
                .child(text(source).font(font(&c)).color(ink(&c, "color")));
            laid(&f, e)
        }
        Block::Table(head, rows) => laid_table(root.child(placed("table"), TABLE), head, rows),
        Block::Rule => {
            let f = root.child(placed("hr"), RULE);
            laid(&f, decorate(el(), &f.looks()))
        }
        Block::Part(e) => Laid {
            el: e,
            top: 0.0,
            bottom: root.at.length("--prose-gap", 0.0).unwrap_or(0.0),
            foot: 0.0,
        },
    }
}

/// A list and its items: each marker hangs in the list's left padding, as an outside `::marker` does.
fn list(f: Flow, ordered: bool, items: Vec<Item>, depth: usize, layer: &mut Vec<El>) -> Laid {
    let pad = f.px("padding-left");
    let n = items.len();
    let mut out = col().items_stretch();
    let (mut top, mut bottom) = (f.px("margin-top"), f.px("margin-bottom"));
    let mut foot = 0.0;
    for (i, item) in items.into_iter().enumerate() {
        let li = f.child(Node::new(&["li"]).nth(i, n), ITEM);
        let (above, below) = (li.px("margin-top"), li.px("margin-bottom"));
        if i == 0 {
            top = top.max(above);
        }
        // shortcut: the browser's own disc, circle and number, in the item's font (`::marker` isn't in the cascade).
        let sign = match (ordered, depth) {
            (true, _) => format!("{}.", i + 1),
            (false, 0) => "•".to_string(),
            (false, _) => "◦".to_string(),
        };
        let style = font(&li.at);
        let space = rune::text::measure("a a", &[], style, None).0 - rune::text::measure("aa", &[], style, None).0;
        let marker = row().w(pad).justify_end().child(
            text(sign)
                .font(style)
                .color(ink(&li.at, "--iro-fg-4"))
                .mr(space)
                .a11y_hidden(),
        );
        let mut body = col()
            .grow(1.0)
            .shrink()
            .items_stretch()
            .child(item.words.paint(&li, layer).wrap());
        let mut last = below;
        if let Some(nested) = item.nested {
            let (tag, ordered) = match nested {
                Block::Numbered(_) => ("ol", true),
                _ => ("ul", false),
            };
            let items = match nested {
                Block::List(items) | Block::Numbered(items) => items,
                _ => Vec::new(),
            };
            let inner = list(
                li.child(Node::new(&[tag]), NESTED_LIST),
                ordered,
                items,
                depth + 1,
                layer,
            );
            last = last.max(inner.bottom);
            body = body.child(inner.el.mt(inner.top).mb(0.0));
        }
        let gap = if i == 0 { 0.0 } else { bottom.max(above) };
        out = out.child(row().items_start().mt(gap).child(marker).child(body).role("listitem"));
        bottom = last;
        foot = last;
        if i + 1 == n {
            bottom = bottom.max(f.px("margin-bottom"));
        }
    }
    Laid {
        el: out.role("list"),
        top,
        bottom,
        foot,
    }
}

/// A table: its columns share the width as the browser's auto layout does, each as its widest cell.
fn laid_table(f: Flow, head: Vec<String>, rows: Vec<Vec<String>>) -> Laid {
    let columns = head.len().max(rows.iter().map(Vec::len).max().unwrap_or(0));
    let thead = f.child(Node::new(&["thead"]), &[]);
    let tbody = f.child(Node::new(&["tbody"]), &[]);
    let mut lines: Vec<Vec<(Flow, String)>> = Vec::new();
    let tr = thead.child(Node::new(&["tr"]).nth(0, 1), &[]);
    lines.push(
        head.into_iter()
            .enumerate()
            .map(|(i, s)| (tr.child(Node::new(&["th"]).nth(i, columns), HEAD_CELL), s))
            .collect(),
    );
    let n = rows.len();
    for (r, cells) in rows.into_iter().enumerate() {
        let tr = tbody.child(Node::new(&["tr"]).nth(r, n), &[]);
        lines.push(
            cells
                .into_iter()
                .enumerate()
                .map(|(i, s)| (tr.child(Node::new(&["td"]).nth(i, columns), CELL), s))
                .collect(),
        );
    }
    // Each column's widest cell, padding included.
    let mut widths = vec![0.0f32; columns];
    for line in &lines {
        for (i, (c, s)) in line.iter().enumerate() {
            let w = rune::text::measure(s, &[], font(&c.at), None).0 + c.px("padding-left") + c.px("padding-right");
            widths[i] = widths[i].max(w);
        }
    }
    let mut out = decorate(col(), &f.looks()).items_stretch().role("table");
    for line in lines {
        let mut tr = row().role("row");
        for (i, (c, s)) in line.into_iter().enumerate() {
            let words = text(s)
                .font(font(&c.at))
                .color(ink(&c.at, "color"))
                .wrap()
                .ml(c.px("padding-left"))
                .mr(c.px("padding-right"));
            // A grown cell starts from nothing, so its side padding moves onto its words: the width is then shared
            // out as each column's widest cell, as the browser's auto layout does when the table has room to spare.
            let cell = decorate(row(), &c.looks()).pl(0.0).pr(0.0).grow(widths[i]);
            tr = tr.child(cell.child(words));
        }
        out = out.child(tr);
    }
    Laid {
        el: out,
        top: f.px("margin-top"),
        bottom: f.px("margin-bottom"),
        foot: 0.0,
    }
}

#[cfg(test)]
mod tests {
    use iro_style::{Look, Node, Settings, Style};

    use super::{Flow, HEADING, ProseSize, heading_size};

    fn h2(style: Style) -> (f32, f32) {
        let look = Look::new(style, Settings::default());
        let prose = look
            .root()
            .child(Node::new(&["div", "iro-prose"]).attr("data-size", Some("md")));
        let root = Flow {
            at: prose.clone(),
            classed: prose,
        };
        let mut base = HEADING.to_vec();
        base.push(heading_size(2, ProseSize::Md));
        let h = root.child(Node::new(&["h2"]), &base).at;
        (
            h.number("font-weight").unwrap_or(0.0),
            h.length("margin-bottom", 0.0).unwrap_or(0.0),
        )
    }

    #[test]
    fn a_styles_own_rule_wins_over_the_base_rule() {
        // Clean sets its headings' weight; cobalt keeps the base rule's. The base margin holds in both, in the
        // heading's own `em`.
        assert_eq!(h2(Style::Clean).0, 600.0);
        assert_eq!(h2(Style::Cobalt).0, 700.0);
        assert_eq!(h2(Style::Clean).1, 10.0);
        assert_eq!(h2(Style::Cobalt).1, 13.0);
    }
}
