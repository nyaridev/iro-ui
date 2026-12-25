//! The TestResults page: a run with a failing suite open, and a run where everything passed
//! (`web/src/components/test-results/TestResults.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{TestCase, TestResults, TestStatus, TestSuite};

use super::developer::toggle;
use super::{lab_stack, section};
use crate::Lab;

static RUN: LazyLock<[TestSuite; 3]> = LazyLock::new(|| {
    use TestStatus::*;
    [
        TestSuite::new(
            "src/cart.test.ts",
            [
                TestCase::new("adds an item", Passed).duration(4.0),
                TestCase::new("merges the same item", Passed).duration(3.0),
                TestCase::new("applies a discount code", Passed).duration(6.0),
            ],
        ),
        TestSuite::new(
            "src/export.test.ts",
            [
                TestCase::new("writes a CSV header", Failed)
                    .duration(12.0)
                    .error("Expected: \"name,price\"\nReceived: \"name\""),
                TestCase::new("quotes commas", Passed).duration(2.0),
                TestCase::new("exports to PDF", Skipped),
            ],
        ),
        TestSuite::new(
            "src/search.test.ts",
            [
                TestCase::new("matches words in any order", Passed).duration(31.0),
                TestCase::new("ranks titles first", Running),
            ],
        ),
    ]
});

static GREEN: LazyLock<[TestSuite; 1]> = LazyLock::new(|| {
    [TestSuite::new(
        "src/price.test.ts",
        [
            TestCase::new("rounds half up", TestStatus::Passed).duration(1.0),
            TestCase::new("formats currency", TestStatus::Passed).duration(2.0),
        ],
    )]
});

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let open = &s.developer.suites_open;
    let flip = |s: &mut Lab, name: &str| toggle(&mut s.developer.suites_open, name);
    lab_stack([
        section(look, "With a failure"),
        TestResults::new(format!("c{c}-run"), &*RUN)
            .title("Unit tests")
            .open(open)
            .on_toggle(flip)
            .build(look)
            .self_stretch(),
        section(look, "All passed"),
        TestResults::new(format!("c{c}-green"), &*GREEN)
            .open(open)
            .on_toggle(flip)
            .build(look)
            .self_stretch(),
    ])
    .w_full()
    .max_w(560.0)
}
