// Shatter: the window breaks like a pane of glass struck at a point (its center, or `from`). Cracks race out from a
// crushed, frosted spot; the pane holds for a beat, each shard a hair out of place and catching the light its own way;
// then they fall under gravity, tumbling, thick at their edges, the picture bending in their bevels, with splinters
// among them. Opening plays it backwards. Smooth motion lets the shards drop a little and fade, without tumbling.

// ── Dependencies ──────────────────────────
import { type ShatterOptions, spotOf } from "../options";
import { HEAD, MAIN, VERTEX } from "./glsl";
import { SPARK } from "./sparks";
import { transition } from "./state";
import { type Kit, played } from "./surface";

// ── Constants ─────────────────────────────
/** The most spokes a break has, and how many bands of shards lie along one, out from the blow. */
const SPOKES = 14;
const BANDS = 5;
/** Numbers per drawn shard: its box, where it hangs and has gone to, its turn, then depth, how solid, which, layer. */
const PIECE = 16;
/** How thick the glass is, in CSS pixels. */
const THICK = 3;

/** Which shard each place is on, and how far it is from that shard's edge: drawn once. shardAt below is its twin. */
const CHART = `
uniform vec2 blow;
uniform float count;
/** Each spoke's angle, how it bends, and where the wedge after it is split farther out (its angle, or none at 9). */
uniform vec4 spokes[${SPOKES}];
/** How far out each wedge's cross cracks are; the split starts at the last. Then the way they lean. */
uniform vec4 crosses[${SPOKES}];

float angleOf(int i, float r) { return spokes[i].x + spokes[i].y * r; }
/** From b to a, the short way round. */
float turnTo(float a, float b) { return mod(a - b + PI, 2.0 * PI) - PI; }

vec4 effect(vec2 px) {
  // Cracks run nearly straight, with a slow wander and small kinks.
  px += 3.4 * vec2(noise(px / 70.0 + seed), noise(px / 70.0 - seed)) + 1.1 * vec2(noise(px / 13.0), noise(px / 13.0 + 40.0));
  vec2 p = px - blow;
  float r = max(length(p), 0.01);
  float angle = atan(p.y, p.x);
  int n = int(count);
  int own = 0;
  float least = 99.0;
  for (int i = 0; i < n; i++) {
    float past = mod(angle - angleOf(i, r), 2.0 * PI);
    if (past < least) { least = past; own = i; }
  }
  int next = (own + 1) % n;
  // To the crack on either side: straight across to it, or to the blow when it runs the other way.
  float edge = r * min(sin(min(least, 1.57)), sin(min(mod(angleOf(next, r) - angle, 2.0 * PI), 1.57)));
  vec4 cross_ = crosses[own];
  float middle = angleOf(own, 0.0) + 0.5 * mod(angleOf(next, 0.0) - angleOf(own, 0.0), 2.0 * PI) + cross_.w;
  float out_ = dot(p, vec2(cos(middle), sin(middle)));
  int band = 0;
  for (int i = 0; i < 3; i++) {
    if (cross_[i] <= 0.0) continue;
    edge = min(edge, abs(out_ - cross_[i]));
    if (out_ > cross_[i]) band = i + 1;
  }
  if (spokes[own].z < 8.0 && out_ > cross_.z) {
    float past = turnTo(angle, spokes[own].z);
    edge = min(edge, r * abs(sin(clamp(past, -1.57, 1.57))));
    if (past > 0.0) band = 4;
  }
  return vec4(float(own * ${BANDS} + band) / 255.0, min(edge / 16.0, 1.0), 0.0, 1.0);
}`;

/** The window's shadow, which goes as the pane does. */
const SHADOW = `
uniform float left;
vec4 effect(vec2 px) {
  vec2 out_ = max(-px, px - size);
  return max(out_.x, out_.y) > 0.0 ? picture(px) * left : vec4(0.0);
}`;

