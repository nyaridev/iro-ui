//! Attachment: a file added to a message or a prompt: its picture or a file icon, its name, kind and size, and a ×
//! to take it off. While it uploads a ring shows the progress; when it fails it turns red and says so. Mirrors
//! `web/src/components/attachment/Attachment.tsx`.
//! shortcut: clean's file sign fades out under the ring at once, without its blur and fade; animate them once
//! Rune can tween an icon's opacity and blur.

use iro_style::Node;
use rune::{El, Icon, IntoPressHandler, col, el, row, text};

use super::glyph;
use super::icon_button::{IconButton, IconSize};
use super::progress_ring::ProgressRing;
use crate::Within;
use crate::icons;
use crate::paint::{Looks, decorate, font, ink};

/// A file size as people read it: "820 B", "14 KB", "3.2 MB". Steps of 1000, the way file managers show sizes,
/// with one decimal under 10.
pub fn format_bytes(bytes: u64) -> String {
    const UNITS: [&str; 5] = ["B", "KB", "MB", "GB", "TB"];
    let (mut value, mut unit) = (bytes as f64, 0);
    while value >= 1000.0 && unit < UNITS.len() - 1 {
        value /= 1000.0;
        unit += 1;
    }
    let shown = if unit == 0 || value >= 10.0 {
        value.round()
    } else {
        (value * 10.0).round() / 10.0
    };
    format!("{shown} {}", UNITS[unit])
}

/// An upload on its way (with its progress, 0–1) or one that failed.
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum AttachmentStatus {
    Uploading(f32),
    Error,
}

type Press = Box<dyn FnOnce(IconButton) -> IconButton>;

/// A file chip: `Attachment::new("q3-report.pdf").kind("PDF").size(2_400_000)`.
pub struct Attachment {
    name: String,
    size: Option<u64>,
    kind: Option<String>,
    preview: Option<El>,
    icon: &'static Icon,
    status: Option<AttachmentStatus>,
    key: Option<String>,
    remove: Option<Press>,
    remove_label: Option<String>,
}

impl Attachment {
    pub fn new(name: impl Into<String>) -> Attachment {
        Attachment {
            name: name.into(),
            size: None,
            kind: None,
            preview: None,
            icon: &icons::FILE,
            status: None,
            key: None,
            remove: None,
            remove_label: None,
        }
    }

    /// In bytes; shown as "3.2 MB".
    pub fn size(mut self, bytes: u64) -> Attachment {
        self.size = Some(bytes);
        self
    }

    /// A short kind: "PDF", "PNG".
    pub fn kind(mut self, k: impl Into<String>) -> Attachment {
        self.kind = Some(k.into());
        self
    }

    /// A picture to show in place of the icon; it fills the thumbnail.
    pub fn preview(mut self, picture: El) -> Attachment {
        self.preview = Some(picture);
        self
    }

    /// In place of the file icon.
    pub fn icon(mut self, i: &'static Icon) -> Attachment {
        self.icon = i;
        self
    }

    pub fn status(mut self, s: AttachmentStatus) -> Attachment {
        self.status = Some(s);
        self
    }

    /// Keys its ×, as `<key>-remove`.
    pub fn key(mut self, key: impl Into<String>) -> Attachment {
        self.key = Some(key.into());
        self
    }

    /// Adds a × that calls this.
    pub fn on_remove<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> Attachment {
        self.remove = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    /// The ×'s accessible name (default "Remove <name>").
    pub fn remove_label(mut self, l: impl Into<String>) -> Attachment {
        self.remove_label = Some(l.into());
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let status = self.status.map(|s| match s {
            AttachmentStatus::Uploading(_) => "uploading",
            AttachmentStatus::Error => "error",
        });
        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-attachment"]).attr("data-status", status),
        );
        let thumb = l.part(Node::new(&["span", "iro-attachment-thumb"]));
        let radius = thumb.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let shown = self.preview.is_some();
        let mut inside = el().w_full().h_full().clip_rounded(radius);
        let mut veiled = true;
        inside = match self.preview {
            Some(picture) => inside.child(picture.w_full().h_full()),
            None => {
                let svg = thumb.rest.child(Node::new(&["svg", "iro-icon"]));
                // Clean's sign makes way for the ring (`svg ~ .iro-attachment-progress`): it needs no veil then.
                veiled = svg.number("opacity").is_none_or(|o| o > 0.0);
                inside.child(row().w_full().h_full().items_center().justify_center().child(glyph(
                    &thumb,
                    &["svg", "iro-icon"],
                    self.icon,
                    16.0,
                )))
            }
        };
        if let Some(AttachmentStatus::Uploading(progress)) = self.status {
            let p = thumb.rest.child(Node::new(&["span", "iro-attachment-progress"]));
            let mut veil = row().items_center().justify_center();
            if veiled || shown {
                veil = veil.fill(ink(&p, "background-color"));
            }
            let ring = ProgressRing::new(progress)
                .size(22.0)
                .label(format!("Uploading {}", self.name))
                .build(&p);
            inside = inside.child(veil.child(ring).pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)));
        }
        let thumb = decorate(el(), &thumb).child(inside);

        let words = l.rest.child(Node::new(&["span", "iro-attachment-text"]));
        let name = words.child(Node::new(&["span", "iro-attachment-name"]));
        let meta = match self.status {
            Some(AttachmentStatus::Error) => "Upload failed".to_string(),
            _ => [self.kind, self.size.map(format_bytes)]
                .into_iter()
                .flatten()
                .collect::<Vec<_>>()
                .join(" · "),
        };
        let mut lines = col().child(
            text(self.name.clone())
                .font(font(&name))
                .color(ink(&name, "color"))
                .truncate()
                .help(self.name.clone()),
        );
        if !meta.is_empty() {
            let m = words.child(Node::new(&["span", "iro-attachment-meta"]));
            lines = lines.child(text(meta).font(font(&m)).color(ink(&m, "color")));
        }
        let lines = decorate(lines, &l.part(Node::new(&["span", "iro-attachment-text"])))
            .min_w(0.0)
            .shrink();

        let mut e = decorate(row(), &l).child(thumb).child(lines);
        if let Some(press) = self.remove {
            let label = self.remove_label.unwrap_or_else(|| format!("Remove {}", self.name));
            let mut x = IconButton::new(&icons::CLOSE, label)
                .size(IconSize::Sm)
                .tooltip(false)
                .markup("iro-attachment-remove", Vec::new(), &["svg", "iro-icon", "iro-glyph"]);
            if let Some(key) = &self.key {
                x = x.key(format!("{key}-remove"));
            }
            e = e.child(press(x).build(&l.rest));
        }
        e
    }
}

#[cfg(test)]
mod tests {
    use super::format_bytes;

    #[test]
    fn sizes_read_as_file_managers_show_them() {
        assert_eq!(format_bytes(820), "820 B");
        assert_eq!(format_bytes(14_200), "14 KB");
        assert_eq!(format_bytes(3_240_000), "3.2 MB");
        assert_eq!(format_bytes(999_999), "1000 KB");
        assert_eq!(format_bytes(0), "0 B");
    }
}
