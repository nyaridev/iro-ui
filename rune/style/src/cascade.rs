//! The cascade: which rules reach an element, which declaration wins each property (layers, `!important`,
//! specificity, order), what it inherits, and its `var()`s resolved where they're declared, as a browser does.

use std::any::{Any, TypeId};
use std::cell::{OnceCell, RefCell};
use std::collections::HashMap;
use std::hash::{BuildHasherDefault, Hasher};
use std::rc::Rc;

use crate::color::{Rgba, color};
use crate::sheet::{A, C, Co, K, Layer, Ps, Rule, S};
use crate::value::{Dim, by_window, dim, holds};

// ── Lookups ───────────────────────────────

/// A quick hash for the cascade's own short keys. A view looks its elements up on every run, and none of the keys come
/// from outside the app, so the standard map's guard against crafted ones isn't needed.
#[derive(Clone, Copy, Default)]
struct Quick(u64);

impl Hasher for Quick {
    fn write(&mut self, bytes: &[u8]) {
        for chunk in bytes.chunks(8) {
            let mut word = [0u8; 8];
            word[..chunk.len()].copy_from_slice(chunk);
            self.write_u64(u64::from_le_bytes(word));
        }
        self.write_u64(bytes.len() as u64);
    }

    fn write_u64(&mut self, n: u64) {
        self.0 = (self.0.rotate_left(5) ^ n).wrapping_mul(0x517c_c1b7_2722_0a95);
    }

    fn write_u8(&mut self, n: u8) {
        self.write_u64(n.into());
    }

    fn write_u16(&mut self, n: u16) {
        self.write_u64(n.into());
    }

    fn write_usize(&mut self, n: usize) {
        self.write_u64(n as u64);
    }

    fn finish(&self) -> u64 {
        // The map reads the top bits and the bottom ones; the multiply leaves the bottom ones weak.
        self.0.rotate_left(26)
    }
}

type Map<K, V> = HashMap<K, V, BuildHasherDefault<Quick>>;

/// The most children an element keeps. One whose inline style follows a value (a slider's fill) is a new child for each
/// value, so without a bound they pile up for as long as the app runs.
const KEPT: usize = 2048;

// ── Elements ──────────────────────────────

/// The pseudo-classes an element is in.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Hash)]
pub struct States(u16);

impl States {
    pub const fn with(self, s: Ps) -> States {
        States(self.0 | s as u16)
    }

    pub const fn has(self, s: Ps) -> bool {
        self.0 & s as u16 != 0
    }
}

