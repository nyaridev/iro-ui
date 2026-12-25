//! Questionnaire: the assistant asks the reader a few questions before it goes on, each with choices (one or several)
//! and, where it helps, an "Other" with a field for their own answer. Send waits until each question is answered.
//! Mirrors `web/src/components/questionnaire/Questionnaire.tsx`.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, TextEdit, col, row, text};

use super::{Button, Checkbox, RadioGroup, RadioOption, Size, TextField, Variant};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// The value of the "Other" choice.
pub const OTHER: &str = "__other__";

/// One choice.
pub struct QuestionOption {
    pub value: String,
    pub label: String,
    pub description: Option<String>,
}

impl QuestionOption {
    pub fn new(value: impl Into<String>, label: impl Into<String>) -> QuestionOption {
        QuestionOption {
            value: value.into(),
            label: label.into(),
            description: None,
        }
    }

    pub fn description(mut self, d: impl Into<String>) -> QuestionOption {
        self.description = Some(d.into());
        self
    }
}

/// One question: `Question::new("format", "Which format?", options).multiple().other()`.
pub struct Question {
    pub id: String,
    pub question: String,
    pub options: Vec<QuestionOption>,
    pub multiple: bool,
    pub other: bool,
}

impl Question {
    pub fn new(id: impl Into<String>, question: impl Into<String>, options: Vec<QuestionOption>) -> Question {
        Question {
            id: id.into(),
            question: question.into(),
            options,
            multiple: false,
            other: false,
        }
    }

    /// Lets the reader pick several.
    pub fn multiple(mut self) -> Question {
        self.multiple = true;
        self
    }

    /// Adds an "Other" choice with a field.
    pub fn other(mut self) -> Question {
        self.other = true;
        self
    }
}

/// Each question's picks by id, "Other" replaced by its text: what Send hands over.
pub type Answers = Vec<(String, Vec<String>)>;

/// The answers to send, for the questions anything is picked in.
pub fn collect_answers(ids: &[&str], picked: &[Vec<String>], others: &[&str]) -> Answers {
    ids.iter()
        .zip(picked)
        .enumerate()
        .filter(|(_, (_, values))| !values.is_empty())
        .map(|(i, (id, values))| {
            let shown = values.iter().map(|v| match v == OTHER {
                true => others.get(i).copied().unwrap_or("").trim().to_string(),
                false => v.clone(),
            });
            (id.to_string(), shown.collect())
        })
        .collect()
}

/// Whether every question has an answer: something picked, and "Other" only with text that isn't blank.
pub fn is_complete(count: usize, picked: &[Vec<String>], others: &[&str]) -> bool {
    (0..count).all(|i| {
        let values = picked.get(i).map(Vec::as_slice).unwrap_or(&[]);
        !values.is_empty()
            && (!values.iter().any(|v| v == OTHER) || !others.get(i).copied().unwrap_or("").trim().is_empty())
    })
}

type Pick<S> = Rc<dyn Fn(&mut S, usize, Vec<String>)>;
type Other<S> = Rc<dyn for<'b> Fn(&'b mut S, usize) -> &'b mut TextEdit>;
type Send<S> = Rc<dyn Fn(&mut S, Answers)>;
type Skip<S> = Rc<dyn Fn(&mut S)>;

/// A short form of questions with choices. The app keeps each question's picks and "Other" text, in the questions'
/// order: `Questionnaire::new("ask", &questions, &picked, &others).on_pick(…).on_other(…).on_submit(…)`.
pub struct Questionnaire<'a, S> {
    key: String,
    questions: &'a [Question],
    picked: &'a [Vec<String>],
    others: &'a [TextEdit],
    /// Send, Skip, Other.
    words: [String; 3],
    pick: Option<Pick<S>>,
    other: Option<Other<S>>,
    submit: Option<Send<S>>,
    skip: Option<Skip<S>>,
}

