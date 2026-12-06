//! Capture mode: draws every Lab page to `<dir>/<page>.png` in a window that is never shown, then quits
//! (ADR-0024 → Capturing).

// ── Dependencies ──────────────────────────
use std::path::{Path, PathBuf};
use std::time::Duration;

use iro_ui::gpui::{
    AnyWindowHandle, App, AppContext, AsyncApp, Bounds, WindowBounds, WindowOptions, px, size,
};

use crate::lab::Lab;
use crate::pages::{PAGES, Page};

// ── Constants ─────────────────────────────
const WIDTH: f32 = 960.;
const HEIGHT: f32 = 640.;
/// Long enough for fonts and layout to settle before the frame is drawn.
const SETTLE: Duration = Duration::from_millis(300);

// ── Private helpers ───────────────────────
fn open_hidden(page: &'static Page, cx: &mut App) -> anyhow::Result<AnyWindowHandle> {
    let bounds = Bounds::centered(None, size(px(WIDTH), px(HEIGHT)), cx);
    let options = WindowOptions {
        window_bounds: Some(WindowBounds::Windowed(bounds)),
        show: false,
        focus: false,
        ..Default::default()
    };
    Ok(cx
        .open_window(options, |_, cx| cx.new(|_| Lab { page }))?
        .into())
}

async fn capture_page(
    page: &'static Page,
    dir: &Path,
    cx: &mut AsyncApp,
) -> anyhow::Result<PathBuf> {
    let window = cx.update(|cx| open_hidden(page, cx))?;
    // A hidden window keeps a 1×1 px target until it's resized, and gets no frame callbacks, so draw one by hand.
    cx.update(|cx| cx.update_window(window, |_, w, _| w.resize(size(px(WIDTH), px(HEIGHT)))))?;
    cx.background_executor().timer(SETTLE).await;
    let image = cx.update(|cx| {
        cx.update_window(window, |_, w, cx| {
            w.draw(cx).clear(cx);
            w.render_to_image()
        })
    })??;
    let path = dir.join(format!("{}.png", page.name.to_lowercase()));
    image.save(&path)?;
    cx.update(|cx| cx.update_window(window, |_, w, _| w.remove_window()))?;
    Ok(path)
}

// ── Public API ────────────────────────────
/// Captures every page into `dir`, prints one line per page and a summary, and exits non-zero if any failed.
pub fn run(dir: PathBuf, cx: &mut App) {
    cx.spawn(async move |cx| {
        let mut failed = 0;
        if let Err(e) = std::fs::create_dir_all(&dir) {
            eprintln!("capture: can't create {}: {e}", dir.display());
            std::process::exit(1);
        }
        for page in PAGES {
            match capture_page(page, &dir, cx).await {
                Ok(path) => println!("captured {}", path.display()),
                Err(e) => {
                    failed += 1;
                    eprintln!("FAILED {}: {e:#}", page.name);
                }
            }
        }
        println!("capture: {} pages, {failed} failed", PAGES.len());
        std::process::exit(if failed == 0 { 0 } else { 1 });
    })
    .detach();
}
