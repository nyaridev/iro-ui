//! PackageInfo: a package at a glance: its name and version, what it does, the command that installs it, details
//! (license, size, when published), what it depends on and where to read more. Mirrors
//! `web/src/components/package-info/PackageInfo.tsx`.

use iro_style::{Computed, Node};
use rune::{El, Span, TextCase, TxHandler, col, rich, row, text};

use super::{Badge, CopyState, Property, PropertyList, Snippet, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// A package's card: `PackageInfo::new("pkg", "date-kit", "3.2.1").install("pnpm add date-kit", &state)`.
pub struct PackageInfo<'a> {
    key: String,
    name: String,
    version: String,
    description: Option<String>,
    install: Option<Snippet<'a>>,
    details: &'a [Property],
    dependencies: Vec<(String, String)>,
    links: Vec<(String, String)>,
    label: String,
}

impl<'a> PackageInfo<'a> {
    pub fn new(key: impl Into<String>, name: impl Into<String>, version: impl Into<String>) -> PackageInfo<'a> {
        PackageInfo {
            key: key.into(),
            name: name.into(),
            version: version.into(),
            description: None,
            install: None,
            details: &[],
            dependencies: Vec::new(),
            links: Vec::new(),
            label: "Dependencies".into(),
        }
    }

    pub fn description(mut self, d: impl Into<String>) -> PackageInfo<'a> {
        self.description = Some(d.into());
        self
    }

    /// The install command ("pnpm add iro-ui"); `state` is its copy button's, kept by the app.
    pub fn install(mut self, command: impl Into<String>, state: &'a CopyState) -> PackageInfo<'a> {
        self.install = Some(Snippet::new(format!("{}-install", self.key), command, state));
        self
    }

    /// Binds the install command's copy button to its state in the app's.
    pub fn on_copy<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut CopyState + Clone + 'static,
    ) -> PackageInfo<'a> {
        self.install = self.install.map(|s| s.on_copy(state));
        self
    }

    /// Rows under it: license, size, published.
    pub fn details(mut self, rows: &'a [Property]) -> PackageInfo<'a> {
        self.details = rows;
        self
    }

    /// Name and version range, as a manifest lists them.
    pub fn dependencies<N: Into<String>, R: Into<String>>(
        mut self,
        deps: impl IntoIterator<Item = (N, R)>,
    ) -> PackageInfo<'a> {
        self.dependencies = deps.into_iter().map(|(n, r)| (n.into(), r.into())).collect();
        self
    }

    /// A link at the end (the homepage, the repository), opened in the browser.
    pub fn link(mut self, label: impl Into<String>, href: impl Into<String>) -> PackageInfo<'a> {
        self.links.push((label.into(), href.into()));
        self
    }

    /// Heading over the dependencies (default "Dependencies").
    pub fn dependencies_label(mut self, l: impl Into<String>) -> PackageInfo<'a> {
        self.label = l.into();
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["article", "iro-package-info"]));
        let head_node = Node::new(&["header", "iro-package-info-head"]);
        let h = l.part(head_node.clone());
        let name = h.part(Node::new(&["h3", "iro-package-info-name"]));
        let mut e = decorate(col(), &l).child(
            decorate(row(), &h)
                .child(decorate(row(), &name).child(words(&name.rest, &self.name)))
                .child(Badge::new(format!("v{}", self.version)).build(&h.rest)),
        );
        if let Some(d) = &self.description {
            let mut node = Node::new(&["p", "iro-package-info-description"]);
            node.prev = Some(Box::new(head_node));
            let p = l.part(node);
            e = e.child(decorate(col(), &p).child(words(&p.rest, d).wrap()));
        }
        if let Some(s) = self.install {
            e = e.child(s.build(&l.rest).w_full());
        }
        if !self.details.is_empty() {
            e = e.child(PropertyList::new(format!("{}-details", self.key), self.details).build(&l.rest));
        }
        if !self.dependencies.is_empty() {
            let deps = l.part(Node::new(&["section", "iro-package-info-deps"]));
            let label = deps.part(Node::new(&["h4", "iro-package-info-label"]));
            let count = label.rest.child(Node::new(&["span"]));
            let heading = pair(&label.rest, &self.label, &self.dependencies.len().to_string(), &count);
            let list = deps.part(Node::new(&["ul", "iro-package-info-dep-list"]));
            let mut chips = decorate(row(), &list).flex_wrap();
            for (dep, range) in &self.dependencies {
                let li = list.part(Node::new(&["li", "iro-package-info-dep"]));
                let span = li.rest.child(Node::new(&["span"]));
                chips = chips.child(decorate(row(), &li).child(pair(&li.rest, dep, range, &span)));
            }
            e = e.child(
                decorate(col(), &deps)
                    .child(decorate(row(), &label).child(heading))
                    .child(chips),
            );
        }
        if !self.links.is_empty() {
            let f = l.part(Node::new(&["footer", "iro-package-info-links"]));
            let mut links = decorate(row(), &f).flex_wrap();
            for (i, (label, href)) in self.links.iter().enumerate() {
                let a = Looks::of(&f.rest, Node::new(&["a", "iro-package-info-link"]));
                let href = href.clone();
                let mut t = words(&a.rest, label);
                let hover = ink(&a.hover, "color");
                if hover != ink(&a.rest, "color") {
                    t = t.group_color(hover);
                }
                // shortcut: base's hover underline and clean's arrow leaning toward where it leads aren't drawn
                // (Rune text has no hover underline or hover offset here); add them once it does.
                links = links.child(
                    decorate(row(), &a)
                        .child(t)
                        .child(glyph(
                            &a,
                            &["svg", "iro-icon", "iro-glyph"],
                            &icons::EXTERNAL_LINK,
                            16.0,
                        ))
                        .key(format!("{}-link{i}", self.key))
                        .focusable(true)
                        .role("link")
                        .label(label.clone())
                        .on_press(TxHandler::any(move |tx| {
                            // Nothing useful to show when the system can't open it.
                            let _ = tx.open_url(&href);
                        })),
                );
            }
            e = e.child(links);
        }
        e.key(self.key)
    }
}

/// `first <span>second</span>`: two words, the second in the span's color.
fn pair(c: &Computed, first: &str, second: &str, span: &Computed) -> El {
    let words = format!("{first} {second}");
    let at = first.len() + 1;
    let t = rich(
        words.clone(),
        vec![Span::new(at, words.len()).color(ink(span, "color"))],
    )
    .single_line()
    .font(font(c))
    .color(ink(c, "color"));
    match c.is("text-transform", "uppercase") {
        true => t.text_case(TextCase::Uppercase),
        false => t,
    }
}

fn words(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color"))
}
