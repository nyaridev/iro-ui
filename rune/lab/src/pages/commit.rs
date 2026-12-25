//! The Commit page: a commit with a body and its changed files open, and a one-line commit without files
//! (`web/src/components/commit/Commit.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Commit, CommitFile, FileStatus};

use super::{lab_stack, section};
use crate::Lab;

static FILES: LazyLock<[CommitFile; 3]> = LazyLock::new(|| {
    [
        CommitFile::new("src/export.ts", 18, 6).status(FileStatus::Modified),
        CommitFile::new("src/export.test.ts", 42, 0).status(FileStatus::Added),
        CommitFile::new("src/legacy/csv.ts", 0, 31).status(FileStatus::Deleted),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let d = &s.developer;
    lab_stack([
        section(look, "With files"),
        Commit::new(
            format!("c{c}-fix"),
            "4f2a9c81e07b3d5a6c2f9e14b8d0a7c3e5f61b92",
            "Fix CSV export when a row has no items\n\nEmpty rows wrote a header with one column. They now keep every column.",
            "Mira Sato",
            &d.commit_copies[0],
        )
        .date("2 hours ago")
        .files(&*FILES, d.commit_open)
        .on_toggle(|s: &mut Lab| s.developer.commit_open = !s.developer.commit_open)
        .on_copy(|s: &mut Lab| &mut s.developer.commit_copies[0])
        .build(look)
        .self_stretch(),
        section(look, "Message only"),
        Commit::new(
            format!("c{c}-deps"),
            "9c1e0b7d",
            "Update dependencies",
            "Leo Park",
            &d.commit_copies[1],
        )
        .date("Mar 4")
        .on_copy(|s: &mut Lab| &mut s.developer.commit_copies[1])
        .build(look)
        .self_stretch(),
    ])
    .w_full()
    .max_w(560.0)
}
