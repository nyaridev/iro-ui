// Lab page: InlineInput as lines of a list in a box (a comment muted, one disabled), an editable title and a bar;
// then a title and plain lines on the page.

import { useState } from "react";
import { InlineInput } from "./InlineInput";

export default function InlineInputLab() {
  const [title, setTitle] = useState("My project");
  const [lines, setLines] = useState(["silver cloak", "# a comment", "__colors__ armor"]);
  const [name, setName] = useState("Anime");

  return (
    <div className="lab-stack">
      <div
        className="lab-fill"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          maxWidth: 390,
          padding: 6,
          background: "var(--iro-surface-2)",
          border: "1px solid var(--iro-line)",
          borderRadius: "var(--iro-radius-md)",
        }}
      >
        {lines.map((line, index) => (
          <InlineInput
            // biome-ignore lint/suspicious/noArrayIndexKey: the lines are edited in place; their place is their identity.
            key={index}
            mono
            muted={line.trim().startsWith("#")}
            value={line}
            onChange={(event) => setLines(lines.map((each, at) => (at === index ? event.target.value : each)))}
            aria-label={`Demo line ${index + 1}`}
            style={{ width: "100%" }}
          />
        ))}
        <InlineInput
          mono
          value="disabled line"
          disabled
          aria-label="Disabled line"
          readOnly
          style={{ width: "100%" }}
        />
      </div>
      <InlineInput size="lg" value={name} onChange={(event) => setName(event.target.value)} aria-label="Demo title" />
      <div className="lab-fill" style={{ maxWidth: 390 }}>
        <InlineInput
          variant="bar"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-label="Unit name"
        />
      </div>
      <InlineInput size="lg" value={title} onChange={(event) => setTitle(event.target.value)} aria-label="Title" />
      <div className="lab-stack" style={{ gap: 2, maxWidth: 320 }}>
        <InlineInput mono defaultValue="Buy groceries" aria-label="Line 1" />
        <InlineInput mono defaultValue="Call the dentist" aria-label="Line 2" />
        <InlineInput mono muted defaultValue="# a comment" aria-label="Line 3" />
        <InlineInput defaultValue="Disabled" disabled aria-label="Disabled" />
      </div>
    </div>
  );
}
