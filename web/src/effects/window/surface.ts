// Playing a window effect on the GPU (ADR-0022): the window is pictured, hidden, and drawn by the effect's shaders on a
// canvas over the page, with room around it for what flies off. Canvases are kept with their compiled shaders, so only
// an effect's first play waits for them. Without WebGL2 or a picture, the window fades.

// ── Dependencies ──────────────────────────
import { shade } from "../color";
import { HEAD, MAIN, VERTEX } from "./glsl";
import { pictureOf, type WindowPicture } from "./picture/picture";
import { SPARK, type Sparks, sparksOn } from "./sparks";
import { frames, hold } from "./state";

// ── Constants ─────────────────────────────
/** The sharpest a canvas is drawn, in pixels per CSS pixel: past it nothing in motion looks better. */
const SHARPEST = 2;
/** How long an opened window's canvas takes to give way to the live window, in ms. */
const HANDOVER = 120;
const COLORS = {
  bg: "var(--iro-bg)",
  fg: "var(--iro-fg)",
  accent: "var(--iro-accent)",
  spark: "var(--iro-spark)",
  glow1: "var(--iro-glow-1)",
  glow2: "var(--iro-glow-2)",
  glow3: "var(--iro-glow-3)",
};

// ── Types ─────────────────────────────────
export type Uniforms = Record<string, number | readonly number[]>;

