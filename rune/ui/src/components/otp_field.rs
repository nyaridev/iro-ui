//! OtpField: a one-time code, one box per character. Typing moves to the next box, Backspace to the one before, the
//! arrow keys between them, and pasting fills them all. Mirrors `web/src/components/otp-field/OtpField.tsx` (Base
//! UI's OTP field); here each box is a focusable element that takes the keys itself.
//! shortcut: no IME, no system code autofill and no Paste from a menu (the boxes aren't text inputs; Ctrl or Cmd+V
//! pastes), and clean's digit doesn't rise into
//! place; upgrade with a Rune text input that can be one character wide.

use std::rc::Rc;

use iro_style::{Node, Ps};
use rune::{El, Key, KeyEvent, Tx, el, row, text};

use crate::Within;
use crate::paint::{Looks, color, decorate, font, ink};

/// The code typed so far, and which box has the focus.
#[derive(Clone, Debug, Default, PartialEq, Eq)]
pub struct OtpState {
    pub value: String,
    focus: Option<usize>,
}

impl OtpState {
    pub fn new(value: impl Into<String>) -> OtpState {
        OtpState {
            value: value.into(),
            focus: None,
        }
    }
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut OtpState>;
type Done<S> = Rc<dyn Fn(&mut S, String)>;

/// Boxes for a one-time code.
pub struct OtpField<'a> {
    key: String,
    state: &'a OtpState,
    length: usize,
    group: Option<usize>,
    letters: bool,
    mask: bool,
    invalid: bool,
    disabled: bool,
    label: Option<String>,
    wire: Option<Wire<'a>>,
}

/// The app's handlers on box `i`.
type Wire<'a> = Box<dyn Fn(usize, El, &Code) -> El + 'a>;

/// What the keys need to know about the field.
#[derive(Clone)]
pub struct Code {
    key: String,
    length: usize,
    letters: bool,
}

impl Code {
    fn box_key(&self, i: usize) -> String {
        format!("{}-{i}", self.key)
    }

    /// The characters of `t` a box takes: digits, and letters when it takes them.
    fn accept(&self, t: &str) -> Vec<char> {
        t.chars()
            .filter(|c| c.is_ascii_digit() || (self.letters && c.is_ascii_alphabetic()))
            .collect()
    }
}

impl<'a> OtpField<'a> {
    /// Six digits.
    pub fn new(key: impl Into<String>, state: &'a OtpState) -> OtpField<'a> {
        OtpField {
            key: key.into(),
            state,
            length: 6,
            group: None,
            letters: false,
            mask: false,
            invalid: false,
            disabled: false,
            label: None,
            wire: None,
        }
    }

    /// How many characters.
    pub fn length(mut self, n: usize) -> OtpField<'a> {
        self.length = n.max(1);
        self
    }

    /// Puts a gap after this many boxes: 3 for "123 456".
    pub fn group(mut self, n: usize) -> OtpField<'a> {
        self.group = Some(n);
        self
    }

    /// Takes letters as well as digits.
    pub fn alphanumeric(mut self, on: bool) -> OtpField<'a> {
        self.letters = on;
        self
    }

    /// Hides what's typed, like a password.
    pub fn mask(mut self, on: bool) -> OtpField<'a> {
        self.mask = on;
        self
    }

    pub fn invalid(mut self, on: bool) -> OtpField<'a> {
        self.invalid = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> OtpField<'a> {
        self.disabled = on;
        self
    }

    /// What the code is, for screen readers ("Verification code").
    pub fn label(mut self, l: impl Into<String>) -> OtpField<'a> {
        self.label = Some(l.into());
        self
    }

    /// Binds it to its state in the app's; `done` hears the code once every box is filled.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut OtpState + 'static,
        done: impl Fn(&mut S, String) + 'static,
    ) -> OtpField<'a> {
        let lens: Lens<S> = Rc::new(state);
        let done: Done<S> = Rc::new(done);
        self.wire = Some(Box::new(move |i, b, code| wire(i, b, code, lens.clone(), done.clone())));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let code = Code {
            key: self.key.clone(),
            length: self.length,
            letters: self.letters,
        };
        let root = Node::new(&["div", "iro-otp-field"]).flag("data-invalid", self.invalid);
        let l = Looks::of(within.computed(), root.clone());
        let group = within.computed().child(root);
        let chars: Vec<char> = self.state.value.chars().collect();
        let name = self.label.clone().unwrap_or_else(|| "Code".into());
        let mut out = decorate(row(), &l).role("group");
        if let Some(n) = &self.label {
            out = out.label(n.clone());
        }
        let mut prev = None;
        for i in 0..self.length {
            let n = self.length;
            let ends_group = self.group.is_some_and(|g| (i + 1) % g == 0 && i + 1 < n);
            let starts_group = i == 0 || self.group.is_some_and(|g| i % g == 0);
            let focused = self.state.focus == Some(i) && !self.disabled;
            let mut node = Node::new(&["input", "iro-otp-field-box"])
                .attr("aria-invalid", self.invalid.then_some("true"))
                .flag("data-group-end", ends_group)
                .flag("data-filled", i < chars.len())
                .state(Ps::Disabled, self.disabled)
                .state(Ps::Focus, focused)
                .state(Ps::FocusVisible, focused);
            // clean's group corners: `:not(a + a)` and `:has(+ a)`, which the cascade can't read, given inline.
            // In a style that rounds every box they're the same corners it already has.
            if starts_group {
                node = node
                    .style("border-top-left-radius", "var(--iro-radius-md)")
                    .style("border-bottom-left-radius", "var(--iro-radius-md)");
            }
            if ends_group || i + 1 == n {
                node = node
                    .style("border-top-right-radius", "var(--iro-radius-md)")
                    .style("border-bottom-right-radius", "var(--iro-radius-md)");
            }
            let slot = group.slot(i, n, prev.take());
            let b = Looks::of(&slot, node.clone());
            prev = Some(Node {
                nth: None,
                states: Default::default(),
                ..node
            });
            let shown = chars.get(i).map(|c| if self.mask { '•' } else { *c });
            let mut cell = decorate(row(), &b).justify_center().items_center().no_focus_ring();
            match shown {
                Some(c) => {
                    cell = cell.child(text(c.to_string()).font(font(&b.rest)).color(ink(&b.rest, "color")));
                }
                // The caret, where the next character goes.
                None if focused => {
                    let caret = b.rest.color("caret-color").map_or_else(|| ink(&b.rest, "color"), color);
                    let h = font(&b.rest).size;
                    cell = cell.child(el().w(1.5).h(h).fill(caret));
                }
                None => {}
            }
            cell = cell
                .key(code.box_key(i))
                .role("textbox")
                .label(format!("{name}, {} of {n}", i + 1))
                .disabled(self.disabled);
            if let Some(w) = &self.wire
                && !self.disabled
            {
                cell = w(i, cell.focusable(true), &code);
            }
            out = out.child(cell);
        }
        out
    }
}

