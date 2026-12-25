//! FileTree: a folder tree built from nested nodes, drawn with TreeRow: folders open and close, a press on a file
//! selects it. The open folders are the app's. The tree's keys (ADR-0011) come from Rune's headless tree: arrows
//! move, open and close, Home and End jump, a letter finds the next match. Mirrors
//! `web/src/components/file-tree/FileTree.tsx`.
//!
//! shortcut: every row is its own Tab stop, where the web's tree is one (a roving tab index); and the treeitem role
//! sits on the row around its button. Make it one stop once TreeRow's button can leave the Tab order.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, Icon, KeyEvent, Tx, col, el};

use super::TreeRow;
use crate::headless::list_nav::type_select;
use crate::headless::tree::{TreeItemAria, TreeNavAction, TreeNodeState, aria_tree_item, decode_tree_key};
use crate::paint::{Looks, decorate, ink};
use crate::{Within, icons};

/// A file, or a folder when it has children (even none).
#[derive(Clone, Debug, Default)]
pub struct FileNode {
    pub name: String,
    pub children: Option<Vec<FileNode>>,
    /// In place of the file or folder icon.
    pub icon: Option<&'static Icon>,
    /// Muted text at the end: a size, a change count.
    pub meta: Option<String>,
    /// Unsaved changes: a dot after the name.
    pub dirty: bool,
}

impl FileNode {
    pub fn file(name: impl Into<String>) -> FileNode {
        FileNode {
            name: name.into(),
            ..FileNode::default()
        }
    }

    pub fn folder(name: impl Into<String>, children: impl IntoIterator<Item = FileNode>) -> FileNode {
        FileNode {
            name: name.into(),
            children: Some(children.into_iter().collect()),
            ..FileNode::default()
        }
    }

    pub fn meta(mut self, m: impl Into<String>) -> FileNode {
        self.meta = Some(m.into());
        self
    }

    pub fn dirty(mut self) -> FileNode {
        self.dirty = true;
        self
    }

    pub fn icon(mut self, i: &'static Icon) -> FileNode {
        self.icon = Some(i);
        self
    }
}

/// One row on screen.
struct Row<'a> {
    node: &'a FileNode,
    path: String,
    depth: usize,
    /// Present on folders.
    open: Option<bool>,
}

/// Folders first, then files, each by name.
fn sorted(nodes: &[FileNode]) -> Vec<&FileNode> {
    let mut out: Vec<&FileNode> = nodes.iter().collect();
    out.sort_by(|a, b| {
        a.children
            .is_none()
            .cmp(&b.children.is_none())
            .then_with(|| a.name.to_lowercase().cmp(&b.name.to_lowercase()))
    });
    out
}

/// The rows on screen, in reading order: open folders' children follow them.
fn visible<'a>(nodes: &'a [FileNode], open: &[String], parent: &str, depth: usize, out: &mut Vec<Row<'a>>) {
    for node in sorted(nodes) {
        let path = if parent.is_empty() {
            node.name.clone()
        } else {
            format!("{parent}/{}", node.name)
        };
        let is_open = node.children.as_ref().map(|_| open.contains(&path));
        out.push(Row {
            node,
            path: path.clone(),
            depth,
            open: is_open,
        });
        if let (Some(true), Some(children)) = (is_open, &node.children) {
            visible(children, open, &path, depth + 1, out);
        }
    }
}

type Select<S> = Rc<dyn Fn(&mut S, &str)>;
type OpenChange<S> = Rc<dyn Fn(&mut S, Vec<String>)>;

/// What `build` hands the app's handlers once its state type is known.
struct Wiring<S> {
    select: Select<S>,
    open_change: OpenChange<S>,
}

/// What a row's press and keys do, in the app's state.
trait Wire {
    fn press(&self, e: TreeRow, path: &str, folder: Option<bool>, open: &[String]) -> TreeRow;
    fn keys(&self, e: El, at: usize, rows: Rc<Keys>) -> El;
}

/// The visible rows as the keys see them: their paths, depths, folders and names, and the open folders.
struct Keys {
    tree: String,
    paths: Vec<String>,
    depths: Vec<usize>,
    open: Vec<Option<bool>>,
    labels: Vec<String>,
    opened: Vec<String>,
}