/** How far past the window the canvas reaches, in CSS pixels. The viewport's edge cuts it off anyway. */
export interface Room {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

interface Timing {
  room: Room;
  /** How long it plays, in ms. */
  duration: number;
  opening: boolean;
  /** Full motion, or smooth. */
  full: boolean;
  /** Colors of its own, by uniform: any CSS color. */
  colors?: Record<string, string>;
}

/** A shader with everything `HEAD` declares already set. */
export interface Shader {
  /** Makes it the one that draws, with these uniforms. */
  use: (uniforms?: Uniforms) => void;
}

/** What an effect draws with. */
export interface Kit {
  gl: WebGL2RenderingContext;
  picture: WindowPicture;
  /** Canvas pixels per CSS pixel. */
  ratio: number;
  /** One for each pair the effect asked for, in order. */
  shaders: Shader[];
  /** Covers the canvas with the shader in use. */
  cover: () => void;
  /** What draws sparks, or null when it can't. */
  sparks: () => Sparks | null;
}

export interface Playing extends Timing {
  /** The vertex and fragment shaders it needs. */
  shaders: (readonly [vertex: string, fragment: string])[];
  /** Runs once the window is pictured; what it returns draws the frame at `t`, 0–1, on a clear canvas. */
  start: (kit: Kit) => (t: number) => void;
}

export interface Shading extends Timing {
  /** The effect's GLSL: its own uniforms, and `vec4 effect(vec2 px)`. `HEAD` says what it can use. */
  glsl: string;
  /** Runs once, before the first frame, for what an effect takes from the picture itself. */
  ready?: (kit: Kit) => void;
  /** The effect's uniforms at `t`, 0–1. */
  draw: (t: number) => Uniforms;
  /** Sparks over it: the most there are, and how to fill the list with those at `t` (`SPARK` numbers each, in CSS
   *  pixels from the window's corner). Returns how many it filled in. */
  sparks?: { most: number; draw: (t: number, list: Float32Array) => number };
}

/** A canvas with its WebGL context and the shaders compiled in it. */
interface Surface {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  programs: Map<string, WebGLProgram>;
  /** Made for the first effect that has any. */
  sparks?: Sparks | null;
}

// ── State ─────────────────────────────────
/** Surfaces no effect is using: one is kept, for the next. */
const idle: Surface[] = [];

// ── Private helpers ───────────────────────
function take(): Surface | null {
  for (let kept = idle.pop(); kept; kept = idle.pop()) if (!kept.gl.isContextLost()) return kept;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.className = "iro-effect-canvas";
  const gl = canvas.getContext("webgl2", { antialias: false, premultipliedAlpha: true });
  if (!gl) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  return { canvas, gl, programs: new Map() };
}

function giveBack(surface: Surface) {
  surface.canvas.remove();
  surface.canvas.removeAttribute("style");
  if (idle.length) surface.gl.getExtension("WEBGL_lose_context")?.loseContext();
  else idle.push(surface);
}

/** The program for a pair of shaders, compiled in the background where the browser can. */
async function programFor(
  { gl, programs }: Surface,
  [vertex, fragment]: readonly [string, string],
): Promise<WebGLProgram | null> {
  const known = programs.get(vertex + fragment);
  if (known) return known;
  const program = gl.createProgram();
  const sources = [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const;
  const shaders = sources.map(([type, source]) => {
    const shader = gl.createShader(type) as WebGLShader;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    return shader;
  });
  gl.bindAttribLocation(program, 0, "position");
  gl.linkProgram(program);
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  while (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR))
    await new Promise((resolve) => setTimeout(resolve, 4));
  const works = gl.getProgramParameter(program, gl.LINK_STATUS);
  if (!works && import.meta.env?.DEV)
    console.error(shaders.map((shader) => gl.getShaderInfoLog(shader)).join("\n"), gl.getProgramInfoLog(program));
  for (const shader of shaders) gl.deleteShader(shader);
  if (!works) return null;
  programs.set(vertex + fragment, program);
  return program;
}

function upload(gl: WebGL2RenderingContext, picture: WindowPicture): WebGLTexture | null {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, picture.canvas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const finer = gl.getExtension("EXT_texture_filter_anisotropic");
  if (finer) gl.texParameterf(gl.TEXTURE_2D, finer.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  return texture;
}

/** Sets uniforms on the program in use; names it doesn't have are left out. */
function set(gl: WebGL2RenderingContext, program: WebGLProgram, uniforms: Uniforms) {
  for (const [name, value] of Object.entries(uniforms)) {
    const at = gl.getUniformLocation(program, name);
    if (!at) continue;
    if (typeof value === "number") gl.uniform1f(at, value);
    else if (value.length === 2) gl.uniform2fv(at, value);
    else if (value.length === 3) gl.uniform3fv(at, value);
    // Four, or a list of fours.
    else gl.uniform4fv(at, value);
  }
}

/** What `HEAD` declares: the look's colors and the effect's own, and what kind of look it is. */
function look(node: HTMLElement, { full, colors }: Timing, picture: WindowPicture) {
  const all = Object.entries({ ...COLORS, ...colors });
  const [r, g, b] = shade(node, COLORS.bg);
  const corner = parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0;
  return {
    corner: Math.min(corner, picture.width / 2, picture.height / 2),
    dark: 0.2126 * r + 0.7152 * g + 0.0722 * b < 128 ? 1 : 0,
    full: full ? 1 : 0,
    seed: Math.floor(Math.random() * 1000),
    ...Object.fromEntries(all.map(([name, css]) => [name, shade(node, css).map((channel) => channel / 255)])),
  };
}

// ── Public API ────────────────────────────
/** Plays an effect on `node` in place of the live window; resolves false if another effect took over. */
export async function played(node: HTMLElement, playing: Playing): Promise<boolean> {
  const { room, duration, opening } = playing;
  const fade = () => frames(node, duration, (t) => (node.style.opacity = String(opening ? t : 1 - t)));
  const still = hold(node);
  const surface = take();
  if (!surface) return fade();
  const { canvas, gl } = surface;
  const ratio = Math.min(devicePixelRatio || 1, SHARPEST);
  const [picture, ...programs] = await Promise.all([
    pictureOf(node, ratio),
    ...playing.shaders.map((pair) => programFor(surface, pair)),
  ]);
  if (!still() || !picture || programs.includes(null)) {
    giveBack(surface);
    return still() ? fade() : false;
  }

  // The canvas is on whole pixels, as the window's picture is, so a still window is drawn exactly.
  const box = node.getBoundingClientRect();
  const whole = (at: number, round: (n: number) => number) => round(at * ratio) / ratio;
  const left = whole(Math.max(0, box.left - room.left), Math.floor);
  const top = whole(Math.max(0, box.top - room.top), Math.floor);
  const width = Math.max(1, whole(Math.min(innerWidth, box.right + room.right) - left, Math.ceil));
  const height = Math.max(1, whole(Math.min(innerHeight, box.bottom + room.bottom) - top, Math.ceil));
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  Object.assign(canvas.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
  gl.viewport(0, 0, canvas.width, canvas.height);

  const texture = upload(gl, picture);
  const common = {
    ...look(node, playing, picture),
    size: [picture.width, picture.height],
    shotInset: [picture.left, picture.top],
    shotSize: [picture.canvas.width / ratio, picture.canvas.height / ratio],
    canvasFrom: [left - box.left, top - box.top],
    canvasSize: [width, height],
    ratio,
  };
  const shaders = programs.map((program) => {
    const use = (uniforms: Uniforms = {}) => {
      gl.useProgram(program);
      set(gl, program as WebGLProgram, uniforms);
    };
    use(common);
    return { use };
  });
  const corner = common.corner;
  const draw = playing.start({
    gl,
    picture,
    ratio,
    shaders,
    cover: () => gl.drawArrays(gl.TRIANGLES, 0, 3),
    sparks: () => {
      if (surface.sparks === undefined) surface.sparks = sparksOn(gl);
      surface.sparks?.place(common.canvasFrom, common.canvasSize, ratio);
      return surface.sparks;
    },
  });

  document.body.appendChild(canvas);
  const done = await frames(node, duration, (t) => {
    gl.clear(gl.COLOR_BUFFER_BIT);
    draw(t);
    node.style.opacity = "0";
  });
  gl.deleteTexture(texture);
  if (!done || !opening) {
    giveBack(surface);
    return done;
  }
  // The live window has moved on since its picture (a clock, a flowing backdrop): the picture melts into it.
  const right = left + width - box.right;
  const bottom = top + height - box.bottom;
  canvas.style.clipPath = `inset(${box.top - top}px ${right}px ${bottom}px ${box.left - left}px round ${corner}px)`;
  canvas.animate({ opacity: [1, 0] }, HANDOVER).finished.then(() => giveBack(surface));
  return true;
}

/** Plays an effect that is one fragment shader, with sparks over it if it has any. */
export function shaded(node: HTMLElement, shading: Shading): Promise<boolean> {
  return played(node, {
    ...shading,
    shaders: [[VERTEX, HEAD + shading.glsl + MAIN]],
    start: (kit) => {
      const list = new Float32Array((shading.sparks?.most ?? 0) * SPARK);
      const sparks = shading.sparks ? kit.sparks() : null;
      shading.ready?.(kit);
      return (t) => {
        kit.shaders[0].use(shading.draw(t));
        kit.cover();
        if (sparks && shading.sparks) sparks.draw(list, shading.sparks.draw(t, list));
      };
    },
  });
}
