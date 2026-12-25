//! The state of the developer pages: Commit, EnvironmentVariables, FileTree, SchemaView, StackTrace, Terminal, TestResults, WebPreview. What's done in one column shows in all of them.

use iro_ui::rune::Tx;
use iro_ui::{CopyState, EnvVariable, EnvVarsState, WebPreviewState};

pub struct State {
    /// The Terminal page's copy buttons, and how many of the test run's lines have printed, with when the next one
    /// does.
    pub terminal_copies: [CopyState; 2],
    pub tests: usize,
    pub tests_next: Option<f64>,
    /// The StackTrace page's copy buttons, whether its first trace shows its internal frames, and the place opened
    /// last.
    pub trace_copies: [CopyState; 2],
    pub trace_internal: bool,
    pub trace_opened: String,
    /// The FileTree page's open folders and selected file.
    pub files_open: Vec<String>,
    pub file: String,
    /// The Commit page's copy buttons, and whether its first commit's files are open.
    pub commit_copies: [CopyState; 2],
    pub commit_open: bool,
    /// The SchemaView page's open object fields.
    pub schema_open: Vec<String>,
    /// The TestResults page's open suites.
    pub suites_open: Vec<String>,
    /// The EnvironmentVariables page's three lists' reveals and add row, and the variables it edits.
    pub env: [EnvVarsState; 3],
    pub env_edited: Vec<EnvVariable>,
    /// The WebPreview page's two frames, and whether each page's button was clicked.
    pub previews: [WebPreviewState; 2],
    pub preview_clicked: [bool; 2],
}

impl Default for State {
    fn default() -> State {
        State {
            terminal_copies: Default::default(),
            tests: 1,
            tests_next: None,
            trace_copies: Default::default(),
            trace_internal: false,
            trace_opened: String::new(),
            files_open: vec!["src".into(), "src/components".into()],
            file: "src/App.tsx".into(),
            commit_copies: Default::default(),
            commit_open: true,
            schema_open: vec!["settings".into()],
            suites_open: vec!["src/export.test.ts".into()],
            env: Default::default(),
            env_edited: vec![
                EnvVariable::new("API_URL", "https://api.example.com"),
                EnvVariable::new("API_KEY", "example-key-not-real").secret(),
            ],
            previews: [
                WebPreviewState::new("about:srcdoc"),
                WebPreviewState::new("https://example.com/welcome"),
            ],
            preview_clicked: [false; 2],
        }
    }
}

impl State {
    fn copies(&mut self) -> impl Iterator<Item = &mut CopyState> {
        self.terminal_copies
            .iter_mut()
            .chain(&mut self.trace_copies)
            .chain(&mut self.commit_copies)
    }
}

/// Opens what's shut and shuts what's open: a list of open folders, fields or suites.
pub fn toggle(open: &mut Vec<String>, name: &str) {
    match open.iter().position(|p| p == name) {
        Some(i) => _ = open.remove(i),
        None => open.push(name.to_string()),
    }
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(s: &mut State, clock: f64, tx: &mut Tx) -> bool {
    let mut changed = false;
    for c in s.copies() {
        changed |= c.poll(clock);
    }
    for e in &mut s.env {
        changed |= e.poll(clock);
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
