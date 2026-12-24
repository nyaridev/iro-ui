// Template: Harbor's public status page. The trouble in progress is the headline, with its updates and a way round it;
// refreshing brings the next update, until all is well and the page says so. Under it every service, now and over the last
// 90 days, planned maintenance, and past incidents. Times are the reader's own.

// ── Dependencies ──────────────────────────
import { useCallback, useEffect, useRef, useState } from "react";
import { Accordion, Button, Icon, Panel, Snippet, Timeline, type TimelineItem, Toaster, toast } from "../../../src";
import { BellIcon, RefreshIcon } from "../../../src/icons";
import { glideTo } from "../glide";
import { HarborMark } from "../Harbor";
import { CHECKS, type Incident, PAST, PLANNED, SERVICES } from "./data";
import { FollowDialog, type Following } from "./FollowDialog";
import { Services } from "./Services";
import { dateOf, lasting, longDate, timeOf } from "./times";

// ── Constants ─────────────────────────────
/** How long a check takes, in ms. */
const CHECKING = 700;
const TONES = {
  "Looking into it": "neutral",
  "Found it": "neutral",
  "Fixing it": "warning",
  "Watching it": "info",
  Fixed: "success",
} as const;

// ── Private helpers ───────────────────────
/** An incident's updates, newest first; only the newest keeps its color. */
const updatesOf = ({ updates }: Incident): TimelineItem[] =>
  updates.map(({ at, stage, text }, index) => ({
    id: at,
    title: <strong>{stage}</strong>,
    time: timeOf(at),
    content: <p>{text}</p>,
    tone: index === 0 ? TONES[stage] : "neutral",
  }));

// ── Public API ────────────────────────────
/** The status page. */
export default function StatusPage() {
  const [step, setStep] = useState(0);
  const [checking, setChecking] = useState(false);
  const [following, setFollowing] = useState<Following | null>(null);
  const [asking, setAsking] = useState(false);
  const [read, setRead] = useState<string[]>([]);
  const past = useRef<HTMLElement>(null);

  const { at, incident, notice, waits } = CHECKS[step];
  const over = incident.updates[0].stage === "Fixed";
  const history = over ? [incident, ...PAST] : PAST;

  useEffect(() => {
    if (!checking) return;
    const timer = window.setTimeout(() => {
      setChecking(false);
      if (step < CHECKS.length - 1) setStep(step + 1);
      else toast({ title: "Nothing new since the last check" });
    }, CHECKING);
    return () => window.clearTimeout(timer);
  }, [checking, step]);

  const follow = useCallback((next: Following | null) => {
    setFollowing(next);
    setAsking(false);
    toast(next ? { title: `Updates go to ${next.email}`, tone: "success" } : { title: "We've stopped the emails" });
  }, []);
  const readAbout = (id: string) => {
    if (!over && id === incident.id) {
      glideTo(past.current?.parentElement?.querySelector("[data-now]"));
      return;
    }
    setRead([id]);
    glideTo(past.current?.querySelector(`[data-incident="${id}"]`));
  };

  return (
    <div className="tpl-status">
      <header className="tpl-status-top">
        <span className="tpl-status-brand">
          <HarborMark />
          Harbor <span>status</span>
        </span>
        <Button
          size="sm"
          icon={<Icon icon={BellIcon} />}
          pressed={following !== null}
          onClick={() => setAsking(true)}
          data-lab-state="click"
        >
          {following ? "Following" : "Get updates"}
        </Button>
      </header>

      <main className="tpl-status-main">
        <section className="tpl-status-now" data-now data-over={over || undefined}>
          <h1>{over ? "All seven services are working" : incident.title}</h1>
          <p>
            {over
              ? `The trouble with builds in Singapore ended at ${timeOf(incident.updates[1].at)}, after ${lasting(incident.minutes)}`
              : "Live sites are not affected, and the other six services work as usual"}
          </p>
          <div className="tpl-status-checked">
            <span>Updated {timeOf(at)}</span>
            <Button size="sm" icon={<Icon icon={RefreshIcon} />} loading={checking} onClick={() => setChecking(true)}>
              Refresh
            </Button>
          </div>
          {!over && (
            <Panel padded={false} className="tpl-status-trouble">
              <div>
                <h2>Since {timeOf(incident.from)}</h2>
                <Timeline items={updatesOf(incident)} />
              </div>
              <div>
                <h2>What it means for you</h2>
                <p>{notice}</p>
                {waits && (
                  <>
                    <h2>Need a build now?</h2>
                    <p>Build in Frankfurt instead. The site still goes live in all three regions.</p>
                    <Snippet code="harbor deploy --build-in fra1" />
                  </>
                )}
              </div>
            </Panel>
          )}
        </section>

        <section>
          <h2>Services</h2>
          <Services incidents={[incident, ...PAST]} current={over ? null : incident} onRead={readAbout} />
        </section>

        <section>
          <h2>Planned maintenance</h2>
          <ul className="tpl-status-planned">
            {PLANNED.map(({ id, title, from, to, where, notice }) => (
              <li key={id}>
                <p>
                  <strong>{longDate(from)}</strong>
                  <span>
                    {timeOf(from)} to {timeOf(to)}
                  </span>
                </p>
                <div>
                  <h3>{title}</h3>
                  <p>
                    {where}. {notice}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section ref={past}>
          <h2>Past incidents</h2>
          <Accordion
            multiple
            value={read}
            onValueChange={setRead}
            items={history.map((each) => ({
              value: each.id,
              title: (
                <span className="tpl-status-past" data-incident={each.id}>
                  <span>{dateOf(each.from)}</span>
                  <span>{each.title}</span>
                  <span>
                    {each.kind === "down" ? "Down" : "Delayed"} {lasting(each.minutes)}
                  </span>
                </span>
              ),
              content: (
                <div className="tpl-status-story">
                  <p>
                    {SERVICES.filter(({ id }) => each.services.includes(id))
                      .map(({ name }) => name)
                      .join(", ")}
                    , from {timeOf(each.from)}
                  </p>
                  <Timeline items={updatesOf(each)} />
                </div>
              ),
            }))}
          />
        </section>
      </main>

      <FollowDialog open={asking} following={following} onClose={() => setAsking(false)} onChange={follow} />
      <Toaster />
    </div>
  );
}
