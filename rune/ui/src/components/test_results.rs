//! TestResults: a test run at a glance: counts of passed, failed and skipped tests over a bar split the same way, then
//! each suite folded under its name, with each failure's error under its test. The app keeps which suites are open
//! (the web opens the failing ones). Mirrors `web/src/components/test-results/TestResults.tsx` (Base UI's collapsible
//! for the suites).
//!
//! shortcut: the bar doesn't draw itself in from its start (a clip-path wipe), and clean's parts don't give way to
//! each other as the counts change. Add both once Rune animates a clip and a flex grow.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, col, el, row};

use super::collapsible::unfold;
use super::commit::{chevron, hovered, words};
use super::{Spinner, glyph};
use crate::paint::{Looks, decorate};
use crate::{Within, headless, icons};

/// How a test came out.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum TestStatus {
    Passed,
    Failed,
    Skipped,
    Running,
}

impl TestStatus {
    fn name(self) -> &'static str {
        match self {
            TestStatus::Passed => "passed",
            TestStatus::Failed => "failed",
            TestStatus::Skipped => "skipped",
            TestStatus::Running => "running",
        }
    }

    fn label(self) -> &'static str {
        match self {
            TestStatus::Passed => "Passed",
            TestStatus::Failed => "Failed",
            TestStatus::Skipped => "Skipped",
            TestStatus::Running => "Running",
        }
    }
}

/// What the head counts and the bar splits, in order.
const COUNTED: [TestStatus; 3] = [TestStatus::Passed, TestStatus::Failed, TestStatus::Skipped];

/// One test: `TestCase::new("adds an item", TestStatus::Passed).duration(4.0)`.
#[derive(Clone, Debug, PartialEq)]
pub struct TestCase {
    pub name: String,
    pub status: TestStatus,
    /// In milliseconds.
    pub duration: Option<f64>,
    /// What went wrong, as written: kept line for line in a mono well.
    pub error: Option<String>,
}

impl TestCase {
    pub fn new(name: impl Into<String>, status: TestStatus) -> TestCase {
        TestCase {
            name: name.into(),
            status,
            duration: None,
            error: None,
        }
    }

    pub fn duration(mut self, ms: f64) -> TestCase {
        self.duration = Some(ms);
        self
    }

    pub fn error(mut self, e: impl Into<String>) -> TestCase {
        self.error = Some(e.into());
        self
    }
}

/// A file or a describe block; its name is unique within the run.
#[derive(Clone, Debug, PartialEq)]
pub struct TestSuite {
    pub name: String,
    pub tests: Vec<TestCase>,
}

impl TestSuite {
    pub fn new(name: impl Into<String>, tests: impl IntoIterator<Item = TestCase>) -> TestSuite {
        TestSuite {
            name: name.into(),
            tests: tests.into_iter().collect(),
        }
    }

    /// Whether a test in it failed: the web opens these from the start.
    pub fn failing(&self) -> bool {
        self.tests.iter().any(|t| t.status == TestStatus::Failed)
    }
}

/// "4 ms" under a second, "1.2 s" from there.
fn duration_text(ms: f64) -> String {
    if ms < 1000.0 {
        format!("{} ms", ms.round())
    } else {
        format!("{:.1} s", ms / 1000.0)
    }
}

type Toggle = Rc<dyn Fn(headless::Disclosure, String) -> headless::Disclosure>;

/// A test run's counts and its suites: `TestResults::new("unit", &suites).title("Unit tests").open(&open)`.
pub struct TestResults<'a> {
    key: String,
    suites: &'a [TestSuite],
    title: Option<String>,
    open: &'a [String],
    toggle: Option<Toggle>,
}

impl<'a> TestResults<'a> {
    pub fn new(key: impl Into<String>, suites: &'a [TestSuite]) -> TestResults<'a> {
        TestResults {
            key: key.into(),
            suites,
            title: None,
            open: &[],
            toggle: None,
        }
    }

    /// Over the counts: "Unit tests", a run's name.
    pub fn title(mut self, t: impl Into<String>) -> TestResults<'a> {
        self.title = Some(t.into());
        self
    }

