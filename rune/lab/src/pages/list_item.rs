//! ListItem's page: settings rows with switches, members with avatars and menus, rows to pick from, and stretched
//! rows that open and wrap, with chips that stay pressable (`web/src/components/list-item/ListItem.lab.tsx`).

use iro_ui::rune::{El, row};
use iro_ui::style::Look;
use iro_ui::{
    Avatar, AvatarColor, Badge, BadgeTone, Button, Chip, ChipSize, IconButton, IconSize, ListItem, Panel, Size, Switch,
    icons,
};

use super::{lab_stack, section};
use crate::Lab;

pub const FILES: [&str; 3] = ["Quarterly report.pdf", "Brand colors.png", "Meeting notes.md"];

struct Project {
    name: &'static str,
    status: &'static str,
    about: &'static str,
    tags: [&'static str; 2],
}

const PROJECTS: [Project; 2] = [
    Project {
        name: "Harbor",
        status: "Shipping",
        about: "Booking for small marinas, with tide tables and berth maps.",
        tags: ["web", "maps"],
    },
    Project {
        name: "Lantern",
        status: "Paused",
        about: "A reading lamp's firmware and its phone app.",
        tags: ["firmware", "mobile"],
    },
];

const MEMBERS: [(&str, &str, &str, AvatarColor); 3] = [
    ("Maya Chen", "maya@example.com", "Owner", AvatarColor::Blue),
    ("Leo Park", "leo@example.com", "Editor", AvatarColor::Green),
    ("Sara Novak", "sara@example.com", "Viewer", AvatarColor::Purple),
];

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let st = &s.content;
    let settings = Panel::new()
        .padded(false)
        .build(look, |p| {
            iro_ui::rune::col().items_stretch().children([
                ListItem::new("Notifications")
                    .icon(&icons::BELL)
                    .description("Mentions and replies")
                    .actions(|a| {
                        Switch::new(st.notify)
                            .aria_label("Notifications")
                            .on_toggle(|s: &mut Lab| s.content.notify = !s.content.notify)
                            .build(a)
                    })
                    .build(p),
                ListItem::new("Quiet hours")
                    .icon(&icons::MOON)
                    .description("22:00 to 07:00")
                    .follows(false)
                    .actions(|a| {
                        Switch::new(st.quiet)
                            .aria_label("Quiet hours")
                            .on_toggle(|s: &mut Lab| s.content.quiet = !s.content.quiet)
                            .build(a)
                    })
                    .build(p),
                ListItem::new("Two-step sign-in")
                    .icon(&icons::LOCK)
                    .meta_part(|m| Badge::new("On").tone(BadgeTone::Success).build(m))
                    .follows(false)
                    .build(p),
            ])
        })
        .padding(4.0)
        .self_stretch();
    let members = Panel::new()
        .padded(false)
        .build(look, |p| {
            iro_ui::rune::col()
                .items_stretch()
                .children(MEMBERS.iter().enumerate().map(|(i, (name, email, role, color))| {
                    let mut item = ListItem::new(*name)
                        .start(move |c| Avatar::new(*name).color(*color).size(32.0).build(c))
                        .description(*email)
                        .meta(*role)
                        .actions(move |a| {
                            IconButton::new(&icons::MORE_HORIZONTAL, format!("Options for {name}"))
                                .size(IconSize::Sm)
                                .build(a)
                        });
                    if i > 0 {
                        item = item.follows(false);
                    }
                    item.build(p)
                }))
        })
        .padding(4.0)
        .self_stretch();
    let picks = Panel::new()
        .padded(false)
        .build(look, |p| {
            let mut rows: Vec<El> = FILES
                .iter()
                .enumerate()
                .map(|(i, name)| {
                    let mut item = ListItem::new(*name)
                        .meta(format!("{} days ago", i + 2))
                        .selected(st.file == *name)
                        .key(format!("c{c}-file-{i}"))
                        .on_press(move |s: &mut Lab| s.content.file = name.to_string());
                    if i > 0 {
                        item = item.follows(st.file == FILES[i - 1]);
                    }
                    item.build(p)
                })
                .collect();
            rows.push(
                ListItem::new("Archived notes.md")
                    .description("Moved to the archive")
                    .disabled(true)
                    .follows(st.file == FILES[2])
                    .on_press(|_: &mut Lab| {})
                    .build(p),
            );
            iro_ui::rune::col().items_stretch().children(rows)
        })
        .padding(4.0)
        .self_stretch();
    let projects = Panel::new()
        .padded(false)
        .build(look, |p| {
            iro_ui::rune::col()
                .items_stretch()
                .children(PROJECTS.iter().enumerate().map(|(i, project)| {
                    let name = project.name;
                    let open = st.open.as_deref() == Some(name);
                    let tone = if project.status == "Paused" {
                        BadgeTone::Warning
                    } else {
                        BadgeTone::Success
                    };
                    let mut item = ListItem::new(name)
                        .stretched(true)
                        .wrap(true)
                        .expanded(open)
                        .key(format!("c{c}-project-{i}"))
                        .on_press(move |s: &mut Lab| {
                            s.content.open = if s.content.open.as_deref() == Some(name) {
                                None
                            } else {
                                Some(name.to_string())
                            }
                        })
                        .title_end(move |t| Badge::new(project.status).tone(tone).build(t))
                        .description(project.about)
                        .description_more(move |d| {
                            row().gap(4.0).children(project.tags.map(|t| {
                                Chip::new(format!("#{t}"))
                                    .size(ChipSize::Sm)
                                    .selected(st.tag.as_deref() == Some(t))
                                    .key(format!("c{c}-tag-{t}"))
                                    .on_press(move |s: &mut Lab| {
                                        s.content.tag = if s.content.tag.as_deref() == Some(t) {
                                            None
                                        } else {
                                            Some(t.to_string())
                                        }
                                    })
                                    .build(d)
                            }))
                        })
                        .actions(|a| Button::new("Open").size(Size::Sm).build(a));
                    if i > 0 {
                        item = item.follows(false);
                    }
                    item.build(p)
                }))
        })
        .padding(4.0)
        .self_stretch();
    lab_stack([
        section(look, "Settings"),
        settings,
        section(look, "Members"),
        members,
        section(look, "Rows to pick from"),
        picks,
        section(look, "Rows that open, with chips"),
        projects,
    ])
    .w_full()
    .max_w(560.0)
}
