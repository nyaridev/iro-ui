// Logs' side panel: one line with its fields and everything else its request wrote, or the crash as a group with how
// often it happened since the last release.

// ── Dependencies ──────────────────────────
import type { ReactNode, Ref } from "react";
import { BarChart, Button, CopyButton, Icon, IconButton, PropertyList, StackTrace } from "../../../src";
import { ChevronRightIcon, CloseIcon } from "../../../src/icons";
import { CRASH_AT, clock, DEPLOY, LINES, type LogLine, REGIONS, TRACE } from "./data";

// ── Constants ─────────────────────────────
const MINUTE = 60_000;

// ── Types ─────────────────────────────────
interface SideProps {
  title: string;
  ref?: Ref<HTMLElement>;
  onClose: () => void;
  children: ReactNode;
}

interface LineDetailsProps extends Omit<SideProps, "title" | "children"> {
  line: LogLine;
  onOpen: (line: LogLine) => void;
  onOpenGroup: () => void;
  onOnlyRequest: (request: string) => void;
}

interface GroupDetailsProps extends Omit<SideProps, "title" | "children"> {
  /** Every time it happened, oldest first. */
  crashes: LogLine[];
  now: number;
  onOpen: (line: LogLine) => void;
  onShowLines: () => void;
}

// ── Private helpers ───────────────────────
function Side({ title, ref, onClose, children }: SideProps) {
  return (
    <aside ref={ref} tabIndex={-1} className="tpl-logs-side" aria-label={title}>
      <header>
        <h2>{title}</h2>
        <IconButton size="sm" icon={<Icon icon={CloseIcon} />} label="Close" onClick={onClose} />
      </header>
      <div key={title} className="tpl-logs-side-body tpl-turn">
        {children}
      </div>
    </aside>
  );
}

// ── Public API ────────────────────────────
/** One line, and the rest of its request. */
export function LineDetails({ line, onOpen, onOpenGroup, onOnlyRequest, ...side }: LineDetailsProps) {
  const family = LINES.filter(({ request }) => request === line.request);
  const job = line.request.startsWith("job");
  return (
    <Side title={`${clock(line.at, true)} UTC`} {...side}>
      <div className="tpl-logs-said" data-level={line.level}>
        <p>{line.message}</p>
        <CopyButton text={line.message} label="Copy message" />
      </div>
      {line.crash ? (
        <Button size="sm" iconEnd={<Icon icon={ChevronRightIcon} />} onClick={onOpenGroup}>
          Every time this happened
        </Button>
      ) : null}
      <PropertyList
        properties={[
          { label: "Level", value: line.level },
          { label: "Service", value: line.service },
          { label: "Region", value: line.region, mono: true },
          { label: job ? "Job" : "Request", value: line.request, mono: true, copy: line.request },
          { label: "Method", value: line.method, mono: true },
          { label: "Path", value: line.path, mono: true },
          { label: "Status", value: line.status, mono: true },
          { label: "Duration", value: line.took === undefined ? "" : `${line.took.toLocaleString("en-US")} ms` },
          { label: "Customer", value: line.customer, mono: true },
          { label: "Release", value: line.release, mono: true },
        ]}
      />
      {family.length > 1 ? (
        <section className="tpl-logs-family">
          <h3>{job ? "The whole job" : "The whole request"}</h3>
          <ol>
            {family.map((each) => (
              <li key={each.id}>
                <button
                  type="button"
                  aria-current={each.id === line.id || undefined}
                  data-level={each.level}
                  onClick={() => onOpen(each)}
                >
                  <span>+{(each.at - family[0].at).toLocaleString("en-US")} ms</span>
                  <span>{each.service}</span>
                  <span>{each.message}</span>
                </button>
              </li>
            ))}
          </ol>
          <Button size="sm" onClick={() => onOnlyRequest(line.request)}>
            Show only these lines
          </Button>
        </section>
      ) : null}
    </Side>
  );
}

/** The crash as a group: since when, how often, where from. */
export function GroupDetails({ crashes, now, onOpen, onShowLines, ...side }: GroupDetailsProps) {
  const last = crashes[crashes.length - 1];
  const minutes = Array.from({ length: Math.floor((now - DEPLOY.at) / MINUTE) + 5 }, (_, index) => {
    const at = DEPLOY.at + (index - 4) * MINUTE;
    return { at, count: crashes.filter((each) => each.at >= at && each.at < at + MINUTE).length };
  }).slice(-12);
  const customers = new Set(crashes.map(({ customer }) => customer)).size;
  return (
    <Side title="Exports crash" {...side}>
      <div className="tpl-logs-since">
        <strong>{crashes.length} times</strong>
        <span>
          since #{DEPLOY.id} went live at {clock(DEPLOY.at).slice(0, 5)}, none in the 26 minutes before
        </span>
      </div>
      <BarChart
        label="Crashes per minute"
        labels={minutes.map(({ at }) => clock(at).slice(0, 5))}
        height={132}
        axis={{ ticks: "whole", count: 2 }}
        series={[{ name: "Crashes", values: minutes.map(({ count }) => count), color: "var(--iro-danger)" }]}
      />
      <PropertyList
        properties={[
          { label: "Where", value: CRASH_AT, mono: true },
          { label: "Release", value: `#${DEPLOY.id}, ${DEPLOY.commit}` },
          { label: "Changed", value: DEPLOY.title },
          { label: "By", value: DEPLOY.author },
          { label: "Customers", value: customers },
          {
            label: "Regions",
            value: REGIONS.map((region) => `${region} ${crashes.filter((each) => each.region === region).length}`).join(
              ", ",
            ),
          },
        ]}
      />
      <StackTrace stack={TRACE} />
      <div className="tpl-logs-actions">
        <Button variant="primary" onClick={onShowLines}>
          Show its lines
        </Button>
        <Button onClick={() => onOpen(last)}>Open the latest</Button>
      </div>
    </Side>
  );
}
