//! Spinner: a turning arc in the current text color, sized by the style. Mirrors
//! `web/src/components/spinner/Spinner.tsx`; when motion only fades (`--iro-move: 0`) it pulses instead.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Icon, LoopSpec, icon};

use crate::paint::{Looks, decorate, ink};

/// The web's arc (`Spinner.tsx`): a faint ring and a quarter of it.
static ARC: Icon = Icon {
    name: "iro-spinner",
    view: 24.0,
    body: r#"<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="2.5"/><path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>"#,
};

/// The fixed timing of every style (components.md → Motion).
const PERIOD: f64 = 0.8;

/// A spinner inside `parent`, in its text color. `label` names it for screen readers (`role="status"`).
pub(crate) fn spinner(parent: &Rc<Computed>, label: Option<&str>) -> El {
    let l = Looks::shown(parent, Node::new(&["span", "iro-spinner"]));
    let size = l.rest.length("width", 0.0).unwrap_or(16.0);
    let moves = l.rest.number("--iro-move").unwrap_or(1.0) > 0.0;
    let arc = icon(&ARC, size).color(ink(&l.rest, "color")).looping(if moves {
        LoopSpec::rotation(PERIOD)
    } else {
        LoopSpec::opacity(PERIOD, 0.0, 0.5, 1.0)
    });
    let e = decorate(rune::row(), &l).child(arc);
    match label {
        Some(name) => e.role("status").label(name),
        None => e.a11y_hidden(),
    }
}

/// A spinner on its own.
pub struct Spinner {
    label: Option<String>,
}

impl Spinner {
    pub fn new() -> Spinner {
        Spinner { label: None }
    }

    /// Names it for screen readers; left out, it's decoration.
    pub fn label(mut self, l: impl Into<String>) -> Spinner {
        self.label = Some(l.into());
        self
    }

    pub fn build(self, within: &impl crate::Within) -> El {
        spinner(within.computed(), self.label.as_deref())
    }
}

impl Default for Spinner {
    fn default() -> Spinner {
        Spinner::new()
    }
}
