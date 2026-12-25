//! Suggestions: prompts to start from, as pills: picking one hands its text to the app (to send, or to put in the
//! box). They wrap onto more lines when the row is full. Mirrors `web/src/components/suggestions/Suggestions.tsx`.
//! shortcut: they show at once, without arriving one after the other (`iro-suggestion-arrive`, a keyframe the
//! cascade doesn't read); stagger them in once the cascade reads keyframes.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, Icon, row, text};

use super::glyph;
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless};

/// One suggestion: its text, and an icon before it.
#[derive(Clone, Debug)]
pub struct SuggestionItem {
    pub text: String,
    pub icon: Option<&'static Icon>,
}

impl SuggestionItem {
    pub fn new(text: impl Into<String>) -> SuggestionItem {
        SuggestionItem {
            text: text.into(),
            icon: None,
        }
    }

    pub fn icon(mut self, i: &'static Icon) -> SuggestionItem {
        self.icon = Some(i);
        self
    }
}

impl From<&str> for SuggestionItem {
    fn from(s: &str) -> SuggestionItem {
        SuggestionItem::new(s)
    }
}

type Pick = Rc<dyn Fn(headless::Button, String) -> headless::Button>;

/// A row of prompt suggestions: `Suggestions::new("starters", &items).on_pick(…)`.
pub struct Suggestions<'a> {
    key: String,
    items: &'a [SuggestionItem],
    label: String,
    pick: Option<Pick>,
}

impl<'a> Suggestions<'a> {
    pub fn new(key: impl Into<String>, items: &'a [SuggestionItem]) -> Suggestions<'a> {
        Suggestions {
            key: key.into(),
            items,
            label: "Suggestions".into(),
            pick: None,
        }
    }

    /// Names the group for screen readers (default "Suggestions").
    pub fn label(mut self, l: impl Into<String>) -> Suggestions<'a> {
        self.label = l.into();
        self
    }

    /// Called with the picked suggestion's text.
    pub fn on_pick<S: 'static>(mut self, f: impl Fn(&mut S, &str) + 'static) -> Suggestions<'a> {
        let f = Rc::new(f);
        self.pick = Some(Rc::new(move |b, picked| {
            let f = f.clone();
            b.on_press(move |s: &mut S| f(s, &picked))
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let list = Looks::of(within.computed(), Node::new(&["ul", "iro-suggestions"]));
        let n = self.items.len();
        let items = self.items.iter().enumerate().map(|(i, item)| {
            let li = list.rest.child(Node::new(&["li"]).nth(i, n));
            let l = Looks::of(&li, Node::new(&["button", "iro-suggestion"]));
            let mut pill = decorate(row(), &l).hover_group();
            if let Some(icon) = item.icon {
                pill = pill.child(glyph(&l, &["svg", "iro-icon"], icon, 16.0));
            }
            let (rest, hover) = (ink(&l.rest, "color"), ink(&l.hover, "color"));
            let mut words = text(item.text.clone()).font(font(&l.rest)).color(rest);
            if hover != rest {
                words = words.group_color(hover);
            }
            pill = pill.child(words).key(format!("{}-{i}", self.key));
            let mut b = headless::Button::new(pill);
            if let Some(pick) = &self.pick {
                b = pick(b, item.text.clone());
            }
            row().child(b.build()).role("listitem")
        });
        decorate(row(), &list)
            .flex_wrap()
            .children(items)
            .role("list")
            .label(self.label)
    }
}
