//! SchemaView: the shape of some data or an API call: each field's name, type, whether it's required, its default and
//! what it means, with object fields folding open to their own. A method and path make it an endpoint's reference.
//! Mirrors `web/src/components/schema-view/SchemaView.tsx` (Base UI's collapsible for object fields).
//!
//! shortcut: clean drops the endpoint head's hairline when there are no fields (`:has(+ .iro-schema-fields:empty)`,
//! which the cascade can't read), so a card without fields draws it above its own edge. Drop this once the cascade
//! reads `:empty`.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, col, el, row};

use super::collapsible::unfold;
use super::commit::{chevron, hovered, words};
use crate::paint::{Looks, decorate};
use crate::{Within, headless};

/// One field: `SchemaField::new("name", "string").required().description("…")`.
#[derive(Clone, Debug, Default, PartialEq, Eq)]
pub struct SchemaField {
    /// Unique among its siblings.
    pub name: String,
    /// As the reader knows it: "string", "number[]", "object".
    pub ty: String,
    pub required: bool,
    /// Shown as written: "true", "\"draft\"".
    pub default: Option<String>,
    pub description: Option<String>,
    /// An object's fields; the row folds open to them.
    pub children: Option<Vec<SchemaField>>,
}

impl SchemaField {
    pub fn new(name: impl Into<String>, ty: impl Into<String>) -> SchemaField {
        SchemaField {
            name: name.into(),
            ty: ty.into(),
            ..SchemaField::default()
        }
    }

    pub fn required(mut self) -> SchemaField {
        self.required = true;
        self
    }

    pub fn default_value(mut self, v: impl Into<String>) -> SchemaField {
        self.default = Some(v.into());
        self
    }

    pub fn description(mut self, d: impl Into<String>) -> SchemaField {
        self.description = Some(d.into());
        self
    }

    pub fn children(mut self, fields: impl IntoIterator<Item = SchemaField>) -> SchemaField {
        self.children = Some(fields.into_iter().collect());
        self
    }
}

type Toggle = Rc<dyn Fn(headless::Disclosure, String) -> headless::Disclosure>;

/// A list of typed fields, nested objects folding open: `SchemaView::new("body", &fields).method("post")`.
pub struct SchemaView<'a> {
    key: String,
    fields: &'a [SchemaField],
    method: Option<String>,
    title: Option<String>,
    description: Option<String>,
    open: &'a [String],
    required_label: String,
    toggle: Option<Toggle>,
}

impl<'a> SchemaView<'a> {
    pub fn new(key: impl Into<String>, fields: &'a [SchemaField]) -> SchemaView<'a> {
        SchemaView {
            key: key.into(),
            fields,
            method: None,
            title: None,
            description: None,
            open: &[],
            required_label: "required".into(),
            toggle: None,
        }
    }

    /// An HTTP method, colored by kind: GET, POST, PUT, PATCH, DELETE.
    pub fn method(mut self, m: impl Into<String>) -> SchemaView<'a> {
        self.method = Some(m.into());
        self
    }

