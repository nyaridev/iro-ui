//! The `Tokens` struct, which `build.rs` writes from `design/tokens.json`.

use std::time::Duration;

use gpui_kit::{BoxShadow, Edges, Hsla, Pixels, SharedString};

use super::token::{Token, TokenValue};
use super::value::{self, Easing, EmLength, Measure, Paint};

include!(concat!(env!("OUT_DIR"), "/tokens.rs"));
