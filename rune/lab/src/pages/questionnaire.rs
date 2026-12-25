//! Questionnaire's page: a pick-one question, a pick-several question with Other, and what was sent
//! (`web/src/components/questionnaire/Questionnaire.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Question, QuestionOption, Questionnaire};

use super::{hint, lab_stack};
use crate::Lab;

static QUESTIONS: LazyLock<Vec<Question>> = LazyLock::new(|| {
    vec![
        Question::new(
            "format",
            "Which format should the export use?",
            vec![
                QuestionOption::new("csv", "CSV").description("Opens in any spreadsheet."),
                QuestionOption::new("json", "JSON").description("Keeps nested fields."),
            ],
        ),
        Question::new(
            "fields",
            "Which fields should it keep?",
            vec![
                QuestionOption::new("name", "Name"),
                QuestionOption::new("email", "Email"),
                QuestionOption::new("created", "Created date"),
            ],
        )
        .multiple()
        .other(),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let a = &s.agent;
    let sent = if a.answered.is_empty() {
        "nothing yet"
    } else {
        &a.answered
    };
    lab_stack([
        Questionnaire::new(format!("c{c}-ask"), &QUESTIONS, &a.picks, &a.others[c])
            .on_pick(|s: &mut Lab, q, values| s.agent.picks[q] = values)
            .on_other(move |s: &mut Lab, q| &mut s.agent.others[c][q])
            .on_submit(|s: &mut Lab, answers| s.agent.answered = json(&answers))
            .on_skip(|s: &mut Lab| s.agent.answered = "Skipped".into())
            .build(look)
            .w_full(),
        hint(look, &format!("Sent: {sent}")),
    ])
    .w_full()
    .max_w(520.0)
}

/// The answers as the web's page shows them (`JSON.stringify`).
fn json(answers: &[(String, Vec<String>)]) -> String {
    let fields: Vec<String> = answers
        .iter()
        .map(|(id, values)| {
            let values: Vec<String> = values.iter().map(|v| format!("{v:?}")).collect();
            format!("{id:?}:[{}]", values.join(","))
        })
        .collect();
    format!("{{{}}}", fields.join(","))
}
