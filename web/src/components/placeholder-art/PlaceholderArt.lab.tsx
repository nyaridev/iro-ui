// Lab page: PlaceholderArt at a card's size (BlomboUI's "lab-a"), then a few more seeds and one with a label on top.

import { PlaceholderArt } from "./PlaceholderArt";

const ROUND = { borderRadius: "var(--iro-radius-lg)" };

export default function PlaceholderArtLab() {
  return (
    <div className="lab-stack">
      <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%", maxWidth: 176 }}>
        <PlaceholderArt seed="lab-a" ratio={3 / 4} style={ROUND} />
        <span className="lab-hint">Procedural placeholder art</span>
      </div>
      <div className="lab-row">
        {["veil-a", "veil-b", "veil-c", "carousel-empty"].map((seed) => (
          <PlaceholderArt key={seed} seed={seed} style={{ ...ROUND, width: 112, height: 128 }} />
        ))}
        <PlaceholderArt seed="with-children" ratio={16 / 9} style={{ ...ROUND, width: "100%", maxWidth: 200 }}>
          <span style={{ position: "absolute", left: 8, bottom: 6, fontSize: 11 }}>On top of the art</span>
        </PlaceholderArt>
      </div>
    </div>
  );
}
