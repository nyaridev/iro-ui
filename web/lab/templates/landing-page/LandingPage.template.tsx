// Template: Harbor's front page. The headline over a drawn night harbor, a demo deploy to push down its route, the two
// tools it sells shown working (an address per branch, a release taken back), prices by month or year, and questions.
// The header stays in view and its links glide to their part; on a narrow column they fold into a menu.

// ── Dependencies ──────────────────────────
import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  Badge,
  Button,
  Icon,
  IconButton,
  ListItem,
  Menu,
  Panel,
  Segmented,
  Snippet,
  Terminal,
} from "../../../src";
import { BranchIcon, CheckIcon, MenuIcon } from "../../../src/icons";
import { glideTo } from "../glide";
import { HarborMark } from "../Harbor";
import { StartDialog } from "../pricing/StartDialog";
import { BRANCHES, LOG, PLANS, QUESTIONS, RELEASES, STOPS } from "./data";
import { NightHarbor } from "./NightHarbor";

// ── Constants ─────────────────────────────
/** How long the demo stays at a stop, in ms. */
const STAY = 1100;
type Part = "deploys" | "tools" | "prices";
const LINKS: { part: Part; label: string }[] = [
  { part: "deploys", label: "Deploys" },
  { part: "tools", label: "Previews" },
  { part: "prices", label: "Prices" },
];
const PAGES = ["Docs", "Status", "Privacy"];

// ── Private helpers ───────────────────────
/** The demo: a push sails from stop to stop, its log growing on the way. */
function DemoDeploy() {
  const [reached, setReached] = useState(STOPS.length - 1);
  const sailing = reached < STOPS.length - 1;

  useEffect(() => {
    if (!sailing) return;
    const next = setTimeout(() => setReached(reached + 1), STAY);
    return () => clearTimeout(next);
  }, [sailing, reached]);

  return (
    <Panel padded className="tpl-landing-panel">
      <header>
        <div>
          <h2>harbor-web</h2>
          <p>Skip empty rows in CSV export, by Maya Chen</p>
        </div>
        <Button disabled={sailing} onClick={() => setReached(0)}>
          {sailing ? "On its way" : "Push it again"}
        </Button>
      </header>
      <ol className="tpl-landing-route">
        {STOPS.map(({ name, detail, waiting }, index) => (
          <li key={name} data-reached={index <= reached || undefined} data-passed={index < reached || undefined}>
            <strong>{name}</strong>
            {index <= reached ? <code>{detail}</code> : <span>{waiting}</span>}
          </li>
        ))}
      </ol>
      <Terminal title="build #418" lines={LOG.slice(0, reached + 1).flat()} running={sailing} />
    </Panel>
  );
}

