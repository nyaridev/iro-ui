//! CopyButton: an icon button that copies text and shows a check for a moment. Mirrors
//! `web/src/components/copy-button/CopyButton.tsx`. The moment is timed on the app's clock: the press asks Rune to
//! wake the app then, and the app's `poll` calls [`CopyState::poll`] to end it.
//! shortcut: clean's check doesn't draw itself in or pop (Rune has no stroke-dash animation); it just appears.

use rune::{El, Tx};

use super::{IconButton, IconSize};
use crate::Within;
use crate::icons;

/// How long the check shows, in seconds.
const COPIED: f64 = 1.2;

/// When a CopyButton's check goes back to the copy icon.
#[derive(Clone, Copy, Debug, Default, PartialEq)]
pub struct CopyState {
    until: Option<f64>,
}

impl CopyState {
    pub fn copied(&self) -> bool {
        self.until.is_some()
    }

    /// For the app's `poll`: ends the check once the clock passes its time; true when it did.
    pub fn poll(&mut self, clock: f64) -> bool {
        if self.until.is_some_and(|t| clock >= t) {
            self.until = None;
            return true;
        }
        false
    }
}

/// Copies its text to the clipboard.
pub struct CopyButton<'a> {
    key: String,
    text: String,
    label: String,
    size: IconSize,
    state: &'a CopyState,
    wire: Option<Box<dyn FnOnce(IconButton, String) -> IconButton>>,
}

impl<'a> CopyButton<'a> {
    /// Copies `text`; named and titled "Copy".
    pub fn new(key: impl Into<String>, text: impl Into<String>, state: &'a CopyState) -> CopyButton<'a> {
        CopyButton {
            key: key.into(),
            text: text.into(),
            label: "Copy".into(),
            size: IconSize::Sm,
            state,
            wire: None,
        }
    }

    /// What it copies, as its name and tooltip.
    pub fn label(mut self, l: impl Into<String>) -> CopyButton<'a> {
        self.label = l.into();
        self
    }

    pub fn size(mut self, s: IconSize) -> CopyButton<'a> {
        self.size = s;
        self
    }

    /// Binds it to its state in the app's.
    pub fn on_copy<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut CopyState + Clone + 'static,
    ) -> CopyButton<'a> {
        self.wire = Some(Box::new(move |b, text| {
            let press = move |_: &mut S, tx: &mut Tx| {
                let state = state.clone();
                tx.copy_then(text.clone(), move |s: &mut S, done, tx: &mut Tx| {
                    // The system refused: there's nothing useful to show.
                    if done.is_ok() {
                        let until = tx.clock() + COPIED;
                        state(s).until = Some(until);
                        tx.wake_at(until);
                    }
                });
            };
            b.on_press(press)
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let copied = self.state.copied();
        let (icon, label) = if copied {
            (&icons::CHECK, "Copied".to_string())
        } else {
            (&icons::COPY, self.label)
        };
        let mut b = IconButton::new(icon, label).key(self.key).size(self.size).markup(
            "iro-copy-button",
            if copied {
                vec![("data-copied", String::new())]
            } else {
                Vec::new()
            },
            &["svg", "iro-glyph"],
        );
        if let Some(w) = self.wire {
            b = w(b, self.text);
        }
        b.build(within)
    }
}
