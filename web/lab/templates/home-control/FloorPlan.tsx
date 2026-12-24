// Porchlight's floor plan at night: the furnished house under a dark sheet, with a hole in it wherever a lamp is on, as
// wide and bright as the lamp. Windows show their blinds and stand open when they are, radiators glow while they run.
// Each room is a button over its place.

// ── Dependencies ──────────────────────────
import { type CSSProperties, useId } from "react";
import { degrees, isHeating, type Room, type RoomId } from "./data";
import { Furniture, Walls } from "./Furnished";

// ── Constants ─────────────────────────────
const WIDTH = 960;
const HEIGHT = 620;

/** Each room's window along its wall. */
const WINDOWS: Partial<Record<RoomId, { x: number; y: number; length: number; upright?: boolean }>> = {
  kitchen: { x: 100, y: 15, length: 140 },
  living: { x: 420, y: 15, length: 180 },
  bedroom: { x: 755, y: 15, length: 120 },
  bath: { x: 935, y: 290, length: 50, upright: true },
  kids: { x: 935, y: 455, length: 90, upright: true },
  study: { x: 15, y: 390, length: 110, upright: true },
};

const RADIATORS: Record<RoomId, { x: number; y: number; length: number; upright?: boolean }> = {
  living: { x: 450, y: 29, length: 120 },
  kitchen: { x: 29, y: 212, length: 76, upright: true },
  bedroom: { x: 925, y: 110, length: 80, upright: true },
  bath: { x: 720, y: 366, length: 60 },
  kids: { x: 925, y: 462, length: 76, upright: true },
  study: { x: 110, y: 566, length: 100 },
  hall: { x: 360, y: 566, length: 90 },
};

// ── Types ─────────────────────────────────
interface FloorPlanProps {
  rooms: Room[];
  picked: RoomId;
  onPick: (id: RoomId) => void;
}

// ── Private helpers ───────────────────────
/** What a room is doing, for the button that picks it. */
function told(room: Room): string {
  const on = room.lamps.filter((lamp) => lamp.on).length;
  return [
    room.name,
    degrees(room.temperature),
    on === 0 ? "lights off" : `${on} ${on === 1 ? "light" : "lights"} on`,
    isHeating(room) ? "heating" : null,
    room.window === "open" ? "window open" : null,
    room.door ? `front door ${room.door}` : null,
  ]
    .filter(Boolean)
    .join(", ");
}

const strip = ({ x, y, length, upright }: { x: number; y: number; length: number; upright?: boolean }, deep: number) =>
  upright ? { x, y, width: deep, height: length } : { x, y, width: length, height: deep };

// ── Public API ────────────────────────────
/** The house, with its lamps, blinds, windows and heating as they are. */
export function FloorPlan({ rooms, picked, onPick }: FloorPlanProps) {
  const id = useId();
  const lamps = rooms.flatMap((room) =>
    room.lamps.map((lamp) => ({
      ...lamp,
      key: `${room.id} ${lamp.id}`,
      // The porch light is outside the walls.
      clip: lamp.id === "porch" ? undefined : `url(#${id}-in-${room.id})`,
      bright: lamp.on ? lamp.level / 100 : 0,
    })),
  );
  const locked = rooms.some(({ door }) => door === "locked");

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset groups form controls; this groups the rooms of a picture.
    <div className="tpl-home-plan" role="group" aria-label="Floor plan">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
        <defs>
          <radialGradient id={`${id}-hole`}>
            <stop stopColor="#000" />
            <stop offset=".45" stopColor="#000" stopOpacity=".72" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-warm`}>
            <stop stopColor="#ffd68f" stopOpacity=".6" />
            <stop offset=".5" stopColor="#ffb85c" stopOpacity=".2" />
            <stop offset="1" stopColor="#ffb85c" stopOpacity="0" />
          </radialGradient>
          {rooms.map((room) => (
            <clipPath key={room.id} id={`${id}-in-${room.id}`}>
              <rect {...room.box} />
            </clipPath>
          ))}
          <mask id={`${id}-night`} maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
            <rect width={WIDTH} height={HEIGHT} fill="#fff" />
            {lamps.map(({ key, x, y, reach, clip, bright }) => (
              <g key={key} clipPath={clip}>
                <circle cx={x} cy={y} r={reach} fill={`url(#${id}-hole)`} style={{ opacity: Math.sqrt(bright) }} />
              </g>
            ))}
          </mask>
        </defs>

        <Furniture id={id} />
        <rect width={WIDTH} height={HEIGHT} fill="#0a1222" opacity=".86" mask={`url(#${id}-night)`} />
        {lamps.map(({ key, x, y, reach, clip, bright }) => (
          <g key={key} clipPath={clip}>
            <circle cx={x} cy={y} r={reach} fill={`url(#${id}-warm)`} style={{ opacity: Math.sqrt(bright) * 0.7 }} />
          </g>
        ))}

        <Walls />
        {rooms.map((room) => {
          const at = WINDOWS[room.id];
          if (!at) return null;
          const { x, y, length, upright } = at;
          return (
            <g key={room.id}>
              <rect {...strip(at, 10)} fill={room.window === "open" ? "#0a1222" : "#4d7cb5"} />
              <rect
                {...strip(at, 10)}
                className="tpl-home-blind"
                fill="#e9e2d2"
                style={{ scale: upright ? `1 ${(room.blinds ?? 0) / 100}` : `${(room.blinds ?? 0) / 100} 1` }}
              />
              {room.window === "open" ? (
                <path
                  fill="none"
                  stroke="#ffb03a"
                  strokeWidth="6"
                  strokeLinecap="round"
                  d={`M${x} ${y + 5}l18 46M${x + length} ${y + 5}l-18 46`}
                />
              ) : null}
            </g>
          );
        })}
        {rooms.map((room) => (
          <rect
            key={room.id}
            {...strip(RADIATORS[room.id], 7)}
            rx="3"
            className="tpl-home-radiator"
            fill={isHeating(room) ? "#ff6a3d" : "#5c6a82"}
          />
        ))}
        <path stroke={locked ? "#7bd5a0" : "#ffb03a"} strokeWidth="8" d="M480 580h80" />
        {lamps.map(({ key, x, y, on }) => (
          <circle
            key={key}
            cx={x}
            cy={y}
            r="7"
            className="tpl-home-lamp"
            fill={on ? "#fff4d6" : "#25324b"}
            stroke={on ? "#ffc565" : "#7f8da8"}
            strokeWidth="3"
          />
        ))}
      </svg>
      {rooms.map((room) => (
        <button
          key={room.id}
          type="button"
          className="tpl-home-room"
          aria-label={told(room)}
          aria-pressed={room.id === picked}
          data-room={room.id}
          style={
            {
              left: `${(room.box.x / WIDTH) * 100}%`,
              top: `${(room.box.y / HEIGHT) * 100}%`,
              width: `${(room.box.width / WIDTH) * 100}%`,
              height: `${(room.box.height / HEIGHT) * 100}%`,
            } as CSSProperties
          }
          onClick={() => onPick(room.id)}
        >
          <span>
            {room.name} <span>{degrees(room.temperature)}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