/// An element as the cascade sees it: the classes and tag a component's web markup gives it, its attributes and
/// states. Components mirror their web markup, so the same selectors reach them.
#[derive(Clone, Debug, Default, PartialEq, Eq, Hash)]
pub struct Node {
    pub names: Vec<&'static str>,
    pub attrs: Vec<(&'static str, String)>,
    pub states: States,
    pub pseudo: Option<&'static str>,
    /// Place among its siblings and how many there are, for `:first-child` and `:nth-child()`.
    pub nth: Option<(u16, u16)>,
    /// The sibling just before it, for `a + b`.
    pub prev: Option<Box<Node>>,
    /// The children `:has()` looks at: the component knows them before it builds them.
    pub has: Vec<Node>,
    /// Its inline style (`style={{ "--button-fill": … }}`), as property and value.
    pub style: Vec<(&'static str, String)>,
}

impl Node {
    /// An element with these classes (and tag).
    pub fn new(names: &[&'static str]) -> Node {
        Node {
            names: names.to_vec(),
            ..Node::default()
        }
    }

    /// Sets an attribute; `None` leaves it off, as React does with `undefined`.
    pub fn attr(mut self, name: &'static str, value: Option<impl Into<String>>) -> Node {
        if let Some(v) = value {
            self.attrs.push((name, v.into()));
        }
        self
    }

    /// Sets an attribute that is there or not (`data-checked`).
    pub fn flag(self, name: &'static str, on: bool) -> Node {
        self.attr(name, on.then_some(""))
    }

    pub fn state(mut self, s: Ps, on: bool) -> Node {
        if on {
            self.states = self.states.with(s);
        }
        self
    }

    /// The element's `::before`, `::after` or another pseudo-element.
    pub fn pseudo(&self, name: &'static str) -> Node {
        Node {
            pseudo: Some(name),
            ..self.clone()
        }
    }

    pub fn nth(mut self, index: usize, count: usize) -> Node {
        self.nth = Some((index as u16, count as u16));
        self
    }

    /// A child for `:has()` to see (its input, its lead icon).
    pub fn has(mut self, child: Node) -> Node {
        self.has.push(child);
        self
    }

    /// Sets an inline style property, as the web's `style` prop does.
    pub fn style(mut self, prop: &'static str, value: impl Into<String>) -> Node {
        self.style.push((prop, value.into()));
        self
    }

    fn get(&self, name: &str) -> Option<&str> {
        self.attrs.iter().find(|(n, _)| *n == name).map(|(_, v)| v.as_str())
    }
}

/// What the device and the system say, for `@media`.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Hash)]
pub struct Env {
    pub reduced_motion: bool,
    pub coarse_pointer: bool,
    pub more_contrast: bool,
}

impl Env {
    fn media(&self, query: &str) -> bool {
        let q: String = query.chars().filter(|c| !c.is_whitespace()).collect();
        q.split("and").all(|one| {
            let (not, one) = one.strip_prefix("not").map_or((false, one), |rest| (true, rest));
            let hit = match one {
                "(prefers-reduced-motion:reduce)" => self.reduced_motion,
                "(prefers-reduced-motion:no-preference)" => !self.reduced_motion,
                "(pointer:coarse)" | "(any-pointer:coarse)" | "(hover:none)" => self.coarse_pointer,
                "(pointer:fine)" | "(hover:hover)" => !self.coarse_pointer,
                "(prefers-contrast:more)" => self.more_contrast,
                _ => false,
            };
            hit != not
        })
    }
}

// ── Matching ──────────────────────────────

/// An element and its ancestors, for matching.
struct Chain<'a> {
    node: &'a Node,
    up: Option<&'a Computed>,
}

impl<'a> Chain<'a> {
    fn parent(&self) -> Option<Chain<'a>> {
        self.up.map(|c| Chain {
            node: &c.node,
            up: c.parent.as_deref(),
        })
    }
}

fn compound(c: &Co, n: &Node, root: bool) -> bool {
    c.pseudo == n.pseudo
        && c.names.iter().all(|name| n.names.contains(name))
        && c.conds.iter().all(|k| cond(k, n, root))
}

fn cond(k: &K, n: &Node, root: bool) -> bool {
    match *k {
        K::Attr(name, None) => n.get(name).is_some(),
        K::Attr(name, Some(v)) => n.get(name) == Some(v),
        K::State(Ps::Enabled) => !n.states.has(Ps::Disabled),
        K::State(Ps::Root) => root,
        K::State(s) => n.states.has(s),
        K::Nth { a, b, last } => n.nth.is_some_and(|(i, count)| {
            let pos = if last {
                i32::from(count) - i32::from(i)
            } else {
                i32::from(i) + 1
            };
            if a == 0 {
                pos == b
            } else {
                (pos - b) % a == 0 && (pos - b) / a >= 0
            }
        }),
        // Inside `:is()` and `:not()` the pseudo-element is the element's own.
        K::Is(list) => list.iter().any(|c| compound(&Co { pseudo: n.pseudo, ..*c }, n, root)),
        // A `:not()` of what the cascade can't read (`:not(a + a)`) can't be told true, so it matches nothing.
        K::Not(list) if list.iter().any(|c| c.conds.iter().any(|k| matches!(k, K::Never(_)))) => false,
        K::Not(list) => !list.iter().any(|c| compound(&Co { pseudo: n.pseudo, ..*c }, n, root)),
        K::Has(list) => n.has.iter().any(|child| list.iter().any(|c| compound(c, child, false))),
        K::Never(_) => false,
    }
}

fn matches(sel: &S, chain: &Chain<'_>) -> bool {
    let Some((first, rest)) = sel.steps.split_first() else {
        return false;
    };
    if !compound(&first.c, chain.node, chain.up.is_none()) {
        return false;
    }
    // A pseudo-element's ancestors are its element's.
    let start = if chain.node.pseudo.is_some() {
        chain.parent()
    } else {
        Some(Chain {
            node: chain.node,
            up: chain.up,
        })
    };
    let Some(start) = start else { return rest.is_empty() };
    ancestors(first.comb, rest, &start)
}

/// Matches the steps left of `comb` against the ancestors of `at`.
fn ancestors(comb: C, rest: &[crate::sheet::St], at: &Chain<'_>) -> bool {
    let Some((step, more)) = rest.split_first() else {
        return true;
    };
    // The sibling just before is known when the parent placed its child (`Computed::slot`).
    if comb == C::Next
        && let Some(p) = at.node.prev.as_deref()
    {
        return compound(&step.c, p, false) && ancestors(step.comb, more, &Chain { node: p, up: at.up });
    }
    // Otherwise only a place among them is (`untranslated.md`): `* + x` and `* ~ x` ask for any sibling before it,
    // and that sibling's ancestors are its own.
    if matches!(comb, C::Next | C::Later) {
        let any = step.c.names.is_empty() && step.c.conds.is_empty() && step.c.pseudo.is_none();
        return any && at.node.nth.is_some_and(|(i, _)| i > 0) && ancestors(step.comb, more, at);
    }
    let mut cur = at.parent();
    while let Some(c) = cur {
        if compound(&step.c, c.node, c.up.is_none()) && ancestors(step.comb, more, &c) {
            return true;
        }
        if comb != C::Descendant {
            return false;
        }
        cur = c.parent();
    }
    false
}

// ── Index ─────────────────────────────────

struct Entry {
    rule: &'static Rule,
    sel: &'static S,
    layer: Layer,
    order: u32,
}

/// A style's rules, filed by a class or tag their element needs, so an element looks only at rules that may fit.
pub(crate) struct Index {
    by_name: Map<&'static str, Vec<Entry>>,
    any: Vec<Entry>,
}

impl Index {
    pub(crate) fn new(files: &'static [(Layer, &'static [Rule])], more: &'static [(Layer, &'static [Rule])]) -> Index {
        let mut index = Index {
            by_name: Map::default(),
            any: Vec::new(),
        };
        let mut order = 0;
        for &(layer, rules) in crate::agent::FILES.iter().chain(files).chain(more) {
            for rule in rules {
                order += 1;
                for sel in rule.sels {
                    let entry = Entry {
                        rule,
                        sel,
                        layer,
                        order,
                    };
                    match sel.steps.first().and_then(|s| s.c.names.first()) {
                        Some(name) => index.by_name.entry(name).or_default().push(entry),
                        None => index.any.push(entry),
                    }
                }
            }
        }
        index
    }
}

