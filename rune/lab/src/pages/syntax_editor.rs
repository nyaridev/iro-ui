//! SyntaxEditor's page: a sample prompt and its legend. Ctrl+Enter submits, and the button inserts a tag at the
//! cursor, comma separated (`web/src/components/syntax-editor/SyntaxEditor.lab.tsx`).

use iro_ui::rune::{El, Tx, col};
use iro_ui::style::Look;
use iro_ui::{Button, Resize, Size, SyntaxEditor};

use super::{hint, lab_row};
use crate::Lab;

pub const SAMPLE: &str = "masterpiece, best quality, 1girl, solo, (silver hair:1.2), long hair, __outfits/fantasy__, standing in a misty forest at dawn, volumetric light, [blurry], <lora:Detailer Slider XL:0.8>, <lora:Ghibli Background Style:0.6>\nBREAK\nsoft rim light, \\(cinematic\\) depth of field";

/// The box's height on the web page (`style={{ height: 150 }}`).
pub const HEIGHT: f32 = 150.0;

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let st = &s.content;
    let key = format!("c{c}-prompt");
    let editor = SyntaxEditor::new(key.clone(), &st.prompts[c], "Prompt sample")
        .min_rows(4)
        .height(st.prompt_height)
        .on_edit(move |s: &mut Lab| &mut s.content.prompts[c])
        .on_submit(|s: &mut Lab, _: &mut Tx| s.content.submitted += 1)
        .on_resize(|s: &mut Lab, r: Resize| {
            s.content.prompt_height = match r {
                Resize::To { height, .. } => height.or(s.content.prompt_height),
                Resize::Fit { height, .. } => height.or(Some(HEIGHT)),
            }
        })
        .build(look);
    let length = st.prompts[c].text.chars().count();
    let actions = lab_row([
        Button::new("Insert “film grain”")
            .size(Size::Sm)
            .key(format!("c{c}-insert"))
            .on_press(move |s: &mut Lab, tx: &mut Tx| {
                SyntaxEditor::insert(&mut s.content.prompts[c], "film grain");
                tx.focus(key.clone(), false);
            })
            .build(look),
        hint(look, &format!("Submitted {} times · {length} characters", st.submitted)),
    ]);
    col()
        .gap(12.0)
        .items_stretch()
        .w_full()
        .max_w(768.0)
        .children([editor, super::syntax_text::legend(look), actions])
}
