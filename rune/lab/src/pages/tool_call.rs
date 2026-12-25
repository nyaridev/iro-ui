//! ToolCall's page: running, done with its input and output open, and failed
//! (`web/src/components/tool-call/ToolCall.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{CodeBlock, ToolCall, ToolStatus};

use super::lab_stack;
use crate::Lab;

/// Which calls open at first (`defaultOpen`).
const OPEN: [bool; 3] = [false, true, false];

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let a = &s.agent;
    let call = |i: usize, name: &str, status: ToolStatus| {
        ToolCall::new(format!("c{c}-tool{i}"), name, status, OPEN[i] != a.tools[i])
            .on_toggle(move |s: &mut Lab| s.agent.tools[i] = !s.agent.tools[i])
    };
    let block = move |i: usize, code: &'static str| {
        CodeBlock::new(format!("c{c}-tool-code{i}"), code, &a.tool_blocks[i])
            .on_copy(move |s: &mut Lab| &mut s.agent.tool_blocks[i])
    };
    lab_stack([
        call(0, "search_files", ToolStatus::Running)
            .summary("Looking for “export”")
            .build(look)
            .w_full(),
        call(1, "read_file", ToolStatus::Done)
            .summary("src/export.ts, 120 lines")
            .input(move |b| block(0, r#"{ "path": "src/export.ts" }"#).language("json").build(b))
            .output(move |b| {
                block(
                    1,
                    "export function toCsv(rows) {\n  return rows.map(line).join(\"\\n\");\n}",
                )
                .language("ts")
                .build(b)
            })
            .build(look)
            .w_full(),
        call(2, "run_command", ToolStatus::Error)
            .summary("pnpm test")
            .output(move |b| block(2, "2 tests failed: export keeps empty rows").build(b))
            .build(look)
            .w_full(),
    ])
    .w_full()
    .max_w(600.0)
}
