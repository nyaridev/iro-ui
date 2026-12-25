//! Prose's page: the same article, as a Markdown renderer would give it, in both sizes
//! (`web/src/components/prose/Prose.lab.tsx`).

use iro_ui::paint::font;
use iro_ui::rune::El;
use iro_ui::style::{Look, Node};
use iro_ui::{Block, Item, Prose, ProseSize, Words};

use super::{lab_stack, section};
use crate::Lab;

fn article<'a>() -> Vec<Block<'a>> {
    let row = |cells: [&str; 3]| cells.map(String::from).to_vec();
    vec![
        Block::Heading(2, "Getting started".into()),
        Block::Paragraph(
            Words::new()
                .plain("Pick a ")
                .strong("style")
                .plain(" for the whole app, then a theme and an accent. Components read only the style's values, so switching it changes ")
                .link("every screen at once", "#prose")
                .plain("."),
        ),
        Block::Heading(3, "Install".into()),
        Block::Paragraph(
            Words::new()
                .plain("Add the package and import one style's CSS: ")
                .code("iro-ui/styles/clean.css")
                .plain("."),
        ),
        Block::Code("pnpm add iro-ui".into()),
        Block::List(vec![
            Item::new("clean: white and quiet, for apps that should read easily"),
            Item::new("cobalt: a deep blue-black look")
                .nested(Block::List(vec![Item::new("with six themes and eight accents")])),
        ]),
        Block::Numbered(vec![Item::new("Wrap the app in IroRoot."), Item::new("Use the components.")]),
        Block::Quote("Styles are values, not code: a new style is a new CSS file.".into()),
        Block::Table(
            row(["Style", "Default theme", "Default accent"]),
            vec![row(["clean", "light", "graphite"]), row(["cobalt", "dark", "blue"])],
        ),
        Block::Rule,
        Block::Paragraph("That's all it takes.".into()),
    ]
}

/// `n` widths of the prose's "0" (`68ch`).
fn ch(look: &Look, size: &'static str, n: f32) -> f32 {
    let prose = look
        .root()
        .child(Node::new(&["div", "iro-prose"]).attr("data-size", Some(size)));
    iro_ui::rune::text::measure("0", &[], font(&prose), None).0 * n
}

pub fn page(_s: &Lab, _column: usize, look: &Look, layer: &mut Vec<El>) -> El {
    lab_stack([
        section(look, "Medium (default)"),
        Prose::new(article())
            .build(look, layer)
            .w_full()
            .max_w(ch(look, "md", 68.0)),
        section(look, "Small, for replies and side panels"),
        Prose::new(article())
            .size(ProseSize::Sm)
            .build(look, layer)
            .w_full()
            .max_w(ch(look, "sm", 60.0)),
    ])
    .w_full()
}
