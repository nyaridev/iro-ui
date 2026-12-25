//! EnvironmentVariables: a project's settings as NAME = value rows. Secret values show as dots until revealed, one row
//! at a time or all at once, and every value can be copied. Bound with `editor` it's also the editor: values become
//! fields, rows can be removed, and a row at the end adds a variable once its name checks out. Mirrors
//! `web/src/components/environment-variables/EnvironmentVariables.tsx`; `names` is `names.ts`.
//!
//! shortcut: an editor row's reveal button sits after its field, where the web's is inside its end (TextField's end
//! takes text or an icon); and Enter in the add row's fields doesn't add (TextField's `on_commit` also fires on blur).
//! Move both once TextField takes a button at its end and a submit of its own.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, TextEdit, col, el, row, text};

use super::commit::words;
use super::{Button, Checkbox, CopyButton, CopyState, IconButton, IconSize, Size, Switch, SwitchSize, TextField};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

mod names;

use names::name_problem;

/// One variable: `EnvVariable::new("API_URL", "https://api.example.com")`, `.secret()` to hide it.
#[derive(Clone, Default)]
pub struct EnvVariable {
    /// Unique within the list.
    pub name: String,
    /// The text, which the editor's field edits; a secret's is secure (masked, never in undo or the screen reader).
    pub value: TextEdit,
    pub secret: bool,
}

impl EnvVariable {
    pub fn new(name: impl Into<String>, value: impl Into<String>) -> EnvVariable {
        EnvVariable {
            name: name.into(),
            value: TextEdit::new(value),
            secret: false,
        }
    }

    /// Hidden until revealed.
    pub fn secret(mut self) -> EnvVariable {
        self.secret = true;
        self.value.set_secure(true);
        self
    }
}

/// What a list keeps between frames, in the app's state: what's revealed, the copy button's check, and the add row.
#[derive(Default)]
pub struct EnvVarsState {
    /// The reveal-all switch.
    pub all: bool,
    /// The secrets revealed one at a time.
    pub shown: Vec<String>,
    /// The copy button that copied last, and its check.
    copied: String,
    copy: CopyState,
    /// The add row's name, value and secret box, and what's wrong with the name.
    pub name: TextEdit,
    pub value: TextEdit,
    pub secret: bool,
    pub problem: Option<String>,
}

impl EnvVarsState {
    /// Steps the copy button's check; true when it changed.
    pub fn poll(&mut self, clock: f64) -> bool {
        self.copy.poll(clock)
    }

    fn hidden(&self, v: &EnvVariable) -> bool {
        v.secret && !self.all && !self.shown.contains(&v.name)
    }
}

/// Masks every secret field the reveals don't show.
fn sync(state: &EnvVarsState, vars: &mut [EnvVariable]) {
    for v in vars.iter_mut().filter(|v| v.secret) {
        let shown = !state.hidden(v);
        v.value.set_revealed(shown);
    }
}

type StateLens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut EnvVarsState>;
type VarsLens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut Vec<EnvVariable>>;

/// What the controls do, in the app's state.
trait Wire {
    fn reveal_all(&self, s: Switch) -> Switch;
    fn reveal(&self, b: IconButton, name: &str) -> IconButton;
    fn copy<'a>(&self, b: CopyButton<'a>, name: &str) -> CopyButton<'a>;
    fn editing(&self) -> bool;
    fn value<'a>(&self, f: TextField<'a>, at: usize) -> TextField<'a>;
    fn remove(&self, b: IconButton, name: &str) -> IconButton;
    fn new_name<'a>(&self, f: TextField<'a>) -> TextField<'a>;
    fn new_value<'a>(&self, f: TextField<'a>) -> TextField<'a>;
    fn new_secret(&self, c: Checkbox) -> Checkbox;
    fn add(&self, b: Button) -> Button;
}

struct Wiring<S> {
    state: StateLens<S>,
    vars: Option<VarsLens<S>>,
}

impl<S: 'static> Wiring<S> {
    /// Runs `f` on the state, then masks the editor's fields to match.
    fn then_sync(&self, f: impl Fn(&mut EnvVarsState) + 'static) -> impl Fn(&mut S) + 'static {
        let (state, vars) = (self.state.clone(), self.vars.clone());
        move |s: &mut S| {
            f(state(s));
            if let Some(v) = &vars {
                let st = std::mem::take(state(s));
                sync(&st, v(s));
                *state(s) = st;
            }
        }
    }
}

