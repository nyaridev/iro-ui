//! AvatarGroup's page: everyone showing, the rest as a count, and three sizes
//! (`web/src/components/avatar-group/AvatarGroup.lab.tsx`).

use iro_ui::rune::{El, TextCase};
use iro_ui::style::{Look, Node};
use iro_ui::{Avatar, AvatarColor, AvatarGroup};

use super::display::words;
use super::{lab_row, lab_stack};

fn team() -> Vec<Avatar> {
    use AvatarColor::*;
    [
        ("Maya Chen", Blue),
        ("Leo Park", Green),
        ("Sara Novak", Purple),
        ("Tom Reyes", Orange),
        ("Ines Ferreira", Pink),
        ("Ravi Shah", Cyan),
        ("Ana Lima", Yellow),
        ("Jonas Berg", Red),
    ]
    .into_iter()
    .map(|(name, color)| Avatar::new(name).color(color))
    .collect()
}

/// The page's `h3` (`kit.css`): small, bold, muted capitals, 24 below what comes before and 8 above what follows.
fn h3(look: &Look, text: &str) -> El {
    let c = look.root().child(
        Node::new(&["h3"])
            .style("font-weight", "700")
            .style("color", "var(--iro-fg-3)")
            .style("font-size", "var(--iro-text-xs)")
            .style("letter-spacing", "0.08em"),
    );
    words(&c, text).text_case(TextCase::Uppercase).mt(24.0).mb(8.0)
}

pub fn page(look: &Look) -> El {
    lab_stack([
        h3(look, "Everyone fits"),
        AvatarGroup::new(team().into_iter().take(3)).build(look),
        h3(look, "The rest as a count"),
        AvatarGroup::new(team()).label("Project members").build(look),
        h3(look, "Sizes"),
        lab_row([
            AvatarGroup::new(team()).max(3).size(22.0).build(look),
            AvatarGroup::new(team()).max(3).build(look),
            AvatarGroup::new(team()).max(3).size(40.0).build(look),
        ]),
    ])
}
