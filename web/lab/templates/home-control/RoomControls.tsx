// Porchlight's picked room: its lamps with how bright, its heating, its blinds, and what its sensors say.

// ── Dependencies ──────────────────────────
import { Button, Icon, IconButton, PropertyList, Slider, Switch } from "../../../src";
import { MinusIcon, PlusIcon } from "../../../src/icons";
import { DoorButton } from "./DoorButton";
import { degrees, isHeating, type Lamp, type Room } from "./data";

// ── Constants ─────────────────────────────
const COOLEST = 12;
const WARMEST = 25;
const STEP = 0.5;

// ── Types ─────────────────────────────────
interface RoomControlsProps {
  room: Room;
  onChange: (room: Room) => void;
}

// ── Private helpers ───────────────────────
function heatingText(room: Room): string {
  if (!room.heating) return "Off";
  if (isHeating(room))
    return room.window === "open" ? "Heating with the window open" : `Heating from ${degrees(room.temperature)}`;
  return room.temperature > room.target + STEP ? "Waiting to cool down" : "Warm enough";
}

const blindsText = (closed: number) => (closed === 0 ? "Open" : closed === 100 ? "Closed" : `${closed}% closed`);

// ── Public API ────────────────────────────
/** Everything one room can do. */
export function RoomControls({ room, onChange }: RoomControlsProps) {
  const { lamps, target, heating, blinds, door } = room;
  const lit = lamps.some(({ on }) => on);
  const setLamp = (id: string, next: Partial<Lamp>) =>
    onChange({ ...room, lamps: lamps.map((lamp) => (lamp.id === id ? { ...lamp, ...next } : lamp)) });
  const setTarget = (next: number) =>
    onChange({ ...room, target: Math.min(Math.max(next, COOLEST), WARMEST), heating: true });

  return (
    <section className="tpl-home-controls tpl-turn" aria-label={room.name}>
      <header>
        <h2>{room.name}</h2>
        <span>{degrees(room.temperature)} now</span>
      </header>

      <div className="tpl-home-group">
        <div className="tpl-home-line">
          <h3>Lights</h3>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onChange({ ...room, lamps: lamps.map((lamp) => ({ ...lamp, on: !lit })) })}
          >
            {lit ? "All off" : "All on"}
          </Button>
        </div>
        {lamps.map((lamp) => (
          <div key={lamp.id} className="tpl-home-lampline">
            <Switch label={lamp.name} checked={lamp.on} onCheckedChange={(on) => setLamp(lamp.id, { on })} />
            <span>{lamp.on ? `${lamp.level}%` : "Off"}</span>
            <Slider
              aria-label={`${lamp.name}, brightness`}
              value={lamp.level}
              min={5}
              max={100}
              step={5}
              disabled={!lamp.on}
              onValueChange={(level) => setLamp(lamp.id, { level })}
            />
          </div>
        ))}
      </div>

      <div className="tpl-home-group">
        <div className="tpl-home-line">
          <h3>Heating</h3>
          <Switch
            aria-label={`Heating in the ${room.name.toLowerCase()}`}
            checked={heating}
            onCheckedChange={(on) => onChange({ ...room, heating: on })}
          />
        </div>
        <div className="tpl-home-heat" data-off={heating ? undefined : true}>
          <IconButton
            size="lg"
            variant="secondary"
            icon={<Icon icon={MinusIcon} />}
            label="Half a degree cooler"
            disabled={target <= COOLEST}
            onClick={() => setTarget(target - STEP)}
          />
          <p aria-live="polite">
            <span>Set to</span>
            <strong>{degrees(target)}</strong>
            <span data-on={isHeating(room) || undefined}>{heatingText(room)}</span>
          </p>
          <IconButton
            size="lg"
            variant="secondary"
            icon={<Icon icon={PlusIcon} />}
            label="Half a degree warmer"
            disabled={target >= WARMEST}
            onClick={() => setTarget(target + STEP)}
          />
        </div>
      </div>

      {blinds === undefined ? null : (
        <div className="tpl-home-group">
          <div className="tpl-home-line">
            <h3>Blinds</h3>
            <span>{blindsText(blinds)}</span>
          </div>
          <Slider
            aria-label="Blinds, percent closed"
            value={blinds}
            step={10}
            onValueChange={(next) => onChange({ ...room, blinds: next })}
          />
        </div>
      )}

      {door ? (
        <div className="tpl-home-group">
          <div className="tpl-home-line">
            <h3>Front door</h3>
            <DoorButton door={door} onChange={(next) => onChange({ ...room, door: next })} />
          </div>
          <p>{door === "locked" ? "Locked" : "Closed, not locked"}</p>
        </div>
      ) : null}

      <div className="tpl-home-group">
        <h3 className="tpl-home-line">Sensors</h3>
        <PropertyList
          properties={[
            {
              label: "Window",
              value: room.window === "open" ? `Open since ${room.since}` : room.window ? "Closed" : "",
            },
            { label: "Humidity", value: `${room.humidity}%` },
            { label: "Last movement", value: room.motion },
          ]}
        />
      </div>
    </section>
  );
}
