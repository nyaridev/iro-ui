//! Avatar's page: initials in a few colors and sizes, ringed, with a picture, and as a card filling a profile card
//! (`web/src/components/avatar/Avatar.lab.tsx`).

use iro_ui::rune::{El, Icon, el, icon};
use iro_ui::style::Look;
use iro_ui::{Avatar, AvatarColor, paint};

use super::lab_row;

/// The web page's tiny generated picture, so the page needs no network.
static PICTURE: Icon = Icon {
    name: "lab-avatar-picture",
    view: 40.0,
    body: r##"<rect width="40" height="40" fill="#345"/><circle cx="20" cy="16" r="7" fill="#cde"/><rect x="8" y="26" width="24" height="14" rx="7" fill="#cde"/>"##,
};

pub fn page(look: &Look) -> El {
    let root = look.root();
    // The page's profile card, 64 by 96 inside its border: what a card avatar fills.
    let card = el()
        .w(66.0)
        .h(98.0)
        .border(1.0, paint::ink(root, "--iro-line"))
        .border_layout()
        .radius(root.length("--iro-radius-lg", 0.0).unwrap_or(8.0))
        .clip_rounded(root.length("--iro-radius-lg", 0.0).unwrap_or(8.0))
        .child(
            Avatar::new("Nari Main")
                .color(AvatarColor::Purple)
                .size(64.0)
                .card(true)
                .build(look),
        );
    lab_row([
        Avatar::new("Alex Kim").build(look),
        Avatar::new("Design Team")
            .color(AvatarColor::Purple)
            .ring(true)
            .build(look),
        Avatar::new("Sam").color(AvatarColor::Green).size(40.0).build(look),
        Avatar::new("Jordan Lee")
            .color(AvatarColor::Pink)
            .size(48.0)
            .ring(true)
            .build(look),
        Avatar::new("With picture")
            .size(40.0)
            .ring(true)
            .picture(icon(&PICTURE, 40.0))
            .build(look),
        card,
    ])
    .gap(16.0)
}
