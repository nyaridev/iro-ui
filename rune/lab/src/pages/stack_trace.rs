//! The StackTrace page: a server's trace with internal frames folded and frames that open, and a browser's
//! (`web/src/components/stack-trace/StackTrace.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{StackFrame, StackTrace};

use super::{hint, lab_stack, section};
use crate::Lab;

const SERVER: &str = "TypeError: Cannot read properties of undefined (reading 'map')
    at toCsv (/app/src/export.ts:42:15)
    at handleExport (/app/src/routes/reports.ts:88:12)
    at Layer.handle (/app/node_modules/router/lib/layer.js:95:5)
    at next (/app/node_modules/router/lib/route.js:149:13)
    at process.processTicksAndRejections (node:internal/process/task_queues:95:5)";

const BROWSER: &str = "RangeError: Invalid time value
formatDay@http://localhost:5173/src/dates.ts:12:20
renderRow@http://localhost:5173/src/table.tsx:61:9
@http://localhost:5173/src/main.tsx:8:1";

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let d = &s.developer;
    let opened = if d.trace_opened.is_empty() {
        "Click a place to open it.".to_string()
    } else {
        format!("Opened {}", d.trace_opened)
    };
    lab_stack([
        section(look, "Internal frames folded, frames open"),
        StackTrace::new(format!("c{c}-server"), SERVER, &d.trace_copies[0])
            .on_copy(|s: &mut Lab| &mut s.developer.trace_copies[0])
            .show_internal(d.trace_internal, |s: &mut Lab, on| s.developer.trace_internal = on)
            .on_open_frame(|s: &mut Lab, f: &StackFrame| {
                s.developer.trace_opened = format!("{}:{}", f.file, f.line.map_or(String::new(), |l| l.to_string()));
            })
            .build(look)
            .self_stretch(),
        hint(look, &opened),
        section(look, "Browser trace"),
        StackTrace::new(format!("c{c}-browser"), BROWSER, &d.trace_copies[1])
            .on_copy(|s: &mut Lab| &mut s.developer.trace_copies[1])
            .build(look)
            .self_stretch(),
    ])
    .w_full()
    .max_w(640.0)
}