const PIECE_VERTEX = `#version 300 es
layout(location = 0) in vec2 corner;
layout(location = 1) in vec4 box;
layout(location = 2) in vec4 hang;
layout(location = 3) in vec4 turn;
layout(location = 4) in vec4 rest;
uniform vec2 size, canvasFrom, canvasSize;
uniform float distance_;
out vec2 at;
flat out vec4 way;
flat out vec4 about;

vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }

void main() {
  at = mix(box.xy, box.zw, corner * 0.5 + 0.5);
  way = turn;
  about = rest;
  vec3 place = turned(turn, vec3(at - hang.xy, -rest.w)) + vec3(hang.xy + hang.zw, rest.x);
  // Seen from in front of the window's middle.
  float w = 1.0 - place.z / distance_;
  vec2 seen = (size * 0.5 + (place.xy - size * 0.5) / w - canvasFrom) / canvasSize * 2.0 - 1.0;
  gl_Position = vec4(vec2(seen.x, -seen.y) * w, 0.0, w);
}`;

const PIECE_FRAGMENT = `${HEAD}
uniform sampler2D chart;
uniform vec2 blow;
uniform float grown, broken, crushed;
in vec2 at;
flat in vec4 way;
flat in vec4 about;

/** Toward the light: up, to the left, and in front. */
const vec3 LIGHT = vec3(-0.45, -0.62, 0.64);

vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec2 on(vec2 px) { return vec2(px.x, size.y - px.y) / size; }
float edge(vec2 px) { return texture(chart, on(px)).g * 16.0; }

void main() {
  vec2 px = at;
  float grain = max(length(dFdx(px)), length(dFdy(px)));
  if (min(px.x, px.y) < 0.0 || px.x > size.x || px.y > size.y) discard;
  ivec2 cell = ivec2(on(px) * vec2(textureSize(chart, 0)));
  if (int(texelFetch(chart, cell, 0).r * 255.0 + 0.5) != int(about.z + 0.5)) discard;

  float far = edge(px);
  vec2 slope = vec2(edge(px + vec2(1.0, 0.0)) - edge(px - vec2(1.0, 0.0)), edge(px + vec2(0.0, 1.0)) - edge(px - vec2(0.0, 1.0)));
  // Away from the shard's edge, into it.
  vec2 inward = slope / max(length(slope), 0.02);
  float r = length(px - blow);
  float cracked = smoothstep(grown, grown - 14.0, r);

  // The bevel: near its edge the glass curves away, and bends the picture under it.
  float bevel = exp(-far / 1.3) * mix(cracked * 0.3, 1.0, broken);
  vec4 color = picture(px + inward * bevel * 3.5);
  vec3 normal = normalize(turned(way, vec3(-inward * bevel * 0.6, 1.0)));
  bool back = normal.z < 0.0;
  if (back) normal = -normal;
  float solid = color.a;

  // Lit by how it's turned to the light, against how the still pane is.
  float facing = dot(normal, LIGHT) / LIGHT.z;
  color.rgb *= mix(1.0, clamp(0.68 + 0.32 * facing, 0.64, 1.1), max(broken, cracked * 0.5));
  if (back) color.rgb = color.rgb * 0.72 + vec3(0.04, 0.07, 0.07) * solid;

  // A window with a cross in it, somewhere up to the left, mirrored in the glass.
  vec3 mirror = reflect(vec3(0.0, 0.0, -1.0), normal);
  vec2 pane = (mirror.xy - vec2(-0.5, -0.58)) / 0.3;
  vec2 bars = smoothstep(0.03, 0.09, abs(pane));
  float box = smoothstep(1.0, 0.82, max(abs(pane.x), abs(pane.y))) * bars.x * bars.y;
  float grazing = pow(1.0 - abs(normal.z), 4.0);
  float shine = 0.5 * box + grazing * (0.35 - 0.3 * mirror.y);
  color.rgb += vec3(0.93, 0.97, 1.0) * shine * solid * max(broken, cracked * 0.35);

  // Its broken edge: bright toward the light, dark away from it.
  float toward = dot(-inward, normalize(LIGHT.xy));
  float width = mix(0.3, 0.85, exp(-r / 110.0));
  float line = smoothstep(width + 0.7, width - 0.2, far) * cracked;
  float glint = (0.62 + 0.38 * toward) * (0.8 + 0.3 * noise(px / 23.0)) * mix(0.85, 1.0, broken);
  color.rgb = mix(color.rgb, vec3(solid), sat(line * glint));
  // On a light window it's the dark side of a crack that shows.
  color.rgb *= 1.0 - mix(0.5, 0.3, dark) * smoothstep(width + 1.5, width + 0.4, far) * cracked * sat(0.35 - toward);

  // Crushed to a frosted white where it was struck.
  float crumbs = smoothstep(0.13, 0.03, abs(noise(px / 5.5 + seed))) * smoothstep(crushed * 1.5, crushed * 0.5, r) * cracked;
  color.rgb = mix(color.rgb * (1.0 - 0.45 * crumbs * (1.0 - dark)), vec3(solid), crumbs * mix(0.15, 0.55, dark));
  float frost = smoothstep(crushed, crushed * 0.15, r + 3.0 * noise(px / 4.0)) * cracked;
  color.rgb = mix(color.rgb, vec3(solid), frost * (0.42 + 0.4 * noise(px / 1.6)));

  // The glass's own side, seen past its face as it turns.
  bool side = (about.w > 0.0) != back;
  if (side) color.rgb = mix(color.rgb * 0.5, vec3(0.62, 0.8, 0.8) * solid, 0.4 + 0.35 * sat(toward));

  // Clear enough, once it tips, to see a little of what it falls past.
  color *= 1.0 - 0.16 * broken * smoothstep(0.02, 0.3, 1.0 - abs(normal.z));
  float there = mix(1.0, sat((far - 0.3) / max(grain, 0.001)), broken) * about.y;
  color = clamp(color, 0.0, 1.0) * there;
  fragColor = vec4(min(color.rgb, color.a), color.a);
}`;

