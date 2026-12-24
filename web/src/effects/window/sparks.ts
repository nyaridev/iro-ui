// Sparks over a window effect: hundreds of small soft streaks (embers, splinters, dust falling into a hole) in one draw,
// on the effect's own canvas. Each is a line with round ends and a glow; a still one is a dot.

// ── Constants ─────────────────────────────
/** Numbers per spark: from x and y, to x and y, how thick, how far it glows, then a color and how solid it is. */
export const SPARK = 10;
const VERTEX = `#version 300 es
layout(location = 0) in vec2 corner;
layout(location = 1) in vec4 line;
layout(location = 2) in vec2 girth;
layout(location = 3) in vec4 tint;
uniform vec2 canvasFrom, canvasSize;
out vec2 at;
flat out vec4 ends;
flat out vec2 wide;
flat out vec4 color;
void main() {
  float room = girth.x * 0.5 + girth.y + 1.0;
  vec2 way = line.zw - line.xy;
  float far = length(way);
  way = far > 0.001 ? way / far : vec2(1.0, 0.0);
  vec2 middle = (line.xy + line.zw) * 0.5;
  at = middle + way * corner.x * (far * 0.5 + room) + vec2(-way.y, way.x) * corner.y * room;
  ends = line;
  wide = girth;
  color = tint;
  vec2 place = (at - canvasFrom) / canvasSize * 2.0 - 1.0;
  gl_Position = vec4(place.x, -place.y, 0.0, 1.0);
}`;
const FRAGMENT = `#version 300 es
precision highp float;
uniform float ratio;
in vec2 at;
flat in vec4 ends;
flat in vec2 wide;
flat in vec4 color;
out vec4 fragColor;
void main() {
  vec2 way = ends.zw - ends.xy;
  float along = clamp(dot(at - ends.xy, way) / max(dot(way, way), 0.0001), 0.0, 1.0);
  float far = length(at - ends.xy - way * along);
  // Thinner than a pixel, it fades instead of breaking up; its tail thins out behind it.
  float half_ = wide.x * 0.5 * mix(0.35, 1.0, along);
  float body = clamp((half_ - far) * ratio + 0.5, 0.0, 1.0) * min(half_ * 2.0 * ratio, 1.0);
  float glow = wide.y > 0.0 ? 0.35 * exp(-4.0 * far * far / (wide.y * wide.y)) : 0.0;
  float a = color.a * max(body, glow) * mix(0.25, 1.0, along);
  fragColor = vec4(color.rgb * a, a);
}`;

// ── Types ─────────────────────────────────
export interface Sparks {
  /** Draws the first `count` sparks of `list` over what's on the canvas. */
  draw: (list: Float32Array, count: number) => void;
  /** Sets the canvas's place and size, in CSS pixels, and its pixels per CSS pixel. */
  place: (from: readonly number[], size: readonly number[], ratio: number) => void;
}

// ── Public API ────────────────────────────
/** What draws sparks on `gl`; it leaves the context as it found it. Null when the shader fails. */
export function sparksOn(gl: WebGL2RenderingContext): Sparks | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type) as WebGLShader;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  const array = gl.createVertexArray();
  gl.bindVertexArray(array);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  for (const [at, length, offset] of [
    [1, 4, 0],
    [2, 2, 4],
    [3, 4, 6],
  ]) {
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, length, gl.FLOAT, false, SPARK * 4, offset * 4);
    gl.vertexAttribDivisor(at, 1);
  }
  gl.bindVertexArray(null);

  const within = (run: () => void) => {
    const before = gl.getParameter(gl.CURRENT_PROGRAM);
    // biome-ignore lint/correctness/useHookAtTopLevel: WebGL's useProgram, not a React hook.
    gl.useProgram(program);
    run();
    // biome-ignore lint/correctness/useHookAtTopLevel: as above.
    gl.useProgram(before);
  };
  return {
    place: (from, size, ratio) =>
      within(() => {
        gl.uniform2f(gl.getUniformLocation(program, "canvasFrom"), from[0], from[1]);
        gl.uniform2f(gl.getUniformLocation(program, "canvasSize"), size[0], size[1]);
        gl.uniform1f(gl.getUniformLocation(program, "ratio"), ratio);
      }),
    draw: (list, count) => {
      if (!count) return;
      within(() => {
        gl.bindVertexArray(array);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, list.subarray(0, count * SPARK), gl.DYNAMIC_DRAW);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(null);
      });
    },
  };
}
