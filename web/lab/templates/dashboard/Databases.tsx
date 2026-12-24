// Dashboard's Databases page: every database with its engine and size, filtered by the search.

// ── Dependencies ──────────────────────────
import { Panel, StatusDot } from "../../../src";
import { DATABASES } from "./data";

// ── Public API ────────────────────────────
/** The databases; `query` filters them by name, engine and project. */
export function Databases({ query }: { query: string }) {
  const needle = query.trim().toLowerCase();
  const shown = DATABASES.filter(({ name, engine, project }) =>
    `${name} ${engine} ${project}`.toLowerCase().includes(needle),
  );

  return (
    <Panel as="section" padded aria-label="Databases">
      {shown.length > 0 ? (
        <ul className="tpl-dash-list">
          {shown.map(({ name, engine, project, size }) => (
            <li key={name}>
              <StatusDot tone="success" label="Healthy" />
              <div>
                <strong>{name}</strong>
                <span>
                  {engine}, used by {project}
                </span>
              </div>
              <span className="tpl-dash-size">{size} GB</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="tpl-dash-none">No databases match “{query.trim()}”.</p>
      )}
    </Panel>
  );
}
