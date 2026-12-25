//! ButtonGroup's page: a split button, a set of actions, icon toggles, a field with a button, and down
//! (`web/src/components/button-group/ButtonGroup.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Button, ButtonGroup, IconButton, IconVariant, Menu, MenuAction, MenuEntry, TextField, Variant, icons};

use super::{lab_stack, section};
use crate::Lab;

static PUBLISH: LazyLock<Vec<MenuEntry>> = LazyLock::new(|| {
    vec![
        MenuEntry::Action(MenuAction::new("Publish later")),
        MenuEntry::Action(MenuAction::new("Publish to staging")),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let key = |name: &str| format!("c{c}-{name}");
    let open = s.overlays[c].as_deref() == Some("publish");
    let split = ButtonGroup::new().build(look, 2, |i, slot| match i {
        0 => Button::new("Publish").variant(Variant::Primary).build(slot),
        _ => {
            let trigger = IconButton::new(&icons::CHEVRON_DOWN, "More ways to publish")
                .key(key("publish"))
                .variant(IconVariant::Primary)
                .build(slot);
            Menu::new(key("publish-menu"), &PUBLISH, open, trigger)
                .on_choose(
                    move |s: &mut Lab, on: bool| s.overlays[c] = on.then(|| "publish".to_string()),
                    |_: &mut Lab, _: &str| {},
                )
                .build(look, layer)
        }
    });
    let actions = ButtonGroup::new().build(look, 3, |i, slot| {
        let (label, icon) = [
            ("Edit", &icons::PENCIL),
            ("Duplicate", &icons::COPY),
            ("Delete", &icons::TRASH),
        ][i];
        Button::new(label).icon(icon).build(slot)
    });
    let views = ButtonGroup::new().label("View").build(look, 2, |i, slot| {
        let (name, label, icon) = [("list", "List", &icons::LIST), ("grid", "Grid", &icons::GRID)][i];
        IconButton::new(icon, label)
            .key(key(name))
            .variant(IconVariant::Secondary)
            .active(s.inputs.view == name)
            .on_press(move |s: &mut Lab| s.inputs.view = name)
            .build(slot)
    });
    let invite = ButtonGroup::new().build(look, 2, |i, slot| match i {
        0 => TextField::new(key("invite"), &s.inputs.invite[c])
            .label("Invite link")
            .build(slot),
        _ => Button::new("Copy").build(slot),
    });
    let down = ButtonGroup::new().vertical(true).build(look, 3, |i, slot| {
        Button::new(["Top", "Middle", "Bottom"][i]).build(slot)
    });
    lab_stack([
        section(look, "Split button"),
        split,
        section(look, "Actions"),
        actions,
        section(look, "Toggles (IconButton active)"),
        views,
        section(look, "A field with a button"),
        invite,
        section(look, "Down"),
        down,
    ])
}
