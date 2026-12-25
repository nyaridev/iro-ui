//! The Terminal page: a finished build, and a test run still going that gains a line every second
//! (`web/src/components/terminal/Terminal.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::{El, Tx};
use iro_ui::style::Look;
use iro_ui::{LineKind, Terminal, TerminalLine};

use super::{lab_stack, section};
use crate::Lab;

static BUILD: LazyLock<Vec<TerminalLine>> = LazyLock::new(|| {
    vec![
        TerminalLine::new(LineKind::Command, "pnpm build"),
        "".into(),
        "> website@2.4.0 build".into(),
        "> vite build".into(),
        "".into(),
        TerminalLine::new(LineKind::Muted, "vite v8.0.0 building for production..."),
        "✓ 412 modules transformed.".into(),
        "dist/index.html                  0.46 kB".into(),
        "dist/assets/index-4f2a.css      18.20 kB".into(),
        "dist/assets/index-9c1e.js      142.73 kB".into(),
        TerminalLine::new(LineKind::Success, "✓ built in 2.41s"),
    ]
});

/// The test run's lines after its command, one more each second.
pub static TESTS: LazyLock<Vec<TerminalLine>> = LazyLock::new(|| {
    vec![
        "✓ src/cart.test.ts (8 tests) 12ms".into(),
        "✓ src/price.test.ts (14 tests) 9ms".into(),
        TerminalLine::new(LineKind::Error, "✗ src/export.test.ts > writes a CSV header"),
        "✓ src/search.test.ts (6 tests) 31ms".into(),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let d = &s.developer;
    let shown = d.tests.min(TESTS.len());
    let test: Vec<TerminalLine> = std::iter::once(TerminalLine::new(LineKind::Command, "pnpm test"))
        .chain(TESTS[..shown].iter().cloned())
        .collect();
    lab_stack([
        section(look, "Finished"),
        Terminal::new(format!("c{c}-build"), &BUILD, &d.terminal_copies[0])
            .title("build")
            .on_copy(|s: &mut Lab| &mut s.developer.terminal_copies[0])
            .build(look)
            .self_stretch(),
        section(look, "Running"),
        Terminal::new(format!("c{c}-test"), &test, &d.terminal_copies[1])
            .title("test")
            .running(shown < TESTS.len())
            .max_height(140.0)
            .on_copy(|s: &mut Lab| &mut s.developer.terminal_copies[1])
            .build(look)
            .self_stretch(),
    ])
    .w_full()
    .max_w(640.0)
    // As on the web, the run starts over each time the page opens.
    .on_mount(|s: &mut Lab, tx: &mut Tx| {
        s.developer.tests = 1;
        let next = tx.clock() + 1.0;
        s.developer.tests_next = Some(next);
        tx.wake_at(next);
    })
}
