//! UsageMeter's page: part used with a breakdown, and nearly full
//! (`web/src/components/usage-meter/UsageMeter.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{ChartPart, UsageMeter, format_plain};

use super::{lab_stack, section};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let open = |name: &str| s.overlays[c].as_deref() == Some(name);
    let toggle = |name: &'static str| move |s: &mut Lab, on: bool| s.overlays[c] = on.then(|| name.to_string());
    let context = UsageMeter::new(format!("c{c}-context"), 84_000.0, 200_000.0, open("context"))
        .unit("tokens")
        .parts(vec![
            ChartPart::new("Messages", 52_000.0),
            ChartPart::new("Files", 24_000.0),
            ChartPart::new("Tools", 8_000.0),
        ])
        .on_toggle(toggle("context"))
        .build(look, layer);
    let storage = UsageMeter::new(format!("c{c}-storage"), 47.2, 50.0, open("storage"))
        .label("Storage")
        .format(|v| format!("{} GB", format_plain(v)))
        .on_toggle(toggle("storage"))
        .build(look, layer);
    lab_stack([
        section(look, "Click to see the breakdown"),
        context,
        section(look, "Nearly full"),
        storage,
    ])
}
