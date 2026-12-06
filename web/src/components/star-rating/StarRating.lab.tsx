// Lab page: StarRating to set (click the same star to clear, keys 0–5), small, read-only, and on a lightbox's dark
// scrim.

import { useState } from "react";
import { StarRating } from "./StarRating";

export default function StarRatingLab() {
  const [rating, setRating] = useState(3);

  return (
    <div className="lab-stack">
      <StarRating value={rating} onValueChange={setRating} label="Rating" />
      <StarRating value={rating} onValueChange={setRating} size="sm" label="Rating (small)" />
      <StarRating value={4} readOnly />
      <span style={{ color: "var(--iro-fg-3)", fontFamily: "var(--iro-font-mono)", fontSize: "var(--iro-text-xs)" }}>
        {rating} of 5
      </span>
      <div
        data-lab-backdrop
        style={{
          display: "flex",
          gap: 2,
          alignItems: "center",
          padding: "8px 12px",
          background: "color-mix(in oklab, var(--iro-image-scrim) 85%, transparent)",
          borderRadius: "var(--iro-radius-lg)",
        }}
      >
        <span style={{ marginRight: 8, color: "var(--iro-on-image)", fontSize: "var(--iro-text-xs)", opacity: 0.55 }}>
          3 / 31
        </span>
        <StarRating value={rating} onValueChange={setRating} size="sm" tone="scrim" label="Rating on a picture" />
      </div>
      <p className="lab-hint">Rating: {rating}. Click the picked star to clear it; when focused, 0–5 set it.</p>
    </div>
  );
}
