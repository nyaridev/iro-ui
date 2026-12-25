//! Terminal: a command's output in a sunken mono well: commands after a prompt, errors in red, successes in green,
//! notes muted. It follows the newest line while output streams, unless the reader has scrolled up, and copies it
//! all. It shows text; it doesn't run anything or read color codes. Mirrors
//! `web/src/components/terminal/Terminal.tsx`.
//!
//! shortcut: the body doesn't print in from the top as it opens (Rune has no clip-path wipe); it shows at once.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Beat, Easing, Effect, El, LoopSpec, ScrollSpec, Sequence, Transition, col, el, row, text};

use super::{CopyButton, CopyState};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink, own_focus_ring};

/// What a line is, for its color; a plain line leaves it out.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum LineKind {
    Command,
    Error,
    Success,
    Muted,
}

impl LineKind {
    fn name(self) -> &'static str {
        match self {
            LineKind::Command => "command",
            LineKind::Error => "error",
            LineKind::Success => "success",
            LineKind::Muted => "muted",
        }
    }
}

/// One line of output: `TerminalLine::from("✓ built")` or `TerminalLine::new(LineKind::Command, "pnpm build")`.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct TerminalLine {
    pub text: String,
    pub kind: Option<LineKind>,
}

impl TerminalLine {
    pub fn new(kind: LineKind, text: impl Into<String>) -> TerminalLine {
        TerminalLine {
            text: text.into(),
            kind: Some(kind),
        }
    }
}

impl From<&str> for TerminalLine {
    fn from(text: &str) -> TerminalLine {
        TerminalLine {
            text: text.into(),
            kind: None,
        }
    }
}

type Wire<'a> = Box<dyn FnOnce(CopyButton<'a>) -> CopyButton<'a> + 'a>;

/// A scrolling block of command output: `Terminal::new("build", &lines, &copy).title("build").build(look)`.
pub struct Terminal<'a> {
    key: String,
    lines: &'a [TerminalLine],
    title: String,
    max_height: f32,
    running: bool,
    copy: &'a CopyState,
    wire: Option<Wire<'a>>,
}

impl<'a> Terminal<'a> {
    /// `key` names its parts; `copy` is its copy button's state.
    pub fn new(key: impl Into<String>, lines: &'a [TerminalLine], copy: &'a CopyState) -> Terminal<'a> {
        Terminal {
            key: key.into(),
            lines,
            title: "Terminal".into(),
            max_height: 320.0,
            running: false,
            copy,
            wire: None,
        }
    }

    /// In the title bar: "build", a shell name.
    pub fn title(mut self, t: impl Into<String>) -> Terminal<'a> {
        self.title = t.into();
        self
    }

    /// Height in points past which it scrolls (default 320).
    pub fn max_height(mut self, h: f32) -> Terminal<'a> {
        self.max_height = h;
        self
    }

    /// Shows a blinking cursor after the last line.
    pub fn running(mut self, on: bool) -> Terminal<'a> {
        self.running = on;
        self
    }

    /// Binds the copy button to its state in the app's.
    pub fn on_copy<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut CopyState + Clone + 'static,
    ) -> Terminal<'a> {
        self.wire = Some(Box::new(move |b| b.on_copy(state)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let copied = self.copy.copied();
        let copy_node = Node::new(&["button", "iro-icon-button", "iro-copy-button"]).flag("data-copied", copied);
        let body_node = Node::new(&["pre", "iro-terminal-body"])
            .flag("data-running", self.running)
            .style("--terminal-max", format!("{}px", self.max_height));
        let mut node = Node::new(&["figure", "iro-terminal"]).has(body_node.clone());
        if copied {
            node = node.has(copy_node.clone());
        }
        let l = Looks::of(within.computed(), node);

        let h = l.part(Node::new(&["figcaption", "iro-terminal-head"]));
        let all: Vec<&str> = self.lines.iter().map(|line| line.text.as_str()).collect();
        let mut copy = CopyButton::new(format!("{}-copy", self.key), all.join("\n"), self.copy).label("Copy output");
        if let Some(w) = self.wire {
            copy = w(copy);
        }
        let mut copy = copy.build(&h.rest);
        // Clean's copy button waits for the pointer, as a code block's.
        let cl = h.part(copy_node);
        let (rest, shown) = (
            cl.rest.number("opacity").unwrap_or(1.0),
            cl.hover.number("opacity").unwrap_or(1.0),
        );
        if rest < shown {
            copy = copy.opacity(1.0).group_opacity(rest, shown);
        }
        let title = h.part(Node::new(&["span", "iro-terminal-title"]));
        let head = decorate(row(), &h)
            .child(dots(&h, self.running))
            .child(words(&title.rest, &self.title).truncate().grow(1.0).min_w(0.0))
            .child(copy);

        let b = l.part(body_node.clone());
        let n = self.lines.len();
        let mut lines = col().items_stretch();
        for (i, line) in self.lines.iter().enumerate() {
            let last = i + 1 == n;
            let ln = Node::new(&["span", "iro-terminal-line"])
                .attr("data-kind", line.kind.map(LineKind::name))
                .nth(i, n);
            let lc = b.rest.child(ln.clone());
            let mut e = row().items_end();
            if line.kind == Some(LineKind::Command) {
                let prompt = lc.child(ln.pseudo("before"));
                e = e.child(words(&prompt, "$").mr(ch(&prompt, "margin-right")).a11y_hidden());
            }
            // An empty line keeps its height.
            let t = if line.text.is_empty() { "\u{200b}" } else { &line.text };
            e = e.child(words(&lc, t).wrap_anywhere().min_w(0.0));
            if last && self.running {
                e = e.child(cursor(&lc.child(ln.pseudo("after"))));
            }
            if last {
                e = e.transition(arrival(&lc));
            }
            lines = lines.child(e.key(format!("{}-line-{i}", self.key)));
        }
        let mut body = decorate(col(), &b)
            .scroll(ScrollSpec::stick_bottom())
            .max_h(self.max_height)
            .focusable(true)
            .label(self.title.clone())
            .key(format!("{}-body", self.key))
            .child(lines);
        body = own_focus_ring(body, &l.rest, body_node);
        // shortcut: clean's fade under the head is Rune's edge fade, which also fades the bottom edge while there's
        // more below; draw the top fade alone once Rune fades one edge of a viewport.
        let fade = h
            .rest
            .child(Node::new(&["figcaption", "iro-terminal-head"]).pseudo("after"));
        if fade.get("content").is_some() && fade.length("height", 0.0).unwrap_or(0.0) > 0.0 {
            body = body.scroll_edge_fade(fade.length("height", 0.0).unwrap_or(0.0));
        }
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = l.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        decorate(col(), &l)
            .items_stretch()
            .clip_rounded((radius - border).max(0.0))
            .role("figure")
            .label(self.title)
            .key(self.key)
            .child(head)
            .child(body)
    }
}

