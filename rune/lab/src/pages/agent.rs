//! The state of the agent pages: CodeBlock, Confirmation, ToolCall, Shimmer, Reasoning, Plan, Queue, Questionnaire, Snippet, PackageInfo. What's done in one column shows in all of them.

use iro_ui::rune::{TextEdit, Tx};
use iro_ui::{ConfirmationState, CopyState};

#[derive(Default)]
pub struct State {
    /// The Snippet page's copy buttons, which show their check in every column.
    pub copies: [CopyState; 3],
    /// The CodeBlock page's copy buttons.
    pub blocks: [CopyState; 5],
    /// The Reasoning page: whether the first has finished thinking, and each one the reader opened or closed.
    pub thought: bool,
    pub reasoning: [Option<bool>; 2],
    /// The ToolCall page: each call flipped from how it opens at first, and its code blocks' copy buttons.
    pub tools: [bool; 3],
    pub tool_blocks: [CopyState; 3],
    /// The Confirmation page's answer to its first request, and its code block's copy button.
    pub confirm: ConfirmationState,
    pub confirm_block: CopyState,
    /// The Queue page's messages sent or taken out, by id.
    pub sent: Vec<String>,
    /// The Questionnaire page: each question's picks, each column's "Other" texts, and what was sent last.
    pub picks: [Vec<String>; 2],
    pub others: [[TextEdit; 2]; crate::MAX_COLUMNS],
    pub answered: String,
    /// The PackageInfo page's install command's copy button.
    pub package: CopyState,
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(s: &mut State, clock: f64, _tx: &mut Tx) -> bool {
    let mut changed = false;
    let ones = [&mut s.confirm_block, &mut s.package];
    for c in s
        .copies
        .iter_mut()
        .chain(&mut s.blocks)
        .chain(&mut s.tool_blocks)
        .chain(ones)
    {
        changed |= c.poll(clock);
    }
    changed
}