// ── Computed values ───────────────────────

/// Properties an element takes from its parent when no rule sets them.
const INHERITED: &[&str] = &[
    "color",
    "cursor",
    "font-family",
    "font-size",
    "font-style",
    "font-variant-numeric",
    "font-weight",
    "letter-spacing",
    "line-height",
    "text-align",
    "text-transform",
    "visibility",
    "white-space",
    "caret-color",
    "fill",
    "stroke",
    "stroke-width",
    "pointer-events",
];

/// A property's value on one element, and what it reads as, worked out once.
struct Value {
    text: Option<Rc<str>>,
    dim: OnceCell<Option<Dim>>,
    color: OnceCell<Option<Rgba>>,
}

/// Something worked out from an element's values (`Computed::kept`), with the window size it holds for.
struct Kept {
    kind: TypeId,
    window: Window,
    value: Rc<dyn Any>,
}

/// The window a value was read at, when it depends on it.
type Window = Option<(f32, f32)>;

/// One element's values: the winning declarations, resolved on demand and kept.
pub struct Computed {
    node: Node,
    parent: Option<Rc<Computed>>,
    index: &'static Index,
    env: Env,
    /// The winning sheet value of each property, and whether it's `!important`.
    declared: Rc<Map<&'static str, (&'static str, bool)>>,
    resolved: RefCell<Map<Box<str>, Rc<Value>>>,
    font: RefCell<Option<(f32, Window)>>,
    kept: RefCell<Vec<Kept>>,
    children: RefCell<Map<Node, Rc<Computed>>>,
    slots: RefCell<Map<Place, Rc<Computed>>>,
    /// Where the child to come sits among its siblings, and the one before it (`Computed::slot`).
    place: Option<Place>,
    /// What a slot was asked for since it was last taken (`Computed::built`).
    asked: RefCell<Vec<Node>>,
}

