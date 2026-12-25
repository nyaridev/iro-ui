//! Pagination's page: many pages with a rows-per-page choice, and a few pages without one
//! (`web/src/components/pagination/Pagination.lab.tsx`).

use iro_ui::Pagination;
use iro_ui::rune::El;
use iro_ui::style::Look;

use super::{lab_stack, section};
use crate::Lab;

pub const SIZES: [usize; 3] = [10, 25, 50];

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let st = &s.content;
    lab_stack([
        section(look, "Many pages"),
        Pagination::new(format!("c{c}-pages"), st.page, st.page_size, 248)
            .on_page_change(|s: &mut Lab, p| s.content.page = p)
            .page_sizes(
                &SIZES,
                &st.size_opens[c * 2],
                move |s: &mut Lab| &mut s.content.size_opens[c * 2],
                |s: &mut Lab, n| {
                    s.content.page_size = n;
                    s.content.page = 1;
                },
            )
            .build(look, layer)
            .self_stretch(),
        section(look, "A few pages"),
        Pagination::new(format!("c{c}-short"), st.short, 5, 13)
            .on_page_change(|s: &mut Lab, p| s.content.short = p)
            .build(look, layer)
            .self_stretch(),
    ])
}