    /// The open suites' names.
    pub fn open(mut self, names: &'a [String]) -> TestResults<'a> {
        self.open = names;
        self
    }

    /// Gets the name of a suite opened or shut; the app adds it to `open` or takes it out.
    pub fn on_toggle<S: 'static>(mut self, f: impl Fn(&mut S, &str) + 'static) -> TestResults<'a> {
        let f = Rc::new(f);
        self.toggle = Some(Rc::new(move |d: headless::Disclosure, name: String| {
            let f = f.clone();
            d.on_toggle(move |s: &mut S| f(s, &name))
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["section", "iro-test-results"]));
        let tests: Vec<&TestCase> = self.suites.iter().flat_map(|s| &s.tests).collect();
        let counts = COUNTED.map(|st| tests.iter().filter(|t| t.status == st).count());
        let total: f64 = tests.iter().filter_map(|t| t.duration).sum();

        let h = l.part(Node::new(&["header", "iro-test-results-head"]));
        let mut head = decorate(row(), &h).flex_wrap();
        if let Some(t) = &self.title {
            let tl = h.part(Node::new(&["span", "iro-test-results-title"]));
            head = head.child(words(&tl.rest, t));
        }
        let cl = h.part(Node::new(&["span", "iro-test-results-counts"]));
        let mut list = decorate(row(), &cl).flex_wrap();
        for (st, n) in COUNTED.iter().zip(counts) {
            if n > 0 {
                let c = cl.part(Node::new(&["span", "iro-test-results-count"]).attr("data-status", Some(st.name())));
                let mut count = decorate(row(), &c).children(dot(&c));
                count = count.child(words(&c.rest, &format!("{n} {}", st.name())));
                list = list.child(count);
            }
        }
        head = head.child(list);
        if total > 0.0 {
            let tl = h.part(Node::new(&["span", "iro-test-results-time"]));
            // `margin-left: auto`: the time goes to the end of the row.
            head = head.child(el().grow(1.0)).child(words(&tl.rest, &duration_text(total)));
        }

        let b = l.part(Node::new(&["div", "iro-test-results-bar"]));
        let mut bar = decorate(row(), &b).a11y_hidden();
        for (st, n) in COUNTED.iter().zip(counts) {
            if n > 0 {
                let p = b.part(Node::new(&["span"]).attr("data-status", Some(st.name())));
                bar = bar.child(decorate(el(), &p).grow(n as f32).self_stretch());
            }
        }
        let bar_radius = b.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0).min(3.0);

        let mut card = decorate(col(), &l)
            .items_stretch()
            .role("group")
            .child(head)
            .child(bar.clip_rounded(bar_radius));
        if let Some(t) = &self.title {
            card = card.label(t.clone());
        }
        let n = self.suites.len();
        for (i, suite) in self.suites.iter().enumerate() {
            card = card.child(self.suite(&l, suite, i, n));
        }
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = l.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        card.clip_rounded((radius - border).max(0.0)).key(self.key)
    }

    /// A suite's row, folding open to its tests.
    fn suite(&self, l: &Looks, suite: &TestSuite, i: usize, n: usize) -> El {
        let open = self.open.contains(&suite.name);
        let failing = suite.failing();
        let mut node = Node::new(&["div", "iro-test-suite"])
            .flag("data-failing", failing)
            .nth(i, n);
        if i > 0 {
            node.prev = Some(Box::new(Node::new(&["div", "iro-test-suite"])));
        }
        let s = l.part(node);
        let t = Looks::of(
            &s.rest,
            Node::new(&["button", "iro-test-suite-trigger"]).flag("data-panel-open", open),
        );
        let name = t.part(Node::new(&["span", "iro-test-suite-name"]));
        let tally = t.part(Node::new(&["span", "iro-test-suite-tally"]));
        let passed = suite.tests.iter().filter(|t| t.status == TestStatus::Passed).count();
        let face = decorate(row(), &t)
            .self_stretch()
            .child(chevron(&t))
            .child(hovered(&name, &suite.name).truncate().grow(1.0).min_w(0.0))
            .child(
                decorate(row(), &tally)
                    .children(dot(&tally))
                    .child(words(&tally.rest, &format!("{passed}/{}", suite.tests.len()))),
            );
        let mut d = headless::Disclosure::new(format!("{}-{i}", self.key), open)
            .label(suite.name.clone())
            .trigger(face);
        if open {
            let p = s.part(Node::new(&["div", "iro-test-suite-panel"]).flag("data-open", true));
            let ul = p.part(Node::new(&["ul", "iro-test-suite-tests"]));
            let count = suite.tests.len();
            let mut tests = decorate(col(), &ul).items_stretch();
            for (k, test) in suite.tests.iter().enumerate() {
                tests = tests.child(case(&ul, test, k, count));
            }
            d = d.content(unfold(decorate(col(), &p), &p.rest, tests, &ul.rest));
        }
        if let Some(f) = &self.toggle {
            d = f(d, suite.name.clone());
        }
        let (trigger, panel) = d.build_parts();
        decorate(col(), &s).items_stretch().child(trigger).children(panel)
    }
}

