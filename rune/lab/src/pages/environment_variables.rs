//! The EnvironmentVariables page: secrets to reveal, an editor, and a plain list without a title
//! (`web/src/components/environment-variables/EnvironmentVariables.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{EnvVariable, EnvironmentVariables};

use super::{lab_stack, section};
use crate::Lab;

static PRODUCTION: LazyLock<[EnvVariable; 4]> = LazyLock::new(|| {
    [
        EnvVariable::new("NODE_ENV", "production"),
        EnvVariable::new("DATABASE_URL", "postgres://app:example@db.internal:5432/app").secret(),
        EnvVariable::new("SESSION_SECRET", "example-session-secret-value").secret(),
        EnvVariable::new("PORT", "8080"),
    ]
});

static PLAIN: LazyLock<[EnvVariable; 2]> = LazyLock::new(|| {
    [
        EnvVariable::new("LOG_LEVEL", "info"),
        EnvVariable::new("REGION", "eu-west"),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let d = &s.developer;
    lab_stack([
        section(look, "With secrets"),
        EnvironmentVariables::new(format!("c{c}-prod"), &*PRODUCTION, &d.env[0])
            .title("Production")
            .on_state(|s: &mut Lab| &mut s.developer.env[0])
            .build(look)
            .self_stretch(),
        section(look, "Editing"),
        EnvironmentVariables::new(format!("c{c}-preview"), &d.env_edited, &d.env[1])
            .title("Preview")
            .editor(
                |s: &mut Lab| &mut s.developer.env[1],
                |s: &mut Lab| &mut s.developer.env_edited,
            )
            .build(look)
            .self_stretch(),
        section(look, "Plain"),
        EnvironmentVariables::new(format!("c{c}-plain"), &*PLAIN, &d.env[2])
            .on_state(|s: &mut Lab| &mut s.developer.env[2])
            .build(look)
            .self_stretch(),
    ])
    .w_full()
    .max_w(560.0)
}