/// One box's keys, paste, press and focus.
fn wire<S: 'static>(i: usize, b: El, code: &Code, lens: Lens<S>, done: Done<S>) -> El {
    let (c1, c3) = (code.clone(), code.clone());
    let (l1, l3, l4) = (lens.clone(), lens.clone(), lens);
    b.on_key(move |s: &mut S, ev: &KeyEvent, tx: &mut Tx| {
        // A paste reaches the window's root, not the focused element: the boxes read the clipboard on its keys.
        let paste = matches!(&ev.key, Key::Text(t) if t.eq_ignore_ascii_case("v")) && (ev.mods.cmd || ev.mods.ctrl);
        if paste {
            let (code, lens, done) = (c1.clone(), l1.clone(), done.clone());
            tx.read_clipboard(move |s: &mut S, content, tx: &mut Tx| {
                paste_code(s, content.text(), tx, &code, &lens, &done)
            });
            return true;
        }
        key(s, ev, tx, i, &c1, &l1, &done)
    })
    // A press past what's typed lands on the first empty box.
    .on_press(move |s: &mut S, tx: &mut Tx| {
        let len = l3(s).value.chars().count();
        tx.focus(c3.box_key(i.min(len).min(c3.length - 1)), true);
    })
    .on_focus_change(move |s: &mut S, on, _: &mut Tx| {
        let st = l4(s);
        if on {
            st.focus = Some(i);
        } else if st.focus == Some(i) {
            st.focus = None;
        }
    })
}

/// Fills the boxes from pasted text, from the first.
fn paste_code<S>(s: &mut S, t: &str, tx: &mut Tx, code: &Code, lens: &Lens<S>, done: &Done<S>) {
    let st = lens(s);
    st.value = code.accept(t).into_iter().take(code.length).collect();
    let len = st.value.chars().count();
    let full = (len == code.length).then(|| st.value.clone());
    tx.focus(code.box_key(len.min(code.length - 1)), true);
    if let Some(v) = full {
        done(s, v);
    }
}

fn key<S>(s: &mut S, ev: &KeyEvent, tx: &mut Tx, i: usize, code: &Code, lens: &Lens<S>, done: &Done<S>) -> bool {
    let st = lens(s);
    let mut chars: Vec<char> = st.value.chars().collect();
    let last = code.length - 1;
    let to = match &ev.key {
        Key::Text(t) if !ev.mods.cmd && !ev.mods.ctrl => {
            let Some(c) = code.accept(t).into_iter().next() else {
                return true;
            };
            let at = i.min(chars.len());
            if at < chars.len() {
                chars[at] = c;
            } else {
                chars.push(c);
            }
            (at + 1).min(last)
        }
        Key::Backspace => {
            if i < chars.len() {
                chars.remove(i);
                i
            } else {
                chars.pop();
                chars.len().min(i.saturating_sub(1))
            }
        }
        Key::Left => i.saturating_sub(1),
        Key::Right => (i + 1).min(chars.len()).min(last),
        Key::Home => 0,
        Key::End => chars.len().min(last),
        _ => return false,
    };
    let filled = matches!(ev.key, Key::Text(_)) && chars.len() == code.length;
    st.value = chars.into_iter().collect();
    let value = st.value.clone();
    tx.focus(code.box_key(to), true);
    if filled {
        done(s, value);
    }
    true
}
