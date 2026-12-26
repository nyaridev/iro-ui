//! Gives the Lab's Windows program its icon, for Explorer and the taskbar, and its name and version.

use std::path::Path;

use rune_update::win_install::resources::{Resources, embed};

fn main() {
    println!("cargo:rerun-if-changed=build.rs");
    if std::env::var_os("CARGO_CFG_WINDOWS").is_none() {
        return;
    }
    let icon = Path::new("../../assets/brand/icon.ico");
    let resources = Resources::new(
        icon,
        Path::new("app.manifest"),
        "iro-lab.exe",
        env!("CARGO_PKG_VERSION"),
    );
    if let Err(e) = embed(&resources.names("iro-ui Lab", "iro-ui", "nyaridev")) {
        panic!("{e}");
    }
}