impl Keys {
    fn key(&self, row: usize) -> String {
        row_key(&self.tree, &self.paths[row])
    }

    fn toggled(&self, row: usize, on: bool) -> Vec<String> {
        let path = &self.paths[row];
        let mut next: Vec<String> = self.opened.iter().filter(|p| *p != path).cloned().collect();
        if on {
            next.push(path.clone());
        }
        next
    }
}

fn row_key(tree: &str, path: &str) -> String {
    format!("{tree}-row-{path}")
}

impl<S: 'static> Wire for Wiring<S> {
    fn press(&self, e: TreeRow, path: &str, folder: Option<bool>, open: &[String]) -> TreeRow {
        let path = path.to_string();
        match folder {
            Some(is_open) => {
                let change = self.open_change.clone();
                let mut next: Vec<String> = open.iter().filter(|p| **p != path).cloned().collect();
                if !is_open {
                    next.push(path);
                }
                e.on_press(move |s: &mut S| change(s, next.clone()))
            }
            None => {
                let select = self.select.clone();
                e.on_press(move |s: &mut S| select(s, &path))
            }
        }
    }

    fn keys(&self, e: El, at: usize, rows: Rc<Keys>) -> El {
        let change = self.open_change.clone();
        e.on_key(move |s: &mut S, ev: &KeyEvent, tx: &mut Tx| {
            let len = rows.paths.len();
            let action = decode_tree_key(ev, len, Some(at), 1, false, false, |r| TreeNodeState {
                is_branch: rows.open[r].is_some(),
                expanded: rows.open[r] == Some(true),
                has_visible_children: rows.depths.get(r + 1).is_some_and(|d| *d > rows.depths[r]),
                parent_row: (0..r).rev().find(|p| rows.depths[*p] < rows.depths[r]),
            });
            match action {
                TreeNavAction::Move { row, .. } => tx.focus(rows.key(row), true),
                TreeNavAction::Expand { row } => change(s, rows.toggled(row, true)),
                TreeNavAction::Collapse { row } => change(s, rows.toggled(row, false)),
                TreeNavAction::TypeAhead(t) => {
                    // A letter goes to the next row that starts with it, wrapping past the end.
                    let next = type_select(&t.to_lowercase(), Some(at), len, |r| rows.labels[r].as_str());
                    if let Some(row) = next.filter(|r| *r != at) {
                        tx.focus(rows.key(row), true);
                    }
                }
                TreeNavAction::Consume => {}
                // Enter and Space are the row's button's.
                TreeNavAction::Activate { .. } | TreeNavAction::SelectAll | TreeNavAction::Ignored => return false,
            }
            true
        })
    }
}

/// A tree of folders and files: `FileTree::new("files", &nodes, &open).selected("src/App.tsx").on_change(…)`.
pub struct FileTree<'a> {
    key: String,
    nodes: &'a [FileNode],
    open: &'a [String],
    selected: Option<&'a str>,
    label: String,
    wire: Option<Box<dyn Wire + 'a>>,
}

