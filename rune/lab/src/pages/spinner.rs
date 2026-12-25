//! Spinner's page: the spinner at a few text sizes and colors (`web/src/components/spinner/Spinner.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Node, Spinner, Within};

use super::lab_row;
use crate::Lab;

pub fn page(_s: &Lab, _c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    // The web sets these on the spinner itself; on a wrapper they reach it the same way, since it sizes by its own
    // font size and draws in its text color, both inherited.
    let styled = |size: Option<&str>, color: Option<&str>| {
        let mut n = Node::new(&["span"]);
        if let Some(s) = size {
            n = n.style("font-size", s);
        }
        if let Some(c) = color {
            n = n.style("color", c);
        }
        Spinner::new().label("Loading").build(&look.computed().child(n))
    };
    lab_row([
        styled(Some("var(--iro-text-xs)"), None),
        styled(None, None),
        styled(Some("var(--iro-text-xl)"), Some("var(--iro-accent-ink)")),
        styled(Some("var(--iro-text-3xl)"), Some("var(--iro-fg-3)")),
    ])
}
