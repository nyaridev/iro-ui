//! StackTrace: a JavaScript error and its stack, read into frames: the message in the danger color, then each frame's
//! function and place. Frames from dependencies and the runtime fold away behind one button, and with
//! `on_open_frame` a frame's place opens it (in an editor, a source view). Mirrors
//! `web/src/components/stack-trace/StackTrace.tsx`.
//!
//! shortcut: clean's unfolded frames show at once instead of coming into focus one after another; stagger them once
//! Rune plays a keyframe on an inserted row after a delay.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, TextDecoration, Tx, TxHandler, col, row, text};

use super::{CopyButton, CopyState, glyph};
use crate::paint::{Looks, decorate, font, ink, own_focus_ring};
use crate::{Within, headless, icons};

pub use stack::{StackFrame, parse_stack};

type Open = Rc<dyn Fn(&StackFrame) -> TxHandler>;
type Copy<'a> = Box<dyn FnOnce(CopyButton<'a>) -> CopyButton<'a> + 'a>;

/// An error message over its stack frames: `StackTrace::new("trace", &error.stack, &copy).build(look)`.
pub struct StackTrace<'a> {
    key: String,
    stack: &'a str,
    copy: &'a CopyState,
    wire: Option<Copy<'a>>,
    show_internal: bool,
    toggle: Option<TxHandler>,
    open: Option<Open>,
}

