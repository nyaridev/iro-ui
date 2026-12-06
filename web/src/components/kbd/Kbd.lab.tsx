// Lab page: Kbd as single keys and a combination in text.

import { Kbd } from "./Kbd";

export default function KbdLab() {
  return (
    <div className="lab-stack">
      <div className="lab-row">
        <Kbd>Ctrl</Kbd>
        <Kbd>Enter</Kbd>
        <span
          style={{
            display: "inline-flex",
            gap: 4,
            padding: "4px 8px",
            color: "var(--iro-on-action)",
            background: "var(--iro-action)",
            borderRadius: "var(--iro-radius-md)",
          }}
        >
          <Kbd onFill>Ctrl</Kbd>
          <Kbd onFill>Enter</Kbd>
        </span>
      </div>
      <div className="lab-row">
        <Kbd>Esc</Kbd>
        <Kbd>Enter</Kbd>
        <Kbd>↑</Kbd>
        <Kbd>K</Kbd>
      </div>
      <p>
        Open the palette with <Kbd>Ctrl</Kbd> <Kbd>K</Kbd>.
      </p>
    </div>
  );
}
