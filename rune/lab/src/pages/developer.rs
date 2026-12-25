//! The state of the developer pages: Commit, EnvironmentVariables, FileTree, SchemaView, StackTrace, Terminal, TestResults, WebPreview. What's done in one column shows in all of them.

use iro_ui::CopyState;
use iro_ui::rune::Tx;

pub struct State {
    /// The Terminal page's copy buttons, and how many of the test run's lines have printed, with when the next one
    /// does.
    pub terminal_copies: [CopyState; 2],
    pub tests: usize,
    pub tests_next: Option<f64>,
}

impl Default for State {
    fn default() -> State {
        State {
            terminal_copies: Default::default(),
            tests: 1,
            tests_next: None,
        }
    }
}

impl State {
    fn copies(&mut self) -> impl Iterator<Item = &mut CopyState> {
        self.terminal_copies.iter_mut()
    }
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(s: &mut State, clock: f64, tx: &mut Tx) -> bool {
    let mut changed = false;
    for c in s.copies() {
        changed |= c.poll(clock);
    }
    if let Some(at) = s.tests_next.filter(|at| clock >= *at) {
        s.tests += 1;
        s.tests_next = (s.tests < super::terminal::TESTS.len()).then_some(at + 1.0);
        if let Some(next) = s.tests_next {
            tx.wake_at(next);
        }
        changed = true;
    }
    changed
}
