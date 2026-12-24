// Dashboard's Deployments page: every app's deploys, newest first, filtered by the search.

// ── Dependencies ──────────────────────────
import { Avatar, Panel } from "../../../src";
import { Route } from "../Harbor";
import { colorOf, DEPLOYMENTS } from "./data";

// ── Public API ────────────────────────────
/** The deploys; `query` filters them by app, commit, message and person. */
export function Deployments({ query }: { query: string }) {
  const needle = query.trim().toLowerCase();
  const shown = DEPLOYMENTS.filter(({ app, commit, message, by }) =>
    `${app} ${commit} ${message} ${by}`.toLowerCase().includes(needle),
  );

  return (
    <Panel as="section" padded aria-label="Deployments">
      {shown.length > 0 ? (
        <ul className="tpl-dash-list">
          {shown.map(({ app, commit, message, by, stage, time }) => (
            <li key={commit}>
              <Avatar name={by} color={colorOf(by)} size={32} />
              <div>
                <strong>
                  {app} <code>{commit}</code>
                </strong>
                <span>{message}</span>
              </div>
              <Route stage={stage} />
              <time>{time}</time>
            </li>
          ))}
        </ul>
      ) : (
        <p className="tpl-dash-none">No deployments match “{query.trim()}”.</p>
      )}
    </Panel>
  );
}