/// A slot's place among its siblings, and the node before it.
type Place = ((u16, u16), Option<Node>);

/// Keeps one more in a map of at most `KEPT`. Past that it starts over: what's still in use comes back with its next
/// lookup.
fn keep<K: Eq + std::hash::Hash>(map: &RefCell<Map<K, Rc<Computed>>>, key: K, value: Rc<Computed>) {
    let mut map = map.borrow_mut();
    if map.len() >= KEPT {
        map.clear();
    }
    map.insert(key, value);
}

impl Computed {
    pub(crate) fn root(index: &'static Index, env: Env, node: Node) -> Rc<Computed> {
        Rc::new(Computed::new(index, env, node, None))
    }

    fn new(index: &'static Index, env: Env, node: Node, parent: Option<Rc<Computed>>) -> Computed {
        let chain = Chain {
            node: &node,
            up: parent.as_deref(),
        };
        // (important, layer rank, specificity, order) → the declarations, sorted so the last one wins.
        type Rank = (bool, i8, u32, u32);
        let mut hits: Vec<(Rank, &'static Rule)> = Vec::new();
        let names = node.names.iter().filter_map(|n| index.by_name.get(n));
        for entry in index.any.iter().chain(names.flatten()) {
            if entry.rule.at.iter().all(|a| match a {
                A::Media(q) => env.media(q),
                A::Container(_) | A::Supports(_) => false,
            }) && matches(entry.sel, &chain)
            {
                hits.push(((false, entry.layer as i8, entry.sel.spec, entry.order), entry.rule));
            }
        }
        // A rule reached by two of its selectors counts once, at the higher specificity.
        hits.sort_by_key(|(k, r)| (std::ptr::from_ref(*r) as usize, std::cmp::Reverse(k.2)));
        hits.dedup_by_key(|(_, r)| std::ptr::from_ref(*r) as usize);
        let mut decls: Vec<(Rank, &'static str, &'static str)> = Vec::new();
        for ((_, layer, spec, order), rule) in hits {
            for d in rule.decls {
                // Important declarations beat normal ones, and in earlier layers beat later layers.
                let key = if d.2 {
                    (true, -layer, spec, order)
                } else {
                    (false, layer, spec, order)
                };
                decls.push((key, d.0, d.1));
            }
        }
        decls.sort_by_key(|(k, ..)| *k);
        let declared = Rc::new(decls.into_iter().map(|(k, p, v)| (p, (v, k.0))).collect());
        Computed {
            node,
            parent,
            index,
            env,
            declared,
            resolved: RefCell::default(),
            font: RefCell::default(),
            kept: RefCell::default(),
            children: RefCell::default(),
            slots: RefCell::default(),
            place: None,
            asked: RefCell::default(),
        }
    }

    /// This element again, as the parent of its child at `index` of `count`, after `prev`: what a component builds
    /// in it gets `:first-child`, `:nth-child()` and `a + b`, though the component doesn't know where it sits.
    pub fn slot(self: &Rc<Self>, index: usize, count: usize, prev: Option<Node>) -> Rc<Computed> {
        let place = ((index as u16, count as u16), prev);
        if let Some(slot) = self.slots.borrow().get(&place) {
            slot.asked.borrow_mut().clear();
            return slot.clone();
        }
        let slot = Rc::new(Computed {
            node: self.node.clone(),
            parent: self.parent.clone(),
            index: self.index,
            env: self.env,
            declared: self.declared.clone(),
            resolved: RefCell::default(),
            font: RefCell::default(),
            kept: RefCell::default(),
            children: RefCell::default(),
            slots: RefCell::default(),
            place: Some(place.clone()),
            asked: RefCell::default(),
        });
        keep(&self.slots, place, slot.clone());
        slot
    }

    /// The nodes built in this slot since it was taken, without their states: what its component put in it.
    pub fn built(&self) -> Vec<Node> {
        self.asked.borrow().clone()
    }

    /// A child element's values.
    pub fn child(self: &Rc<Self>, node: Node) -> Rc<Computed> {
        let node = match &self.place {
            Some((nth, prev)) if node.nth.is_none() && node.pseudo.is_none() => Node {
                nth: Some(*nth),
                prev: prev.clone().map(Box::new),
                ..node
            },
            _ => node,
        };
        if self.place.is_some() {
            let bare = Node {
                states: States::default(),
                prev: None,
                ..node.clone()
            };
            let mut asked = self.asked.borrow_mut();
            if !asked.contains(&bare) {
                asked.push(bare);
            }
        }
        if let Some(c) = self.children.borrow().get(&node) {
            return c.clone();
        }
        let c = Rc::new(Computed::new(self.index, self.env, node.clone(), Some(self.clone())));
        keep(&self.children, node, c.clone());
        c
    }

    /// What `read` works out from this element's values, kept with them: one of each type. Reading CSS text costs far
    /// more than using what it says, and a view asks again on every run. It's read again when the window's size changed
    /// and a value in it is measured by that (`vw`, `vh`).
    pub fn kept<T: 'static>(&self, read: impl FnOnce(&Computed) -> T) -> Rc<T> {
        let kind = TypeId::of::<T>();
        let found = self
            .kept
            .borrow()
            .iter()
            .find(|k| k.kind == kind && holds(k.window))
            .and_then(|k| k.value.clone().downcast::<T>().ok());
        if let Some(value) = found {
            return value;
        }
        let (value, window) = by_window(|| Rc::new(read(self)));
        let mut kept = self.kept.borrow_mut();
        kept.retain(|k| k.kind != kind);
        kept.push(Kept {
            kind,
            window,
            value: value.clone(),
        });
        value
    }

