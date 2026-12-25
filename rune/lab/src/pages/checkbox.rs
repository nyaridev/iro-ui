//! Checkbox's page: on, off, mixed and disabled; a list with an "all" box over it; and a description
//! (`web/src/components/checkbox/Checkbox.lab.tsx`).

use iro_ui::Checkbox;
use iro_ui::rune::El;
use iro_ui::style::Look;

use super::{lab_row, lab_stack};
use crate::Lab;

const ITEMS: [&str; 3] = ["Documents", "Images", "Videos"];

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let key = |name: &str| format!("c{c}-{name}");
    let all = s.picked.len() == ITEMS.len();
    let mut parts = vec![
        lab_row([
            Checkbox::new(s.first_on)
                .key(key("on"))
                .aria_label("On")
                .on_toggle(|s: &mut Lab| s.first_on = !s.first_on)
                .build(look),
            Checkbox::new(false).key(key("off")).aria_label("Off").build(look),
            Checkbox::new(s.some == Some(true))
                .key(key("some"))
                .indeterminate(s.some.is_none())
                .aria_label("Some")
                .on_toggle(|s: &mut Lab| s.some = Some(s.some != Some(true)))
                .build(look),
            Checkbox::new(true)
                .key(key("disabled-on"))
                .aria_label("Disabled on")
                .disabled(true)
                .build(look),
            Checkbox::new(false)
                .key(key("disabled-off"))
                .aria_label("Disabled off")
                .disabled(true)
                .build(look),
        ]),
        Checkbox::new(all)
            .key(key("all"))
            .label("All file types")
            .indeterminate(!all && !s.picked.is_empty())
            .on_toggle(|s: &mut Lab| {
                s.picked = if s.picked.len() == ITEMS.len() {
                    Vec::new()
                } else {
                    ITEMS.to_vec()
                }
            })
            .build(look),
    ];
    for item in ITEMS {
        parts.push(
            Checkbox::new(s.picked.contains(&item))
                .key(key(item))
                .label(item)
                .on_toggle(move |s: &mut Lab| {
                    if s.picked.contains(&item) {
                        s.picked.retain(|i| *i != item);
                    } else {
                        s.picked.push(item);
                    }
                })
                .build(look),
        );
    }
    parts.push(
        Checkbox::new(s.backup)
            .key(key("backup"))
            .label("Keep a backup copy")
            .description("Saved next to the original.")
            .on_toggle(|s: &mut Lab| s.backup = !s.backup)
            .build(look),
    );
    lab_stack(parts)
}
