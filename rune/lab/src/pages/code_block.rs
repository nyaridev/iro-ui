//! CodeBlock's page: bare, with a title bar, line numbers and marked lines, wrapped, with a height, and with lines
//! colored by an app's highlighter (`web/src/components/code-block/CodeBlock.lab.tsx`).

use iro_ui::rune::{El, Span};
use iro_ui::style::Look;
use iro_ui::{CodeBlock, paint};

use super::{lab_stack, section};
use crate::Lab;

const SNIPPET: &str = r#"import { Button, IroRoot } from "iro-ui";
import "iro-ui/styles/clean.css";

export function App() {
  return (
    <IroRoot styleName="clean">
      <Button variant="primary">Save</Button>
    </IroRoot>
  );
}
"#;

const WRAPPED: &str = r#"curl -X POST https://api.example.com/v1/projects/website/deployments -H "Authorization: Bearer $TOKEN" -d '{"branch":"main"}'"#;

const COLORED: &str = "const greeting = \"hello\";\nconsole.log(greeting);";

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let block = |i: usize, code: &str| {
        CodeBlock::new(format!("c{c}-code{i}"), code, &s.agent.blocks[i])
            .on_copy(move |s: &mut Lab| &mut s.agent.blocks[i])
    };
    let long: Vec<String> = (0..24)
        .map(|i| format!("step {}: done in {} ms", i + 1, (i * 37) % 400))
        .collect();
    // What an app's highlighter would hand over: each line's colored ranges.
    let chart = |n: u8| paint::ink(look.root(), &format!("--iro-chart-{n}"));
    let colors = [
        vec![Span::new(0, 5).color(chart(7)), Span::new(17, 24).color(chart(3))],
        Vec::new(),
    ];
    lab_stack([
        section(look, "Bare"),
        block(0, "pnpm add iro-ui").build(look).w_full(),
        section(look, "Title, language, line numbers and marked lines"),
        block(1, SNIPPET)
            .title("src/App.tsx")
            .language("tsx")
            .line_numbers()
            .highlight([6, 7])
            .build(look)
            .w_full(),
        section(look, "Wrapped"),
        block(2, WRAPPED).language("bash").wrap().build(look).w_full(),
        section(look, "With a height"),
        block(3, &long.join("\n"))
            .title("build.log")
            .line_numbers()
            .max_height(180.0)
            .build(look)
            .w_full(),
        section(look, "Colored by the app"),
        block(4, COLORED).colors(&colors).language("js").build(look).w_full(),
    ])
    .w_full()
    .max_w(640.0)
}
