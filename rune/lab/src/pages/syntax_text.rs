//! SyntaxText's page: a legend of the prompt syntax, then a read-only sample; hover an error for the reason
//! (`web/src/components/syntax-text/SyntaxText.lab.tsx`).

use iro_ui::SyntaxText;
use iro_ui::paint;
use iro_ui::rune::{El, TextStyle, row, text};
use iro_ui::style::Look;

use super::lab_stack;
use crate::Lab;

const LEGEND: [(&str, &str); 7] = [
    ("(tag:1.2)", "weight"),
    ("<lora:name:0.8>", "LoRA"),
    ("__wildcard__", "wildcard"),
    ("BREAK", "new chunk"),
    ("\\( \\)", "literal"),
    ("<lora:broken", "error"),
    ("{a|b}", "choice"),
];

const SAMPLE: &str = "(golden hour:1.3), ((fog)), [people], {red|blue}, __animal__, <lora:detail:0.6> BREAK \\(note\\)";

/// The legend, also on SyntaxEditor's page: each sample in the hint's size, then what it is, 16 apart.
pub fn legend(look: &Look) -> El {
    let size = "var(--iro-text-xs)";
    let words = TextStyle::new(look.root().length("--iro-text-xs", 0.0).unwrap_or(12.0), 400.0);
    let hint = paint::ink(look.root(), "--iro-fg-3");
    row()
        .flex_wrap()
        .gap(16.0)
        .items_center()
        .children(LEGEND.map(|(sample, what)| {
            row()
                .items_baseline()
                .child(SyntaxText::new(sample).css("font-size", size).build(look))
                .child(text(format!("\u{a0}{what}")).font(words).color(hint))
        }))
}

pub fn page(_s: &Lab, _column: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    lab_stack([legend(look), SyntaxText::new(SAMPLE).build(look)])
}
