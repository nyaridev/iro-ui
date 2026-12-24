// The floor plan's still parts: floors, furniture and walls, drawn as they'd look in daylight. FloorPlan lays the night
// over them. Drawn on a 960 by 620 grid, in colors of their own: it's a picture of a house, not part of the interface.

// ── Dependencies ──────────────────────────
import { memo } from "react";
import { ROOMS, type RoomId } from "./data";

// ── Constants ─────────────────────────────
const FLOORS: Record<RoomId, { base: string; line: string; pattern: "planks" | "tiles" | "none" }> = {
  living: { base: "#c8976a", line: "#b18257", pattern: "planks" },
  kitchen: { base: "#d3cdc0", line: "#bdb6a7", pattern: "tiles" },
  bedroom: { base: "#cda67d", line: "#b89069", pattern: "planks" },
  bath: { base: "#a9bcc2", line: "#93a8af", pattern: "tiles" },
  kids: { base: "#b9c2a4", line: "#b9c2a4", pattern: "none" },
  study: { base: "#a87850", line: "#926643", pattern: "planks" },
  hall: { base: "#c4bbab", line: "#aea493", pattern: "tiles" },
};

/** Every wall as its middle line, with the doorways left out. */
const WALLS =
  "M20 580V20H940V580H560M480 580H20M330 20V110M330 230V430M330 500V580M20 310H330M330 350H420M600 350H690" +
  "M690 20V165M690 225V285M690 335V430M690 490V580M690 250H940M690 380H940";

/** The open doors: the leaf, and the way it swings. */
const DOORS =
  "M330 430A70 70 0 0 0 260 500H330M690 225A60 60 0 0 0 750 165H690M690 285A50 50 0 0 1 740 335H690" +
  "M690 430A60 60 0 0 1 750 490H690";

const BOOKS = ["#a8483c", "#d9b25f", "#40607a", "#7b8f63", "#cfc4ae", "#5b4a6b", "#c07b45", "#33566b"];

// ── Private helpers ───────────────────────
function Floor({ id, name }: { id: string; name: RoomId }) {
  const { base, line, pattern } = FLOORS[name];
  if (pattern === "none") return null;
  return pattern === "planks" ? (
    <pattern id={`${id}-${name}`} width="120" height="36" patternUnits="userSpaceOnUse">
      <rect width="120" height="36" fill={base} />
      <path stroke={line} strokeWidth="1.5" d="M0 .75H120M0 18.75H120M40 0V18M100 18V36" />
    </pattern>
  ) : (
    <pattern id={`${id}-${name}`} width="32" height="32" patternUnits="userSpaceOnUse">
      <rect width="32" height="32" fill={base} />
      <path stroke={line} strokeWidth="1.5" d="M0 .75H32M.75 0V32" />
    </pattern>
  );
}

function Plant({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="13" fill="#b5673f" />
      {[0, 60, 120, 180, 240, 300].map((turn) => (
        <ellipse key={turn} cx="0" cy="-13" rx="6" ry="13" fill="#4f7a4c" transform={`rotate(${turn})`} />
      ))}
      <circle r="5" fill="#3c6340" />
    </g>
  );
}

/** A chair seen from above, its back turned by `turn` degrees. */
function Chair({ x, y, turn, color }: { x: number; y: number; turn: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <rect x="-13" y="-12" width="26" height="25" rx="6" fill={color} />
      <rect x="-14" y="-16" width="28" height="7" rx="3.5" fill="#5d432f" />
    </g>
  );
}

