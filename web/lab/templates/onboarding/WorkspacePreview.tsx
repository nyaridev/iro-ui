// Onboarding's preview: the workspace as the answers so far make it.

// ── Dependencies ──────────────────────────
import { AvatarGroup } from "../../../src";
import { labelOf, type Setup, SIZES, USES } from "./setup";

// ── Public API ────────────────────────────
/** The workspace's initial on its color, name and address, then who's in it and what for. */
export function WorkspacePreview({ setup }: { setup: Setup }) {
  const name = setup.name.trim() || "Your workspace";
  return (
    <div className="tpl-onboarding-preview">
      <span className="tpl-onboarding-swatch" style={{ background: setup.color }} aria-hidden="true">
        {name[0].toUpperCase()}
      </span>
      <div className="tpl-onboarding-preview-name">
        <strong>{name}</strong>
        <span>harbor.app/{setup.slug || "…"}</span>
      </div>
      <dl>
        <div>
          <dt>People</dt>
          <dd>
            <AvatarGroup
              size={24}
              people={[{ name: "Maya Chen", color: "blue" }, ...setup.invites.map((name) => ({ name }))]}
            />
          </dd>
        </div>
        <div>
          <dt>Team size</dt>
          <dd>{labelOf(SIZES, setup.size)}</dd>
        </div>
        <div>
          <dt>Using it for</dt>
          <dd>{setup.uses.map((use) => labelOf(USES, use)).join(", ") || "Not picked yet"}</dd>
        </div>
      </dl>
    </div>
  );
}
