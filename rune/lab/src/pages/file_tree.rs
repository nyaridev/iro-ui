//! The FileTree page: folders open, a selected file, unsaved changes and meta
//! (`web/src/components/file-tree/FileTree.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{FileNode, FileTree};

use super::{hint, lab_stack};
use crate::Lab;

static NODES: LazyLock<Vec<FileNode>> = LazyLock::new(|| {
    vec![
        FileNode::file("package.json").meta("1 KB"),
        FileNode::file("README.md").meta("4 KB"),
        FileNode::folder(
            "src",
            [
                FileNode::file("main.tsx"),
                FileNode::file("App.tsx").dirty(),
                FileNode::folder(
                    "components",
                    [
                        FileNode::file("Cart.tsx"),
                        FileNode::file("Header.tsx"),
                        FileNode::file("Price.tsx"),
                    ],
                ),
                FileNode::folder("styles", [FileNode::file("app.css")]),
            ],
        ),
        FileNode::folder("public", []),
        FileNode::folder("tests", [FileNode::file("cart.test.ts")]),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let d = &s.developer;
    lab_stack([
        FileTree::new(format!("c{c}-files"), &NODES, &d.files_open)
            .selected(&d.file)
            .on_change(
                |s: &mut Lab, path: &str| s.developer.file = path.to_string(),
                |s: &mut Lab, open| s.developer.files_open = open,
            )
            .build(look)
            .self_stretch(),
        hint(look, &format!("Selected: {}", d.file)),
    ])
    .w(280.0)
}
