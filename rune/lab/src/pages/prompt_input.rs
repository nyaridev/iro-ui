//! PromptInput's page: with tools and attachments, sending into a list; and one while an answer streams
//! (`web/src/components/prompt-input/PromptInput.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{
    Attachment, IconButton, IconSize, PromptInput, PromptSend, Segmented, SegmentedOption, SegmentedSize, icons,
};

use super::{hint, lab_stack, section};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let chat = &s.chat;
    let mut files = Vec::new();
    if chat.notes {
        files.push(
            Attachment::new("notes.md")
                .kind("MD")
                .size(4_200)
                .key(format!("c{c}-notes"))
                .on_remove(|s: &mut Lab| s.chat.notes = false),
        );
    }
    let mode = chat.mode.clone();
    let ask = PromptInput::new(format!("c{c}-prompt"), &chat.prompts[c][0])
        .attachments(files)
        .tools(move |at| {
            let options = [SegmentedOption::new("ask", "Ask"), SegmentedOption::new("plan", "Plan")];
            vec![
                IconButton::new(&icons::PAPERCLIP, "Attach a file")
                    .size(IconSize::Sm)
                    .build(at),
                Segmented::new(format!("c{c}-mode"), &options, &mode)
                    .size(SegmentedSize::Sm)
                    .label("Mode")
                    .on_pick(|s: &mut Lab, v| s.chat.mode = v.to_string())
                    .build(at),
            ]
        })
        .on_send(
            move |s: &mut Lab| &mut s.chat.prompts[c][0],
            move |s: &mut Lab, sent| {
                if let PromptSend::Submit(text) = sent {
                    s.chat.sent.push(text);
                    s.chat.prompts[c][0].clear();
                }
            },
        );
    let next = PromptInput::new(format!("c{c}-next"), &chat.prompts[c][1])
        .streaming(chat.answering)
        .on_stop(|s: &mut Lab| s.chat.answering = false)
        .on_send(
            move |s: &mut Lab| &mut s.chat.prompts[c][1],
            move |s: &mut Lab, sent| {
                if let PromptSend::Submit(_) = sent {
                    s.chat.prompts[c][1].clear();
                    s.chat.answering = true;
                }
            },
        );
    let sent = match chat.sent.is_empty() {
        true => "nothing yet".to_string(),
        false => chat.sent.join(" · "),
    };
    lab_stack([
        section(look, "Enter sends, Shift+Enter starts a new line"),
        ask.build(look).w_full(),
        hint(look, &format!("Sent: {sent}")),
        section(look, "While an answer streams"),
        next.build(look).w_full(),
    ])
    .w_full()
    .max_w(640.0)
}
