//! Banner's page: every tone, then one with an action and a close button that comes back once closed
//! (`web/src/components/banner/Banner.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Banner, BannerTone, Button, Size, Variant};

use super::display::h3;
use super::lab_stack;
use crate::Lab;

pub fn page(s: &Lab, look: &Look) -> El {
    let tone = |t: BannerTone, text: &str| Banner::new(text).tone(t).build(look).self_stretch();
    let last = if s.display.banner {
        Banner::new("Version 2.4 is out.")
            .actions([Button::new("See what's new").size(Size::Sm).variant(Variant::Primary)])
            .on_dismiss(|s: &mut Lab| s.display.banner = false)
            .build(look)
            .self_stretch()
    } else {
        Button::new("Show the banner again")
            .size(Size::Sm)
            .on_press(|s: &mut Lab| s.display.banner = true)
            .build(look)
    };
    lab_stack([
        h3(look, "Tones"),
        tone(
            BannerTone::Accent,
            "Version 2.4 is out, with shared folders and faster search.",
        ),
        tone(BannerTone::Info, "Your trial ends in 5 days."),
        tone(BannerTone::Success, "Everything is running normally."),
        tone(
            BannerTone::Warning,
            "Sync is slow in some regions. We're looking into it.",
        ),
        tone(BannerTone::Danger, "Uploads are down. Your files are safe."),
        h3(look, "With an action and a close button"),
        last,
    ])
}