impl<'a> FileTree<'a> {
    /// `open` holds the open folders' paths, folders joined by "/".
    pub fn new(key: impl Into<String>, nodes: &'a [FileNode], open: &'a [String]) -> FileTree<'a> {
        FileTree {
            key: key.into(),
            nodes,
            open,
            selected: None,
            label: "Files".into(),
            wire: None,
        }
    }

    /// The selected file's path.
    pub fn selected(mut self, path: &'a str) -> FileTree<'a> {
        self.selected = Some(path);
        self
    }

    /// Names the tree for screen readers (default "Files").
    pub fn label(mut self, l: impl Into<String>) -> FileTree<'a> {
        self.label = l.into();
        self
    }

    /// `select` gets the path of a file pressed; `open_change` the open folders after one opens or closes.
    pub fn on_change<S: 'static>(
        mut self,
        select: impl Fn(&mut S, &str) + 'static,
        open_change: impl Fn(&mut S, Vec<String>) + 'static,
    ) -> FileTree<'a> {
        self.wire = Some(Box::new(Wiring::<S> {
            select: Rc::new(select),
            open_change: Rc::new(open_change),
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let mut rows = Vec::new();
        visible(self.nodes, self.open, "", 0, &mut rows);
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-file-tree"]));
        let keys = Rc::new(Keys {
            tree: self.key.clone(),
            paths: rows.iter().map(|r| r.path.clone()).collect(),
            depths: rows.iter().map(|r| r.depth).collect(),
            open: rows.iter().map(|r| r.open).collect(),
            labels: rows.iter().map(|r| r.node.name.to_lowercase()).collect(),
            opened: self.open.to_vec(),
        });
        let mut tree = decorate(col(), &l)
            .items_stretch()
            .role("tree")
            .label(self.label)
            .key(self.key.clone());
        for (i, r) in rows.iter().enumerate() {
            let folder = r.open.is_some();
            let selected = !folder && Some(r.path.as_str()) == self.selected;
            let icon = r.node.icon.unwrap_or(match r.open {
                Some(true) => &icons::FOLDER_OPEN,
                Some(false) => &icons::FOLDER,
                None => &icons::FILE,
            });
            let mut t = TreeRow::new(r.node.name.clone())
                .depth(r.depth)
                .icon(icon)
                .selected(selected)
                .dirty(r.node.dirty)
                .key(row_key(&self.key, &r.path));
            if let Some(open) = r.open {
                t = t.open(open);
            }
            if let Some(m) = &r.node.meta {
                t = t.meta(m.clone());
            }
            if let Some(w) = &self.wire {
                t = w.press(t, &r.path, r.open, self.open);
            }
            let mut e = aria_tree_item(
                t.build(&l.rest),
                TreeItemAria {
                    label: Some(&r.node.name),
                    level: r.depth as u32 + 1,
                    expanded: r.open,
                    selected,
                    pos_in_set: None,
                },
            );
            if let Some(w) = &self.wire {
                e = w.keys(e, i, keys.clone());
            }
            tree = tree.child(guides(&l, r.depth, e).key(format!("{}-{}", self.key, r.path)));
        }
        tree
    }
}

/// Clean's hairlines that trace the open folders, one per level under the middle of each parent's chevron; they
/// show while the pointer or the keyboard is in the tree. Elsewhere the row alone.
fn guides(tree: &Looks, depth: usize, row: El) -> El {
    let node = Node::new(&["div", "iro-tree-row"])
        .attr("data-size", Some("md"))
        .style("--tree-depth", depth.to_string());
    let r = tree.part(node.clone());
    let line = r.rest.child(node.pseudo("before"));
    if depth == 0 || line.get("content").is_none() {
        return row;
    }
    let indent = r.rest.length("--tree-indent", 0.0).unwrap_or(14.0);
    let left = line.length("left", 0.0).unwrap_or(0.0);
    let top = line.length("top", 0.0).unwrap_or(0.0);
    let shown = r.hover.child(node.pseudo("before")).number("opacity").unwrap_or(1.0);
    let rest = line.number("opacity").unwrap_or(0.0);
    // The gradient's first stop: the line's color.
    let color = line
        .get("background-image")
        .and_then(|g| {
            let start = g.find("rgb")?;
            let end = start + g[start..].find(')')? + 1;
            iro_style::color::color(&g[start..end], line.current())
        })
        .map_or_else(|| ink(&r.rest, "--iro-line-strong"), crate::paint::color);
    let mut holder = col().items_stretch().child(row);
    for k in 0..depth {
        holder = holder.child(
            el().pin(Some(left + k as f32 * indent), Some(top), None, Some(0.0))
                .w(1.0)
                .fill(color)
                .opacity(1.0)
                .group_opacity(rest, shown),
        );
    }
    holder
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn folders_come_first_and_open_ones_show_their_children() {
        let nodes = [
            FileNode::file("README.md"),
            FileNode::file("package.json"),
            FileNode::folder("src", [FileNode::file("main.tsx"), FileNode::folder("ui", [])]),
            FileNode::folder("public", []),
        ];
        let mut rows = Vec::new();
        visible(&nodes, &["src".to_string()], "", 0, &mut rows);
        let got: Vec<_> = rows.iter().map(|r| (r.path.as_str(), r.depth, r.open)).collect();
        assert_eq!(
            got,
            [
                ("public", 0, Some(false)),
                ("src", 0, Some(true)),
                ("src/ui", 1, Some(false)),
                ("src/main.tsx", 1, None),
                ("package.json", 0, None),
                ("README.md", 0, None),
            ]
        );
    }
}
