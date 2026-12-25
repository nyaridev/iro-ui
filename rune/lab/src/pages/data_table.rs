//! DataTable's page: sorting, picking rows and paging through them; nested rows with a totals footer; a small table
//! with a height whose header stays put; and the empty and loading tables (`web/src/components/data-table/DataTable.lab.tsx`).

use std::rc::Rc;
use std::sync::LazyLock;

use iro_ui::paint::{font, ink};
use iro_ui::rune::{El, text};
use iro_ui::style::Look;
use iro_ui::{
    Badge, BadgeTone, ColumnAlign, Computed, DataTable, DataTableColumn, DataTableSort, Node, Pagination, Size,
    SortDirection,
};

use super::{lab_stack, section};
use crate::Lab;

#[derive(Clone)]
pub struct Service {
    id: String,
    name: String,
    team: &'static str,
    state: &'static str,
    requests: u32,
    cost: u32,
}

pub struct Job {
    id: &'static str,
    name: &'static str,
    reference: &'static str,
    rows: u32,
    seconds: u32,
    steps: Vec<Job>,
}

const NAMES: [&str; 8] = [
    "api-gateway",
    "orders-db",
    "edge-cache",
    "search",
    "billing",
    "identity",
    "files",
    "mailer",
];
const TEAMS: [&str; 5] = ["Platform", "Data", "Edge", "Discovery", "Payments"];
const STATES: [&str; 5] = ["Healthy", "Healthy", "Healthy", "Degraded", "Down"];
pub const SIZES: [usize; 3] = [5, 10, 20];

static SERVICES: LazyLock<Vec<Service>> = LazyLock::new(|| {
    (0..13u32)
        .map(|i| {
            let n = i as usize;
            Service {
                id: format!("SVC-{:04}", 2041 + i * 7),
                name: format!("{}{}", NAMES[n % NAMES.len()], if n >= NAMES.len() { "-2" } else { "" }),
                team: TEAMS[n % TEAMS.len()],
                state: STATES[n % STATES.len()],
                requests: (i * 7919) % 48_000 + 1_200,
                cost: ((((i * 3571) % 9_000 + 400) as f64) * 1.13).round() as u32,
            }
        })
        .collect()
});

fn step(id: &'static str, name: &'static str, rows: u32, seconds: u32) -> Job {
    Job {
        id,
        name,
        reference: id,
        rows,
        seconds,
        steps: Vec::new(),
    }
}

static JOBS: LazyLock<Vec<Job>> = LazyLock::new(|| {
    vec![
        Job {
            id: "nightly-import",
            name: "Nightly import",
            reference: "JOB-12",
            rows: 48_400,
            seconds: 412,
            steps: vec![
                Job {
                    id: "run-49",
                    name: "Run 49",
                    reference: "RUN-0049",
                    rows: 9_100,
                    seconds: 74,
                    steps: vec![
                        step("run-49-1", "Fetch files", 0, 12),
                        step("run-49-2", "Check columns", 9_100, 9),
                        step("run-49-3", "Write rows", 9_100, 53),
                    ],
                },
                step("run-53", "Run 53", 19_700, 168),
                step("run-61", "Run 61", 19_600, 170),
            ],
        },
        Job {
            id: "invoice-sync",
            name: "Invoice sync",
            reference: "JOB-07",
            rows: 60_500,
            seconds: 655,
            steps: Vec::new(),
        },
        Job {
            id: "search-reindex",
            name: "Search reindex",
            reference: "JOB-31",
            rows: 57_900,
            seconds: 902,
            steps: Vec::new(),
        },
    ]
});

/// A number with thousands commas, as `toLocaleString()` writes it in English.
fn thousands(n: u32) -> String {
    let digits = n.to_string();
    let mut out = String::new();
    for (i, d) in digits.chars().enumerate() {
        if i > 0 && (digits.len() - i).is_multiple_of(3) {
            out.push(',');
        }
        out.push(d);
    }
    out
}

/// A browser gives `<code>` a font of its own: the page sets the mono one.
fn code(c: &Rc<Computed>, words: &str) -> El {
    let code = c.child(Node::new(&["code"]).style("font-family", "var(--iro-font-mono)"));
    text(words.to_string()).font(font(&code)).color(ink(&code, "color"))
}

fn service_columns<'a>() -> Vec<DataTableColumn<'a, Service>> {
    vec![
        DataTableColumn::new("id", "ID", |r: &Service, c| code(c, &r.id)).sort_by(|r| r.id.as_str().into()),
        DataTableColumn::text("name", "Service", |r: &Service| r.name.clone()).sort_by(|r| r.name.as_str().into()),
        DataTableColumn::text("team", "Team", |r: &Service| r.team.into()).sort_by(|r| r.team.into()),
        DataTableColumn::new("state", "State", |r: &Service, c| {
            let tone = match r.state {
                "Healthy" => BadgeTone::Success,
                "Degraded" => BadgeTone::Warning,
                _ => BadgeTone::Danger,
            };
            Badge::new(r.state).tone(tone).build(c)
        }),
        DataTableColumn::text("requests", "Requests", |r: &Service| thousands(r.requests))
            .align(ColumnAlign::End)
            .sort_by(|r| r.requests.into()),
        DataTableColumn::text("cost", "Cost", |r: &Service| format!("${}", thousands(r.cost)))
            .align(ColumnAlign::End)
            .sort_by(|r| r.cost.into()),
    ]
}