    pub fn node(&self) -> &Node {
        &self.node
    }

    pub fn parent(&self) -> Option<&Rc<Computed>> {
        self.parent.as_ref()
    }

    /// A property's value with its `var()`s resolved; custom properties (`--iro-bg`) too. `None` when nothing sets
    /// it, or its `var()` points nowhere.
    pub fn get(&self, prop: &str) -> Option<Rc<str>> {
        self.value(prop).text.clone()
    }

    fn value(&self, prop: &str) -> Rc<Value> {
        if let Some(v) = self.resolved.borrow().get(prop) {
            return v.clone();
        }
        let v = Rc::new(Value {
            text: self.compute(prop, 0),
            dim: OnceCell::new(),
            color: OnceCell::new(),
        });
        self.resolved.borrow_mut().insert(prop.into(), v.clone());
        v
    }

    /// The value that wins on this element: an `!important` sheet value, else its inline style, else the sheet's.
    fn raw(&self, prop: &str) -> Option<&str> {
        let sheet = self.declared.get(prop);
        if let Some((v, true)) = sheet {
            return Some(v);
        }
        let inline = self
            .node
            .style
            .iter()
            .rev()
            .find(|(p, _)| *p == prop)
            .map(|(_, v)| v.as_str());
        inline.or(sheet.map(|(v, _)| *v))
    }

    fn compute(&self, prop: &str, depth: u8) -> Option<Rc<str>> {
        let custom = prop.starts_with("--");
        let inherits = custom || INHERITED.contains(&prop);
        let from_parent = || {
            if inherits {
                self.parent.as_ref()?.get(prop)
            } else {
                None
            }
        };
        let Some(raw) = self.raw(prop) else {
            return from_parent();
        };
        match raw.trim() {
            "inherit" => return self.parent.as_ref()?.get(prop),
            "unset" => return from_parent(),
            "initial" => return None,
            _ => {}
        }
        match self.substitute(raw, depth) {
            Some(v) => Some(Rc::from(crate::value::side(v.trim()))),
            // Invalid at computed-value time: as if unset.
            None => from_parent(),
        }
    }

