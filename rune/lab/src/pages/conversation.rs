//! Conversation's page: in a fixed-height box; "Add a message" grows it while it follows the bottom. Scroll up and
//! add another to see "Latest" (`web/src/components/conversation/Conversation.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Button, Conversation, Message, MessageFrom, Size, paint};

use super::lab_stack;
use crate::Lab;

const LINES: [&str; 4] = [
    "What changed in the last release?",
    "Shared folders, faster search and a new export to CSV and JSON.",
    "Is the export available on every plan?",
    "Yes, on every plan. Large exports run in the background and email you a link.",
];

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let messages = (0..s.chat.messages)
        .map(|i| {
            let from = if i % 2 == 0 {
                MessageFrom::User
            } else {
                MessageFrom::Assistant
            };
            Message::new(from, LINES[i % LINES.len()])
        })
        .collect();
    let root = look.root();
    let conversation = Conversation::new(format!("c{c}-conversation"), messages, s.chat.away[c])
        .on_away(move |s: &mut Lab, far| s.chat.away[c] = far)
        .build(look, layer)
        .grow(1.0);
    lab_stack([
        Button::new("Add a message")
            .size(Size::Sm)
            .key(format!("c{c}-add-message"))
            .on_press(|s: &mut Lab| s.chat.messages += 1)
            .build(look),
        col()
            .self_stretch()
            // 320 inside its line, as the web box's height is.
            .h(322.0)
            .fill(paint::ink(root, "--iro-surface"))
            .border(1.0, paint::ink(root, "--iro-line"))
            .border_layout()
            .radius(root.length("--iro-radius-lg", 0.0).unwrap_or(8.0))
            .clip_rounded(root.length("--iro-radius-lg", 0.0).unwrap_or(8.0))
            .child(conversation),
    ])
}