impl<S: 'static> Wire for Wiring<S> {
    fn reveal_all(&self, s: Switch) -> Switch {
        s.on_toggle(self.then_sync(|st| st.all = !st.all))
    }

    fn reveal(&self, b: IconButton, name: &str) -> IconButton {
        let name = name.to_string();
        b.on_press(
            self.then_sync(move |st| match st.shown.iter().position(|n| *n == name) {
                Some(i) => _ = st.shown.remove(i),
                None => st.shown.push(name.clone()),
            }),
        )
    }

    fn copy<'a>(&self, b: CopyButton<'a>, name: &str) -> CopyButton<'a> {
        let (state, name) = (self.state.clone(), name.to_string());
        b.on_copy(move |s: &mut S| {
            let st = state(s);
            st.copied.clone_from(&name);
            &mut st.copy
        })
    }

    fn editing(&self) -> bool {
        self.vars.is_some()
    }

    fn value<'a>(&self, f: TextField<'a>, at: usize) -> TextField<'a> {
        match self.vars.clone() {
            Some(vars) => f.on_edit(move |s: &mut S| &mut vars(s)[at].value),
            None => f,
        }
    }

    fn remove(&self, b: IconButton, name: &str) -> IconButton {
        let (Some(vars), name) = (self.vars.clone(), name.to_string()) else {
            return b;
        };
        b.on_press(move |s: &mut S| vars(s).retain(|v| v.name != name))
    }

    fn new_name<'a>(&self, f: TextField<'a>) -> TextField<'a> {
        let state = self.state.clone();
        f.on_edit(move |s: &mut S| &mut state(s).name)
    }

    fn new_value<'a>(&self, f: TextField<'a>) -> TextField<'a> {
        let state = self.state.clone();
        f.on_edit(move |s: &mut S| &mut state(s).value)
    }

    fn new_secret(&self, c: Checkbox) -> Checkbox {
        let state = self.state.clone();
        c.on_toggle(move |s: &mut S| {
            let st = state(s);
            st.secret = !st.secret;
            st.value.set_secure(st.secret);
        })
    }

    fn add(&self, b: Button) -> Button {
        let (state, Some(vars)) = (self.state.clone(), self.vars.clone()) else {
            return b;
        };
        b.on_press(move |s: &mut S| {
            let st = std::mem::take(state(s));
            let list = vars(s);
            let name = st.name.text.trim().to_string();
            let taken: Vec<&str> = list.iter().map(|v| v.name.as_str()).collect();
            let problem = name_problem(&name, &taken);
            let mut st = st;
            if problem.is_none() {
                let mut v = EnvVariable::new(name, st.value.text.clone());
                if st.secret {
                    v = v.secret();
                }
                list.push(v);
                st.name.clear();
                st.value = TextEdit::default();
                st.secret = false;
                sync(&st, list);
            }
            st.problem = problem;
            *state(s) = st;
        })
    }
}

/// Name and value rows with masked secrets: `EnvironmentVariables::new("prod", &vars, &state).title("Production")`.
pub struct EnvironmentVariables<'a> {
    key: String,
    vars: &'a [EnvVariable],
    state: &'a EnvVarsState,
    title: Option<String>,
    reveal_label: String,
    wire: Option<Box<dyn Wire + 'a>>,
    /// The check of every copy button but the last one used: none.
    idle: CopyState,
}