impl<'a, S: 'static> Questionnaire<'a, S> {
    /// `picked` and `others` hold each question's picks and "Other" text, by the questions' order.
    pub fn new(
        key: impl Into<String>,
        questions: &'a [Question],
        picked: &'a [Vec<String>],
        others: &'a [TextEdit],
    ) -> Questionnaire<'a, S> {
        Questionnaire {
            key: key.into(),
            questions,
            picked,
            others,
            words: ["Send answers", "Skip", "Other"].map(String::from),
            pick: None,
            other: None,
            submit: None,
            skip: None,
        }
    }

    /// The words of Send, Skip and Other, in place of "Send answers", "Skip" and "Other".
    pub fn labels(
        mut self,
        submit: impl Into<String>,
        skip: impl Into<String>,
        other: impl Into<String>,
    ) -> Questionnaire<'a, S> {
        self.words = [submit.into(), skip.into(), other.into()];
        self
    }

    /// Called with a question's place and its picks once they change.
    pub fn on_pick(mut self, f: impl Fn(&mut S, usize, Vec<String>) + 'static) -> Questionnaire<'a, S> {
        self.pick = Some(Rc::new(f));
        self
    }

    /// Where a question's "Other" text is kept in the app's state.
    pub fn on_other(
        mut self,
        f: impl for<'b> Fn(&'b mut S, usize) -> &'b mut TextEdit + 'static,
    ) -> Questionnaire<'a, S> {
        self.other = Some(Rc::new(f));
        self
    }

    /// Called with the answers when Send is pressed, once every question is answered.
    pub fn on_submit(mut self, f: impl Fn(&mut S, Answers) + 'static) -> Questionnaire<'a, S> {
        self.submit = Some(Rc::new(f));
        self
    }

    /// Adds a Skip button that calls this.
    pub fn on_skip(mut self, f: impl Fn(&mut S) + 'static) -> Questionnaire<'a, S> {
        self.skip = Some(Rc::new(f));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let texts: Vec<&str> = (0..self.questions.len())
            .map(|i| self.others.get(i).map_or("", |e| e.text.as_str()))
            .collect();
        let ready = is_complete(self.questions.len(), self.picked, &texts);
        let l = Looks::of(within.computed(), Node::new(&["form", "iro-questionnaire"]));
        let mut form = decorate(col(), &l);
        let [submit, skip, other] = self.words.clone();
        for (qi, q) in self.questions.iter().enumerate() {
            form = form.child(self.question(&l, qi, q, &other));
        }

        let a = l.part(Node::new(&["div", "iro-questionnaire-actions"]));
        let mut actions = decorate(row(), &a);
        if let Some(f) = self.skip.clone() {
            let b = Button::new(skip)
                .size(Size::Sm)
                .variant(Variant::Ghost)
                .key(format!("{}-skip", self.key))
                .on_press(move |s: &mut S| f(s));
            actions = actions.child(b.build(&a.rest));
        }
        let mut send = Button::new(submit)
            .size(Size::Sm)
            .variant(Variant::Primary)
            .disabled(!ready)
            .key(format!("{}-send", self.key));
        if let Some(f) = self.submit.clone().filter(|_| ready) {
            let ids: Vec<&str> = self.questions.iter().map(|q| q.id.as_str()).collect();
            let answers = collect_answers(&ids, self.picked, &texts);
            send = send.on_press(move |s: &mut S| f(s, answers.clone()));
        }
        form.child(actions.child(send.build(&a.rest)))
            .role("form")
            .key(self.key)
    }

    /// One question: its legend over its choices, and the field for an own answer once "Other" is picked.
    fn question(&self, l: &Looks, qi: usize, q: &Question, other: &str) -> El {
        let values = self.picked.get(qi).cloned().unwrap_or_default();
        let f = l.part(Node::new(&["fieldset", "iro-questionnaire-question"]));
        let legend = f.part(Node::new(&["legend", "iro-questionnaire-legend"]));
        let mut options: Vec<(String, String, Option<String>)> = q
            .options
            .iter()
            .map(|o| (o.value.clone(), o.label.clone(), o.description.clone()))
            .collect();
        if q.other {
            options.push((OTHER.into(), other.into(), None));
        }
        let key = format!("{}-{}", self.key, q.id);
        let choices = if q.multiple {
            let c = f.part(Node::new(&["div", "iro-questionnaire-choices"]));
            let mut boxes = decorate(col(), &c);
            for (value, label, description) in options {
                let on = values.contains(&value);
                let mut b = Checkbox::new(on).key(format!("{key}-{value}")).label(label);
                if let Some(d) = description {
                    b = b.description(d);
                }
                if let Some(pick) = self.pick.clone() {
                    let next: Vec<String> = match on {
                        true => values.iter().filter(|v| **v != value).cloned().collect(),
                        false => values.iter().cloned().chain([value]).collect(),
                    };
                    b = b.on_toggle(move |s: &mut S| pick(s, qi, next.clone()));
                }
                boxes = boxes.child(b.build(&c.rest));
            }
            boxes
        } else {
            let radios: Vec<RadioOption> = options
                .into_iter()
                .map(|(value, label, description)| match description {
                    Some(d) => RadioOption::new(value, label).description(d),
                    None => RadioOption::new(value, label),
                })
                .collect();
            let mut g = RadioGroup::new(key.clone(), &radios).value(values.first().map(String::as_str));
            if let Some(pick) = self.pick.clone() {
                g = g.on_pick(move |s: &mut S, v: &str| pick(s, qi, vec![v.to_string()]));
            }
            g.build(&f.rest)
        };
        let mut inside = col().child(choices);
        if values.iter().any(|v| v == OTHER)
            && let Some(edit) = self.others.get(qi)
        {
            // shortcut: TextField takes no class, so `iro-questionnaire-other` (its margin and its most width) is
            // drawn by a box around it; pass the class once TextField takes one.
            let o = Looks::of(&f.rest, Node::new(&["div", "iro-questionnaire-other"]));
            let mut field = TextField::new(format!("{key}-other"), edit)
                .size(Size::Sm)
                .label(other)
                .placeholder("Your answer");
            if let Some(acc) = self.other.clone() {
                field = field.on_edit(move |s: &mut S| acc(s, qi));
            }
            inside = inside.child(decorate(col(), &o).w_full().child(field.build(&f.rest).w_full()));
        }
        // The legend sits outside the fieldset's grid: only its own margin parts it from the choices.
        let gap = f.rest.length("row-gap", 0.0).unwrap_or(0.0);
        let legend_text = text(q.question.clone())
            .font(font(&legend.rest))
            .color(ink(&legend.rest, "color"))
            .wrap();
        decorate(col(), &f)
            .gaps(0.0, 0.0)
            .child(decorate(col(), &legend).child(legend_text))
            .child(inside.gap(gap))
            .role("group")
            .label(q.question.clone())
    }
}

#[cfg(test)]
mod tests {
    use super::{OTHER, collect_answers, is_complete};

    fn v(values: &[&str]) -> Vec<String> {
        values.iter().map(|s| s.to_string()).collect()
    }

    #[test]
    fn a_question_is_answered_once_something_is_picked_and_other_only_with_text() {
        assert!(!is_complete(2, &[v(&["x"])], &[]));
        assert!(!is_complete(1, &[v(&[OTHER])], &["  "]));
        assert!(is_complete(1, &[v(&[OTHER])], &["mine"]));
    }

    #[test]
    fn other_is_sent_as_its_text() {
        let answers = collect_answers(&["a", "b"], &[v(&["x", OTHER]), v(&["y"])], &[" mine ", ""]);
        assert_eq!(answers, [("a".into(), v(&["x", "mine"])), ("b".into(), v(&["y"]))]);
    }
}