impl<'a> StackTrace<'a> {
    /// `stack` is the raw trace, as `error.stack` gives it; `copy` is its copy button's state.
    pub fn new(key: impl Into<String>, stack: &'a str, copy: &'a CopyState) -> StackTrace<'a> {
        StackTrace {
            key: key.into(),
            stack,
            copy,
            wire: None,
            show_internal: false,
            toggle: None,
            open: None,
        }
    }

    /// Binds the copy button to its state in the app's.
    pub fn on_copy<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut CopyState + Clone + 'static,
    ) -> StackTrace<'a> {
        self.wire = Some(Box::new(move |b| b.on_copy(state)));
        self
    }

    /// Shows dependency and runtime frames (default false); `toggle` gets what the fold button asks for.
    pub fn show_internal<S: 'static>(mut self, on: bool, toggle: impl Fn(&mut S, bool) + 'static) -> StackTrace<'a> {
        self.show_internal = on;
        self.toggle = Some(TxHandler::new(move |s: &mut S, _: &mut Tx| toggle(s, !on)));
        self
    }

    /// Opens a frame's file; each place becomes a button.
    pub fn on_open_frame<S: 'static>(mut self, f: impl Fn(&mut S, &StackFrame) + 'static) -> StackTrace<'a> {
        let f = Rc::new(f);
        self.open = Some(Rc::new(move |frame: &StackFrame| {
            let (f, frame) = (f.clone(), frame.clone());
            TxHandler::new(move |s: &mut S, _: &mut Tx| f(s, &frame))
        }));
        self
    }

    pub fn build(mut self, within: &impl Within) -> El {
        let (message, frames) = parse_stack(self.stack);
        let internal = frames.iter().filter(|f| f.internal).count();
        let shown: Vec<&StackFrame> = frames.iter().filter(|f| self.show_internal || !f.internal).collect();
        let l = Looks::of(within.computed(), Node::new(&["figure", "iro-stack-trace"]));

        // The head: the danger mark and the message, their first line on the copy button's middle.
        let h = l.part(Node::new(&["figcaption", "iro-stack-trace-head"]));
        let svg = Node::new(&["svg", "iro-icon", "iro-glyph"]);
        let mark = glyph(&h, &svg.names, &icons::ALERT_CIRCLE, 16.0).mt(h
            .rest
            .child(svg)
            .length("margin-top", 0.0)
            .unwrap_or(0.0));
        let m = h.part(Node::new(&["span", "iro-stack-trace-message"]));
        let control = m.rest.length("--iro-control-sm", 0.0).unwrap_or(28.0);
        let first = ((control - font(&m.rest).line_height) / 2.0).max(0.0);
        let shown_message = if message.is_empty() { "Error" } else { &message };
        let mut copy = CopyButton::new(format!("{}-copy", self.key), self.stack, self.copy).label("Copy stack trace");
        if let Some(w) = self.wire.take() {
            copy = w(copy);
        }
        let head = decorate(row(), &h)
            .child(mark)
            .child(
                words(&m.rest, shown_message)
                    .wrap_anywhere()
                    .grow(1.0)
                    .min_w(0.0)
                    .pt(first),
            )
            .child(copy.build(&h.rest));

        let list = l.part(Node::new(&["ol", "iro-stack-trace-frames"]));
        let mut ol = decorate(col(), &list).items_stretch();
        let n = shown.len();
        for (i, frame) in shown.into_iter().enumerate() {
            ol = ol.child(self.frame(&list, frame, i, n));
        }

        let mut root = decorate(col(), &l)
            .items_stretch()
            .role("figure")
            .label(shown_message.to_string())
            .key(self.key.clone())
            .child(head)
            .child(ol);
        if internal > 0 {
            let t = Looks::of(&l.rest, Node::new(&["button", "iro-stack-trace-toggle"]));
            let label = format!(
                "{} {internal} internal {}",
                if self.show_internal { "Hide" } else { "Show" },
                if internal == 1 { "frame" } else { "frames" }
            );
            let content = decorate(row(), &t)
                .items_center()
                .child(words(&t.rest, &label).group_color(ink(&t.hover, "color")))
                .key(format!("{}-toggle", self.key));
            let mut b = headless::Button::new(content.w_full().ml(0.0).mr(0.0));
            if let Some(toggle) = self.toggle.take() {
                b = b.on_press(toggle);
            }
            // Clean's is a block as wide as the list's rows (`calc(100% - 2 * space-1)` between its side margins),
            // the others hug their words: the side margins go on a holder, which the width then fills.
            let side = |s: &str| t.rest.length(&format!("margin-{s}"), 0.0).unwrap_or(0.0);
            let holder = row().pl(side("left")).pr(side("right"));
            root = root.child(if t.rest.is("display", "block") {
                holder.self_stretch().child(b.build())
            } else {
                holder.self_start().child(b.build())
            });
        }
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = l.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        root.clip_rounded((radius - border).max(0.0))
    }

    /// One frame: its function and place, a button when frames open. Clean presses the whole row; the others the
    /// place alone, underlined.
    fn frame(&self, list: &Looks, frame: &StackFrame, i: usize, n: usize) -> El {
        let opens = self.open.is_some();
        let place_node = Node::new(&[if opens { "button" } else { "span" }, "iro-stack-trace-place"]);
        let node = Node::new(&["li", "iro-stack-trace-frame"])
            .flag("data-internal", frame.internal)
            .nth(i, n);
        let node = if opens { node.has(place_node.clone()) } else { node };
        let f = Looks::of(&list.rest, node.clone());
        let fl = f.part(Node::new(&["span", "iro-stack-trace-fn"]));
        let pl = f.part(place_node.clone());
        let place = frame.place();
        let gap = ch(&f.rest, "column-gap");
        let mut name = words(&fl.rest, frame.function.as_deref().unwrap_or("(anonymous)"));
        let mut where_ = words(&pl.rest, &place).wrap_anywhere().min_w(0.0);
        let hover = (ink(&fl.hover, "color"), ink(&pl.hover, "color"));
        if hover.0 != ink(&fl.rest, "color") {
            name = name.group_color(hover.0);
        }
        if pl
            .rest
            .get("text-decoration-line")
            .is_some_and(|d| d.contains("underline"))
            || pl.rest.get("text-decoration").is_some_and(|d| d.contains("underline"))
        {
            let offset = pl.rest.length("text-underline-offset", 0.0).unwrap_or(0.0);
            where_ = where_.text_decoration(TextDecoration::underline(0..place.len()).dotted().offset(offset));
        }
        let row_press = pl
            .rest
            .child(place_node.pseudo("after"))
            .get("position")
            .is_some_and(|p| &*p == "absolute");
        let mut e = decorate(row(), &f).flex_wrap().items_baseline().gaps(0.0, gap);
        if let (Some(open), true) = (&self.open, opens) {
            if row_press {
                // The place answers for its whole row.
                if hover.1 != ink(&pl.rest, "color") {
                    where_ = where_.group_color(hover.1);
                }
                let place_el = decorate(row(), &pl).items_center().child(where_);
                e = e.child(name).child(place_el).label(format!("Open {place}"));
                // `:has(> :focus-visible)`: the ring is the row's while its place has the keyboard.
                e = own_focus_ring(e, &list.rest, node.has(place_node.state(Ps::FocusVisible, true)));
                return headless::Button::new(e.key(format!("{}-frame-{i}", self.key)))
                    .on_press(open(frame))
                    .build();
            }
            let place_l = Looks::of(&f.rest, place_node);
            let lit = ink(&place_l.hover, "color");
            if lit != ink(&place_l.rest, "color") {
                where_ = where_.group_color(lit);
            }
            let place_el = decorate(row(), &place_l)
                .items_center()
                .child(where_)
                .key(format!("{}-frame-{i}", self.key));
            let b = headless::Button::new(place_el).on_press(open(frame)).build();
            return e.child(name).child(b);
        }
        e.child(name).child(decorate(row(), &pl).child(where_))
    }
}

/// A length in `ch`, which the cascade doesn't read: the mono font's advance is 0.6em.
fn ch(c: &Computed, prop: &str) -> f32 {
    c.get(prop)
        .and_then(|v| v.strip_suffix("ch").and_then(|n| n.trim().parse::<f32>().ok()))
        .map_or_else(|| c.length(prop, 0.0).unwrap_or(0.0), |n| n * 0.6 * c.font_size())
}

fn words(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color"))
}

