//! MediaCard's page (`web/src/components/media-card/MediaCard.lab.tsx`): pictures, empty faces in each kind's color,
//! the status marks, a footer and an NSFW picture. A click picks a card; pointing at one shows info and the heart.

use iro_ui::rune::{El, Icon, col, el};
use iro_ui::style::Look;
use iro_ui::{AvatarColor, MediaCard, MediaCardMark, MediaCardTone, PlaceholderArt, Switch, icons};

use super::{hint, lab_row};
use crate::Lab;

/// A kind's label, icon and empty face color.
fn kind(name: &str) -> (&'static str, &'static Icon, AvatarColor) {
    match name {
        "diffusion" => ("Diffusion", &icons::CUBE, AvatarColor::Cyan),
        "lora" => ("LoRA", &icons::LAYERS, AvatarColor::Purple),
        "vae" => ("VAE", &icons::WAVE, AvatarColor::Green),
        "text" => ("Text encoder", &icons::TYPE, AvatarColor::Green),
        "upscaler" => ("Upscaler", &icons::SCALE_UP, AvatarColor::Orange),
        "controlnet" => ("ControlNet", &icons::FIGURE, AvatarColor::Pink),
        "embedding" => ("Embedding", &icons::HASH, AvatarColor::Yellow),
        "detector" => ("Detector", &icons::FACE_SCAN, AvatarColor::Red),
        "wildcard" => ("Wildcard", &icons::BRACES, AvatarColor::Cyan),
        _ => ("Checkpoint", &icons::CUBE, AvatarColor::Blue),
    }
}

struct Card {
    title: &'static str,
    kind: &'static str,
    tag: Option<&'static str>,
    art: Option<&'static str>,
    mark: Option<(&'static str, &'static Icon, MediaCardTone)>,
    nsfw: bool,
    meta: Option<&'static str>,
    footer: bool,
}

const fn card(title: &'static str, kind: &'static str, tag: Option<&'static str>, art: Option<&'static str>) -> Card {
    Card {
        title,
        kind,
        tag,
        art,
        mark: None,
        nsfw: false,
        meta: None,
        footer: false,
    }
}

fn cards() -> [Card; 16] {
    [
        card("WAI Illustrious v14", "checkpoint", Some("IL"), Some("wai14")),
        card("Detailer Slider XL", "lora", Some("IL"), Some("detail")),
        card("pixel_art_v3", "lora", Some("SDXL"), None),
        card("sdxl_vae_fp16fix", "vae", Some("SDXL"), None),
        card("4x-UltraSharp", "upscaler", None, None),
        card("controlnet-openpose-sdxl", "controlnet", Some("SDXL"), None),
        card("face_yolov8m", "detector", None, None),
        card("easynegative", "embedding", Some("SD1.5"), None),
        card("qwen_3_4b", "text", None, None),
        card("characters/heroes", "wildcard", None, None),
        card("anima-base-fp8", "diffusion", Some("Anima"), None),
        Card {
            mark: Some(("Installed", &icons::CHECK, MediaCardTone::Success)),
            ..card("Installed mark", "lora", Some("IL"), Some("mark-a"))
        },
        Card {
            mark: Some(("Update", &icons::ARROW_UP, MediaCardTone::Warning)),
            ..card("Update mark", "checkpoint", Some("SDXL"), Some("mark-b"))
        },
        Card {
            mark: Some(("Downloading", &icons::DOWNLOAD, MediaCardTone::Accent)),
            footer: true,
            ..card("Downloading mark", "lora", Some("Pony"), None)
        },
        Card {
            nsfw: true,
            meta: Some("144 MB"),
            ..card("NSFW picture (blurred)", "lora", Some("IL"), Some("nsfw-a"))
        },
        // Its buttons sit under the mark and above the veil.
        Card {
            nsfw: true,
            mark: Some(("Installed", &icons::CHECK, MediaCardTone::Success)),
            ..card("Mark, buttons and a veil", "lora", Some("IL"), Some("nsfw-b"))
        },
    ]
}

/// The cards with info and the heart (the second, the third and the last).
const WITH_BUTTONS: [&str; 3] = ["Detailer Slider XL", "pixel_art_v3", "Mark, buttons and a veil"];

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let m = &s.media;
    let mut grid = el().auto_fill_columns(160.0).gap(12.0);
    for (i, k) in cards().into_iter().enumerate() {
        let (label, icon, color) = kind(k.kind);
        let title = k.title;
        let mut card = MediaCard::new(format!("c{c}-card-{i}"), title, label, icon)
            .color(color)
            .selected(m.card_selected == title)
            .on_press(move |s: &mut Lab| s.media.card_selected = title.into())
            .on_middle_press(move |s: &mut Lab| s.media.card_last = format!("Middle click: {title}"));
        if let Some(t) = k.tag {
            card = card.tag(t);
        }
        if let Some(seed) = k.art {
            card = card.picture(move |c| PlaceholderArt::new(seed).build(c));
        }
        if let Some((label, icon, tone)) = k.mark {
            card = card.mark(MediaCardMark {
                label: label.into(),
                icon,
                tone,
            });
        }
        if k.nsfw {
            card = card
                .nsfw(m.blur_nsfw, m.card_revealed.contains(&title))
                .on_reveal(move |s: &mut Lab| s.media.card_revealed.push(title));
        }
        if let Some(meta) = k.meta {
            card = card.meta(meta);
        }
        if k.footer {
            card = card.footer(move |_| hint(look, "With a footer (a source's stats)"));
        }
        if WITH_BUTTONS.contains(&title) {
            card = card
                .on_favorite(m.favorites.contains(&title), move |s: &mut Lab| {
                    let f = &mut s.media.favorites;
                    match f.iter().position(|t| *t == title) {
                        Some(at) => {
                            f.remove(at);
                        }
                        None => f.push(title),
                    }
                })
                .on_info(move |s: &mut Lab| s.media.card_last = format!("Info: {title}"));
        }
        grid = grid.child(card.build(look));
    }
    col()
        .gap(12.0)
        .items_stretch()
        .w_full()
        .max_w(1116.0)
        .child(grid)
        .child(lab_row([
            Switch::new(m.blur_nsfw)
                .label("Blur NSFW")
                .on_toggle(|s: &mut Lab| {
                    s.media.blur_nsfw = !s.media.blur_nsfw;
                    // Switching the blur forgets what was clicked open.
                    s.media.card_revealed.clear();
                })
                .build(look),
            hint(look, &m.card_last),
        ]))
}
