//! HoverCard's page: cards previewing a person and a page, from links in a sentence
//! (`web/src/components/hover-card/HoverCard.lab.tsx`).

use std::rc::Rc;

use iro_ui::headless::Placement;
use iro_ui::paint::{Looks, decorate, font, ink};
use iro_ui::rune::{DecorationLine, El, TextDecoration, TextStyle, col, row, text};
use iro_ui::style::Look;
use iro_ui::{Computed, HoverCard, Node, paint};

use crate::Lab;

/// The browser's own link: blue and underlined, lighter on a dark theme (the Lab sets no link color).
fn link(look: &Look, key: String, words: &str, style: TextStyle) -> El {
    let dark = look.root().get("color-scheme").is_some_and(|s| s.contains("dark"));
    let [r, g, b] = if dark { [158.0, 158.0, 255.0] } else { [0.0, 0.0, 238.0] };
    let blue = paint::color(iro_ui::style::Rgba {
        r: r / 255.0,
        g: g / 255.0,
        b: b / 255.0,
        a: 1.0,
    });
    row().key(key).focusable(true).child(
        text(words.to_string())
            .font(style)
            .color(blue)
            .text_decoration(TextDecoration::new(0..words.len(), DecorationLine::Underline)),
    )
}

/// Text in a part's look, at its own size and color.
fn line(c: &Rc<Computed>, words: &str) -> El {
    text(words.to_string()).font(font(c)).color(ink(c, "color")).wrap()
}

/// shortcut: drawn inline until Avatar is here; switch to it after the merge.
pub fn avatar(within: &Rc<Computed>, name: &str, color: &str, size: f32) -> El {
    let l = Looks::of(
        within,
        Node::new(&["span", "iro-avatar"])
            .attr("data-shape", Some("circle"))
            .style("--avatar-size", format!("{size}px"))
            .style("--avatar-color", format!("var(--iro-{color})"))
            .style("--avatar-ink", format!("var(--iro-{color}-ink)")),
    );
    let initials: String = name
        .split_whitespace()
        .take(2)
        .filter_map(|w| w.chars().next())
        .collect();
    let i = l.part(Node::new(&["span", "iro-avatar-initials"]));
    // The avatar's `overflow: hidden` rounds its fill: here the fill takes the circle itself.
    decorate(row(), &l).child(
        decorate(row(), &i)
            .radius(size / 2.0)
            .child(line(&i.rest, &initials.to_uppercase())),
    )
}

/// shortcut: drawn inline until Badge is here; switch to it after the merge.
fn badge(within: &Rc<Computed>, tone: &str, words: &str) -> El {
    let l = Looks::of(within, Node::new(&["span", "iro-badge"]).attr("data-tone", Some(tone)));
    decorate(row(), &l).child(line(&l.rest, words))
}

fn hint(c: &Rc<Computed>, words: &str) -> El {
    // `lab-hint`: small muted text.
    let size = c.length("--iro-text-2xs", 0.0).unwrap_or(11.0);
    let mut style = font(c);
    style.size = size;
    style.line_height = size * 1.5;
    text(words.to_string()).font(style).color(ink(c, "--iro-fg-3")).wrap()
}

fn strong(c: &Rc<Computed>, words: &str) -> El {
    line(&c.child(Node::new(&["strong"])), words)
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let mut style = paint::font(look.root());
    style.line_height = style.size * 1.7;
    let plain = |w: &str| {
        text(w.to_string())
            .font(style)
            .color(paint::ink(look.root(), "--iro-fg"))
    };
    let person = HoverCard::new(
        format!("c{c}-maya"),
        s.floating.person[c],
        link(look, format!("c{c}-maya-link"), "Maya Chen", style),
    )
    .on_change(move |s: &mut Lab| &mut s.floating.person[c])
    .content(|p| {
        row().gap(12.0).child(avatar(p, "Maya Chen", "blue", 40.0)).child(
            col()
                .gap(4.0)
                .shrink()
                .child(strong(p, "Maya Chen"))
                .child(hint(p, "Design lead · joined in 2023"))
                .child(line(p, "Works on the editor and the design system.")),
        )
    })
    .build(look, layer);
    let release = HoverCard::new(
        format!("c{c}-release"),
        s.floating.release[c],
        link(look, format!("c{c}-release-link"), "Release 2.4", style),
    )
    .placement(Placement::Top)
    .on_change(move |s: &mut Lab| &mut s.floating.release[c])
    .content(|p| {
        col()
            .gap(6.0)
            .child(
                row()
                    .gap(8.0)
                    .items_center()
                    .child(strong(p, "Release 2.4"))
                    .child(badge(p, "success", "Shipped")),
            )
            .child(line(p, "Shared folders, faster search and a new export."))
            .child(hint(p, "12 changes · 4 contributors"))
    })
    .build(look, layer);
    // shortcut: the sentence flows as words in a wrapping row, a space apart, since Rune can't put an element inside
    // a line of text; a line breaks only between words, as the web's does here.
    let space = style.size * 0.28;
    let mut flow: Vec<El> = "Reviewed by".split_whitespace().map(plain).collect();
    flow.push(person);
    flow.extend("and merged into".split_whitespace().map(plain));
    flow.push(row().items_baseline().child(release).child(plain(".")));
    flow.extend(
        "Rest the pointer on a name, or tab to it."
            .split_whitespace()
            .map(plain),
    );
    row()
        .w(520.0)
        .flex_wrap()
        .gaps(0.0, space)
        .items_baseline()
        .children(flow)
}
