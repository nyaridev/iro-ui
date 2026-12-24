// Template: an analytics screen. Four stats, requests over time against the period before, deploys by environment,
// traffic by region, the busiest endpoints and storage, from the public entries.
// The range (7, 30 or 90 days) changes every number and chart but storage; Export saves the requests as CSV.

// ── Dependencies ──────────────────────────
import { useMemo, useState } from "react";
import {
  BarChart,
  Button,
  Icon,
  LineChart,
  Panel,
  SectionTitle,
  Segmented,
  ShareBar,
  Stat,
  Toaster,
  Trend,
  toast,
} from "../../../src";
import { DownloadIcon } from "../../../src/icons";
import { analyticsFor, RANGES, type Range, requestsCsv, short } from "./data";

// ── Constants ─────────────────────────────
/** One color leads each chart; everything beside it is a step of the text's gray. */
const LEAD = "var(--iro-chart-1)";
const STEPS = [100, 70, 45, 20].map((share) => `color-mix(in oklab, var(--iro-fg-3) ${share}%, var(--iro-track))`);

// ── Private helpers ───────────────────────
/** The parts or series with the first in the lead color and the rest in gray steps. */
const ledBy = <T extends object>(parts: T[]) =>
  parts.map((part, index) => ({ ...part, color: index === 0 ? LEAD : STEPS[index - 1] }));

/** Hands the browser a file to save. */
function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

// ── Public API ────────────────────────────
/** The analytics screen. */
export default function Analytics() {
  const [range, setRange] = useState<Range>("30d");
  const data = useMemo(() => analyticsFor(range), [range]);
  const exportCsv = () => {
    download(`requests-${range}.csv`, requestsCsv(range));
    toast({ title: "Export ready", description: `Requests per day, ${data.days} days`, tone: "success" });
  };

  return (
    <div className="tpl-analytics">
      <header className="tpl-analytics-top">
        <div className="tpl-analytics-title">
          <h1>Analytics</h1>
          <span>
            {data.subtitle}, compared with the {data.days} days before
          </span>
        </div>
        <Segmented
          aria-label="Range"
          options={RANGES.map(({ value, label }) => ({ value, label }))}
          value={range}
          onValueChange={setRange}
          size="sm"
        />
        <Button size="sm" icon={<Icon icon={DownloadIcon} />} onClick={exportCsv}>
          Export
        </Button>
      </header>

      <div className="tpl-analytics-body">
        <div className="tpl-analytics-stats">
          {data.stats.map(({ label, value, change, lowerIsBetter }) => (
            <Stat
              key={label}
              label={label}
              value={value}
              hint={<Trend value={change} good={lowerIsBetter ? "down" : "up"} />}
            />
          ))}
        </div>

        <div className="tpl-analytics-grid">
          <Panel as="section" padded className="tpl-analytics-wide">
            <SectionTitle level={2}>Requests</SectionTitle>
            <LineChart
              label={`Requests per day, against the ${data.days} days before`}
              labels={data.labels}
              height={300}
              area
              smooth
              format={short}
              series={[
                { name: "This period", values: data.requests, color: LEAD },
                { name: "Previous period", dashed: true, values: data.previous, color: "var(--iro-fg-4)" },
              ]}
            />
          </Panel>

          <Panel as="section" padded>
            <SectionTitle
              level={2}
              actions={<span className="tpl-analytics-note">{data.days === 7 ? "Per day" : "Per week"}</span>}
            >
              Deploys by environment
            </SectionTitle>
            <BarChart
              label={`Deploys per ${data.days === 7 ? "day" : "week"} by environment`}
              labels={data.deployLabels}
              stacked
              height={168}
              series={ledBy(data.deploys)}
            />
          </Panel>

          <Panel as="section" padded>
            <SectionTitle level={2}>Traffic by region</SectionTitle>
            <ShareBar
              className="tpl-analytics-ranked"
              label="Traffic by region"
              format={short}
              parts={ledBy(data.regions)}
            />
          </Panel>

          <Panel as="section" padded>
            <SectionTitle level={2}>Busiest endpoints</SectionTitle>
            <BarChart
              label="Requests by endpoint"
              labels={["/search", "/orders", "/login", "/files", "/billing"]}
              horizontal
              format={short}
              series={[{ name: "Requests", values: data.endpoints, color: STEPS[1] }]}
            />
          </Panel>

          <Panel as="section" padded>
            <SectionTitle level={2} actions={<span className="tpl-analytics-note">36 GB now</span>}>
              Storage
            </SectionTitle>
            <ShareBar
              className="tpl-analytics-ranked"
              label="Storage by kind"
              format={(value) => `${value} GB`}
              parts={[
                { name: "Images", value: 14.8, color: STEPS[0] },
                { name: "Video", value: 11.9, color: STEPS[1] },
                { name: "Documents", value: 5.1, color: STEPS[2] },
                { name: "Other", value: 4.2, color: STEPS[3] },
              ]}
            />
          </Panel>
        </div>
      </div>
      <Toaster />
    </div>
  );
}