// ── Types ─────────────────────────────────
type Point = readonly [number, number];

/** How the glass breaks, in pixels and radians from the blow. */
interface Break {
  spokes: { angle: number; bend: number; split: number }[];
  /** For each wedge between two spokes: how far out its three cross cracks are (0 for none), and how they lean. */
  crosses: [number, number, number, number][];
}

interface Shard {
  /** Left, top, right and bottom. */
  box: number[];
  hang: Point;
  /** Seconds after the pane gives way before it moves: the shards nearest the blow first. */
  delay: number;
  /** Pixels a second, across, down and toward you. */
  speed: [number, number, number];
  /** The way it tumbles, and how fast, in radians a second. */
  axis: [number, number, number];
  spin: number;
  /** How far out of place it sits once it's cracked, in pixels and radians. */
  loose: number;
}

interface Splinter {
  at: Point;
  speed: Point;
  /** Seconds into the effect it flies off. */
  when: number;
  life: number;
  size: number;
}

// ── Private helpers ───────────────────────
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const between = (a: number, b: number) => a + Math.random() * (b - a);

/** A break that reaches `reach` out: spokes from the blow, the wedges between them crossed by cracks that seldom line up,
 *  the wide ones split farther out. */
function breakUp(reach: number): Break {
  const count = 10 + Math.floor(Math.random() * 4);
  const start = Math.random() * Math.PI * 2;
  const step = (Math.PI * 2) / count;
  const angles = Array.from({ length: count }, (_, i) => start + (i + between(-0.32, 0.32)) * step);
  const spokes = angles.map((angle, i) => {
    const wide = (i + 1 < count ? angles[i + 1] : angles[0] + Math.PI * 2) - angle;
    const split = wide > step * 0.85 && Math.random() < 0.75 ? angle + wide * between(0.38, 0.62) : 9;
    // The shader's angles run from -π to π.
    return {
      angle,
      bend: between(-0.16, 0.16) / reach,
      split: split === 9 ? 9 : Math.atan2(Math.sin(split), Math.cos(split)),
    };
  });
  const crosses = angles.map((): [number, number, number, number] => [
    Math.random() < 0.85 ? reach * between(0.1, 0.19) : 0,
    Math.random() < 0.6 ? reach * between(0.28, 0.42) : 0,
    reach * between(0.52, 0.72),
    between(-0.24, 0.24),
  ]);
  return { spokes, crosses };
}

