// Template: Harbor's documentation. The guides in sections, the open one with code, notes and tables, its headings beside
// it with the one being read marked, and a search over guides and headings (Ctrl K while the page has the focus). The
// headings go away on a narrow column, and the list moves into a sheet.

// ── Dependencies ──────────────────────────
import { type FormEvent, type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import {
  Breadcrumbs,
  Button,
  CodeBlock,
  CommandPalette,
  Field,
  Icon,
  IconButton,
  Kbd,
  Notice,
  Prose,
  Sheet,
  TextField,
} from "../../../src";
import { MenuIcon, SearchIcon } from "../../../src/icons";
import { glideTo, onScrollByHand } from "../glide";
import { HarborMark } from "../Harbor";
import { type Block, GUIDES, type Guide } from "./pages";

const SECTIONS = [...new Set(GUIDES.map(({ section }) => section))];
const headingsOf = ({ blocks }: Guide) => blocks.flatMap((block) => (block.kind === "heading" ? [block.text] : []));

/** What the search finds: each guide, and each heading in it. */
const FOUND = GUIDES.flatMap((guide) => [
  { id: guide.id, label: guide.title, group: "Guides", hint: guide.section },
  ...headingsOf(guide).map((heading) => ({
    id: `${guide.id}#${heading}`,
    label: heading,
    group: "On a page",
    hint: guide.title,
  })),
]);

// ── Private helpers ───────────────────────
/** A text with what's between backticks as code. */
const rich = (text: string): ReactNode[] =>
  // biome-ignore lint/suspicious/noArrayIndexKey: the parts of a fixed text never move.
  text.split("`").map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part));

