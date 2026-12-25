//! PromptInput: the box to ask in. The text grows with what's typed; Enter sends and Shift+Enter starts a new line
//! (Rune's text field leaves a composing input method alone). Attachments sit above the text, the app's tools
//! (attach, a mode picker) in the bar under it, and the send button turns into a stop button while an answer
//! streams. Mirrors `web/src/components/prompt-input/PromptInput.tsx`.
//! shortcut: clean's lift while the text has focus (a soft shadow under the box) and its send, stop and attach
//! arrivals (keyframes the cascade doesn't read) aren't drawn; only the focused edge is. Add them once Rune draws a
//! shadow while focus is inside and the cascade reads keyframes.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, IntoPressHandler, ScrollSpec, TextEdit, Tx, col, row, text_input};

use super::attachment::Attachment;
use super::field_ring::focus_within;
use super::icon_button::{IconButton, IconVariant};
use crate::Within;
use crate::icons;
use crate::paint::{Looks, decorate, font, ink};

/// What Enter or the send button hands the app: the text to send, or, while an answer streams, the text to keep
/// for later (a queue). Clearing the box is up to the app.
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum PromptSend {
    Submit(String),
    Queue(String),
}

/// Wires the text and the send button to the app, while an answer streams or not.
type Wire = Box<dyn FnOnce(El, IconButton, bool) -> (El, IconButton)>;
type Tools = Box<dyn FnOnce(&Rc<Computed>) -> Vec<El>>;

/// A message box with attachments, tools and a send button: `PromptInput::new("prompt", &edit).on_send(…)`.
pub struct PromptInput<'a> {
    key: String,
    edit: &'a TextEdit,
    placeholder: String,
    label: String,
    streaming: bool,
    disabled: bool,
    max_rows: usize,
    attachments: Vec<Attachment>,
    tools: Option<Tools>,
    send_label: String,
    stop_label: String,
    send: Option<Wire>,
    stop: Option<Box<dyn FnOnce(IconButton) -> IconButton>>,
}

