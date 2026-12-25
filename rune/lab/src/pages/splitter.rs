//! Splitter's page: a bordered row split 60/40 (a double-click resets it), then two panes with a Splitter between
//! them, the saved share under them (`web/src/components/splitter/Splitter.lab.tsx`).

use iro_ui::rune::{El, col, row};
use iro_ui::style::{Look, Node};
use iro_ui::{ShareChange, ShareLimits, Splitter, paint};

use super::display::{lab_card, words};
use super::{hint, lab_stack};
use crate::Lab;

const DEFAULT_SHARE: f32 = 0.4;
const PARAMS: f32 = 0.6;

fn limits(px: f32) -> ShareLimits {
    ShareLimits {
        min_start: px,
        min_end: px,
        ..ShareLimits::default()
    }
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let d = &s.display;
    let root = look.root();
    let muted = root.child(
        Node::new(&["div"])
            .style("color", "var(--iro-fg-3)")
            .style("font-size", "var(--iro-text-xs)"),
    );
    let pane = |words_: &str| col().items_center().justify_center().child(words(&muted, words_));
    let small_key = format!("c{c}-params-row");
    let small = row()
        .key(small_key.clone())
        .h(98.0)
        .border(1.0, paint::ink(root, "--iro-line"))
        .border_layout()
        .radius(root.length("--iro-radius-md", 0.0).unwrap_or(6.0))
        .child(
            pane(&format!("Params {}%", (d.params * 100.0).round()))
                .w_frac(d.params)
                .h_full(),
        )
        .child(
            Splitter::new(small_key, d.params)
                .limits(limits(60.0))
                .label("Params and image")
                .on_change(|s: &mut Lab, e| match e {
                    ShareChange::Moved(v) => s.display.params = v,
                    ShareChange::Committed(_) => {}
                    ShareChange::Reset => s.display.params = PARAMS,
                })
                .build(look),
        )
        .child(pane("Image").grow(1.0).h_full());

    let row_key = format!("c{c}-panes");
    // The start pane is the share less half the splitter (`calc(share% − 12px)`): a box of the share whose last 12
    // points sit under the splitter.
    let start = col()
        .w_frac(d.share)
        .h_full()
        .mr(-12.0)
        .pr(12.0)
        .child(lab_card(look).grow(1.0).child(words(&muted_card(look), "Start pane")));
    let panes = row()
        .key(row_key.clone())
        .h(140.0)
        .child(start)
        .child(
            Splitter::new(row_key, d.share)
                .limits(limits(160.0))
                .on_change(|s: &mut Lab, e| match e {
                    ShareChange::Moved(v) => s.display.share = v,
                    ShareChange::Committed(v) => s.display.saved = v,
                    ShareChange::Reset => {
                        s.display.share = DEFAULT_SHARE;
                        s.display.saved = DEFAULT_SHARE;
                    }
                })
                .build(look),
        )
        .child(
            lab_card(look)
                .grow(1.0)
                .h_full()
                .child(words(&muted_card(look), "End pane")),
        );
    let pct = |v: f32| (v * 100.0).round();
    lab_stack([
        small,
        panes,
        hint(
            look,
            &format!(
                "Share {}%, saved {}%. Drag, use ← → when focused, or double-click to reset.",
                pct(d.share),
                pct(d.saved)
            ),
        ),
    ])
    .items_stretch()
    .w_full()
}

/// What a `lab-card` writes in: the second text color.
fn muted_card(look: &Look) -> std::rc::Rc<iro_ui::style::Computed> {
    look.root()
        .child(Node::new(&["div", "lab-card"]).style("color", "var(--iro-fg-2)"))
}
