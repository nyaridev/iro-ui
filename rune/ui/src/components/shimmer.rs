//! Shimmer: text with a light sweeping across it, for "Thinking…" and "Searching…" while work goes on. It's a steady
//! loop, so it keeps its pace in every motion mode; when motion only fades (`--iro-move: 0`) the text pulses instead.
//! Mirrors `web/src/components/shimmer/Shimmer.tsx`.
//!
//! The sweep is a clipped window, as wide as the text, sliding across the muted text while a full-ink copy inside it
//! slides back by as much, so the copy stays on the text: the window's soft edges are the gradient's band.

use std::rc::Rc;

use iro_style::value::animations;
use iro_style::{Computed, Node};
use rune::{El, LoopSpec, el, row, text};

use crate::Within;
use crate::paint::{easing, font, ink};

/// Text with a sweeping shine: `Shimmer::new("Thinking…").build(look)`.
pub struct Shimmer {
    text: String,
    css: Vec<(&'static str, String)>,
}

impl Shimmer {
    pub fn new(text: impl Into<String>) -> Shimmer {
        Shimmer {
            text: text.into(),
            css: Vec::new(),
        }
    }

    /// An inline style, as the web's `style` prop: `.css("font-size", "var(--iro-text-xl)")`.
    pub fn css(mut self, prop: &'static str, value: impl Into<String>) -> Shimmer {
        self.css.push((prop, value.into()));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let mut node = Node::new(&["span", "iro-shimmer"]);
        for (p, v) in self.css {
            node = node.style(p, v);
        }
        shimmer(within.computed(), node, &self.text)
    }
}

/// The shimmering `text` for `node` inside `parent` (a reasoning line's).
pub(crate) fn shimmer(parent: &Rc<Computed>, node: Node, words: &str) -> El {
    let c = parent.child(node);
    let f = font(&c);
    let muted = text(words.to_string()).font(f).color(ink(&c, "color"));
    let Some(a) = c
        .get("animation")
        .and_then(|a| animations(&a).into_iter().find(|a| a.name == "iro-shimmer"))
    else {
        return muted;
    };
    let period = f64::from(a.duration);
    if c.number("--iro-move").unwrap_or(1.0) <= 0.0 {
        // `opacity: calc(1 - 0.4 * (1 - var(--iro-move)))` halfway through.
        return muted.looping(LoopSpec::opacity(period, 0.0, 0.6, 1.0));
    }
    // shortcut: the gradient is the `@supports (background-clip: text)` rule's, which the cascade doesn't take: the
    // band runs from the text's own color to `--iro-fg` over half its width each side, near the styles' 30% of a
    // 300% background. Read the stops once the cascade takes `@supports`.
    let sweep = |from: f32, to: f32| {
        LoopSpec::slide(period, [from, 0.0], [to, 0.0])
            .easing(easing(&a.ease))
            .essential(true)
    };
    let lit = text(words.to_string())
        .font(f)
        .color(ink(&c, "--iro-fg"))
        .looping(sweep(1.0, -1.0));
    let window = el()
        .absolute(0.0, 0.0)
        .w_frac(1.0)
        .h_frac(1.0)
        .clip_rounded(0.0)
        .mask_fade_x(0.5, 0.5)
        .looping(sweep(-1.0, 1.0))
        .child(lit)
        .inert()
        .a11y_hidden();
    row().child(muted).child(window)
}