// ── Public API ────────────────────────────
/** The landing page. */
export default function LandingPage() {
  const [live, setLive] = useState(RELEASES[0].id);
  const [billed, setBilled] = useState<"month" | "year">("month");
  const [moved, setMoved] = useState(false);
  /** Whether the hero's button is out of sight, so the header brings its own. */
  const [past, setPast] = useState(false);
  const [plan, setPlan] = useState(PLANS[0]);
  const [starting, setStarting] = useState(false);
  const page = useRef<HTMLDivElement>(null);
  const edge = useRef<HTMLSpanElement>(null);
  const actions = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!edge.current || !actions.current) return;
    const watch = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) (target === edge.current ? setMoved : setPast)(!isIntersecting);
    });
    watch.observe(edge.current);
    watch.observe(actions.current);
    return () => watch.disconnect();
  }, []);

  const goTo = (part: Part) => glideTo(page.current?.querySelector(`[data-part="${part}"]`));
  const start = (next: (typeof PLANS)[number]) => {
    setPlan(next);
    setStarting(true);
  };

  return (
    <div className="tpl-landing" ref={page}>
      <span className="tpl-landing-edge" ref={edge} aria-hidden="true" />
      <header className="tpl-landing-head" data-moved={moved || undefined}>
        <div className="tpl-landing-top">
          <span className="tpl-landing-brand">
            <HarborMark />
            Harbor
          </span>
          {LINKS.map(({ part, label }) => (
            <Button key={part} variant="ghost" onClick={() => goTo(part)}>
              {label}
            </Button>
          ))}
          <a className="tpl-landing-link" href="#sign-in">
            Sign in
          </a>
          <div className="tpl-landing-again" data-shown={past || undefined} inert={!past}>
            <Button variant="primary" onClick={() => start(PLANS[0])}>
              Start free
            </Button>
          </div>
          <Menu
            align="end"
            trigger={
              <IconButton
                className="tpl-landing-menu"
                icon={<Icon icon={MenuIcon} />}
                label="Menu"
                data-lab-state="click"
              />
            }
            items={[
              ...LINKS.map(({ part, label }) => ({ label, onSelect: () => goTo(part) })),
              {
                label: "Sign in",
                onSelect: () => {
                  window.location.hash = "sign-in";
                },
              },
            ]}
          />
        </div>
      </header>
      <div className="tpl-landing-hero">
        <NightHarbor className="tpl-landing-scene" />
        <div className="tpl-landing-words">
          <h1>A marked route from commit to live</h1>
          <p>Harbor builds every push, gives each branch its own address, and takes any release back in one click</p>
          <div className="tpl-landing-actions" ref={actions}>
            <Button
              className="tpl-landing-start"
              variant="primary"
              size="lg"
              data-lab-state="click"
              onClick={() => start(PLANS[0])}
            >
              Start free
            </Button>
            <Button variant="ghost" size="lg" onClick={() => goTo("deploys")}>
              See a deploy
            </Button>
          </div>
        </div>
      </div>

      <section className="tpl-landing-band tpl-landing-demo" aria-label="A deploy" data-part="deploys">
        <DemoDeploy />
      </section>

      <section className="tpl-landing-band" aria-label="Tools" data-part="tools">
        <div className="tpl-landing-tool">
          <div>
            <h2 className="tpl-landing-title">Every branch gets an address</h2>
            <p>
              Send a link instead of a screenshot. It updates with each push and goes away when the branch is merged.
            </p>
          </div>
          <Panel padded>
            <ul className="tpl-landing-list">
              {BRANCHES.map(({ name, url }) => (
                <li key={name} className="tpl-landing-branch">
                  <span>
                    <Icon icon={BranchIcon} size={16} />
                    {name}
                  </span>
                  <Snippet code={url} prompt={false} copyLabel={`Copy the address of ${name}`} />
                </li>
              ))}
            </ul>
          </Panel>
        </div>
        <div className="tpl-landing-tool" data-side="left">
          <div>
            <h2 className="tpl-landing-title">Take a release back in one click</h2>
            <p>
              Old releases stay ready to go. Rolling back changes where visitors land, so there's nothing to rebuild.
            </p>
          </div>
          <Panel padded>
            <ul className="tpl-landing-list">
              {RELEASES.map(({ id, title, when }) => (
                <ListItem
                  key={id}
                  as="li"
                  title={title}
                  description={`#${id} · ${when}`}
                  actions={
                    id === live ? (
                      <Badge tone="success">Live</Badge>
                    ) : (
                      <Button size="sm" aria-label={`Make #${id} live`} onClick={() => setLive(id)}>
                        Make live
                      </Button>
                    )
                  }
                />
              ))}
            </ul>
          </Panel>
        </div>
      </section>

      <section className="tpl-landing-band tpl-landing-prices" aria-label="Prices" data-part="prices">
        <header>
          <h2 className="tpl-landing-title">Pay per person, not per visitor</h2>
          <Segmented
            aria-label="Billing"
            size="sm"
            options={[
              { value: "month", label: "Monthly" },
              { value: "year", label: "Yearly, 2 months free" },
            ]}
            value={billed}
            onValueChange={setBilled}
          />
        </header>
        <Panel padded={false} className="tpl-landing-plans">
          {PLANS.map((each) => (
            <article key={each.name} className="tpl-landing-plan">
              <h3>{each.name}</h3>
              <p>
                <strong>${billed === "year" ? each.price * 10 : each.price}</strong>{" "}
                {each.price === 0 ? "for good" : `per person a ${billed}`}
              </p>
              <p>{each.about}</p>
              <Button variant={each.name === "Team" ? "primary" : "secondary"} onClick={() => start(each)}>
                Start with {each.name}
              </Button>
              <ul>
                {each.has.map((has) => (
                  <li key={has}>
                    <Icon icon={CheckIcon} size={16} />
                    {has}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Panel>
      </section>

      <section className="tpl-landing-band tpl-landing-questions" aria-label="Questions">
        <h2 className="tpl-landing-title">Questions</h2>
        <Accordion items={QUESTIONS} defaultValue={["down"]} />
      </section>

      <footer className="tpl-landing-band tpl-landing-foot">
        <span className="tpl-landing-brand">
          <HarborMark />
          Harbor
        </span>
        {PAGES.map((each) => (
          <a key={each} href={`#${each.toLowerCase()}`}>
            {each}
          </a>
        ))}
      </footer>

      <StartDialog plan={plan} period={billed} open={starting} onClose={() => setStarting(false)} />
    </div>
  );
}
