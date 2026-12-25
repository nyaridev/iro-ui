//! iro-ui's styles as plain data, with the cascade that reads them (ADR-0024).
//!
//! The web CSS is the source: `node scripts/sync-rune.ts` writes it here as rules, values as written, and the
//! cascade resolves them the way a browser does. Nothing here knows a UI framework, so any Rust one can draw from it.
//!
//! ```ignore
//! let look = Look::new(Style::Cobalt, Settings::default());
//! let button = look.root().child(Node::new(&["iro-button"]).attr("data-variant", Some("primary")));
//! let fill = button.color("background-color");
//! ```

#[cfg(not(any(feature = "clean", feature = "cobalt")))]
compile_error!("iro-style needs a style: turn on the `clean` or `cobalt` feature, or both.");

mod agent;
pub mod cascade;
pub mod color;
mod generated;
pub mod icon;
pub mod look;
pub mod sheet;
pub mod value;

pub use cascade::{Computed, Env, Node, States};
pub use color::Rgba;
pub use generated::icons;
pub use icon::IconData;
pub use look::{Look, Settings, Style};
pub use sheet::{Ps, Sheet};
