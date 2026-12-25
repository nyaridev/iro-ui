//! Queue's page: messages waiting, removable and sendable now (`web/src/components/queue/Queue.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Queue, QueueItem};

use super::{hint, lab_stack};
use crate::Lab;

const ITEMS: [(&str, &str); 2] = [
    ("a", "Also check the import code for the same problem"),
    ("b", "Then open a pull request"),
];

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let items: Vec<QueueItem> = ITEMS
        .iter()
        .filter(|(id, _)| !s.agent.sent.iter().any(|g| g == id))
        .map(|(id, text)| QueueItem::new(*id, *text))
        .collect();
    let drop = |s: &mut Lab, id: &str| s.agent.sent.push(id.to_string());
    let mut stack = vec![
        Queue::new(format!("c{c}-queue"), &items)
            .on_remove(drop)
            .on_send_now(drop)
            .build(look)
            .w_full(),
    ];
    if items.is_empty() {
        stack.push(hint(look, "Nothing queued: the queue hides itself."));
    }
    lab_stack(stack).w_full().max_w(520.0)
}
