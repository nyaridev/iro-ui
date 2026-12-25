//! Snippet's page: as a command, without the prompt, and long enough to scroll
//! (`web/src/components/snippet/Snippet.lab.tsx`).

use iro_ui::Snippet;
use iro_ui::rune::El;
use iro_ui::style::Look;

use super::{lab_stack, section};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let snippet = |i: usize, code: &str| {
        Snippet::new(format!("c{c}-snippet{i}"), code, &s.agent.copies[i])
            .on_copy(move |s: &mut Lab| &mut s.agent.copies[i])
    };
    lab_stack([
        section(look, "Command"),
        snippet(0, "pnpm add iro-ui").build(look).w_full(),
        section(look, "No prompt"),
        snippet(1, "https://example.com/invite/4f2a9c")
            .prompt(false)
            .copy_label("Copy link")
            .build(look)
            .w_full(),
        section(look, "Long"),
        snippet(
            2,
            "docker run --rm -p 8080:8080 -v ./data:/app/data example/server:latest --workers 4",
        )
        .build(look)
        .w_full(),
    ])
    .w_full()
    .max_w(420.0)
}