fn job_columns<'a>() -> Vec<DataTableColumn<'a, Job>> {
    let rows: u32 = JOBS.iter().map(|j| j.rows).sum();
    let seconds: u32 = JOBS.iter().map(|j| j.seconds).sum();
    vec![
        DataTableColumn::text("name", "Job, run, step", |r: &Job| r.name.into())
            .sort_by(|r| r.name.into())
            .footer("All jobs"),
        DataTableColumn::new("ref", "Reference", |r: &Job, c| code(c, r.reference)),
        DataTableColumn::text("rows", "Rows", |r: &Job| thousands(r.rows))
            .align(ColumnAlign::End)
            .sort_by(|r| r.rows.into())
            .footer(thousands(rows)),
        DataTableColumn::text("time", "Time", |r: &Job| format!("{} s", r.seconds))
            .align(ColumnAlign::End)
            .sort_by(|r| r.seconds.into())
            .footer(format!("{seconds} s")),
    ]
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let st = &s.content;
    let services = service_columns();
    let jobs = job_columns();
    // The app sorts the whole list with sort_rows, then shows one page of it.
    let all: Vec<&Service> = SERVICES.iter().collect();
    let sorted = match st
        .services_sort
        .as_ref()
        .and_then(|s| services.iter().find(|c| c.id() == s.column).map(|c| (c, s.direction)))
    {
        Some((column, d)) => column.sort_rows(&all, d),
        None => all,
    };
    let size = st.table_size;
    let shown: Vec<Service> = sorted
        .iter()
        .skip((st.table_page - 1) * size)
        .take(size)
        .map(|r| (*r).clone())
        .collect();
    let empty: [Service; 0] = [];
    lab_stack([
        section(look, &format!("Sort, pick and page ({} picked)", st.picked.len())),
        DataTable::new(format!("c{c}-services"), "Services", &services, &shown, |r| {
            r.id.clone()
        })
        .row_label(|r| r.name.clone())
        .sort(st.services_sort.as_ref(), |s: &mut Lab, next| {
            s.content.services_sort = next
        })
        .selectable(&st.picked, |s: &mut Lab, next| s.content.picked = next)
        .build(look)
        .self_stretch(),
        Pagination::new(format!("c{c}-table-pages"), st.table_page, size, SERVICES.len())
            .on_page_change(|s: &mut Lab, p| s.content.table_page = p)
            .page_sizes(
                &SIZES,
                &st.size_opens[c * 2 + 1],
                move |s: &mut Lab| &mut s.content.size_opens[c * 2 + 1],
                |s: &mut Lab, n| {
                    s.content.table_size = n;
                    s.content.table_page = 1;
                },
            )
            .build(look, layer)
            .self_stretch(),
        section(look, "Nested rows with a totals footer"),
        DataTable::new(format!("c{c}-jobs"), "Jobs and their runs", &jobs, &JOBS, |r| {
            r.id.into()
        })
        .row_label(|r| r.name.into())
        .sub_rows(
            |r| &r.steps[..],
            &st.jobs_open,
            |s: &mut Lab, key| {
                let open = &mut s.content.jobs_open;
                match open.iter().position(|k| *k == key) {
                    Some(at) => {
                        open.remove(at);
                    }
                    None => open.push(key),
                }
            },
        )
        .build(look)
        .self_stretch(),
        section(look, "Small, with a height: the header stays put"),
        DataTable::new(format!("c{c}-all"), "All services", &services, &SERVICES, |r| {
            r.id.clone()
        })
        .size(Size::Sm)
        .max_height(220.0)
        .sort(st.small_sort.as_ref(), |s: &mut Lab, next| s.content.small_sort = next)
        .build(look)
        .self_stretch(),
        section(look, "Empty"),
        DataTable::new(format!("c{c}-archived"), "Archived services", &services, &empty, |r| {
            r.id.clone()
        })
        .build(look)
        .self_stretch(),
        section(look, "Loading"),
        DataTable::new(format!("c{c}-loading"), "Services, loading", &services, &empty, |r| {
            r.id.clone()
        })
        .loading(true)
        .build(look)
        .self_stretch(),
    ])
}

/// The sort the page opens with.
pub fn first_sort() -> Option<DataTableSort> {
    Some(DataTableSort::new("requests", SortDirection::Desc))
}
