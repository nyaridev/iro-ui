//! Message's page: from the reader (with attachments), the assistant (with an avatar, actions and Prose), the
//! system, and an assistant answer still streaming (`web/src/components/message/Message.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Attachment, Block, IconButton, IconSize, Item, Message, MessageFrom, Prose, ProseSize, icons};

use crate::Lab;

/// The assistant's Copy and Try again.
pub fn actions(look: &Look) -> Vec<El> {
    [(&icons::COPY, "Copy"), (&icons::REFRESH, "Try again")]
        .map(|(i, label)| IconButton::new(i, label).size(IconSize::Sm).build(look))
        .into()
}

pub fn page(_s: &Lab, _c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let summary = Prose::new(vec![
        Block::Paragraph("Here's the short version:".into()),
        Block::Numbered(
            [
                "Revenue grew 12% on the quarter before.",
                "Costs held steady, so the margin rose.",
                "Two new regions opened in September.",
            ]
            .map(Item::new)
            .into(),
        ),
    ])
    .size(ProseSize::Sm);
    let streaming = Prose::new(vec![Block::Paragraph(
        "The biggest change is in the second half, where the new regions".into(),
    )])
    .size(ProseSize::Sm);
    let messages = [
        Message::new(MessageFrom::User, "Can you sum up the report in three points?")
            .attachments(vec![Attachment::new("q3-report.pdf").kind("PDF").size(2_400_000)]),
        Message::new(MessageFrom::Assistant, summary)
            .icon(&icons::SPARKLE, 18.0)
            .actions(actions(look)),
        Message::new(MessageFrom::System, "Earlier messages were summarized to save room."),
        Message::new(MessageFrom::Assistant, streaming)
            .icon(&icons::SPARKLE, 18.0)
            .streaming(true),
    ];
    let n = messages.len();
    iro_ui::rune::col().gap(20.0).w_full().max_w(680.0).children(
        messages
            .into_iter()
            .enumerate()
            .map(|(i, m)| m.nth(i, n).build(look, layer).w_full()),
    )
}
