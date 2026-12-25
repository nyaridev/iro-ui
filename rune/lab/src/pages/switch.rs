//! Switch's page: both sizes, with and without a label, in the main-action tone, and disabled
//! (`web/src/components/switch/Switch.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Switch, SwitchSize, Tone};

use super::{lab_row, lab_stack};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let key = |name: &str| format!("c{c}-{name}");
    lab_stack([
        lab_row([
            Switch::new(s.small_on)
                .key(key("small-on"))
                .size(SwitchSize::Sm)
                .aria_label("Small on")
                .on_toggle(|s: &mut Lab| s.small_on = !s.small_on)
                .build(look),
            Switch::new(false)
                .key(key("small-off"))
                .size(SwitchSize::Sm)
                .aria_label("Small off")
                .build(look),
            Switch::new(s.on)
                .key(key("medium"))
                .aria_label("Medium")
                .on_toggle(|s: &mut Lab| s.on = !s.on)
                .build(look),
            Switch::new(false)
                .key(key("medium-off"))
                .aria_label("Medium off")
                .build(look),
        ]),
        Switch::new(s.on)
            .key(key("notify"))
            .label(format!("Show notifications ({})", if s.on { "on" } else { "off" }))
            .on_toggle(|s: &mut Lab| s.on = !s.on)
            .build(look),
        lab_row([
            Switch::new(s.on)
                .key(key("small"))
                .label("Small")
                .size(SwitchSize::Sm)
                .on_toggle(|s: &mut Lab| s.on = !s.on)
                .build(look),
            Switch::new(s.on)
                .key(key("action"))
                .label("Main action tone")
                .tone(Tone::Action)
                .on_toggle(|s: &mut Lab| s.on = !s.on)
                .build(look),
        ]),
        lab_row([
            Switch::new(true)
                .key(key("disabled-on"))
                .label("Disabled on")
                .disabled(true)
                .build(look),
            Switch::new(false)
                .key(key("disabled-off"))
                .label("Disabled off")
                .disabled(true)
                .build(look),
        ]),
    ])
}