impl<'a> EnvironmentVariables<'a> {
    pub fn new(key: impl Into<String>, vars: &'a [EnvVariable], state: &'a EnvVarsState) -> EnvironmentVariables<'a> {
        EnvironmentVariables {
            key: key.into(),
            vars,
            state,
            title: None,
            reveal_label: "Show values".into(),
            wire: None,
            idle: CopyState::default(),
        }
    }

    /// Over the rows: "Production", a file name.
    pub fn title(mut self, t: impl Into<String>) -> EnvironmentVariables<'a> {
        self.title = Some(t.into());
        self
    }

    /// The reveal-all switch's label (default "Show values").
    pub fn reveal_label(mut self, l: impl Into<String>) -> EnvironmentVariables<'a> {
        self.reveal_label = l.into();
        self
    }

    /// Binds the reveals and the copy buttons to the list's state in the app's.
    pub fn on_state<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut EnvVarsState + 'static,
    ) -> EnvironmentVariables<'a> {
        self.wire = Some(Box::new(Wiring::<S> {
            state: Rc::new(state),
            vars: None,
        }));
        self
    }

    /// Makes it an editor over the app's list: values become fields, rows can be removed and added.
    pub fn editor<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut EnvVarsState + 'static,
        vars: impl for<'b> Fn(&'b mut S) -> &'b mut Vec<EnvVariable> + 'static,
    ) -> EnvironmentVariables<'a> {
        self.wire = Some(Box::new(Wiring::<S> {
            state: Rc::new(state),
            vars: Some(Rc::new(vars)),
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let editing = self.wire.as_ref().is_some_and(|w| w.editing());
        let l = Looks::of(
            within.computed(),
            Node::new(&["section", "iro-env-vars"]).flag("data-editable", editing),
        );
        let secrets = self.vars.iter().any(|v| v.secret);
        let mut card = decorate(col(), &l).items_stretch().role("group");
        let head = Node::new(&["header", "iro-env-vars-head"]);
        let has_head = self.title.is_some() || secrets;
        if has_head {
            let h = l.part(head.clone());
            let mut top = decorate(row(), &h);
            if let Some(t) = &self.title {
                let tl = h.part(Node::new(&["span", "iro-env-vars-title"]));
                top = top.child(words(&tl.rest, t));
                card = card.label(t.clone());
            }
            top = top.child(el().grow(1.0));
            if secrets {
                let mut s = Switch::new(self.state.all)
                    .key(format!("{}-all", self.key))
                    .size(SwitchSize::Sm)
                    .label(self.reveal_label.clone());
                if let Some(w) = &self.wire {
                    s = w.reveal_all(s);
                }
                top = top.child(s.build(&h.rest));
            }
            card = card.child(top);
        }
        let mut list_node = Node::new(&["dl", "iro-env-vars-list"]).nth(usize::from(has_head), 2);
        if has_head {
            list_node.prev = Some(Box::new(head));
        }
        let dl = l.part(list_node);
        let mut list = decorate(col(), &dl).items_stretch();
        let n = self.vars.len();
        for (i, v) in self.vars.iter().enumerate() {
            list = list.child(self.row(&dl, v, i, n));
        }
        card = card.child(list);
        if editing {
            card = card.child(self.add_row(&l));
        }
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = l.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        card.clip_rounded((radius - border).max(0.0)).key(self.key)
    }

    /// NAME, then the value (or its field) with its buttons.
    fn row(&self, dl: &Looks, v: &EnvVariable, i: usize, n: usize) -> El {
        let hidden = self.state.hidden(v);
        let copied = self.state.copied == v.name && self.state.copy.copied();
        let mut node = Node::new(&["div", "iro-env-var"]).nth(i, n);
        if i > 0 {
            node.prev = Some(Box::new(Node::new(&["div", "iro-env-var"])));
        }
        if copied {
            node = node.has(Node::new(&["button", "iro-icon-button"]).flag("data-copied", true));
        }
        let r = Looks::of(&dl.rest, node);
        let nl = r.part(Node::new(&["dt", "iro-env-var-name"]));
        let name = text(v.name.clone())
            .font(font(&nl.rest))
            .color(ink(&nl.rest, "color"))
            .truncate()
            .grow(2.0)
            .flex_basis(0.0)
            // `minmax(8rem, 2fr)`.
            .min_w(128.0);
        let dd = r.part(Node::new(&["dd", "iro-env-var-value"]).flag("data-hidden", hidden));
        let mut value = decorate(row(), &dd).grow(3.0).flex_basis(0.0).min_w(0.0);
        let editing = self.wire.as_ref().is_some_and(|w| w.editing());
        let reveal = (v.secret && !self.state.all).then(|| {
            let (icon, verb) = if hidden {
                (&icons::EYE, "Show")
            } else {
                (&icons::EYE_OFF, "Hide")
            };
            let mut b = IconButton::new(icon, format!("{verb} {}", v.name))
                .key(format!("{}-reveal-{}", self.key, v.name))
                .size(IconSize::Sm);
            if let Some(w) = &self.wire {
                b = w.reveal(b, &v.name);
            }
            quiet(&dd, b.build(&dd.rest))
        });
        if editing {
            let mut f = TextField::new(format!("{}-value-{}", self.key, v.name), &v.value)
                .size(Size::Sm)
                .label(format!("Value of {}", v.name));
            if let Some(w) = &self.wire {
                f = w.value(f, i);
            }
            let fl = dd.part(Node::new(&["span", "iro-text-field"]).attr("data-size", Some("sm")));
            let mr = fl.rest.length("margin-right", 0.0).unwrap_or(0.0);
            // shortcut: built in the row, not the value: TextField decorates its box with `.iro-env-var-value >
            // .iro-text-field`'s `flex: 1` inside the column its focus ring sits on, where the 0 basis is a height
            // and the field collapses; its grow and margin are set here instead. Build it in the value once TextField
            // puts its own flex on that column.
            value = value.child(f.build(&r.rest).grow(1.0).min_w(0.0).mr(mr));
        } else {
            let sl = dd.part(Node::new(&["span"]));
            let mut t = text(v.value.text.clone())
                .font(font(&sl.rest))
                .color(ink(&sl.rest, "color"))
                .truncate()
                .grow(1.0)
                .min_w(0.0);
            if hidden {
                t = t.secure();
            }
            value = value.child(t);
        }
        value = value.children(reveal);
        let mut copy = CopyButton::new(
            format!("{}-copy-{}", self.key, v.name),
            v.value.text.clone(),
            if self.state.copied == v.name {
                &self.state.copy
            } else {
                &self.idle
            },
        )
        .label(format!("Copy {}", v.name));
        if let Some(w) = &self.wire {
            copy = w.copy(copy, &v.name);
        }
        value = value.child(quiet(&dd, copy.build(&dd.rest)));
        if editing {
            let mut b = IconButton::new(&icons::TRASH, format!("Remove {}", v.name))
                .key(format!("{}-remove-{}", self.key, v.name))
                .size(IconSize::Sm);
            if let Some(w) = &self.wire {
                b = w.remove(b, &v.name);
            }
            value = value.child(b.build(&dd.rest));
        }
        decorate(row(), &r).items_center().child(name).child(value)
    }

    /// The row that adds a variable: name, value, secret, Add, and what's wrong under them.
    fn add_row(&self, l: &Looks) -> El {
        let a = l.part(Node::new(&["div", "iro-env-vars-add"]));
        let gap = a.rest.length("column-gap", 0.0).unwrap_or(8.0);
        let mut name = TextField::new(format!("{}-new-name", self.key), &self.state.name)
            .size(Size::Sm)
            .label("New variable name")
            .placeholder("NAME")
            .invalid(self.state.problem.is_some());
        let mut value = TextField::new(format!("{}-new-value", self.key), &self.state.value)
            .size(Size::Sm)
            .label("New variable value")
            .placeholder("value");
        let mut secret = Checkbox::new(self.state.secret)
            .key(format!("{}-new-secret", self.key))
            .label("Secret");
        let mut add = Button::new("Add").key(format!("{}-add", self.key)).size(Size::Sm);
        if let Some(w) = &self.wire {
            name = w.new_name(name);
            value = w.new_value(value);
            secret = w.new_secret(secret);
            add = w.add(add);
        }
        let fields = row()
            .gap(gap)
            .items_center()
            .child(name.build(&a.rest).grow(2.0).flex_basis(0.0).min_w(128.0))
            .child(value.build(&a.rest).grow(3.0).flex_basis(0.0).min_w(0.0))
            .child(secret.build(&a.rest))
            .child(add.build(&a.rest));
        let mut e = decorate(col(), &a).items_stretch().child(fields);
        if let Some(p) = &self.state.problem {
            let pl = a.part(Node::new(&["p", "iro-env-vars-problem"]));
            let row_gap = a.rest.length("row-gap", 0.0).unwrap_or(gap);
            e = e.child(words(&pl.rest, p).wrap().mt(row_gap).role("alert"));
        }
        e
    }
}

/// A row's button as its style shows it: clean's hide until the row is hovered, focused or copying.
fn quiet(dd: &Looks, b: El) -> El {
    let node = Node::new(&["button", "iro-icon-button"]);
    let p = dd.part(node);
    let rest = p.rest.number("opacity").unwrap_or(1.0);
    let hover = p.hover.number("opacity").unwrap_or(1.0);
    if rest < 1.0 || hover < 1.0 {
        b.group_opacity(rest, hover)
    } else {
        b
    }
}