/// The three window dots, as one dot and its two shadows; clean's one ring, filled and spreading while it runs.
fn dots(head: &Looks, running: bool) -> El {
    let d = head.part(Node::new(&["span", "iro-terminal-dots"]));
    let mut e = decorate(el(), &d).a11y_hidden();
    let live = d.rest.child(Node::new(&["span", "iro-terminal-dots"]).pseudo("after"));
    if running && live.get("content").is_some() {
        // `clean-terminal-live`: a disc that spreads (by `--iro-move`, so it only fades when nothing moves) and
        // fades by three quarters of its two seconds.
        const fn live_ring(spread: f32) -> [Beat; 3] {
            [
                Beat::new(0.0).opacity(0.45).easing(Easing::cubic(0.2, 0.6, 0.4, 1.0)),
                Beat::new(1.5).opacity(0.0).scale(spread),
                Beat::new(2.0).opacity(0.0).scale(spread),
            ]
        }
        static SPREADS: [[Beat; 3]; 2] = [live_ring(1.0), live_ring(2.6)];
        let moves = d.rest.number("--iro-move").unwrap_or(1.0) > 0.0;
        let beats = &SPREADS[usize::from(moves)];
        let size = d.rest.length("width", 0.0).unwrap_or(7.0);
        let ring = el()
            .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
            .radius(size / 2.0)
            .fill(ink(&live, "background-color"))
            .looping(LoopSpec::sequence(Sequence::new(beats).repeating()));
        e = e.child(ring);
    }
    e
}

/// The block cursor after the last line: it blinks (clean's breathes), on a fixed timing.
fn cursor(c: &Rc<Computed>) -> El {
    static BLINK: [Beat; 6] = [
        Beat::new(0.0).easing(Easing::LINEAR),
        Beat::new(0.25).easing(Easing::LINEAR),
        Beat::new(0.2501).opacity(0.0).easing(Easing::LINEAR),
        Beat::new(0.75).opacity(0.0).easing(Easing::LINEAR),
        Beat::new(0.7501).easing(Easing::LINEAR),
        Beat::new(1.0),
    ];
    static BREATHE: [Beat; 3] = [Beat::new(0.0), Beat::new(0.6).opacity(0.0), Beat::new(1.2)];
    let size = c.font_size();
    let breathes = c.get("animation").is_some_and(|a| a.contains("ease-in-out"));
    let beats: &'static [Beat] = if breathes { &BREATHE } else { &BLINK };
    let margin = c.length("margin-left", 0.0).unwrap_or_else(|| ch(c, "margin-left"));
    el().w(0.6 * size)
        .h(1.1 * size)
        .ml(margin)
        // `vertical-align: text-bottom`: on the line's text, not its leading.
        .mb((font(c).line_height - 1.2 * size).max(0.0) / 2.0)
        .fill(ink(c, "background-color"))
        .radius(c.length("border-top-left-radius", 0.0).unwrap_or(0.0))
        .looping(LoopSpec::sequence(Sequence::new(beats).repeating()))
        .a11y_hidden()
}

/// The newest line fades in as it's written; clean's also comes into focus from a blur and a nudge down.
fn arrival(c: &Computed) -> Transition {
    let travel = c.number("--iro-travel").unwrap_or(1.0);
    let clean = c.get("animation").is_some_and(|a| a.contains("clean-terminal-line"));
    let enter = Effect {
        opacity: 0.0,
        blur: if clean { 4.0 * travel } else { 0.0 },
        ..Effect::IDENTITY
    };
    Transition {
        insertion: enter,
        ..Transition::opacity()
    }
}

/// A length in `ch`, which the cascade doesn't read: the mono font's advance is 0.6em.
fn ch(c: &Computed, prop: &str) -> f32 {
    c.get(prop)
        .and_then(|v| v.strip_suffix("ch").and_then(|n| n.trim().parse::<f32>().ok()))
        .map_or(0.0, |n| n * 0.6 * c.font_size())
}

fn words(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color"))
}
