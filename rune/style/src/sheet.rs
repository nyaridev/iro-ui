//! The types the generated rules are written in (`node scripts/sync-rune.ts`): a CSS file as rules of selectors,
//! conditions and declarations, values exactly as the web CSS writes them. Short names keep the generated files small.

/// The cascade layer a file lands in, in their order (ADR-0001). `Agent` stands for the browser's own stylesheet,
/// under all of iro-ui's.
#[derive(Clone, Copy, Debug, PartialEq, Eq, PartialOrd, Ord, Hash)]
pub enum Layer {
    Agent,
    Base,
    Tokens,
    Components,
    Flourish,
    /// An app's own CSS, outside every layer, so over all of them (`Settings::sheet`).
    Unlayered,
}

/// An app's own rules, as the sync writes them for it, laid over the style's (`Settings::sheet`). Two sheets are the same
/// when they are the same files.
#[derive(Clone, Copy, Debug, Default)]
pub struct Sheet(pub &'static [(Layer, &'static [Rule])]);

impl PartialEq for Sheet {
    fn eq(&self, other: &Sheet) -> bool {
        std::ptr::eq(self.0, other.0)
    }
}

impl Eq for Sheet {}

impl std::hash::Hash for Sheet {
    fn hash<H: std::hash::Hasher>(&self, h: &mut H) {
        (self.0.as_ptr() as usize).hash(h);
    }
}

/// A rule: a selector list, its declarations and the at-rules around it.
#[derive(Debug)]
pub struct Rule {
    pub sels: &'static [S],
    pub decls: &'static [D],
    pub at: &'static [A],
}

/// A declaration: property, value as written, `!important`.
#[derive(Debug)]
pub struct D(pub &'static str, pub &'static str, pub bool);

/// An at-rule a rule sits in.
#[derive(Debug)]
pub enum A {
    Media(&'static str),
    Container(&'static str),
    Supports(&'static str),
}

/// One selector of a list: its specificity (ids × 10 000 + classes × 100 + types) and its steps, rightmost first.
#[derive(Debug)]
pub struct S {
    pub spec: u32,
    pub steps: &'static [St],
}

/// A step of a selector: a compound and how it relates to the next step, to its left.
#[derive(Debug)]
pub struct St {
    pub comb: C,
    pub c: Co,
}

/// A combinator.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum C {
    None,
    Descendant,
    Child,
    Next,
    Later,
}

/// A compound selector: the classes and tag it needs, its conditions and its pseudo-element.
#[derive(Debug)]
pub struct Co {
    pub names: &'static [&'static str],
    pub conds: &'static [K],
    pub pseudo: Option<&'static str>,
}

/// A condition in a compound.
#[derive(Debug)]
pub enum K {
    /// `[name]`, or `[name="value"]`.
    Attr(&'static str, Option<&'static str>),
    State(Ps),
    /// `:nth-child(an+b)`, counted from the end with `last`.
    Nth {
        a: i32,
        b: i32,
        last: bool,
    },
    Is(&'static [Co]),
    Not(&'static [Co]),
    /// `:has(> .part)`: one of the element's children, as the component lists them (`Node::has`), fits.
    Has(&'static [Co]),
    /// What the cascade can't match yet (`:has()`, a sibling); listed in `untranslated.md`.
    Never(&'static str),
}

/// The pseudo-classes an element's state answers.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash)]
#[repr(u16)]
pub enum Ps {
    Hover = 1,
    Active = 1 << 1,
    Focus = 1 << 2,
    FocusVisible = 1 << 3,
    FocusWithin = 1 << 4,
    Disabled = 1 << 5,
    Enabled = 1 << 6,
    Checked = 1 << 7,
    ReadOnly = 1 << 8,
    PlaceholderShown = 1 << 9,
    Root = 1 << 10,
}