impl<'a> PromptInput<'a> {
    /// A box over `edit`, keyed `key`.
    pub fn new(key: impl Into<String>, edit: &'a TextEdit) -> PromptInput<'a> {
        PromptInput {
            key: key.into(),
            edit,
            placeholder: "Ask anything".into(),
            label: "Message".into(),
            streaming: false,
            disabled: false,
            max_rows: 8,
            attachments: Vec::new(),
            tools: None,
            send_label: "Send".into(),
            stop_label: "Stop".into(),
            send: None,
            stop: None,
        }
    }

    /// Binds the box to the `TextEdit` in the app's state, and calls `f` on Enter or the send button. While an
    /// answer streams Enter hands the text as [`PromptSend::Queue`]; an app without a queue lets it wait.
    pub fn on_send<S: 'static>(
        mut self,
        edit: impl for<'b> Fn(&'b mut S) -> &'b mut TextEdit + Clone + 'static,
        f: impl Fn(&mut S, PromptSend) + 'static,
    ) -> PromptInput<'a> {
        let f = Rc::new(f);
        self.send = Some(Box::new(move |input, button, streaming| {
            let go = {
                let (edit, f) = (edit.clone(), f.clone());
                move |s: &mut S| {
                    let text = edit(s).text.clone();
                    if text.trim().is_empty() {
                        return;
                    }
                    f(
                        s,
                        if streaming {
                            PromptSend::Queue(text)
                        } else {
                            PromptSend::Submit(text)
                        },
                    );
                }
            };
            let enter = go.clone();
            let input = input.on_edit(edit).on_submit(move |s: &mut S, _: &mut Tx| enter(s));
            // The stop button keeps its own press.
            (input, if streaming { button } else { button.on_press(go) })
        }));
        self
    }

    /// Called by the stop button while an answer streams.
    pub fn on_stop<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> PromptInput<'a> {
        self.stop = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    pub fn placeholder(mut self, p: impl Into<String>) -> PromptInput<'a> {
        self.placeholder = p.into();
        self
    }

    /// Names the text box (default "Message").
    pub fn label(mut self, l: impl Into<String>) -> PromptInput<'a> {
        self.label = l.into();
        self
    }

    /// An answer is streaming: the send button becomes a stop button.
    pub fn streaming(mut self, on: bool) -> PromptInput<'a> {
        self.streaming = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> PromptInput<'a> {
        self.disabled = on;
        self
    }

    /// The most rows the text grows to before it scrolls (default 8).
    pub fn max_rows(mut self, rows: usize) -> PromptInput<'a> {
        self.max_rows = rows;
        self
    }

    /// Above the text: Attachment chips.
    pub fn attachments(mut self, chips: Vec<Attachment>) -> PromptInput<'a> {
        self.attachments = chips;
        self
    }

    /// At the start of the bar: an attach button, a mode picker, built where they sit (clean rounds an icon
    /// button there).
    pub fn tools(mut self, tools: impl FnOnce(&Rc<Computed>) -> Vec<El> + 'static) -> PromptInput<'a> {
        self.tools = Some(Box::new(tools));
        self
    }

    /// The buttons' names (default "Send" and "Stop").
    pub fn button_labels(mut self, send: impl Into<String>, stop: impl Into<String>) -> PromptInput<'a> {
        self.send_label = send.into();
        self.stop_label = stop.into();
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let mut node = Node::new(&["form", "iro-prompt-input"]).flag("data-disabled", self.disabled);
        // Clean's corner is one sum with a `/` in it (the control's half plus the padding), which the shorthand
        // reads as its slash between widths and heights; each corner gets the sum itself.
        let corner = within.computed().child(node.clone()).get("border-radius");
        if let Some(v) = corner.filter(|v| v.starts_with("calc(") && v.contains(" / ")) {
            for k in [
                "border-top-left-radius",
                "border-top-right-radius",
                "border-bottom-right-radius",
                "border-bottom-left-radius",
            ] {
                node = node.style(k, v.to_string());
            }
        }
        let l = Looks::of(within.computed(), node.clone());
        let mut form = decorate(col(), &l);
        if !self.attachments.is_empty() {
            let chips = l.part(Node::new(&["div", "iro-prompt-input-attachments"]));
            let at = chips.rest.clone();
            form = form.child(
                decorate(row(), &chips)
                    .flex_wrap()
                    .children(self.attachments.into_iter().map(|a| a.build(&at))),
            );
        }

        // The text: a TextArea of one row that grows, without a box of its own (`.iro-prompt-input-text`).
        let t = l.rest.child(
            Node::new(&["textarea", "iro-text-area", "iro-prompt-input-text"]).state(Ps::Disabled, self.disabled),
        );
        let style = font(&t);
        let line = if style.line_height > 0.0 {
            style.line_height
        } else {
            style.size * 1.25
        };
        let pad = |p: &str| t.length(p, 0.0).unwrap_or(0.0);
        let ph = t.child(t.node().clone().pseudo("placeholder"));
        let input = text_input(self.edit, style)
            .key(self.key.clone())
            .w_full()
            .color(ink(&t, "color"))
            .caret_color(ink(&t, "caret-color"))
            .placeholder(self.placeholder, ink(&ph, "color"))
            .label(self.label)
            .no_focus_ring()
            .disabled(self.disabled);

        let filled = !self.edit.text.trim().is_empty() && !self.disabled;
        let button = if self.streaming {
            let b = IconButton::new(&icons::STOP, self.stop_label)
                .variant(IconVariant::Secondary)
                .key(format!("{}-stop", self.key));
            match self.stop {
                Some(stop) => stop(b),
                None => b,
            }
        } else {
            IconButton::new(&icons::ARROW_UP, self.send_label)
                .variant(IconVariant::Primary)
                .key(format!("{}-send", self.key))
                .disabled(!filled)
        };
        let (input, button) = match self.send {
            Some(wire) if !self.disabled => wire(input, button, self.streaming),
            _ => (input, button),
        };
        let words = decorate(col(), &Looks::of(&l.rest, t.node().clone()))
            .w_full()
            .max_h(line * self.max_rows as f32 + pad("padding-top") + pad("padding-bottom"))
            .scroll(ScrollSpec::default())
            .child(input);
        form = form.child(words);

        let bar = l.part(Node::new(&["div", "iro-prompt-input-bar"]));
        let tools = bar.part(Node::new(&["div", "iro-prompt-input-tools"]));
        let made = self.tools.map(|f| f(&tools.rest)).unwrap_or_default();
        form = form.child(
            decorate(row(), &bar)
                .child(decorate(row(), &tools).min_w(0.0).children(made))
                .child(button.build(&bar.rest)),
        );
        focus_within(within.computed(), node, &l, form)
    }
}