/** The shard at `x`, `y` from the blow, as the shader's chart has it but for the cracks' wander. */
function shardAt({ spokes, crosses }: Break, x: number, y: number): number {
  const full = Math.PI * 2;
  const round = (angle: number) => ((angle % full) + full) % full;
  const [r, angle] = [Math.hypot(x, y), Math.atan2(y, x)];
  let own = 0;
  let least = 99;
  spokes.forEach((spoke, i) => {
    const past = round(angle - spoke.angle - spoke.bend * r);
    if (past < least) [least, own] = [past, i];
  });
  const next = spokes[(own + 1) % spokes.length];
  const cross = crosses[own];
  const middle = spokes[own].angle + 0.5 * round(next.angle - spokes[own].angle) + cross[3];
  const out = x * Math.cos(middle) + y * Math.sin(middle);
  let band = 0;
  for (let i = 0; i < 3; i++) if (cross[i] > 0 && out > cross[i]) band = i + 1;
  const { split } = spokes[own];
  if (split < 8 && out > cross[2] && round(angle - split + Math.PI) > Math.PI) band = 4;
  return own * BANDS + band;
}

/** Each shard's box in the window, by its number, from a coarse look at which shard is where. */
function boxesOf(glass: Break, [px, py]: Point, width: number, height: number): Map<number, number[]> {
  const boxes = new Map<number, number[]>();
  const step = Math.max(2.5, Math.max(width, height) / 130);
  for (let y = 0; y <= height + step; y += step)
    for (let x = 0; x <= width + step; x += step) {
      const id = shardAt(glass, x - px, y - py);
      const box = boxes.get(id);
      if (!box) boxes.set(id, [x, y, x, y]);
      else {
        box[0] = Math.min(box[0], x);
        box[1] = Math.min(box[1], y);
        box[2] = Math.max(box[2], x);
        box[3] = Math.max(box[3], y);
      }
    }
  // What the cracks' wander and the coarse steps may leave out.
  const more = step + 6;
  for (const box of boxes.values()) {
    box[0] = Math.max(0, box[0] - more);
    box[1] = Math.max(0, box[1] - more);
    box[2] = Math.min(width, box[2] + more);
    box[3] = Math.min(height, box[3] + more);
  }
  return boxes;
}

/** How a shard with this box falls when the pane is struck at `blow`. */
function shardOf(box: number[], [x, y]: Point, reach: number, full: boolean): Shard {
  const hang: Point = [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2];
  const [dx, dy] = [hang[0] - x, hang[1] - y];
  const far = Math.hypot(dx, dy) || 1;
  const near = 1 - Math.min(1, far / reach);
  const push = full ? between(25, 70) + 190 * near ** 2 : 8;
  // Pushed in at the blow, a shard tips over the edge that's farthest from it, with some chance in it.
  const axis = [-dy / far + between(-0.7, 0.7), dx / far + between(-0.7, 0.7), between(-0.6, 0.6)];
  const length = Math.hypot(...axis) || 1;
  return {
    box,
    hang,
    delay: (full ? 0.13 : 0.05) * (1 - near) + between(0, 0.05),
    speed: [
      (dx / far) * push,
      (dy / far) * push * 0.6 + (full ? between(-60, 10) : 0),
      full ? between(40, 130) + 260 * near : 0,
    ],
    axis: [axis[0] / length, axis[1] / length, axis[2] / length],
    spin: full ? between(2.2, 6.4) : 0,
    loose: between(-1, 1),
  };
}

