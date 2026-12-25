//! Citation's page: two markers in a sentence; rest the pointer on one, or tab to it
//! (`web/src/components/citation/Citation.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::{Look, Node};
use iro_ui::{ChatSource, Citation, Words};

use crate::Lab;

static EXPORT: LazyLock<ChatSource> = LazyLock::new(|| {
    ChatSource::new("Exporting your data", "#export")
        .site("help.example.com")
        .description("CSV and JSON exports, with every field.")
});
static NOTES: LazyLock<ChatSource> =
    LazyLock::new(|| ChatSource::new("Release notes 2.4", "#notes").site("example.com"));

/// Citation `i` of the page (its card is `cards[i]` of column `c`), numbered `index`.
pub fn cite<'a>(s: &Lab, c: usize, i: usize, index: usize, source: &'a ChatSource) -> Citation<'a> {
    Citation::new(format!("c{c}-cite-{i}"), index, source, s.chat.cards[c][i])
        .on_change(move |s: &mut Lab| &mut s.chat.cards[c][i])
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let p = look.root().child(Node::new(&["p"]).style("line-height", "1.7"));
    Words::new()
        .plain("The export keeps every field ")
        .citation(cite(s, c, 0, 1, &EXPORT))
        .plain(" and runs in the background for large projects ")
        .citation(cite(s, c, 1, 2, &NOTES))
        .plain(".")
        .build(&p, layer)
        .wrap()
        .w_full()
        .max_w(520.0)
}
