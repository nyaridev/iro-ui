// Dashboard's Overview page: the day's figures over its requests with each deploy marked on the chart, then recent
// activity beside services and usage.

// ── Dependencies ──────────────────────────
import { Avatar, Counter, LineChart, Panel, ProgressBar, SectionTitle, Stat, StatusDot, Trend } from "../../../src";
import { Route } from "../Harbor";
import { ACTIVITY, colorOf, DEPLOYMENTS, QUOTAS, REQUESTS, SERVICES } from "./data";

// ── Constants ─────────────────────────────
const numbers = new Intl.NumberFormat("en-US");
const total = (values: number[]) => values.reduce((sum, value) => sum + value, 0);
const TODAY = total(REQUESTS.now);
const CHANGE = Math.round((TODAY / total(REQUESTS.before) - 1) * 1000) / 10;

// ── Private helpers ───────────────────────
/** The three figures of the day over its requests by the hour, a flag on each hour something was deployed. */
function Day() {
  return (
    <Panel as="section" padded className="tpl-dash-day">
      <div className="tpl-dash-stats">
        <Stat
          variant="plain"
          label="Requests"
          value={<Counter value={TODAY} format={(n) => numbers.format(n)} />}
          hint={<Trend value={CHANGE} context="vs yesterday" />}
        />
        <Stat
          variant="plain"
          label="Active users"
          value={<Counter value={2481} format={(n) => numbers.format(n)} />}
          hint={<Trend value={12.4} context="vs yesterday" />}
        />
        <Stat
          variant="plain"
          label="Open issues"
          value={<Counter value={37} />}
          hint={<Trend value={-3} good="down" format={(n) => `${Math.abs(n)} fewer`} context="than yesterday" />}
        />
      </div>
      <div className="tpl-dash-chart">
        <ul aria-label="Deploys in this time">
          {DEPLOYMENTS.map(({ hour, app, commit }) =>
            hour === undefined ? null : (
              <li
                key={commit}
                // Past the middle a flag points back, so the last ones stay on the chart.
                data-back={hour > REQUESTS.hours.length / 2 || undefined}
                style={{ left: `${(hour / (REQUESTS.hours.length - 1)) * 100}%` }}
              >
                <span>
                  {app} <code>{commit}</code>
                </span>
              </li>
            ),
          )}
        </ul>
        <LineChart
          label="Requests per hour, against yesterday"
          labels={REQUESTS.hours}
          height={260}
          area
          smooth
          axis={{ min: 0, max: 1500, step: 500, format: (value) => numbers.format(value) }}
          series={[
            { name: "Last 24 hours", values: REQUESTS.now, color: "var(--iro-chart-1)" },
            { name: "Yesterday", values: REQUESTS.before, color: "var(--iro-fg-4)", dashed: true },
          ]}
        />
      </div>
    </Panel>
  );
}

// ── Public API ────────────────────────────
/** The overview page. */
export function Overview() {
  return (
    <>
      <Day />

      <div className="tpl-dash-panels">
        <Panel as="section" padded>
          <SectionTitle>Recent activity</SectionTitle>
          <ul className="tpl-dash-activity">
            {ACTIVITY.map(({ name, action, target, time, route }) => (
              <li key={target}>
                <Avatar name={name} color={colorOf(name)} size={28} />
                <p>
                  <strong>{name}</strong> {action} <span>{target}</span>
                </p>
                {route ? <Route stage={route} /> : null}
                <time>{time}</time>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="tpl-dash-side">
          <Panel as="section" padded>
            <SectionTitle actions={<span className="tpl-dash-note">Memory in use</span>}>Services</SectionTitle>
            <ul className="tpl-dash-services">
              {SERVICES.map(({ name, healthy, memory }) => (
                <li key={name}>
                  <StatusDot tone={healthy ? "success" : "warning"} label={healthy ? "Healthy" : "Degraded"} />
                  <code>{name}</code>
                  <ProgressBar
                    value={memory / 100}
                    tone={memory > 85 ? "danger" : "accent"}
                    label={`${name}, memory in use`}
                  />
                  <span>{memory}%</span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel as="section" padded className="tpl-dash-usage">
            <SectionTitle>Usage this month</SectionTitle>
            {QUOTAS.map(({ label, used, total, unit }) => (
              <div key={label} className="tpl-dash-quota">
                <span>{label}</span>
                <span>
                  {numbers.format(used)} / {numbers.format(total)}
                  {unit}
                </span>
                <ProgressBar value={used / total} size="sm" label={label} />
              </div>
            ))}
          </Panel>
        </div>
      </div>
    </>
  );
}