    /// The path or the schema's name, in mono after the method.
    pub fn title(mut self, t: impl Into<String>) -> SchemaView<'a> {
        self.title = Some(t.into());
        self
    }

    pub fn description(mut self, d: impl Into<String>) -> SchemaView<'a> {
        self.description = Some(d.into());
        self
    }

    /// The open object fields' paths, names joined by "." ("settings", "settings.limits").
    pub fn open(mut self, paths: &'a [String]) -> SchemaView<'a> {
        self.open = paths;
        self
    }

    /// The required mark's text (default "required").
    pub fn required_label(mut self, l: impl Into<String>) -> SchemaView<'a> {
        self.required_label = l.into();
        self
    }

    /// Gets the path of an object field opened or shut; the app adds it to `open` or takes it out.
    pub fn on_toggle<S: 'static>(mut self, f: impl Fn(&mut S, &str) + 'static) -> SchemaView<'a> {
        let f = Rc::new(f);
        self.toggle = Some(Rc::new(move |d: headless::Disclosure, path: String| {
            let f = f.clone();
            d.on_toggle(move |s: &mut S| f(s, &path))
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["section", "iro-schema"]));
        let mut card = decorate(col(), &l).items_stretch().role("group");
        if self.method.is_some() || self.title.is_some() || self.description.is_some() {
            card = card.child(self.top(&l));
        }
        let ul = l.part(Node::new(&["ul", "iro-schema-fields"]));
        card = card.child(self.rows(&ul, self.fields, ""));
        if let Some(t) = &self.title {
            card = card.label(t.clone());
        }
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = l.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        card.clip_rounded((radius - border).max(0.0)).key(self.key)
    }

    /// The method, the title and the description.
    fn top(&self, l: &Looks) -> El {
        let t = l.part(Node::new(&["header", "iro-schema-top"]));
        let e = t.part(Node::new(&["div", "iro-schema-endpoint"]));
        let mut endpoint = decorate(row(), &e).min_w(0.0);
        if let Some(m) = &self.method {
            let lower = m.to_lowercase();
            let ml = e.part(Node::new(&["span", "iro-schema-method"]).attr("data-method", Some(lower)));
            endpoint = endpoint.child(decorate(row(), &ml).child(words(&ml.rest, &m.to_uppercase())));
        }
        if let Some(title) = &self.title {
            let tl = e.part(Node::new(&["code", "iro-schema-title"]));
            endpoint = endpoint.child(words(&tl.rest, title).wrap_anywhere().min_w(0.0));
        }
        let mut top = decorate(col(), &t).items_stretch().child(endpoint);
        if let Some(d) = &self.description {
            let dl = t.part(Node::new(&["p", "iro-schema-description"]));
            top = top.child(decorate(col(), &dl).items_stretch().child(words(&dl.rest, d).wrap()));
        }
        top
    }

    /// A list of fields, each parted from the one before.
    fn rows(&self, ul: &Looks, fields: &[SchemaField], prefix: &str) -> El {
        let mut list = decorate(col(), ul).items_stretch();
        let n = fields.len();
        for (i, f) in fields.iter().enumerate() {
            let mut node = Node::new(&["li", "iro-schema-field"]).nth(i, n);
            if i > 0 {
                node.prev = Some(Box::new(Node::new(&["li", "iro-schema-field"])));
            }
            let li = ul.part(node);
            let path = if prefix.is_empty() {
                f.name.clone()
            } else {
                format!("{prefix}.{}", f.name)
            };
            list = list.child(self.field(&li, f, path));
        }
        list
    }

    fn field(&self, li: &Looks, f: &SchemaField, path: String) -> El {
        let item = decorate(col(), li).items_stretch();
        let Some(children) = &f.children else {
            let h = li.part(Node::new(&["div", "iro-schema-head"]));
            return item.child(self.head(&h, f, None)).children(description(li, f));
        };
        let open = self.open.contains(&path);
        let root = li.part(Node::new(&["div"]));
        let mut b = Node::new(&["button", "iro-schema-head"]).flag("data-panel-open", open);
        if f.required {
            b = b.has(Node::new(&["span", "iro-schema-required"]));
        }
        let h = Looks::of(&root.rest, b);
        let face = self.head(&h, f, Some(chevron(&h)));
        let mut d = headless::Disclosure::new(format!("{}-{path}", self.key), open)
            .label(f.name.clone())
            .trigger(face);
        if open {
            let p = root.part(Node::new(&["div", "iro-schema-panel"]).flag("data-open", true));
            let ul = p.part(Node::new(&["ul", "iro-schema-fields"]));
            let inside = self.rows(&ul, children, &path);
            d = d.content(unfold(decorate(col(), &p), &p.rest, inside, &ul.rest));
        }
        if let Some(t) = &self.toggle {
            d = t(d, path);
        }
        let (trigger, panel) = d.build_parts();
        item.child(
            decorate(col(), &root)
                .items_stretch()
                .child(trigger)
                .children(description(&root, f))
                .children(panel),
        )
    }

    /// The name, type, required mark and default, in the order the style gives them; a part pushed to the end
    /// (`margin-left: auto`) takes the free space before it.
    fn head(&self, h: &Looks, f: &SchemaField, glyph: Option<El>) -> El {
        let mut parts: Vec<(i32, bool, El)> = Vec::new();
        let mut put = |node: Node, e: El| {
            let c = h.part(node);
            let order = c.rest.number("order").unwrap_or(0.0) as i32;
            parts.push((order, c.rest.is("margin-left", "auto"), e));
        };
        if let Some(g) = glyph {
            put(Node::new(&["svg", "iro-icon", "iro-glyph"]), g.self_center());
        }
        let name = Node::new(&["code", "iro-schema-name"]);
        put(name.clone(), words(&h.part(name).rest, &f.name));
        let ty = Node::new(&["code", "iro-schema-type"]);
        put(ty.clone(), hovered(&h.part(ty), &f.ty).wrap_anywhere());
        if f.required {
            let r = Node::new(&["span", "iro-schema-required"]);
            put(r.clone(), words(&h.part(r).rest, &self.required_label));
        }
        if let Some(v) = &f.default {
            let dn = Node::new(&["code", "iro-schema-default"]);
            put(dn.clone(), words(&h.part(dn).rest, &format!("= {v}")));
        }
        let head = decorate(row(), h).flex_wrap().items_baseline().self_stretch();
        head.children(arranged(parts).into_iter().map(|e| e.unwrap_or_else(|| el().grow(1.0))))
    }
}

/// Parts in their `order`, ties as written, with a free space (`None`) before the first one whose margin is `auto`.
fn arranged<T>(mut parts: Vec<(i32, bool, T)>) -> Vec<Option<T>> {
    parts.sort_by_key(|p| p.0);
    let mut out = Vec::with_capacity(parts.len() + 1);
    let mut pushed = false;
    for (_, auto, e) in parts {
        if auto && !pushed {
            out.push(None);
            pushed = true;
        }
        out.push(Some(e));
    }
    out
}

/// What a field means, under its head.
fn description(parent: &Looks, f: &SchemaField) -> Option<El> {
    let d = f.description.as_ref()?;
    let dl = parent.part(Node::new(&["p", "iro-schema-description"]));
    Some(decorate(col(), &dl).items_stretch().child(words(&dl.rest, d).wrap()))
}

#[cfg(test)]
mod tests {
    #[test]
    fn orders_parts_and_frees_space_before_the_first_pushed_one() {
        // Clean's object head: chevron (order 2, auto), name, type, required (order 1, auto).
        let parts = vec![
            (2, true, "chevron"),
            (0, false, "name"),
            (0, false, "type"),
            (1, true, "required"),
        ];
        assert_eq!(
            super::arranged(parts),
            [Some("name"), Some("type"), None, Some("required"), Some("chevron")]
        );
        assert_eq!(super::arranged(vec![(0, false, "a")]), [Some("a")]);
    }
}
