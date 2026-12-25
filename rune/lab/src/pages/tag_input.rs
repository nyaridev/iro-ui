//! TagInput's page: with tags in a Field, empty with a placeholder, with a limit and small, and turned off
//! (`web/src/components/tag-input/TagInput.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, Size, TagInput};

use super::choosers::h3;
use crate::Lab;

/// How many tag fields the page has: their typed text lives in `choosers.tag_edits`.
pub const COUNT: usize = 4;

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let st = &s.choosers;
    let names = ["div", "iro-text-field", "iro-tag-input"];
    let parts = [
        h3(look, "In a Field (Enter or a comma adds)"),
        Field::new("Tags").build(look, &names, |b, name| {
            TagInput::new(format!("c{c}-tags0"), &st.tags, &st.tag_edits[c][0])
                .placeholder("Add a tag")
                .label(name)
                .on_change(
                    move |s: &mut Lab| &mut s.choosers.tag_edits[c][0],
                    |s: &mut Lab, v, _| s.choosers.tags = v,
                )
                .build(b)
        }),
        h3(look, "Empty, with a placeholder"),
        TagInput::new(format!("c{c}-tags1"), &st.emails, &st.tag_edits[c][1])
            .label("Invite by email")
            .placeholder("name@example.com, another@example.com")
            .on_change(
                move |s: &mut Lab| &mut s.choosers.tag_edits[c][1],
                |s: &mut Lab, v, _| s.choosers.emails = v,
            )
            .build(look),
        h3(look, "Three at most, small"),
        TagInput::new(format!("c{c}-tags2"), &st.topics, &st.tag_edits[c][2])
            .label("Topics")
            .size(Size::Sm)
            .max(3)
            .on_change(
                move |s: &mut Lab| &mut s.choosers.tag_edits[c][2],
                |s: &mut Lab, v, _| s.choosers.topics = v,
            )
            .build(look),
        h3(look, "Turned off"),
        TagInput::new(format!("c{c}-tags3"), &st.archived, &st.tag_edits[c][3])
            .label("Locked tags")
            .disabled(true)
            .build(look),
    ];
    col().gap(12.0).w_full().max_w(420.0).children(parts)
}
