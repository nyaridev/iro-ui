//! OtpField's page: six digits in two groups with a done message, wrong, and letters hidden
//! (`web/src/components/otp-field/OtpField.lab.tsx`).

use iro_ui::OtpField;
use iro_ui::rune::El;
use iro_ui::style::Look;

use super::{hint, lab_stack, section};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let key = |name: &str| format!("c{c}-{name}");
    let codes = &s.inputs.otp[c];
    lab_stack([
        section(look, "Six digits in two groups"),
        OtpField::new(key("otp-code"), &codes[0])
            .label("Verification code")
            .group(3)
            .on_change(
                move |s: &mut Lab| &mut s.inputs.otp[c][0],
                move |s: &mut Lab, v| s.inputs.otp_done[c] = Some(v),
            )
            .build(look),
        hint(
            look,
            &match &s.inputs.otp_done[c] {
                // The code changed since it was done: the message goes, as on the web.
                Some(v) if *v == codes[0].value => format!("Checking {v}…"),
                _ => "Type or paste the code.".into(),
            },
        ),
        section(look, "Wrong"),
        OtpField::new(key("otp-wrong"), &codes[1])
            .label("Wrong code")
            .length(4)
            .invalid(true)
            .on_change(move |s: &mut Lab| &mut s.inputs.otp[c][1], |_: &mut Lab, _| {})
            .build(look),
        section(look, "Letters and digits, hidden"),
        OtpField::new(key("otp-recovery"), &codes[2])
            .label("Recovery code")
            .length(5)
            .alphanumeric(true)
            .mask(true)
            .on_change(move |s: &mut Lab| &mut s.inputs.otp[c][2], |_: &mut Lab, _| {})
            .build(look),
    ])
}
