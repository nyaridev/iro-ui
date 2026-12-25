//! The state of the agent pages: CodeBlock, Confirmation, ToolCall, Shimmer, Reasoning, Plan, Queue, Questionnaire, Snippet, PackageInfo. What's done in one column shows in all of them.

use iro_ui::rune::Tx;

#[derive(Default)]
pub struct State {}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(_s: &mut State, _clock: f64, _tx: &mut Tx) -> bool {
    false
}
