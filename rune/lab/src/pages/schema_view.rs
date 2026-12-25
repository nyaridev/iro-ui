//! The SchemaView page: an endpoint's body with a nested object open, plain fields, and every method's color
//! (`web/src/components/schema-view/SchemaView.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{SchemaField, SchemaView};

use super::{lab_row, lab_stack, section};
use crate::Lab;

const METHODS: [&str; 5] = ["get", "post", "put", "patch", "delete"];

static BODY: LazyLock<Vec<SchemaField>> = LazyLock::new(|| {
    vec![
        SchemaField::new("name", "string")
            .required()
            .description("Shown in the sidebar; 1 to 64 characters."),
        SchemaField::new("visibility", "\"private\" | \"public\"").default_value("\"private\""),
        SchemaField::new("settings", "object")
            .description("Optional; missing settings take their defaults.")
            .children([
                SchemaField::new("region", "string").default_value("\"eu-west\""),
                SchemaField::new("retention", "number").description("Days to keep logs."),
            ]),
        SchemaField::new("tags", "string[]"),
    ]
});

static RECORD: LazyLock<Vec<SchemaField>> = LazyLock::new(|| {
    vec![
        SchemaField::new("id", "string").required(),
        SchemaField::new("createdAt", "Date").required(),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let d = &s.developer;
    lab_stack([
        section(look, "Endpoint"),
        SchemaView::new(format!("c{c}-endpoint"), &BODY)
            .method("post")
            .title("/v1/projects")
            .description("Creates a project and returns it.")
            .open(&d.schema_open)
            .on_toggle(|s: &mut Lab, path: &str| {
                let open = &mut s.developer.schema_open;
                match open.iter().position(|p| p == path) {
                    Some(i) => _ = open.remove(i),
                    None => open.push(path.to_string()),
                }
            })
            .build(look)
            .self_stretch(),
        section(look, "Fields only"),
        SchemaView::new(format!("c{c}-record"), &RECORD)
            .build(look)
            .self_stretch(),
        section(look, "Methods"),
        lab_row(METHODS.map(|m| {
            SchemaView::new(format!("c{c}-{m}"), &[])
                .method(m)
                .title("/v1/items")
                .build(look)
        })),
    ])
    .w_full()
    .max_w(560.0)
}
