//! BranchPicker's page: under an answer with three versions, at the first version, and with one version (nothing)
//! (`web/src/components/branch-picker/BranchPicker.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{BranchPicker, Message, MessageFrom};

use super::{hint, lab_stack, section};
use crate::Lab;

const VERSIONS: [&str; 3] = [
    "Blank rows come from the importer: it adds one at the end of each file.",
    "The importer adds a blank row at the end of every file since version 2.4, and the export keeps it.",
    "Since 2.4 the importer appends an empty row to each file. The export writes every row it gets, so the empty one ends up in your CSV.",
];

/// The page's picker `i` over `count` versions, kept in the chat state.
fn picker(s: &Lab, c: usize, i: usize, count: usize) -> BranchPicker {
    BranchPicker::new(format!("c{c}-versions-{i}"), count, s.chat.versions[i])
        .on_index_change(move |s: &mut Lab, to| s.chat.versions[i] = to)
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let message = Message::new(MessageFrom::Assistant, VERSIONS[s.chat.versions[0]])
        .nth(1, 6)
        .branch_picker(picker(s, c, 0, VERSIONS.len()));
    let mut items = vec![
        section(look, "In a message"),
        message.build(look, layer).w_full(),
        section(look, "At the first version"),
    ];
    items.extend(picker(s, c, 1, 3).build(look));
    items.push(section(look, "One version"));
    items.push(hint(look, "Nothing shows:"));
    items.extend(BranchPicker::new(format!("c{c}-versions-2"), 1, 0).build(look));
    lab_stack(items).w_full().max_w(560.0)
}
