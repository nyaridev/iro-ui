// Template: Porchlight, a house run from a tablet on the wall or a phone. The floor plan at night, its rooms lit by the
// lamps that are on; the picked room's lights, heating, blinds and sensors; scenes for the whole house; what needs
// looking at; and the day's warmth and energy. Every control changes the plan.

// ── Dependencies ──────────────────────────
import { useMemo, useState } from "react";
import { BarChart, Button, Icon, LineChart, Notice, Toaster, toast } from "../../../src";
import { DoorButton } from "./DoorButton";
import {
  dayOf,
  degrees,
  ENERGY,
  HOURS,
  isHeating,
  lampsOn,
  OUTSIDE,
  ROOMS,
  type Room,
  type RoomId,
  SCENES,
  type Scene,
  setScene,
  wattsNow,
  YESTERDAY,
} from "./data";
import { FloorPlan } from "./FloorPlan";
import { RoomControls } from "./RoomControls";

// ── Constants ─────────────────────────────
const USED = Math.round(ENERGY.reduce((sum, hour) => sum + hour, 0) * 10) / 10;
const LESS = Math.round((YESTERDAY - USED) * 10) / 10;

// ── Private helpers ───────────────────────
/** Porchlight's mark: a lantern with its flame. */
function PorchMark() {
  return (
    <svg viewBox="0 0 20 20" width={22} height={22} aria-hidden="true">
      <path fill="currentColor" d="M10 1l6.5 4.5v1.5h-13V5.5zM6 17.5h8V19H6z" />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M4.5 8h11L14 16.5H6zM10 9.5c1.3 1.5 1.8 2.2 1.8 3.2a1.8 1.8 0 0 1-3.6 0c0-1 .5-1.7 1.8-3.2z"
      />
    </svg>
  );
}

// ── Public API ────────────────────────────
/** The home control screen. */
export default function HomeControl() {
  const [rooms, setRooms] = useState(ROOMS);
  const [picked, setPicked] = useState<RoomId>("living");
  const [scene, setSceneId] = useState<Scene["id"] | null>(null);

  const room = rooms.find(({ id }) => id === picked) ?? rooms[0];
  const hall = rooms.find(({ door }) => door);
  const on = lampsOn(rooms);
  const watts = wattsNow(rooms);
  const warming = rooms.filter(isHeating).length;
  const wasteful = rooms.filter((each) => each.window === "open" && isHeating(each));
  const forgotten = scene === "leaving" ? rooms.filter((each) => each.window === "open" && !isHeating(each)) : [];

  // A change by hand means the house is no longer as the scene set it.
  const change = (next: Room) => {
    setRooms(rooms.map((each) => (each.id === next.id ? next : each)));
    setSceneId(null);
  };
  const start = ({ id, name, says }: Scene) => {
    const before = { rooms, scene };
    setRooms(setScene(rooms, id));
    setSceneId(id);
    toast({
      title: name,
      description: says,
      action: {
        label: "Undo",
        onClick: () => {
          setRooms(before.rooms);
          setSceneId(before.scene);
        },
      },
    });
  };

  const warmth = useMemo(
    () => [
      { name: room.name, values: dayOf(room), color: "var(--iro-chart-2)" },
      { name: "Outside", values: OUTSIDE, color: "var(--iro-fg-4)" },
    ],
    [room],
  );

  return (
    <div className="tpl-home">
      <header className="tpl-home-top">
        <span className="tpl-home-brand">
          <PorchMark />
          Porchlight
        </span>
        <h1>12 Alder Street</h1>
        <p>
          Thursday, November 12, <time>18:40</time>, {degrees(OUTSIDE[OUTSIDE.length - 1])} outside
        </p>
      </header>

      <div className="tpl-home-main">
        <div className="tpl-home-house">
          {wasteful.map((each) => (
            <Notice
              key={each.id}
              tone="warning"
              title={`The ${each.name.toLowerCase()} window is open while the heating runs`}
              actions={
                <>
                  <Button size="sm" onClick={() => change({ ...each, heating: false })}>
                    Turn the heating off
                  </Button>
                  {picked === each.id ? null : (
                    <Button size="sm" variant="ghost" onClick={() => setPicked(each.id)}>
                      Show the room
                    </Button>
                  )}
                </>
              }
            >
              Open since {each.since}, and {degrees(each.target - each.temperature)} below what you asked for.
            </Notice>
          ))}
          {forgotten.map((each) => (
            <Notice key={each.id} tone="warning" title={`The ${each.name.toLowerCase()} window is still open`}>
              Close it before you go: it can't be closed from here.
            </Notice>
          ))}
          <section className="tpl-home-scenes" aria-label="Scenes">
            {SCENES.map((each) => (
              <Button
                key={each.id}
                size="lg"
                icon={<Icon icon={each.icon} />}
                pressed={scene === each.id}
                onClick={() => start(each)}
              >
                {each.name}
              </Button>
            ))}
          </section>
          <FloorPlan rooms={rooms} picked={picked} onPick={setPicked} />
          <div className="tpl-home-now">
            <p>
              {on === 0 ? "Every light is off" : `${on} ${on === 1 ? "light" : "lights"} on`},{" "}
              {warming === 0 ? "no room heating" : `${warming} ${warming === 1 ? "room" : "rooms"} heating`}
            </p>
            {hall?.door ? (
              <p>
                Front door {hall.door}
                <DoorButton door={hall.door} onChange={(door) => change({ ...hall, door })} />
              </p>
            ) : null}
          </div>
        </div>

        <RoomControls key={room.id} room={room} onChange={change} />

        <section className="tpl-home-warmth" aria-label="Temperature today">
          <h2>Temperature today</h2>
          <LineChart
            label={`Degrees today, ${room.name.toLowerCase()} and outside`}
            labels={HOURS}
            height={190}
            smooth
            format={degrees}
            axis={{ min: 0, max: 25, step: 5, format: (value) => `${value}°` }}
            series={warmth}
          />
        </section>

        <section className="tpl-home-energy" aria-label="Energy today">
          <h2>Energy today</h2>
          <p>
            <strong>{USED} kWh</strong>
            {LESS} less than yesterday by this time
          </p>
          <BarChart
            label="Kilowatt-hours used in each hour today"
            labels={HOURS.slice(0, ENERGY.length)}
            height={116}
            format={(value) => `${value} kWh`}
            axis={{ count: 2 }}
            series={[
              { name: "Used", values: ENERGY, color: "color-mix(in oklab, var(--iro-fg-3) 60%, var(--iro-track))" },
            ]}
          />
          <p>Using {(watts / 1000).toFixed(2)} kW now</p>
        </section>
      </div>
      <Toaster />
    </div>
  );
}