function BlockView({ block }: { block: Block }) {
  if (block.kind === "heading") return <h2 data-heading={block.text}>{block.text}</h2>;
  if (block.kind === "text") return <p>{rich(block.text)}</p>;
  if (block.kind === "code") {
    const { code, title, language, highlight } = block;
    return <CodeBlock code={code} title={title} language={language} highlight={highlight} />;
  }
  if (block.kind === "note")
    return (
      <Notice tone={block.tone} title={block.title}>
        {block.text}
      </Notice>
    );
  if (block.kind === "table")
    return (
      <table>
        <thead>
          <tr>
            {block.head.map((each) => (
              <th key={each}>{each}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((each) => (
                <td key={each}>{rich(each)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  const List = block.ordered ? "ol" : "ul";
  return (
    <List>
      {block.items.map((item) => (
        <li key={item}>{rich(item)}</li>
      ))}
    </List>
  );
}

/** Whether the guide helped; a "No" asks what was missing. */
function Helpful() {
  const [step, setStep] = useState<"ask" | "missing" | "thanks">("ask");
  const send = (event: FormEvent) => {
    event.preventDefault();
    setStep("thanks");
  };

  return (
    <div className={step === "ask" ? "tpl-docs-helpful" : "tpl-docs-helpful tpl-turn"} key={step}>
      {step === "ask" && (
        <>
          Did this answer your question?
          <Button size="sm" onClick={() => setStep("thanks")}>
            Yes
          </Button>
          <Button size="sm" onClick={() => setStep("missing")}>
            No
          </Button>
        </>
      )}
      {step === "missing" && (
        <form onSubmit={send}>
          <Field label="What was missing?">
            <TextField autoFocus required />
          </Field>
          <Button type="submit">Send</Button>
        </form>
      )}
      {step === "thanks" && <span role="status">Thanks, that helps us keep the guides clear</span>}
    </div>
  );
}

// ── Public API ────────────────────────────
/** The documentation. */
export default function Docs() {
  const [openId, setOpenId] = useState("build-settings");
  const [reading, setReading] = useState<string | null>(null);
  const [listOpen, setListOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  /** Where to go once the guide picked shows: one of its headings, or null for its top. */
  const goal = useRef<string | null | undefined>(undefined);
  /** The heading jumped to stays the one being read until the reader scrolls, wherever the page's end stops the jump. */
  const jumped = useRef(false);
  const page = useRef<HTMLElement>(null);
  const at = Math.max(
    0,
    GUIDES.findIndex(({ id }) => id === openId),
  );
  const guide = GUIDES[at];
  const headings = headingsOf(guide);

  const jump = (heading: string) => {
    setReading(heading);
    jumped.current = true;
    glideTo([...(page.current?.querySelectorAll("h2") ?? [])].find((each) => each.dataset.heading === heading));
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: the headings watched are the open guide's.
  useEffect(() => {
    if (goal.current) jump(goal.current);
    else if (goal.current === null) glideTo(page.current);
    goal.current = undefined;
    // The heading being read is the last one to have entered the top part of the screen. The first call only says where
    // each one stands, which would undo a jump.
    let settled = false;
    const watch = new IntersectionObserver(
      (entries) => {
        if (!settled) {
          settled = true;
          return;
        }
        if (jumped.current) return;
        const seen = entries.find(({ isIntersecting }) => isIntersecting)?.target as HTMLElement | undefined;
        if (seen?.dataset.heading) setReading(seen.dataset.heading);
      },
      { rootMargin: "0px 0px -60% 0px" },
    );
    for (const each of page.current?.querySelectorAll("h2") ?? []) watch.observe(each);
    const letGo = onScrollByHand(() => {
      jumped.current = false;
    });
    return () => {
      watch.disconnect();
      letGo();
    };
  }, [openId]);

  const open = (id: string, heading: string | null = null) => {
    setListOpen(false);
    setReading(null);
    if (id !== openId) goal.current = heading;
    else if (heading) jump(heading);
    else glideTo(page.current);
    setOpenId(id);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      setSearching(true);
    }
  };

  const list = (
    <nav className="tpl-docs-list tpl-slides" aria-label="Guides">
      {SECTIONS.map((section) => (
        <section key={section}>
          <h2>{section}</h2>
          <ul>
            {GUIDES.filter((each) => each.section === section).map(({ id, title }) => (
              <li key={id}>
                <button
                  type="button"
                  className="tpl-docs-link"
                  aria-current={id === guide.id ? "page" : undefined}
                  onClick={() => open(id)}
                >
                  {title}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: a shortcut for the search button, not a control of its own.
    <div className="tpl-docs" onKeyDown={onKeyDown}>
      <header className="tpl-docs-top">
        <Sheet
          side="left"
          title="Guides"
          open={listOpen}
          onOpenChange={setListOpen}
          trigger={
            <IconButton
              className="tpl-docs-menu"
              icon={<Icon icon={MenuIcon} />}
              label="Guides"
              data-lab-state="click"
            />
          }
        >
          {list}
        </Sheet>
        <div className="tpl-docs-brand">
          <HarborMark />
          Harbor <span>Docs</span>
        </div>
        <Button
          icon={<Icon icon={SearchIcon} />}
          aria-keyshortcuts="Control+K"
          data-lab-state="click"
          onClick={() => setSearching(true)}
        >
          Search
          <Kbd className="tpl-docs-key" aria-hidden="true">
            Ctrl K
          </Kbd>
        </Button>
        <CommandPalette
          open={searching}
          onOpenChange={setSearching}
          items={FOUND}
          label="Search the docs"
          placeholder="Search the docs"
          onPick={({ id }) => {
            const [to, heading] = id.split("#");
            open(to, heading ?? null);
          }}
        />
      </header>

      <div className="tpl-docs-body">
        {list}

        <article key={guide.id} className="tpl-docs-page tpl-turn" ref={page}>
          <Breadcrumbs items={[{ label: "Docs" }, { label: guide.section }, { label: guide.title }]} />
          <h1>{guide.title}</h1>
          <p className="tpl-docs-lead">{guide.lead}</p>
          <Prose>
            {guide.blocks.map((block, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: a guide's blocks never move.
              <BlockView key={`${guide.id} ${index}`} block={block} />
            ))}
          </Prose>
          <footer className="tpl-docs-foot">
            <Helpful />
            <nav className="tpl-docs-next" aria-label="More guides">
              {at > 0 ? (
                <button type="button" onClick={() => open(GUIDES[at - 1].id)}>
                  <span>Previous</span>
                  {GUIDES[at - 1].title}
                </button>
              ) : null}
              {at < GUIDES.length - 1 ? (
                <button type="button" data-way="next" onClick={() => open(GUIDES[at + 1].id)}>
                  <span>Next</span>
                  {GUIDES[at + 1].title}
                </button>
              ) : null}
            </nav>
          </footer>
        </article>

        <aside className="tpl-docs-headings">
          <h2>On this page</h2>
          <ul>
            {headings.map((heading) => (
              <li key={heading}>
                <button
                  type="button"
                  className="tpl-docs-link"
                  aria-current={heading === (reading ?? headings[0]) ? "location" : undefined}
                  onClick={() => jump(heading)}
                >
                  {heading}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
