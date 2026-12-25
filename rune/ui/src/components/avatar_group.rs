//! AvatarGroup: a row of overlapping avatars, each ringed in the surface color, ending in "+3" for the people past
//! `max`. Hovering the count lists their names; screen readers hear every name. Mirrors
//! `web/src/components/avatar-group/AvatarGroup.tsx`.

use iro_style::Node;
use rune::{El, row, text};

use super::Avatar;
use super::avatar::avatar;
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// Overlapping avatars: `AvatarGroup::new(team)`.
pub struct AvatarGroup {
    people: Vec<Avatar>,
    max: usize,
    size: f32,
    label: Option<String>,
}

impl AvatarGroup {
    pub fn new(people: impl IntoIterator<Item = Avatar>) -> AvatarGroup {
        AvatarGroup {
            people: people.into_iter().collect(),
            max: 4,
            size: 28.0,
            label: None,
        }
    }

    /// How many avatars show before the count (default 4).
    pub fn max(mut self, n: usize) -> AvatarGroup {
        self.max = n;
        self
    }

    /// Width and height of each, in points (default 28).
    pub fn size(mut self, s: f32) -> AvatarGroup {
        self.size = s;
        self
    }

    /// Names the group for screen readers (default: everyone's names).
    pub fn label(mut self, l: impl Into<String>) -> AvatarGroup {
        self.label = Some(l.into());
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let names: Vec<String> = self.people.iter().map(|a| a.name.clone()).collect();
        // The count shows only when it hides two or more: hiding one would take the same room as showing it.
        let shown = if self.people.len() > self.max + 1 {
            self.max
        } else {
            self.people.len()
        };
        let hidden = &names[shown..];
        let n = shown + usize::from(!hidden.is_empty());
        let node = Node::new(&["div", "iro-avatar-group"]).style("--avatar-size", format!("{}px", self.size));
        let l = Looks::of(within.computed(), node);
        let mut e = decorate(row(), &l);
        for (i, mut a) in self.people.into_iter().take(shown).enumerate() {
            a.nth = Some((i, n));
            e = e.child(avatar(&l.rest, a.size(self.size)));
        }
        if !hidden.is_empty() {
            let more = Looks::of(&l.rest, Node::new(&["span", "iro-avatar-group-more"]).nth(shown, n));
            let count = format!("+{}", hidden.len());
            let mut words = text(count).font(font(&more.rest)).color(ink(&more.rest, "color"));
            let hover = ink(&more.hover, "color");
            if hover != ink(&more.rest, "color") {
                words = words.group_color(hover);
            }
            e = e.child(
                decorate(row(), &more)
                    .hover_group()
                    .child(words)
                    .role("img")
                    .label(format!("{} more", hidden.len()))
                    .help(hidden.join(", ")),
            );
        }
        e.role("group").label(self.label.unwrap_or_else(|| names.join(", ")))
    }
}