/// The trace reader (`web/src/components/stack-trace/stack.ts`): the V8 form ("    at fn (file:line:col)",
/// Chromium and Node) and the SpiderMonkey and JavaScriptCore form ("fn@file:line:col", Firefox and Safari). Frames
/// from dependencies and the runtime are marked internal, so the reader's own code stands out.
mod stack {
    /// One frame of a trace.
    #[derive(Clone, Debug, Default, PartialEq, Eq)]
    pub struct StackFrame {
        /// The function, when the trace names one.
        pub function: Option<String>,
        pub file: String,
        pub line: Option<u32>,
        pub column: Option<u32>,
        /// From a dependency or the runtime, not the app's own code.
        pub internal: bool,
    }

    impl StackFrame {
        /// `file:line:column`, as far as the trace gives it.
        pub fn place(&self) -> String {
            let mut s = self.file.clone();
            for n in [self.line, self.column].into_iter().flatten() {
                s.push_str(&format!(":{n}"));
            }
            s
        }
    }

    /// Splits a trailing `:123` off, when there is one after a non-empty rest.
    fn number_off(s: &str) -> Option<(&str, u32)> {
        let at = s.rfind(':')?;
        let (rest, digits) = (&s[..at], &s[at + 1..]);
        if rest.is_empty() || digits.is_empty() || !digits.bytes().all(|b| b.is_ascii_digit()) {
            return None;
        }
        Some((rest, digits.parse().ok()?))
    }

    /// A place's file, line and column: the last two `:numbers` are the line and column.
    fn place(s: &str) -> Option<(String, Option<u32>, Option<u32>)> {
        let (file, line, column) = match number_off(s) {
            Some((rest, last)) => match number_off(rest) {
                Some((file, line)) => (file, Some(line), Some(last)),
                None => (rest, Some(last), None),
            },
            None => (s, None, None),
        };
        (!file.is_empty()).then(|| (file.to_string(), line, column))
    }

    fn internal(file: &str) -> bool {
        file.contains("node_modules")
            || file.starts_with("node:")
            || file.starts_with("internal/")
            || file == "<anonymous>"
            || file == "native"
    }

    fn frame(function: Option<&str>, at: &str) -> Option<StackFrame> {
        let (file, line, column) = place(at)?;
        Some(StackFrame {
            function: function.map(str::trim).filter(|f| !f.is_empty()).map(String::from),
            internal: internal(&file),
            file,
            line,
            column,
        })
    }

    /// `    at fn (place)` or `    at place`.
    fn v8(line: &str) -> Option<StackFrame> {
        let rest = line.trim_start().strip_prefix("at ")?;
        let rest = rest.strip_suffix(')').unwrap_or(rest);
        match rest.find(" (") {
            Some(at) if at > 0 => frame(Some(&rest[..at]), &rest[at + 2..]),
            _ => frame(None, rest),
        }
    }

    /// `fn@place`.
    fn gecko(line: &str) -> Option<StackFrame> {
        let (function, at) = line.split_once('@')?;
        frame(Some(function), at)
    }

    /// The error's first lines and its frames; lines that aren't frames are skipped.
    pub fn parse_stack(stack: &str) -> (String, Vec<StackFrame>) {
        let mut frames = Vec::new();
        let mut message: Vec<&str> = Vec::new();
        for line in stack.lines() {
            match v8(line).or_else(|| gecko(line)) {
                Some(f) => frames.push(f),
                None if frames.is_empty() && !line.trim().is_empty() => message.push(line.trim()),
                None => {}
            }
        }
        (message.join(" "), frames)
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn reads_a_v8_trace() {
            let (message, frames) = parse_stack(
                "TypeError: Cannot read properties of undefined (reading 'map')\n    at toCsv (/app/src/export.ts:42:15)\n    at /app/src/routes.ts:10:3\n    at run (/app/node_modules/server/index.js:88:9)",
            );
            assert_eq!(
                message,
                "TypeError: Cannot read properties of undefined (reading 'map')"
            );
            let got: Vec<_> = frames
                .iter()
                .map(|f| (f.function.as_deref(), f.file.as_str(), f.line, f.column, f.internal))
                .collect();
            assert_eq!(
                got,
                [
                    (Some("toCsv"), "/app/src/export.ts", Some(42), Some(15), false),
                    (None, "/app/src/routes.ts", Some(10), Some(3), false),
                    (
                        Some("run"),
                        "/app/node_modules/server/index.js",
                        Some(88),
                        Some(9),
                        true
                    ),
                ]
            );
        }

        #[test]
        fn reads_a_firefox_trace() {
            let (_, frames) =
                parse_stack("toCsv@http://localhost:3000/src/export.ts:42:15\n@http://localhost:3000/main.ts:3:1");
            let got: Vec<_> = frames.iter().map(|f| (f.function.as_deref(), f.line)).collect();
            assert_eq!(got, [(Some("toCsv"), Some(42)), (None, Some(3))]);
        }

        #[test]
        fn marks_the_runtime_internal() {
            let (_, frames) =
                parse_stack("    at process.processTicksAndRejections (node:internal/process/task_queues:95:5)");
            assert_eq!(frames[0].file, "node:internal/process/task_queues");
            assert!(frames[0].internal);
        }
    }
}
