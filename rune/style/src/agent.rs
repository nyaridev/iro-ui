//! What the browser's own stylesheet gives the elements iro-ui's markup uses, where a component's CSS relies on it:
//! buttons and selects measure their border box (Chromium's `box-sizing: border-box`). Everything else a component
//! needs from these tags it sets itself (`font: inherit`, `border: 0`).

use crate::sheet::{C, Co, D, Layer, Rule, S, St};

static BUTTON: [St; 1] = [St {
    comb: C::None,
    c: Co {
        names: &["button"],
        conds: &[],
        pseudo: None,
    },
}];
static SELECT: [St; 1] = [St {
    comb: C::None,
    c: Co {
        names: &["select"],
        conds: &[],
        pseudo: None,
    },
}];

static RULES: [Rule; 1] = [Rule {
    sels: &[
        S {
            spec: 1,
            steps: &BUTTON,
        },
        S {
            spec: 1,
            steps: &SELECT,
        },
    ],
    decls: &[D("box-sizing", "border-box", false)],
    at: &[],
}];

/// The browser's sheet, as the first file of every style.
pub(crate) static FILES: [(Layer, &[Rule]); 1] = [(Layer::Agent, &RULES)];