/// One test: its status icon, name and time, and its error under it.
fn case(ul: &Looks, test: &TestCase, k: usize, n: usize) -> El {
    let c = ul.part(
        Node::new(&["li", "iro-test-case"])
            .attr("data-status", Some(test.status.name()))
            .nth(k, n),
    );
    let r = c.part(Node::new(&["span", "iro-test-case-row"]));
    let il = r.part(Node::new(&["span", "iro-test-case-icon"]));
    let mark = match test.status {
        TestStatus::Passed => glyph(&il, &["svg", "iro-icon", "iro-glyph"], &icons::CHECK_CIRCLE, 16.0),
        TestStatus::Failed => glyph(&il, &["svg", "iro-icon", "iro-glyph"], &icons::ALERT_CIRCLE, 16.0),
        TestStatus::Skipped => glyph(&il, &["svg", "iro-icon", "iro-glyph"], &icons::MINUS, 16.0),
        TestStatus::Running => Spinner::new().build(&il.rest),
    };
    let icon = decorate(row(), &il).child(mark).role("img").label(test.status.label());
    let nl = r.part(Node::new(&["span", "iro-test-case-name"]));
    let mut line = decorate(row(), &r)
        .child(icon)
        .child(words(&nl.rest, &test.name).wrap().grow(1.0).min_w(0.0));
    if let Some(ms) = test.duration {
        let tl = r.part(Node::new(&["span", "iro-test-case-time"]));
        line = line.child(words(&tl.rest, &duration_text(ms)));
    }
    let mut e = decorate(col(), &c).items_stretch().child(line);
    if let Some(err) = &test.error {
        let el_ = c.part(Node::new(&["div", "iro-test-case-error"]));
        e = e.child(
            decorate(col(), &el_)
                .items_stretch()
                .child(words(&el_.rest, err).wrap_anywhere()),
        );
    }
    e
}

/// Clean's dot before what `parent` holds (a count, a failing suite's tally, a WebPreview's bar), drawn from its
/// `::before`; elsewhere nothing.
pub(super) fn dot(parent: &Looks) -> Option<El> {
    let d = parent.rest.child(parent.rest.node().pseudo("before"));
    d.get("content")?;
    let l = Looks {
        rest: d.clone(),
        hover: d.clone(),
        active: d.clone(),
        focus: d,
        group: true,
    };
    Some(decorate(el(), &l).a11y_hidden())
}

#[cfg(test)]
mod tests {
    #[test]
    fn durations_read_in_ms_then_seconds() {
        assert_eq!(super::duration_text(4.0), "4 ms");
        assert_eq!(super::duration_text(999.4), "999 ms");
        assert_eq!(super::duration_text(1340.0), "1.3 s");
    }
}
