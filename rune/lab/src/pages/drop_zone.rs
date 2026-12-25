//! DropZone's page: full, compact, busy, as an icon only and taking several files; then the same in other words
//! (`web/src/components/drop-zone/DropZone.lab.tsx`).

use std::path::PathBuf;

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{DropZone, icons};

use super::{hint, lab_stack};
use crate::Lab;

/// The zones: title, hint, compact, multiple, disabled, icon only.
type Zone = (&'static str, Option<&'static str>, bool, bool, bool, bool);

const ZONES: [Zone; 8] = [
    (
        "Drop a file here, or click to pick one",
        Some("PNG, WebP, JPEG · .safetensors"),
        false,
        false,
        false,
        false,
    ),
    ("Compact", None, true, false, false, false),
    ("Busy", None, true, false, true, false),
    (
        "Icon only (an image well): the title is its label",
        None,
        false,
        false,
        false,
        true,
    ),
    (
        "Multiple: drop images here",
        Some("onFiles gets every file (the batch runner)"),
        true,
        true,
        false,
        false,
    ),
    (
        "Drop an image",
        Some("PNG, JPG or WebP, up to 20 MB"),
        false,
        false,
        false,
        false,
    ),
    (
        "Add files",
        Some("Drop several, or click to pick"),
        true,
        true,
        false,
        false,
    ),
    ("Reading the last files…", None, true, false, true, false),
];

/// How many zones the page has, for its state.
pub const COUNT: usize = ZONES.len();

fn take(s: &mut Lab, files: Vec<PathBuf>) {
    s.inputs.dropped = files
        .iter()
        .map(|f| {
            f.file_name()
                .map_or_else(|| f.display().to_string(), |n| n.to_string_lossy().into_owned())
        })
        .collect();
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let zones = ZONES
        .iter()
        .enumerate()
        .map(|(i, (title, words, compact, multiple, disabled, icon_only))| {
            let mut z = DropZone::new(format!("c{c}-drop-{i}"), *title, &s.inputs.drops[c][i])
                .compact(*compact)
                .multiple(*multiple)
                .disabled(*disabled)
                .icon_only(*icon_only)
                .on_files(move |s: &mut Lab| &mut s.inputs.drops[c][i], take);
            z = match i {
                0 => z.icon(&icons::FILE_INFO),
                4 => z.icon(&icons::IMAGE),
                5 => z.accept("Images", &["png", "jpg", "jpeg", "webp"]),
                _ => z,
            };
            if let Some(w) = words {
                z = z.hint(*w);
            }
            z.build(look)
        });
    let last = if s.inputs.dropped.is_empty() {
        "nothing yet".to_string()
    } else {
        s.inputs.dropped.join(", ")
    };
    lab_stack([col()
        .gap(12.0)
        .w_full()
        .max_w(420.0)
        .children(zones)
        .child(hint(look, &format!("Last: {last}")))])
}
