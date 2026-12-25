//! Button's page: every variant at every size, then a color of its own, icons, disabled, invalid, toggles and the
//! main action (`web/src/components/button/Button.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Button, Size, Tone, Variant, icons};

use super::{hint, lab_row, lab_stack};
use crate::Lab;

const VARIANTS: [(Variant, &str); 5] = [
    (Variant::Primary, "primary"),
    (Variant::Secondary, "secondary"),
    (Variant::Outline, "outline"),
    (Variant::Ghost, "ghost"),
    (Variant::Danger, "danger"),
];

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let key = |name: &str| format!("c{c}-{name}");
    let sizes = [Size::Sm, Size::Md, Size::Lg]
        .map(|size| lab_row(VARIANTS.map(|(v, name)| Button::new(name).variant(v).size(size).build(look))));
    let mut parts: Vec<El> = sizes.into();
    parts.push(hint(look, "A color of its own"));
    parts.push(lab_row([
        Button::new("Update")
            .fill("var(--iro-warning)", "var(--iro-bg)")
            .build(look),
        Button::new("Update")
            .fill("var(--iro-warning)", "var(--iro-bg)")
            .disabled(true)
            .build(look),
    ]));
    parts.push(hint(look, "With icons"));
    parts.push(lab_row([
        Button::new("Primary")
            .variant(Variant::Primary)
            .icon(&icons::SPARKLE)
            .build(look),
        Button::new("Secondary").icon(&icons::DUPLICATE).build(look),
        Button::new("Outline").variant(Variant::Outline).build(look),
        Button::new("Ghost")
            .variant(Variant::Ghost)
            .icon(&icons::FOLDER_OPEN)
            .build(look),
        Button::new("Danger")
            .variant(Variant::Danger)
            .icon(&icons::TRASH)
            .build(look),
    ]));
    parts.push(lab_row([
        Button::new("Small").size(Size::Sm).icon(&icons::DUPLICATE).build(look),
        Button::new("Large")
            .size(Size::Lg)
            .variant(Variant::Primary)
            .icon(&icons::SPARKLE)
            .build(look),
        Button::new("Continue")
            .variant(Variant::Primary)
            .icon_end(&icons::ARROW_RIGHT)
            .build(look),
        Button::new("Options").icon_end(&icons::CHEVRON_DOWN).build(look),
    ]));
    parts.push(hint(
        look,
        "Loading and disabled: filled ones turn a solid quiet fill, bare ones only dim",
    ));
    let mut disabled: Vec<El> = vec![
        Button::new("Loading").loading(true).build(look),
        Button::new("Saving")
            .variant(Variant::Primary)
            .loading(true)
            .build(look),
    ];
    disabled.extend(VARIANTS.map(|(v, name)| Button::new(name).variant(v).disabled(true).build(look)));
    disabled.push(
        Button::new("Ghost")
            .variant(Variant::Ghost)
            .icon(&icons::FOLDER_OPEN)
            .disabled(true)
            .build(look),
    );
    disabled.push(Button::new("pressed").pressed(true).disabled(true).build(look));
    parts.push(lab_row(disabled));
    parts.push(hint(
        look,
        "Invalid: what it shows is wrong (a picked file that's gone); stays red while disabled",
    ));
    parts.push(lab_row([
        Button::new("model.safetensors")
            .invalid(true)
            .icon(&icons::ALERT_TRIANGLE)
            .build(look),
        Button::new("model.safetensors")
            .invalid(true)
            .disabled(true)
            .icon(&icons::ALERT_TRIANGLE)
            .build(look),
    ]));
    parts.push(hint(look, "Toggles"));
    let eye = |on: bool| if on { &icons::EYE } else { &icons::EYE_OFF };
    parts.push(lab_row([
        Button::new(if s.pressed { "On" } else { "Off" })
            .key(key("pressed"))
            .pressed(s.pressed)
            .icon(eye(s.pressed))
            .on_press(|s: &mut Lab| s.pressed = !s.pressed)
            .build(look),
        Button::new(if s.second { "On" } else { "Off" })
            .key(key("second"))
            .pressed(s.second)
            .icon(eye(s.second))
            .on_press(|s: &mut Lab| s.second = !s.second)
            .build(look),
        Button::new("Loop (main action only)")
            .key(key("loop"))
            .pressed(s.looping)
            .tone(Tone::Action)
            .icon(&icons::REFRESH)
            .on_press(|s: &mut Lab| s.looping = !s.looping)
            .build(look),
    ]));
    parts.push(hint(look, "The main action (Generate)"));
    parts.push(lab_row([
        Button::new("Generate")
            .variant(Variant::Action)
            .css("width", "220px")
            .css("height", "72px")
            .css("font-size", "var(--iro-text-lg)")
            .build(look),
        Button::new("Render").variant(Variant::Action).build(look),
        Button::new("Render")
            .variant(Variant::Action)
            .disabled(true)
            .build(look),
    ]));
    lab_stack(parts)
}
