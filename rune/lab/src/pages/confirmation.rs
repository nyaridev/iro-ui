//! Confirmation's page: waiting for an answer, then allowed or denied
//! (`web/src/components/confirmation/Confirmation.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{CodeBlock, Confirmation, ConfirmationState};

use super::lab_stack;
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let a = &s.agent;
    lab_stack([
        Confirmation::new(format!("c{c}-confirm0"), "Run a command in your project", a.confirm)
            .on_allow(|s: &mut Lab| s.agent.confirm = ConfirmationState::Allowed)
            .on_deny(|s: &mut Lab| s.agent.confirm = ConfirmationState::Denied)
            .body(|b| {
                CodeBlock::new(
                    format!("c{c}-confirm-code"),
                    "pnpm install && pnpm test",
                    &a.confirm_block,
                )
                .language("bash")
                .on_copy(|s: &mut Lab| &mut s.agent.confirm_block)
                .build(b)
            })
            .build(look)
            .w_full(),
        Confirmation::new(
            format!("c{c}-confirm1"),
            "Send the summary to 3 people",
            ConfirmationState::Denied,
        )
        .on_allow(|_: &mut Lab| {})
        .on_deny(|_: &mut Lab| {})
        .build(look)
        .w_full(),
    ])
    .w_full()
    .max_w(520.0)
}
