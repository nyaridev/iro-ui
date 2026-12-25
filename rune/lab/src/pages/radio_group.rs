//! RadioGroup's page: with descriptions and a disabled option, then across inside a Field
//! (`web/src/components/radio-group/RadioGroup.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Field, Orientation, RadioGroup, RadioOption};

use super::{hint, lab_stack};
use crate::Lab;

static PLANS: LazyLock<Vec<RadioOption>> = LazyLock::new(|| {
    vec![
        RadioOption::new("free", "Free").description("One project, community help."),
        RadioOption::new("team", "Team").description("Unlimited projects, shared folders."),
        RadioOption::new("enterprise", "Enterprise")
            .description("Single sign-on and audit logs.")
            .disabled(true),
    ]
});

static NOTIFY: LazyLock<Vec<RadioOption>> = LazyLock::new(|| {
    vec![
        RadioOption::new("all", "Everything"),
        RadioOption::new("mentions", "Mentions"),
        RadioOption::new("none", "Nothing"),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    lab_stack([
        hint(look, "With descriptions"),
        RadioGroup::new(format!("c{c}-plan"), &PLANS)
            .label("Plan")
            .value(Some(&s.plan))
            .on_pick(|s: &mut Lab, v: &str| s.plan = v.to_string())
            .build(look),
        hint(look, "Across, in a Field"),
        Field::new("Notify me").build(look, &["div", "iro-radio-group"], |b, name| {
            RadioGroup::new(format!("c{c}-notify"), &NOTIFY)
                .orientation(Orientation::Horizontal)
                .value(Some(&s.notify))
                .on_pick(|s: &mut Lab, v: &str| s.notify = v.to_string())
                .label(name)
                .build(b)
        }),
    ])
}