    /// Replaces each `var(--name, fallback)` with its value on this element.
    fn substitute(&self, raw: &str, depth: u8) -> Option<String> {
        if depth > 24 {
            return None;
        }
        let mut out = String::with_capacity(raw.len());
        let mut rest = raw;
        while let Some(at) = rest.find("var(") {
            out.push_str(&rest[..at]);
            let body = &rest[at + 4..];
            let (mut depth_p, mut end, mut comma) = (1, None, None);
            for (i, ch) in body.char_indices() {
                match ch {
                    '(' => depth_p += 1,
                    ')' => {
                        depth_p -= 1;
                        if depth_p == 0 {
                            end = Some(i);
                            break;
                        }
                    }
                    ',' if depth_p == 1 && comma.is_none() => comma = Some(i),
                    _ => {}
                }
            }
            let end = end?;
            let name = body[..comma.unwrap_or(end)].trim();
            let value = if self.raw(name).is_some() {
                self.compute(name, depth + 1)
            } else {
                self.parent.as_ref().and_then(|p| p.get(name))
            };
            match (value, comma) {
                (Some(v), _) => out.push_str(&v),
                (None, Some(c)) => out.push_str(&self.substitute(&body[c + 1..end], depth + 1)?),
                (None, None) => return None,
            }
            rest = &body[end + 1..];
        }
        out.push_str(rest);
        Some(out)
    }

    // ── Typed values ──────────────────────

    /// The text color, which `currentColor` means.
    pub fn current(&self) -> Rgba {
        const BLACK: Rgba = Rgba::new(0.0, 0.0, 0.0, 1.0);
        let value = self.value("color");
        let read = || {
            let inherited = self.parent.as_ref().map_or(BLACK, |p| p.current());
            color(value.text.as_deref()?, inherited)
        };
        value.color.get_or_init(read).unwrap_or(BLACK)
    }

    pub fn color(&self, prop: &str) -> Option<Rgba> {
        if prop == "color" {
            return self.get("color").map(|_| self.current());
        }
        let value = self.value(prop);
        let text = value.text.as_deref()?;
        *value.color.get_or_init(|| color(text, self.current()))
    }

    /// The font size in points; `em` and `%` follow the parent's.
    pub fn font_size(&self) -> f32 {
        if let Some((size, window)) = *self.font.borrow()
            && holds(window)
        {
            return size;
        }
        let (size, window) = by_window(|| self.read_font_size());
        *self.font.borrow_mut() = Some((size, window));
        size
    }

    fn read_font_size(&self) -> f32 {
        let parent = self.parent.as_ref().map_or(16.0, |p| p.font_size());
        match self.raw("font-size").is_some() {
            true => self.dim("font-size").map_or(parent, |d| d.px(parent, parent)),
            false => parent,
        }
    }

    /// A length as its units: `None` for `auto`, keywords or what doesn't parse.
    pub fn dim(&self, prop: &str) -> Option<Dim> {
        let value = self.value(prop);
        let text = value.text.as_deref()?;
        if let Some(d) = value.dim.get() {
            return *d;
        }
        let (d, window) = by_window(|| dim(text));
        // One measured by the window is read each time, so it's never a size behind.
        if window.is_none() {
            let _ = value.dim.set(d);
        }
        d
    }

    /// A length in points, with `%` of `basis`.
    pub fn length(&self, prop: &str, basis: f32) -> Option<f32> {
        Some(self.dim(prop)?.px(self.font_size(), basis))
    }

    pub fn number(&self, prop: &str) -> Option<f32> {
        self.dim(prop)?.number()
    }

    /// Whether a property's value is this keyword.
    pub fn is(&self, prop: &str, keyword: &str) -> bool {
        self.get(prop).is_some_and(|v| &*v == keyword)
    }
}

#[cfg(test)]
#[path = "cascade_tests.rs"]
mod tests;