/** Splinters: some as the pane is struck, more as it gives way, from around the blow and along the cracks. */
function splintersOf([x, y]: Point, reach: number, hold: number): Splinter[] {
  return Array.from({ length: 170 }, (_, i) => {
    const first = i < 60;
    const angle = Math.random() * Math.PI * 2;
    const r = first ? Math.random() * 10 : reach * Math.random() ** 1.6 * 0.8;
    const speed = first ? between(60, 420) : between(20, 160);
    return {
      at: [x + Math.cos(angle) * r, y + Math.sin(angle) * r],
      speed: [Math.cos(angle) * speed, Math.sin(angle) * speed - (first ? 60 : 20)],
      when: first ? 0 : hold + (r / reach) * 0.12,
      life: between(0.25, 0.65),
      size: between(0.6, 1.9),
    };
  });
}

/** The shader that draws shards, set up on `kit`: it takes a list of them, farthest first. */
function pieces({ gl, picture, ratio, shaders, cover }: Kit, { spokes, crosses }: Break, blow: Point) {
  const { width, height } = picture;
  // The chart, on a texture of its own.
  const chart = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, chart);
  const [across, down] = [Math.max(1, Math.round(width * ratio)), Math.max(1, Math.round(height * ratio))];
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, across, down);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.activeTexture(gl.TEXTURE0);
  const frame = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, chart, 0);
  const view = gl.getParameter(gl.VIEWPORT) as Int32Array;
  gl.viewport(0, 0, across, down);
  shaders[0].use({ canvasFrom: [0, 0], canvasSize: [width, height], blow, count: spokes.length });
  const program = gl.getParameter(gl.CURRENT_PROGRAM) as WebGLProgram;
  const four = (name: string, list: number[]) => gl.uniform4fv(gl.getUniformLocation(program, name), list);
  four(
    "spokes",
    spokes.flatMap(({ angle, bend, split }) => [angle, bend, split, 0]),
  );
  four("crosses", crosses.flat());
  cover();
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(frame);
  gl.viewport(view[0], view[1], view[2], view[3]);

  const array = gl.createVertexArray();
  gl.bindVertexArray(array);
  const corners = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, corners);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  for (let i = 0; i < 4; i++) {
    gl.enableVertexAttribArray(i + 1);
    gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, PIECE * 4, i * 16);
    gl.vertexAttribDivisor(i + 1, 1);
  }
  gl.bindVertexArray(null);
  shaders[2].use();
  gl.uniform1i(gl.getUniformLocation(gl.getParameter(gl.CURRENT_PROGRAM), "chart"), 1);

  return {
    draw: (list: Float32Array, uniforms: Record<string, number | number[]>) => {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, chart);
      gl.activeTexture(gl.TEXTURE0);
      shaders[2].use(uniforms);
      gl.bindVertexArray(array);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, list, gl.DYNAMIC_DRAW);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, list.length / PIECE);
      gl.disable(gl.BLEND);
      gl.bindVertexArray(null);
    },
    stop: () => {
      gl.deleteTexture(chart);
      gl.deleteVertexArray(array);
      gl.deleteBuffer(corners);
      gl.deleteBuffer(buffer);
    },
  };
}

