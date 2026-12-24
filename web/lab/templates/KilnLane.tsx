// Kiln Lane, the made-up pottery studio whose class bookings and shop two templates show: its mark, a pot on its wheel.

// ── Public API ────────────────────────────
/** Kiln Lane's mark, in the text's color. */
export function KilnMark({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true" style={{ flex: "none" }}>
      <path
        d="M7 2h6l-1 3c3 1.500 4 3.500 4 5.500 0 2-1 3.500-2.500 4.500h-7C5 14 4 12.500 4 10.500 4 8.500 5 6.500 8 5z"
        fill="currentColor"
      />
      <rect x="2" y="16.500" width="16" height="2" rx="1" fill="currentColor" />
    </svg>
  );
}