// ── Public API ────────────────────────────
/** Floors and furniture. */
export const Furniture = memo(function Furniture({ id }: { id: string }) {
  return (
    <g>
      <defs>
        {ROOMS.map((room) => (
          <Floor key={room.id} id={id} name={room.id} />
        ))}
      </defs>
      {ROOMS.map(({ id: name, box }) => (
        <rect key={name} {...box} fill={FLOORS[name].pattern === "none" ? FLOORS[name].base : `url(#${id}-${name})`} />
      ))}

      {/* The doorstep and the path to it. */}
      <path fill="#8f8a80" d="M466 584h108v20H466z" />
      <path fill="#77736b" d="M480 604h80v16h-80z" />

      {/* Kitchen: the counter around the corner, the fridge, a table for four. */}
      <path fill="#7f6248" d="M25 25h235v44H69v125H25z" />
      <path fill="#e9e4d9" d="M25 25h235v40H65v125H25z" />
      <rect x="146" y="32" width="54" height="26" rx="5" fill="#a9b2b7" />
      <rect x="150" y="36" width="46" height="18" rx="4" fill="#87939a" />
      <rect x="30" y="98" width="30" height="58" rx="3" fill="#2d3136" />
      {[112, 142].map((y) => (
        <circle key={y} cx="45" cy={y} r="9" fill="none" stroke="#70777d" strokeWidth="2" />
      ))}
      <rect x="264" y="25" width="60" height="50" rx="4" fill="#cdd3d6" />
      <path stroke="#9aa4a9" strokeWidth="2" d="M264 67h60" />
      <Chair x={165} y={166} turn={0} color="#c9a36b" />
      <Chair x={235} y={166} turn={0} color="#c9a36b" />
      <Chair x={165} y={264} turn={180} color="#c9a36b" />
      <Chair x={235} y={264} turn={180} color="#c9a36b" />
      <rect x="138" y="174" width="124" height="82" rx="10" fill="#8a5f3c" />
      <rect x="138" y="172" width="124" height="80" rx="10" fill="#a87549" />
      <circle cx="200" cy="212" r="17" fill="#e8e0cf" />
      <circle cx="194" cy="208" r="6" fill="#c25b3a" />
      <circle cx="206" cy="211" r="6" fill="#d9a441" />
      <circle cx="199" cy="219" r="6" fill="#8aa05a" />

      {/* Living room: the sofa across from the shelf, a chair by the way out. */}
      <rect x="462" y="92" width="170" height="190" rx="6" fill="#8d4f3f" />
      <rect x="470" y="100" width="154" height="174" rx="3" fill="none" stroke="#d8b48c" strokeWidth="3" />
      <path stroke="#d8b48c" strokeWidth="2" opacity=".55" d="M547 112v150M482 187h130" />
      <rect x="418" y="98" width="72" height="180" rx="14" fill="#3f5f66" />
      <rect x="436" y="112" width="54" height="74" rx="8" fill="#557c84" />
      <rect x="436" y="190" width="54" height="74" rx="8" fill="#557c84" />
      <rect x="440" y="116" width="24" height="30" rx="6" fill="#dcb566" transform="rotate(8 452 131)" />
      <rect x="440" y="232" width="24" height="28" rx="6" fill="#c7643f" transform="rotate(-10 452 246)" />
      <rect x="532" y="146" width="48" height="84" rx="8" fill="#7a5236" />
      <rect x="532" y="144" width="48" height="84" rx="8" fill="#94683f" />
      <rect x="542" y="158" width="20" height="28" rx="2" fill="#e8e0cf" transform="rotate(-8 552 172)" />
      <circle cx="562" cy="208" r="7" fill="#e8e0cf" />
      <rect x="656" y="42" width="29" height="114" rx="3" fill="#6b4a31" />
      <rect x="660" y="66" width="7" height="66" rx="2" fill="#23272c" />
      <rect x="612" y="266" width="58" height="56" rx="14" fill="#b88a4a" transform="rotate(-38 641 294)" />
      <rect x="618" y="266" width="42" height="42" rx="8" fill="#d1a461" transform="rotate(-38 639 287)" />
      <circle cx="372" cy="62" r="17" fill="#e6d3a8" />
      <Plant x={368} y={316} />

      {/* Bedroom. */}
      <rect x="742" y="112" width="146" height="96" rx="6" fill="#7d8b99" />
      <rect x="752" y="28" width="126" height="160" rx="8" fill="#6b4a31" />
      <rect x="756" y="36" width="118" height="150" rx="8" fill="#ece5d8" />
      <rect x="764" y="42" width="48" height="30" rx="8" fill="#fbf7ee" />
      <rect x="818" y="42" width="48" height="30" rx="8" fill="#fbf7ee" />
      <path fill="#54718c" d="M756 88h118v90a8 8 0 0 1-8 8H764a8 8 0 0 1-8-8z" />
      <path fill="#6d8ba6" d="M756 88h118v16H756z" />
      <rect x="708" y="38" width="34" height="34" rx="4" fill="#8a5f3c" />
      <rect x="888" y="38" width="34" height="34" rx="4" fill="#8a5f3c" />
      <rect x="800" y="216" width="135" height="29" rx="3" fill="#8a6244" />
      <path stroke="#6b4a31" strokeWidth="2" d="M845 216v29M890 216v29" />

      {/* Bathroom. */}
      <rect x="876" y="260" width="56" height="112" rx="10" fill="#f2f4f3" />
      <rect x="883" y="267" width="42" height="98" rx="18" fill="#cfdde1" />
      <circle cx="904" cy="280" r="4" fill="#8b999e" />
      <rect x="796" y="256" width="62" height="30" rx="4" fill="#8a5f3c" />
      <ellipse cx="827" cy="272" rx="18" ry="10" fill="#f2f4f3" />
      <rect x="752" y="256" width="26" height="12" rx="3" fill="#f2f4f3" />
      <ellipse cx="765" cy="279" rx="12" ry="15" fill="#f2f4f3" />
      <rect x="800" y="312" width="58" height="34" rx="4" fill="#d9b25f" />

      {/* Kids' room: a bed, a desk, and what's been left on the rug. */}
      <circle cx="838" cy="508" r="48" fill="#e0c070" />
      <circle cx="838" cy="508" r="34" fill="#d98a5b" />
      <circle cx="838" cy="508" r="18" fill="#f0e2c0" />
      <rect x="816" y="490" width="11" height="11" fill="#40607a" transform="rotate(20 821 495)" />
      <rect x="848" y="516" width="11" height="11" fill="#7b8f63" transform="rotate(-14 853 521)" />
      <rect x="852" y="494" width="9" height="9" fill="#a8483c" transform="rotate(38 856 498)" />
      <rect x="794" y="386" width="138" height="58" rx="6" fill="#8a5f3c" />
      <rect x="798" y="390" width="130" height="50" rx="6" fill="#f3ecdd" />
      <rect x="894" y="396" width="28" height="38" rx="8" fill="#fffaf0" />
      <path fill="#c7643f" d="M798 396a6 6 0 0 1 6-6h76v50h-76a6 6 0 0 1-6-6z" />
      <path stroke="#e0c070" strokeWidth="4" d="M820 390v50M844 390v50M868 390v50" />
      <rect x="700" y="532" width="104" height="42" rx="4" fill="#b88a5b" />
      <rect x="760" y="542" width="30" height="22" rx="2" fill="#f3ecdd" transform="rotate(-6 775 553)" />
      <Chair x={752} y={516} turn={0} color="#7b8f63" />

      {/* Study: the desk at the window, a wall of books, a chair to read in. */}
      <rect x="96" y="372" width="140" height="150" rx="4" fill="#5b4a6b" />
      <rect x="104" y="380" width="124" height="134" rx="2" fill="none" stroke="#a894b8" strokeWidth="2" />
      <rect x="28" y="386" width="58" height="122" rx="4" fill="#7a5236" />
      <rect x="28" y="384" width="58" height="122" rx="4" fill="#94683f" />
      <rect x="36" y="428" width="9" height="46" rx="2" fill="#23272c" />
      <rect x="56" y="434" width="16" height="34" rx="2" fill="#cfd4d6" />
      <Chair x={112} y={450} turn={90} color="#40474d" />
      <rect x="60" y="315" width="244" height="24" fill="#6b4a31" />
      {Array.from({ length: 29 }, (_, index) => (
        <rect
          // biome-ignore lint/suspicious/noArrayIndexKey: a book is its place on the shelf.
          key={index}
          x={64 + index * 8.2}
          y={318}
          width={6.8}
          height={13 + ((index * 7) % 5)}
          fill={BOOKS[(index * 5) % BOOKS.length]}
        />
      ))}
      <rect x="252" y="514" width="62" height="56" rx="14" fill="#6f3f33" />
      <rect x="258" y="518" width="42" height="44" rx="8" fill="#94584a" />

      {/* Hall. */}
      <rect x="484" y="384" width="72" height="162" rx="3" fill="#40607a" />
      <path stroke="#d8c79c" strokeWidth="3" d="M484 396h72M484 534h72" />
      <rect x="490" y="554" width="60" height="20" rx="2" fill="#6d5a3f" />
      <rect x="610" y="356" width="74" height="24" rx="3" fill="#8a5f3c" />
      <circle cx="632" cy="368" r="7" fill="#e8e0cf" />
      <rect x="652" y="363" width="18" height="10" rx="1" fill="#f3ecdd" transform="rotate(8 661 368)" />
      <rect x="337" y="392" width="24" height="34" rx="6" fill="#a8483c" />
      <rect x="337" y="360" width="24" height="30" rx="6" fill="#33566b" />
      <rect x="600" y="542" width="82" height="28" rx="4" fill="#94683f" />
      <path fill="#3a3f45" d="M612 548h9v16h-9zM624 548h9v16h-9zM646 550h8v13h-8zM657 550h8v13h-8z" />
    </g>
  );
});

/** The walls and the open doors, over the light. */
export const Walls = memo(function Walls() {
  return (
    <g fill="none">
      <path stroke="#8e9ab0" strokeWidth="2" opacity=".7" d={DOORS} />
      <path stroke="#0a101d" strokeWidth="15" strokeLinecap="square" d={WALLS} />
      <path stroke="#93a0b8" strokeWidth="10" strokeLinecap="square" d={WALLS} />
    </g>
  );
});
