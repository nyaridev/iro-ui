//! Suggestions' page: as plain text and with icons, showing what was picked
//! (`web/src/components/suggestions/Suggestions.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{SuggestionItem, Suggestions, icons};

use super::{hint, lab_stack, section};
use crate::Lab;

static PLAIN: LazyLock<Vec<SuggestionItem>> = LazyLock::new(|| {
    [
        "Sum up this page",
        "Draft a reply",
        "Find the action items",
        "Translate to Spanish",
    ]
    .map(SuggestionItem::from)
    .into()
});

static WITH_ICONS: LazyLock<Vec<SuggestionItem>> = LazyLock::new(|| {
    vec![
        SuggestionItem::new("Explain the chart").icon(&icons::CHART),
        SuggestionItem::new("Write a summary").icon(&icons::FILE_TEXT),
        SuggestionItem::new("Suggest next steps").icon(&icons::LIGHTBULB),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let pick = |s: &mut Lab, text: &str| s.chat.picked = text.to_string();
    let picked = match s.chat.picked.as_str() {
        "" => "nothing yet",
        p => p,
    };
    lab_stack([
        section(look, "Plain"),
        Suggestions::new(format!("c{c}-plain"), &PLAIN)
            .on_pick(pick)
            .build(look),
        section(look, "With icons"),
        Suggestions::new(format!("c{c}-icons"), &WITH_ICONS)
            .on_pick(pick)
            .build(look),
        hint(look, &format!("Picked: {picked}")),
    ])
    .w_full()
    .max_w(560.0)
}
