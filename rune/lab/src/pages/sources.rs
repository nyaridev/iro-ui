//! Sources' page: folded and open, with Citation markers in an answer's text
//! (`web/src/components/sources/Sources.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Block, ChatSource, Prose, ProseSize, Sources, Words};

use super::citation::cite;
use super::{lab_stack, section};
use crate::Lab;

pub static SOURCES: LazyLock<[ChatSource; 3]> = LazyLock::new(|| {
    [
        ChatSource::new("Exporting your data", "#help-export")
            .site("help.example.com")
            .description("CSV and JSON exports."),
        ChatSource::new("Release notes 2.4", "#notes")
            .site("example.com")
            .description("Shared folders and search."),
        ChatSource::new("Plans and limits", "#plans").site("example.com"),
    ]
});

/// The page's Sources `i`: the folded one (0) or the open one (1).
fn sources(s: &Lab, c: usize, i: usize) -> Sources<'static> {
    Sources::new(format!("c{c}-sources-{i}"), &SOURCES[..], s.chat.sources[i])
        .on_toggle(move |s: &mut Lab| s.chat.sources[i] = !s.chat.sources[i])
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let answer = Words::new()
        .plain("Every plan can export to CSV and JSON ")
        .citation(cite(s, c, 2, 1, &SOURCES[0]))
        .plain(", and large exports run in the background since version 2.4 ")
        .citation(cite(s, c, 3, 2, &SOURCES[1]))
        .plain(".");
    lab_stack([
        Prose::new(vec![Block::Paragraph(answer)])
            .size(ProseSize::Sm)
            .build(look, layer)
            .w_full(),
        sources(s, c, 0).build(look),
        section(look, "Open"),
        sources(s, c, 1).build(look),
    ])
    .w_full()
    .max_w(560.0)
}