/** Plays the shatter on `node`; `opening` puts it back together. */
async function play(node: HTMLElement, full: boolean, speed: number, opening: boolean, options: ShatterOptions) {
  const { offsetWidth: width, offsetHeight: height } = node;
  const box = node.getBoundingClientRect();
  const spot = spotOf(options.from, box);
  const blow: Point = [clamp((spot.x - box.left) / box.width) * width, clamp((spot.y - box.top) / box.height) * height];
  const reach = Math.max(
    Math.hypot(blow[0], blow[1]),
    Math.hypot(width - blow[0], blow[1]),
    Math.hypot(blow[0], height - blow[1]),
    Math.hypot(width - blow[0], height - blow[1]),
  );
  const glass = breakUp(reach);
  const shards = [...boxesOf(glass, blow, width, height)].map(
    ([id, found]) => [id, shardOf(found, blow, reach, full)] as const,
  );

  // In the effect's own seconds: the cracks race out, the pane holds, then it falls.
  const crack = full ? 0.09 : 0.06;
  const hold = opening ? (full ? 0.2 : 0.1) : full ? 0.3 : 0.18;
  const fall = full ? 0.8 : 0.42;
  const gravity = full ? 2300 : 1100;
  const splinters = full ? splintersOf(blow, reach, hold) : [];
  let stop = () => {};

  const done = await played(node, {
    shaders: [
      [VERTEX, HEAD + CHART + MAIN],
      [VERTEX, HEAD + SHADOW + MAIN],
      [PIECE_VERTEX, PIECE_FRAGMENT],
    ],
    room: { top: 140, right: 220, bottom: full ? 760 : 120, left: 220 },
    duration: ((hold + fall) * 1000) / speed,
    opening,
    full,
    start: (kit) => {
      const drawing = pieces(kit, glass, blow);
      const sparks = splinters.length ? kit.sparks() : null;
      stop = drawing.stop;
      const list = new Float32Array(splinters.length * SPARK);
      return (progress) => {
        const seconds = (opening ? 1 - progress : progress) * (hold + fall);
        const loosened = smooth(0, crack * 1.6, seconds);
        const placed = shards.flatMap(([id, shard]) => {
          const s = Math.max(0, seconds - hold - shard.delay);
          const angle = shard.spin * s + shard.loose * 0.012 * loosened;
          const [sin, cos] = [Math.sin(angle / 2), Math.cos(angle / 2)];
          const [ax, ay, az] = shard.axis;
          const shown = 1 - smooth(full ? 0.42 : 0.12, full ? 0.74 : 0.38, s);
          if (shown <= 0) return [];
          const [vx, vy, vz] = shard.speed;
          const piece = (layer: number) => [
            ...shard.box,
            ...shard.hang,
            vx * s + shard.loose * 0.35 * loosened,
            vy * s + 0.5 * gravity * s * s,
            ax * sin,
            ay * sin,
            az * sin,
            cos,
            vz * s,
            shown,
            id,
            layer,
          ];
          // Whichever side faces away is drawn first. The side is there only once it can be seen.
          const away = 1 - 2 * (ax * sin * ax * sin + ay * sin * ay * sin) < 0;
          const sides = s > 0 && full ? [piece(THICK), piece(0)] : [piece(0)];
          return [{ z: vz * s, numbers: (away ? sides.reverse() : sides).flat() }];
        });
        placed.sort((a, b) => a.z - b.z);

        kit.shaders[1].use({ left: 1 - smooth(hold, hold + 0.1, seconds) });
        kit.cover();
        drawing.draw(new Float32Array(placed.flatMap(({ numbers }) => numbers)), {
          distance_: Math.max(width, height) * 2.2,
          blow: [...blow],
          grown: reach * 1.25 * (1 - (1 - clamp(seconds / crack)) ** 3),
          broken: smooth(hold - 0.02, hold + 0.05, seconds),
          crushed: Math.min(reach * 0.1, 22),
        });
        if (!sparks) return;
        let drawn = 0;
        for (const { at, speed: way, when, life, size } of splinters) {
          const s = seconds - when;
          if (s <= 0 || s > life) continue;
          const place = (s: number) => [at[0] + way[0] * s, at[1] + way[1] * s + 0.35 * gravity * s * s];
          const [x, y] = place(s);
          const [bx, by] = place(Math.max(0, s - 0.012));
          const glint = 0.55 + 0.45 * Math.sin(s * 60 + size * 40);
          list.set([bx, by, x, y, size, 0, 0.8, 0.88, 0.92, (1 - s / life) * glint], drawn++ * SPARK);
        }
        sparks.draw(list, drawn);
      };
    },
  });
  stop();
  return done;
}

// ── Public API ────────────────────────────
/** Shatters `node` like glass struck at `options.from` (its center by default); it stays hidden (`opacity: 0`)
 *  until an open effect. */
export function closeShatter(node: HTMLElement, options: ShatterOptions = {}): Promise<void> {
  return transition(node, "close", options, (full, speed) => play(node, full, speed, false, options));
}

/** Brings a hidden `node` back: its shards rise and fit together, and the cracks close into the point. Shown
 *  elements are left as they are. */
export function openShatter(node: HTMLElement, options: ShatterOptions = {}): Promise<void> {
  return transition(node, "open", options, (full, speed) => play(node, full, speed, true, options));
}
