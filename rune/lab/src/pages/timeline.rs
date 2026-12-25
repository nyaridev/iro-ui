//! Timeline's page: dots, icons in each tone, and avatars with a block of detail
//! (`web/src/components/timeline/Timeline.lab.tsx`).

use iro_ui::paint::{font, ink};
use iro_ui::rune::{El, col, text};
use iro_ui::style::Look;
use iro_ui::{Avatar, AvatarColor, Node, Timeline, TimelineItem, TimelineTone, icons};

use super::{lab_stack, section};
use crate::Lab;

pub fn page(_s: &Lab, _c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let dots = Timeline::new()
        .item(TimelineItem::new("Order placed").time("09:12"))
        .item(
            TimelineItem::new("Payment confirmed")
                .time("09:13")
                .tone(TimelineTone::Success),
        )
        .item(TimelineItem::new("Packed").time("11:40").tone(TimelineTone::Accent))
        .item(TimelineItem::new("Shipped").description("Expected on Thursday."));
    let icons_ = Timeline::new()
        .item(
            TimelineItem::new("Deployed to production")
                .time("2 min ago")
                .icon(&icons::ROCKET)
                .tone(TimelineTone::Success)
                .description("Build 4f2a91c by Maya Chen."),
        )
        .item(
            TimelineItem::new("Slow responses on /search")
                .time("40 min ago")
                .icon(&icons::ALERT_TRIANGLE)
                .tone(TimelineTone::Warning),
        )
        .item(
            TimelineItem::new("Merged Export to CSV")
                .time("1 h ago")
                .icon(&icons::BRANCH)
                .tone(TimelineTone::Accent),
        )
        .item(
            TimelineItem::new("Checks passed")
                .time("1 h ago")
                .icon(&icons::CHECK)
                .tone(TimelineTone::Info),
        )
        .item(
            TimelineItem::new("Created the project")
                .time("Yesterday")
                .icon(&icons::LAYERS),
        );
    let avatars = Timeline::new()
        .item(
            TimelineItem::new("commented")
                .lead("Leo Park")
                .time("5 min ago")
                .marker(|c| Avatar::new("Leo Park").color(AvatarColor::Green).size(28.0).build(c))
                .content(|c| {
                    // The Lab's `.lab-chip`: padding space-1 and space-3, surface-2, a line border, radius-md.
                    let words = text("Looks good. Can we keep the old export for one more release?")
                        .font(font(c))
                        .color(ink(c, "color"))
                        .wrap();
                    let chip = c.child(
                        Node::new(&["div", "lab-chip"])
                            .style("padding", "var(--iro-space-1) var(--iro-space-3)")
                            .style("background", "var(--iro-surface-2)")
                            .style("border", "1px solid var(--iro-line)")
                            .style("border-radius", "var(--iro-radius-md)"),
                    );
                    let px = |p: &str| chip.length(p, 0.0).unwrap_or(0.0);
                    col()
                        .child(words)
                        .pt(px("padding-top"))
                        .pb(px("padding-bottom"))
                        .px(px("padding-left"))
                        .fill(ink(&chip, "background-color"))
                        .border(1.0, ink(&chip, "border-top-color"))
                        .radius(px("border-top-left-radius"))
                }),
        )
        .item(
            TimelineItem::new("asked for a review")
                .lead("Sara Novak")
                .time("1 h ago")
                .marker(|c| Avatar::new("Sara Novak").color(AvatarColor::Purple).size(28.0).build(c)),
        );
    lab_stack([
        section(look, "Dots"),
        dots.build(look).self_stretch(),
        section(look, "Icons and tones"),
        icons_.build(look).self_stretch(),
        section(look, "Avatars, with detail"),
        avatars.build(look).self_stretch(),
    ])
    .w_full()
    .max_w(560.0)
}
