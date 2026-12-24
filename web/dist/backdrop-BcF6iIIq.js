// src/effects/noise.ts
var e = "\n/** Two even random numbers for a whole-number place. */\nvec2 random(ivec2 cell) {\n  uvec2 v = uvec2(cell) * 1664525u + 1013904223u;\n  v.x += v.y * 1664525u;\n  v.y += v.x * 1664525u;\n  v ^= v >> 16u;\n  v.x += v.y * 1664525u;\n  v.y += v.x * 1664525u;\n  v ^= v >> 16u;\n  return vec2(v >> 8u) / 16777216.0;\n}\n\n/** Smooth gradient noise, about -1 to 1. */\nfloat noise(vec2 p) {\n  ivec2 i = ivec2(floor(p));\n  vec2 f = fract(p);\n  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);\n  float a = dot(random(i) * 2.0 - 1.0, f);\n  float b = dot(random(i + ivec2(1, 0)) * 2.0 - 1.0, f - vec2(1.0, 0.0));\n  float c = dot(random(i + ivec2(0, 1)) * 2.0 - 1.0, f - vec2(0.0, 1.0));\n  float d = dot(random(i + ivec2(1, 1)) * 2.0 - 1.0, f - vec2(1.0, 1.0));\n  return 1.4 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);\n}\n\n/** Noise with finer noise on it, each octave turned so no direction shows. About -1 to 1. */\nfloat fbm(vec2 p, int octaves) {\n  float sum = 0.0;\n  float share = 0.5;\n  for (int i = 0; i < octaves; i++) {\n    sum += share * noise(p);\n    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.3;\n    share *= 0.5;\n  }\n  return sum;\n}", t = [
	"var(--iro-glow-1)",
	"var(--iro-glow-2)",
	"var(--iro-glow-3)"
], n = {
	colors: t,
	settings: {
		height: [
			1,
			.3,
			2.5
		],
		rays: [
			1,
			0,
			1
		],
		curtains: [
			3,
			1,
			3
		]
	},
	glsl: "\nvec4 aurora(vec2 px, vec2 size) {\n  vec2 uv = px / size;\n  // Wider windows show more of the sky instead of stretching it.\n  float wide = 1.0 + size.x / 900.0;\n  float now = aurora_time;\n  vec3 light = vec3(0.0);\n  float amount = 0.0;\n  for (int i = 0; i < 3; i++) {\n    float layer = float(i);\n    if (layer >= aurora_curtains) break;\n    float t = now * (0.045 - layer * 0.01);\n    // Rays stand up along the field's lines, which meet far overhead.\n    float x = (uv.x - 0.5) * (1.0 + (0.45 - uv.y) * 0.22) * wide * (1.0 + layer * 0.35) + layer * 3.7;\n    float edge = (0.4 + layer * 0.05) * aurora_height + 0.2 * fbm(vec2(x * 0.8 + t, layer * 7.3), 3)\n      + 0.045 * sin(x * 1.7 + now * 0.1 + layer * 2.0);\n    // The band's folds: along it, x runs back on itself where this passes a turn.\n    float turn = x * 3.4 + 3.4 * fbm(vec2(x * 0.7 - t * 1.6, layer * 3.1 + 9.0), 2) + t * 2.4;\n    float fold = 0.5 / (0.24 + abs(1.0 + 1.3 * cos(turn)));\n    edge += 0.03 * sin(turn);\n    float along = x + 0.2 * sin(turn);\n    float up = edge - uv.y;\n\n    float ray = 0.6 * noise(vec2(along * 17.0, now * 0.11 + layer * 5.0)) + 0.4 * noise(vec2(along * 47.0, now * 0.17 + 3.0));\n    ray = mix(0.62, smoothstep(-0.55, 0.6, ray), aurora_rays);\n    // A soft start below, then it thins out upward, the bright rays last.\n    float below = smoothstep(-mix(0.09, 0.05, ray), 0.03, up);\n    float tall = aurora_height * mix(0.07, 0.3, ray) * (1.0 - layer * 0.14);\n    float curtain = below * (exp(-max(up, 0.0) / tall) + 0.16 * exp(-max(up, 0.0) / (tall * 2.4)));\n    float glow = curtain * (0.2 + 0.8 * ray) * fold * (1.0 - layer * 0.28);\n\n    // The colors climb with the curtain, so taller curtains keep the same bands.\n    float rise = up / aurora_height;\n    vec3 tint = mix(aurora_c2, aurora_c1, smoothstep(0.0, 0.2, rise));\n    tint = mix(tint, aurora_c3, smoothstep(0.15, 0.42, rise) * 0.4);\n    // It burns paler at its foot where it's brightest, on dark backgrounds.\n    tint = mix(tint, vec3(1.0), dark * 0.5 * sat(glow - 0.45) * exp(-max(rise, 0.0) * 16.0));\n    light += tint * glow;\n    amount += glow;\n  }\n  // The sky it lights up behind it.\n  float haze = exp(-uv.y * 3.2 / aurora_height) * 0.13;\n  light += mix(aurora_c1, aurora_c2, uv.x) * haze;\n  amount += haze;\n  // Fades out toward the bottom; hung lower, the fade starts lower, but always before the bottom edge.\n  float fade = 1.0 - smoothstep(min(0.55 * aurora_height, 0.9), 1.02, uv.y);\n  float a = (1.0 - exp(-amount * mix(0.55, 1.25, dark))) * fade;\n  return vec4(light / max(amount, 1e-4) * a, a);\n}"
}, r = {
	colors: [
		"var(--iro-accent)",
		"var(--iro-glow-2)",
		"var(--iro-glow-3)"
	],
	settings: {
		density: [
			1,
			.3,
			3
		],
		scale: [
			1,
			.3,
			4
		],
		width: [
			1,
			.3,
			4
		]
	},
	glsl: "\nvec4 contours(vec2 px, vec2 size) {\n  vec2 p = px / (250.0 * contours_scale);\n  float t = contours_time * 0.012;\n  vec2 warp = vec2(noise(p * 0.7 + vec2(t, 0.0)), noise(p * 0.7 + vec2(3.1, -t)));\n  float h = fbm(p + warp * 0.45 + vec2(-t * 0.5, t * 0.3), 4);\n  float levels = (h + 1.0) * 17.0 * contours_density;\n  // Distance to the nearest contour, in canvas pixels.\n  float spacing = max(length(vec2(dFdx(levels), dFdy(levels))), 1e-4);\n  float step_ = fract(levels);\n  float dist = min(step_, 1.0 - step_) / spacing;\n  float major = 1.0 - step(0.5, mod(floor(levels + 0.5), 5.0));\n  float width = mix(0.45, 0.85, major) * contours_width * scale;\n  float line = 1.0 - smoothstep(width - 0.6, width + 0.6, dist);\n  // On a hilltop too flat to have one, a line would be a blot.\n  line *= smoothstep(0.0015, 0.006, spacing * scale);\n  // Where lines crowd under about three pixels apart, each would shimmer; they blend into the tone they'd average to\n  // instead, so none drops out.\n  float crowd = smoothstep(0.3, 0.6, spacing);\n  line = mix(line, min(2.0 * width * spacing, 1.0), crowd);\n  float glow = exp(-dist * dist / (24.0 * scale * scale)) * major * dark * 0.12 * (1.0 - crowd);\n\n  vec3 tint = mix(contours_c1, contours_c2, (1.0 - smoothstep(-0.35, 0.0, h)) * 0.6);\n  tint = mix(tint, contours_c3, smoothstep(0.12, 0.45, h) * 0.55);\n  float a = min(line * mix(0.24, 0.55, mix(major, 0.2, crowd)) + glow, 1.0);\n  vec4 color = vec4(mix(tint, vec3(1.0), dark * 0.15) * a, a);\n\n  // Each sheet of the stack: a little fuller the higher it is, in the shadow of the next at its uphill side.\n  float sheet = floor(levels) / (17.0 * contours_density) - 1.0;\n  float wash = smoothstep(-0.4, 0.55, sheet) * mix(0.09, 0.13, dark);\n  float shadow = exp(-(1.0 - step_) / spacing / (5.0 * scale)) * mix(0.07, 0.3, dark) * (1.0 - crowd)\n    * smoothstep(0.004, 0.012, spacing * scale);\n  vec4 stack = over(vec4(0.0, 0.0, 0.0, shadow), vec4(tint * wash, wash));\n  return over(color, stack);\n}"
}, i = {
	colors: t,
	settings: {
		count: [
			1,
			0,
			3
		],
		size: [
			1,
			.3,
			3
		],
		shafts: [
			1,
			0,
			3
		]
	},
	glsl: "\n/** How much window light falls at px: soft diagonal shafts, fading away from the top left. */\nfloat dustShafts(vec2 px, vec2 size) {\n  vec2 along = normalize(vec2(1.0, 0.62));\n  float across = dot(px, vec2(-along.y, along.x));\n  float down = dot(px, along) / max(size.x, size.y);\n  // The shafts open out a little on their way.\n  float spread = across / (1.0 + 0.5 * down);\n  float shaft = smoothstep(-0.15, 0.6, noise(vec2(spread / 88.0, dust_time * 0.022)));\n  shaft *= 0.75 + 0.5 * noise(vec2(spread / 21.0 + 9.0, dust_time * 0.035));\n  return max(shaft, 0.0) * exp(-max(down, 0.0) * 1.25) * dust_shafts;\n}\n\nvec4 dust(vec2 px, vec2 size) {\n  float now = dust_time;\n  float shafts = dustShafts(px, size);\n  // Air is never even: the light catches it in wisps.\n  float air = 0.85 + 0.6 * fbm(px / 190.0 + vec2(now * 0.02, -now * 0.03), 3);\n  vec3 sun = mix(dust_c3, vec3(1.0), 0.6);\n  float beam = min(shafts * air * mix(0.16, 0.13, dark), 1.0);\n  vec4 color = vec4(sun * beam, beam);\n\n  // Far to near, so the near specks lie on top; the second is in focus.\n  for (int i = 0; i < 4; i++) {\n    float layer = float(i);\n    float blur = i == 0 ? 0.35 : i == 1 ? 0.0 : i == 2 ? 0.3 : 1.0;\n    float radius = (mix(0.7, 1.3, layer / 3.0) + 13.0 * blur * blur) * dust_size;\n    float cell = mix(30.0, 104.0, layer / 3.0) * max(1.0, dust_size);\n    vec2 q = px + vec2(sin(now * 0.07 + layer) * 14.0, now * mix(2.0, 8.0, layer / 3.0));\n    // Carried by the air, each a little its own way.\n    q += 17.0 * vec2(noise(q / 170.0 + now * 0.05 + layer), noise(q / 170.0 + 7.3 - now * 0.05));\n    ivec2 id = ivec2(floor(q / cell));\n    vec2 a = random(id + i * 131);\n    vec2 b = random(id + i * 131 + 7000);\n    float r = radius * (0.65 + 0.7 * b.x);\n    vec2 spot = (0.5 + (random(id + i * 131 + 14000) - 0.5) * max(1.0 - 2.4 * r / cell, 0.0)) * cell;\n    vec2 d = q - vec2(id) * cell - spot;\n    // Out of focus, a lens's blades show a little.\n    float turn = atan(d.y, d.x);\n    float far = length(d) * (1.0 + 0.022 * blur * cos(turn * 6.0 + b.x * 6.0));\n    float soft = mix(0.7, 1.6, blur);\n    float disc = 1.0 - smoothstep(r - soft, r + soft, far);\n    float rim = blur * exp(-pow((far - r * 0.9) / max(r * 0.09, 0.7), 2.0)) * disc;\n    float twinkle = 0.6 + 0.4 * sin(now * (0.5 + a.x * 1.5) + a.x * 40.0);\n    // The same light over a wider disc is fainter.\n    float solid = disc * mix(1.0, 0.2, smoothstep(0.0, 1.0, blur)) + 0.2 * rim;\n    // A share of the cells hold a speck, which the count setting scales.\n    float shown = step(a.y, 0.42 * dust_count);\n    float amount = min(solid * shown * twinkle * (0.22 + 1.9 * shafts) * mix(0.42, 0.95, dark), 1.0);\n    // Pale motes on dark backgrounds; on light ones, soft grey-tinted specks rather than colored confetti.\n    vec3 tint = mix(dust_c3, dust_c1, b.y);\n    tint = mix(mix(tint, muted, 0.5), mix(tint, vec3(1.0), 0.6), dark);\n    color = over(vec4(tint * amount, amount), color);\n  }\n  return color;\n}"
}, a = {
	colors: t,
	settings: {
		gap: [
			22,
			8,
			80
		],
		size: [
			1,
			.3,
			3
		],
		reach: [
			150,
			40,
			600
		],
		lens: [
			1,
			0,
			2
		]
	},
	glsl: "\nvec4 grid(vec2 px, vec2 size) {\n  float reach = grid_reach;\n  vec2 d = px - pointer.xy;\n  float lens = exp(-dot(d, d) / (reach * reach)) * pointer.z;\n  // Sampling nearer the pointer magnifies the dots there.\n  vec2 s = px - d * 0.3 * lens * grid_lens;\n  vec2 cell = floor(s / grid_gap + 0.5);\n  float dist = length(s - cell * grid_gap);\n\n  // Waves of light cross the grid: each dot is as big and as bright as the wave is high there.\n  vec2 at = cell * grid_gap / 240.0;\n  float sway = noise(at * 0.8 + vec2(grid_time * 0.05, -grid_time * 0.035));\n  float wave = 0.5 + 0.5 * sin(dot(at, vec2(2.1, 1.5)) + 4.2 * sway - grid_time * 0.32);\n  wave = wave * wave * (0.6 + 0.4 * wave);\n\n  float radius = mix(mix(0.75, 1.35, wave), 2.0, lens) * grid_size;\n  float soft = 0.75 / scale;\n  float dotShape = 1.0 - smoothstep(radius - soft, radius + soft, dist);\n  float halo = exp(-dist * dist / (14.0 * grid_size * grid_size)) * max(lens * 0.45, wave * wave * 0.1 * dark);\n\n  vec2 uv = px / size;\n  float edges = smoothstep(0.0, 0.16, uv.x) * smoothstep(0.0, 0.16, 1.0 - uv.x)\n    * smoothstep(0.0, 0.16, uv.y) * smoothstep(0.0, 0.16, 1.0 - uv.y);\n\n  vec3 hot = mix(grid_c1, grid_c2, smoothstep(-reach, reach, d.x));\n  hot = mix(hot, grid_c3, smoothstep(0.0, reach, -d.y) * 0.45);\n  vec3 crest = mix(grid_c1, grid_c2, smoothstep(-0.4, 0.4, sway));\n  vec3 tint = mix(mix(muted, crest, 0.75 * wave), hot, smoothstep(0.0, 0.6, lens));\n  float a = min(dotShape * mix(mix(0.2, 0.75, wave) * edges, 1.0, lens) + halo * mix(edges, 1.0, lens), 1.0);\n  return vec4(tint * a, a);\n}"
}, o = {
	colors: t,
	settings: {
		scale: [
			1,
			.3,
			3
		],
		coverage: [
			.5,
			0,
			1
		]
	},
	glsl: "\nvec4 ink(vec2 px, vec2 size) {\n  vec2 p = px / max(size.x, size.y) * 2.0 / ink_scale;\n  float t = ink_time * 0.018;\n  float fibers = 0.6 * noise(px / vec2(9.0, 4.0)) + 0.4 * noise(px / 2.7 + 5.0);\n  float grain = 0.6 * noise(px / 2.1 + 9.0) + 0.4 * noise(px / 6.5 + 2.0);\n  // The waterline breathes, so pools spread and draw back.\n  float waterline = mix(0.34, -0.3, ink_coverage) + 0.03 * sin(ink_time * 0.06);\n  float clear = 1.0;\n  float side = 0.0;\n  for (int i = 0; i < 3; i++) {\n    float layer = float(i);\n    vec2 at = p * (1.0 + 0.35 * layer) + layer * 7.7;\n    vec2 q = vec2(fbm(at + vec2(0.0, t), 2), fbm(at + vec2(5.2, 1.3) - t, 2));\n    float f = fbm(at + 1.5 * q + vec2(1.7, 9.2) + 0.4 * t, 4);\n    float wet = smoothstep(-0.25, 0.35, noise(at * 1.4 + 4.0 + 0.6 * q));\n    // The ink creeps along fibers, further where it's wet.\n    float deep = f + mix(0.018, 0.05, wet) * fibers - waterline - 0.13 * layer;\n    float body = smoothstep(0.0, mix(0.02, 0.24, wet), deep);\n    // Deeper in a pool the pigment thins out again, as a wash does.\n    float wash = body * (0.5 - 0.24 * smoothstep(0.08, 0.4, deep));\n    float dry = (1.0 - wet) * exp(-pow((deep - 0.018) / 0.02, 2.0)) * 0.5;\n    float bloom = 0.16 * wet * body * smoothstep(0.05, 0.4, q.x + 0.4 * f);\n    float density = (wash + dry + bloom) * (1.0 + 0.4 * grain) * mix(0.62, 0.46, dark);\n    clear *= 1.0 - sat(density);\n    if (i == 0) side = smoothstep(0.02, 0.35, q.y) * (1.0 - body) * mix(0.2, 0.16, dark) * (1.0 + 0.4 * grain);\n  }\n  float a = 1.0 - clear;\n  vec3 pigment = mix(fg, ink_c1, 0.28);\n  return over(vec4(pigment * a, a), vec4(ink_c2 * side, side));\n}"
}, s = {
	colors: t,
	settings: { scale: [
		1,
		.4,
		3
	] },
	glsl: "\nvec3 toOklab(vec3 c) {\n  c = pow(c, vec3(2.2));\n  vec3 lms = mat3(0.4122, 0.2119, 0.0883, 0.5363, 0.6807, 0.2817, 0.0514, 0.1074, 0.6300) * c;\n  lms = pow(max(lms, 0.0), vec3(1.0 / 3.0));\n  return mat3(0.2105, 1.9780, 0.0259, 0.7936, -2.4286, 0.7828, -0.0041, 0.4506, -0.8087) * lms;\n}\n\nvec3 fromOklab(vec3 lab) {\n  vec3 lms = mat3(1.0, 1.0, 1.0, 0.3963, -0.1056, -0.0895, 0.2158, -0.0639, -1.2915) * lab;\n  lms = lms * lms * lms;\n  vec3 c = mat3(4.0767, -1.2684, -0.0042, -3.3077, 2.6098, -0.7034, 0.2310, -0.3413, 1.7076) * lms;\n  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));\n}\n\n/** How much of a point shows at squared distance d2: wide and soft, so the colors meet in long gradients. */\nfloat meshWeight(float d2, float reach) { return exp(-d2 / (reach * mesh_scale * mesh_scale)); }\n\nvec4 mesh(vec2 px, vec2 size) {\n  float aspect = size.x / size.y;\n  vec2 p = px / size;\n  p.x *= aspect;\n  float t = mesh_time * 0.06;\n  vec2 n = p / mesh_scale;\n  vec2 warp = vec2(fbm(n * 0.9 + vec2(t, -t * 0.7), 2), fbm(n * 0.9 + vec2(-t * 0.8, t) + 5.2, 2));\n  p += warp * 0.3 * mesh_scale;\n\n  vec2 a = vec2(aspect * (0.18 + 0.16 * sin(t * 1.10)), 0.20 + 0.14 * cos(t * 0.90));\n  vec2 b = vec2(aspect * (0.84 + 0.12 * cos(t * 0.80 + 1.3)), 0.82 + 0.12 * sin(t * 1.20 + 0.4));\n  vec2 c = vec2(aspect * (0.82 + 0.14 * sin(t * 0.70 + 2.1)), 0.16 + 0.12 * cos(t * 1.00 + 2.7));\n  vec2 d = vec2(aspect * (0.20 + 0.14 * cos(t * 0.95 + 4.0)), 0.86 + 0.10 * sin(t * 0.75 + 1.9));\n  float wa = meshWeight(dot(p - a, p - a), 0.22);\n  float wb = meshWeight(dot(p - b, p - b), 0.2);\n  float wc = meshWeight(dot(p - c, p - c), 0.04);\n  float wd = meshWeight(dot(p - d, p - d), 0.16);\n\n  // The background carries a steady share, so the colors float in it instead of filling every corner.\n  float strength = mix(0.5, 0.66, dark);\n  vec3 lab = toOklab(bg) * 0.42;\n  lab += toOklab(mix(bg, mesh_c1, strength)) * wa;\n  lab += toOklab(mix(bg, mesh_c2, strength * 0.85)) * wb;\n  lab += toOklab(mix(bg, mix(mesh_c1, mesh_c2, 0.5), strength * 0.7)) * wd;\n  lab /= 0.42 + wa + wb + wd;\n\n  // Folds of silk: long ridges that bend with the warp, bright on the side to the light and falling off past the top.\n  float run = dot(n, vec2(0.85, 1.25)) * 6.4 + 6.4 * fbm(n * 0.75 + warp * 0.8 + vec2(t * 0.5, -t * 0.3), 2) + t;\n  float ridge = 0.5 + 0.5 * sin(run + 0.55 * sin(run));\n  float fine = 0.5 + 0.5 * sin(run * 2.7 + 6.0 * warp.x + 1.3);\n  float fold = 0.72 * ridge * ridge + 0.28 * fine * ridge - 0.36;\n  lab.x *= 1.0 + mix(0.06, 0.34, dark) * fold;\n  vec3 color = fromOklab(lab);\n  // The third color is often a warm one, which turns olive mixed into blues: it's a light on the silk instead, and\n  // keeps its own color.\n  float lamp = wc * (0.75 + 0.5 * fold);\n  vec3 shine = mix(mesh_c3, vec3(1.0), 0.5) * 0.5 * lamp;\n  color = mix(mix(color, mesh_c3, 0.42 * lamp), 1.0 - (1.0 - color) * (1.0 - shine), dark);\n  return vec4(color, 1.0);\n}"
}, c = {
	colors: [
		"rgb(255 240 209)",
		"var(--iro-glow-2)",
		"var(--iro-glow-3)"
	],
	settings: {
		animated: [
			0,
			0,
			1
		],
		fibers: [
			1,
			0,
			3
		],
		warmth: [
			1,
			0,
			3
		]
	},
	glsl: "\nfloat paperTooth(vec2 px) {\n  return 0.5 * noise(px / 1.9) + 0.6 * noise(px / 4.6 + 11.0) + 0.9 * noise(px / vec2(15.0, 11.0) + 3.0);\n}\n\n/** The light and shade of the fibers lying over px, in a net of cells this large: at most one in each. */\nfloat paperFibers(vec2 px, float cell, float thick, float salt, vec2 toward) {\n  vec2 own = floor(px / cell);\n  float light = 0.0;\n  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {\n    ivec2 id = ivec2(own) + ivec2(x, y) + int(salt);\n    vec2 a = random(id);\n    vec2 b = random(id + 4096);\n    if (a.x > 0.34 * paper_fibers + 0.1 * step(0.01, paper_fibers)) continue;\n    vec2 d = px - (own + vec2(x, y) + 0.2 + 0.6 * b) * cell;\n    float angle = a.y * 2.0 * PI;\n    vec2 way = vec2(cos(angle), sin(angle));\n    vec2 across = vec2(-way.y, way.x);\n    // It lies in a loose curve, thinner toward its ends.\n    float u = dot(d, way) / (cell * 0.5);\n    float bend = (b.x - 0.5) * 0.7 * u * u + 0.09 * sin(u * 5.0 + a.y * 40.0);\n    float v = dot(d, across) - bend * cell * 0.5;\n    float there = 1.0 - smoothstep(0.55, 1.0, abs(u) + 0.35 * b.y);\n    float half_ = thick * (0.6 + 0.8 * b.y);\n    float rise = exp(-v * v / (half_ * half_));\n    // Round, so one side faces the light and the other turns from it.\n    light += there * rise * (0.3 - 1.5 * v / half_ * dot(across, toward));\n  }\n  return light;\n}\n\nvec4 paper(vec2 px, vec2 size) {\n  // The light comes from the top left; animated, it sways around that.\n  float angle = 0.785 + paper_animated * 0.7 * sin(paper_time * 0.12);\n  vec2 toward = -vec2(cos(angle), sin(angle));\n  float h = paperTooth(px);\n  vec2 slope = vec2(paperTooth(px + vec2(0.8, 0.0)), paperTooth(px + vec2(0.0, 0.8))) - h;\n  float shade = -dot(slope, toward) * 0.75;\n  shade += mix(1.7, 1.1, dark)\n    * (paperFibers(px, 92.0, 0.85, 0.0, toward) + 1.35 * paperFibers(px + 37.0, 170.0, 1.25, 900.0, toward));\n  // Pressed pulp: thicker here, thinner there.\n  shade += 0.75 * fbm(px / 95.0 + 4.0, 4) + 0.25 * noise(px / 17.0);\n  shade = clamp(shade, -1.6, 1.6);\n  float strength = mix(0.085, 0.1, dark);\n  vec4 color = shade > 0.0 ? vec4(shade * strength) : vec4(0.0, 0.0, 0.0, -shade * strength * mix(1.0, 3.0, dark));\n\n  // Flecks of bark left in the pulp.\n  ivec2 id = ivec2(floor(px / 64.0));\n  vec2 chance = random(id + 77);\n  vec2 d = px - (vec2(id) + 0.15 + 0.7 * random(id + 311)) * 64.0;\n  float turn = chance.y * 6.0;\n  d = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * d / vec2(1.7 + 2.0 * chance.y, 0.75);\n  float fleck = (1.0 - smoothstep(0.7, 1.2, length(d) + 0.5 * noise(px / 1.6))) * step(chance.x, 0.09 * min(paper_fibers, 2.0));\n  float mark = fleck * mix(0.3, 0.2, dark);\n  color = over(vec4(mix(vec3(0.36, 0.27, 0.18), vec3(0.85, 0.8, 0.72), dark) * mark, mark), color);\n\n  // A warm sheet on light backgrounds.\n  float warm = min((1.0 - dark) * 0.07 * paper_warmth, 1.0);\n  return over(color, vec4(paper_c1 * warm, warm));\n}"
}, l = {
	colors: t,
	settings: {
		amount: [
			1,
			0,
			2
		],
		size: [
			1,
			.4,
			3
		],
		mist: [
			1,
			0,
			3
		]
	},
	glsl: "\n/** A drop that runs down a lane, seen from a point: `at` is the point from the drop's middle, `r` the drop's size (0\n *  for none), `pace` how fast it runs, about 0 to 2, and `id` its own number. */\nstruct Runner { vec2 at; float r; float pace; ivec2 id; };\n\n/** How far a trail reaches above its drop. */\nfloat rainReach() { return 330.0 * rain_size; }\n\n/** The big (k 0) or the small (k 1) drop that runs in the lane at `px`. Each kind keeps to a side of the lane, far\n *  enough from the other and from the lane's edge that no two drops ever touch. */\nRunner rainRunner(vec2 px, int k) {\n  float wide = 118.0 * rain_size;\n  float tall = (k == 0 ? 640.0 : 520.0) * rain_size;\n  float across = px.x / wide;\n  int lane = int(floor(across));\n  vec2 h = random(ivec2(lane, 77 + k * 31));\n  // The lane's drops come down together at one speed; each is a little ahead or behind by its own rhythm.\n  // shortcut: after a day of running, a float's steps make the fall uneven; wrap the clock if that ever shows.\n  float speed = mix(26.0, 46.0, h.x) * (k == 0 ? 1.25 : 0.8) * rain_size;\n  float fall = rain_time * speed;\n  float stretch = floor((px.y - fall) / tall + h.y * 9.0);\n  ivec2 id = ivec2(lane + 300, int(stretch) + k * 7100);\n  vec2 g = random(id);\n  if (g.x > (k == 0 ? 0.36 : 0.55) * rain_amount) return Runner(vec2(0.0), 0.0, 0.0, id);\n  // The two waves' shares sum to under 1, so it slows and lets go but never climbs.\n  vec2 part = vec2(0.6, 0.34);\n  vec2 rate = vec2(1.1, 2.3);\n  vec2 beat = rain_time * rate + g.y * vec2(40.0, 70.0);\n  float pace = 1.0 + dot(part, cos(beat));\n  float head = (stretch - h.y * 9.0 + 0.86) * tall + fall + dot(part / rate, sin(beat)) * speed;\n  // Glass is nearly even: it wanders a little, over a long way, and no two drops the same.\n  float bend = sin(px.y / (131.0 * rain_size) + g.y * 30.0) + 0.45 * sin(px.y / (57.0 * rain_size) + g.y * 50.0);\n  float side = random(ivec2(lane, 13)).x < 0.5 ? -1.0 : 1.0;\n  float middle = 0.5 + side * (k == 0 ? -0.2 : 0.25) + (random(id + 60).x - 0.5) * 0.1 + 0.034 * bend;\n  float r = (k == 0 ? mix(9.5, 14.0, g.y) : mix(6.0, 9.0, g.y)) * rain_size;\n  return Runner(vec2((fract(across) - middle) * wide, px.y - head), r, pace, id);\n}\n\n/** How much the running drops have taken up what's at `px`, a bead `room` big: 1 once a drop touched it, back to 0 at\n *  the trail's end. */\nfloat rainWiped(vec2 px, float room) {\n  float wiped = 0.0;\n  for (int k = 0; k < 2; k++) {\n    Runner run = rainRunner(px, k);\n    float near = run.r + room;\n    if (run.r == 0.0 || run.at.y > near || -run.at.y > rainReach()) continue;\n    float edge = run.r * (0.94 + 0.1 * sin(px.y / (9.0 * rain_size) + float(run.id.x))) + room * 1.2;\n    // The mist itself has no edge to cut: it thins out toward the middle of the strip.\n    float soft = room > 0.0 ? 0.0 : 0.6 * run.r;\n    float strip = 1.0 - smoothstep(edge - soft, edge + 3.0 * rain_size, abs(run.at.x));\n    float behind = 1.0 - smoothstep(0.1, 1.0, -run.at.y / rainReach());\n    wiped = max(wiped, strip * behind * (1.0 - smoothstep(near * 0.35, near, run.at.y)));\n  }\n  return wiped;\n}\n\n/** Keeps the first bead that covers a point: where in it the point is, -1 to 1, how covered, and how big it is. The\n *  big ones come first, so a small one never bites into their rims. */\nvoid rainBead(vec2 off, float r, inout vec4 bead) {\n  if (r < 0.35 || bead.z > 0.0) return;\n  float cover = 1.0 - smoothstep(1.0 - 1.3 / max(r, 1.3), 1.0, length(off) / r);\n  if (cover > 0.0) bead = vec4(off / r, cover, r);\n}\n\nvec4 rain(vec2 px, vec2 size) {\n  vec4 bead = vec4(0.0);\n\n  // Water that stays where it is, from fine droplets to beads: it gathers, sits and dries, or is taken up.\n  for (int k = 0; k < 3; k++) {\n    float cell = (k == 0 ? 32.0 : k == 1 ? 14.0 : 5.5) * rain_size;\n    // Each size's rows are turned their own way and start at places of their own, so no grid shows.\n    float turn = k == 0 ? 0.46 : k == 1 ? 1.07 : 0.79;\n    mat2 turned = mat2(cos(turn), -sin(turn), sin(turn), cos(turn));\n    vec2 to = turned * px;\n    float row = floor(to.y / cell);\n    float shift = random(ivec2(int(row), 40 + k)).x * cell;\n    vec2 at = vec2(floor((to.x + shift) / cell), row);\n    ivec2 id = ivec2(at) + k * 500;\n    // Each time around, another bead gathers at another place.\n    vec2 h = random(id);\n    float around = h.x + rain_time * 0.02 * (0.6 + h.y);\n    ivec2 now = id + ivec2(900, int(floor(around)) * 131);\n    vec2 g = random(now);\n    if (g.x > (k == 0 ? 0.26 : k == 1 ? 0.45 : 0.78) * rain_amount) continue;\n    float life = fract(around);\n    float grown = smoothstep(0.0, 0.3, life) * (1.0 - smoothstep(0.85, 1.0, life));\n    // Most are small and a few are big, and it's anywhere it fits in its cell.\n    float share = mix(0.1, 0.26, g.y * g.y);\n    vec2 middle = (at + 0.5 + (random(now + 700) - 0.5) * (1.0 - 2.6 * share)) * cell - vec2(shift, 0.0);\n    middle = middle * turned;\n    float r = cell * share * grown;\n    vec2 off = px - middle;\n    if (dot(off, off) > 1.9 * r * r) continue;\n    r *= 1.0 - rainWiped(middle, r);\n    // Few are round: a bead sags and spreads as it likes.\n    off += off.yx * vec2(0.4, 0.25) * (h.x - 0.5);\n    rainBead(off * vec2(0.86 + 0.26 * h.x, 0.92), r, bead);\n  }\n\n  for (int k = 0; k < 2; k++) {\n    Runner run = rainRunner(px, k);\n    if (run.r == 0.0 || run.at.y > run.r * 1.3) continue;\n    // What it leaves behind: loose beads that stay where they are and dry, no two alike.\n    float past = -run.at.y / rainReach();\n    if (past > 0.0 && past < 1.0) {\n      float every = run.r * 2.1;\n      int row = int(floor(px.y / every));\n      ivec2 own = ivec2(run.id.x * 7 + k, row + run.id.y * 13);\n      vec2 b = random(own);\n      vec2 c = random(own + ivec2(0, 5000));\n      if (b.x < 0.62) {\n        vec2 off = vec2(run.at.x - (b.y - 0.5) * run.r * 0.9, px.y - (float(row) + 0.5 + (c.y - 0.5) * 0.5) * every);\n        float left = run.r * mix(0.12, 0.42, c.x * c.x) * smoothstep(0.02, 0.07, past);\n        rainBead(off * vec2(1.0, 0.9), left * (1.0 - smoothstep(0.25, 1.0, past)), bead);\n      }\n    }\n    // The drop: heavy at its foot and narrower above, longer the faster it runs.\n    float up = sat(-run.at.y / (run.r * 2.0));\n    float long_ = run.at.y < 0.0 ? 1.0 / (1.2 + 0.18 * run.pace) : 1.0;\n    vec4 drop = vec4(0.0);\n    rainBead(vec2(run.at.x * (1.0 + 0.2 * up), run.at.y * long_), run.r, drop);\n    if (drop.z > 0.0) bead = drop;\n  }\n\n  // The mist on the pane. Small drops hardly wipe it: a strip behind each would look like a tail.\n  float strip = 0.38 * sat(1.6 * rain_size - 0.6) * rainWiped(px, 0.0);\n  float fog = (0.62 + 0.5 * fbm(px / 150.0 + 3.0, 3)) * (1.0 - strip) * rain_mist;\n  vec3 breath = mix(mix(rain_c1, vec3(0.45), 0.55), mix(rain_c1, vec3(0.75), 0.45), dark);\n  float a = sat(fog * mix(0.13, 0.12, dark));\n  vec4 color = vec4(breath * a, a);\n  if (bead.z <= 0.0) return color;\n\n  // A drop, lit through: flat in its middle, bent at its rim, and it gathers the light from the far side.\n  vec2 q = bead.xy;\n  float bent = dot(q, q);\n  float rim = bent * bent;\n  vec2 seen = (px - q * 60.0) / 190.0;\n  vec3 glow = mix(rain_c1, rain_c2, smoothstep(-0.3, 0.3, noise(seen + rain_time * 0.01)));\n  glow = mix(glow, rain_c3, 0.5 * smoothstep(0.1, 0.5, noise(seen + 9.0)));\n  float foot = smoothstep(-0.35, 1.0, q.y);\n  // Fine droplets are only a glimmer.\n  float body = smoothstep(0.8, 4.0, bead.w);\n  // Its outline shows all around: a thin dark line on a light pane, a faint lit one on a dark one.\n  float line = body * smoothstep(0.62, 1.0, bent);\n  float light = foot * mix(0.34, 0.3 + 0.7 * rim, body);\n  light = mix(light * (1.0 - 0.8 * line), max(max(light, 0.1 * body), 0.34 * line), dark);\n  float shade = (1.0 - foot) * mix(0.1, 0.12 + mix(0.42, 0.2, dark) * rim, body);\n  shade = max(shade, 0.5 * line * (1.0 - dark));\n  vec3 bright = mix(mix(glow, vec3(1.0), 0.9), mix(glow, vec3(1.0), 0.25), dark);\n  vec3 deep = mix(glow * 0.42, vec3(0.0), dark);\n  light *= mix(0.95, 0.85, dark);\n  a = light + shade * (1.0 - light);\n  vec3 lit = bright * light + deep * shade * (1.0 - light);\n  // The window it hangs in, seen in it: too small to see in a small bead.\n  float glint = 1.0 - smoothstep(0.08, 0.24, length((q - vec2(-0.3, -0.42)) * vec2(1.0, 1.3)));\n  glint *= 0.15 * body + 0.65 * smoothstep(3.0, 7.0, bead.w);\n  lit = mix(lit, vec3(1.0), glint);\n  a = mix(a, 1.0, glint);\n  return over(vec4(lit, a) * bead.z, color);\n}"
}, u = {
	colors: t,
	settings: {
		size: [
			1,
			.3,
			3
		],
		specks: [
			1,
			0,
			3
		]
	},
	glsl: "\nvec4 spotlight(vec2 px, vec2 size) {\n  float on = pointer.z;\n  if (on < 0.002) return vec4(0.0);\n  float now = spotlight_time;\n  vec2 d = (px - pointer.xy) / spotlight_size;\n  float speed = length(drift);\n  if (speed > 1.0) {\n    vec2 way = drift / speed;\n    float along = dot(d, way);\n    d = d - way * along + way * along / (1.0 + min(speed / 1400.0, 0.7));\n  }\n  float r2 = dot(d, d);\n  float core = exp(-r2 / 3200.0);\n  // Falls off quickly at first and slowly after, as light does.\n  float halo = 0.6 * exp(-r2 / 17000.0) + 0.4 * exp(-r2 / 52000.0);\n\n  vec2 q = px / 210.0;\n  vec2 flow = vec2(noise(q + vec2(now * 0.06, -now * 0.04)), noise(q * 1.3 - vec2(now * 0.05, 0.0) + 3.0));\n  vec3 tint = mix(spotlight_c1, spotlight_c2, smoothstep(-0.4, 0.4, flow.x));\n  tint = mix(tint, spotlight_c3, smoothstep(0.05, 0.55, flow.y) * 0.35);\n  tint = mix(tint, vec3(1.0), core * 0.3 * dark);\n  // Where two slow waves cross, their threads of light.\n  float net = 1.0 - abs(noise(px / 62.0 + 1.6 * flow + now * 0.07));\n  net *= 1.0 - abs(noise(px / 47.0 - 1.3 * flow.yx - now * 0.06 + 8.0));\n  // They're light, so on a light background they're where the tint thins out.\n  net = pow(net, 7.0) * mix(-0.55, 0.6, dark);\n\n  // Dust: one speck in some 16 px cells, drifting up and twinkling, seen only where the light falls.\n  vec2 drifting = px + vec2(sin(now * 0.3) * 6.0, now * 9.0);\n  ivec2 cell = ivec2(floor(drifting / 16.0));\n  vec2 seed = random(cell);\n  vec2 spot = (vec2(cell) + 0.25 + 0.5 * random(cell + 500)) * 16.0;\n  float speck = step(0.86, seed.x) * exp(-dot(drifting - spot, drifting - spot) / 1.2)\n    * (0.5 + 0.5 * sin(now * 2.5 + seed.y * 60.0)) * halo * spotlight_specks;\n\n  float a = (halo * mix(0.24, 0.34, dark) * (0.9 + 0.35 * flow.x + net) + core * 0.2) * on;\n  vec3 color = tint * a + mix(spotlight_c3, vec3(1.0), 0.6) * speck * mix(0.5, 0.9, dark) * on;\n  a = min(a + speck * 0.5 * on, 1.0);\n  return vec4(min(color, vec3(a)), a);\n}"
}, d = null;
function f(e) {
	if (!(d ??= document.createElement("canvas").getContext("2d", { willReadFrequently: !0 }))) return [
		0,
		0,
		0,
		0
	];
	d.clearRect(0, 0, 1, 1), d.fillStyle = "transparent", d.fillStyle = e, d.fillRect(0, 0, 1, 1);
	let [t, n, r, i] = d.getImageData(0, 0, 1, 1).data;
	return [
		t,
		n,
		r,
		i / 255
	];
}
function p(e, t) {
	let n = document.createElement("span");
	n.style.color = t, n.style.display = "none", e.appendChild(n);
	let [r, i, a] = f(getComputedStyle(n).color);
	return n.remove(), [
		r,
		i,
		a
	];
}
var m = ([e, t, n], r = 1) => `rgb(${e} ${t} ${n} / ${r})`;
// src/effects/motion.ts
function h(e) {
	let t = e?.closest("[data-iro-style]")?.getAttribute("data-iro-motion");
	return t === "full" || t === "smooth" || t === "reduced" || t === "off" ? t : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "reduced" : "full";
}
// src/effects/backdrop/shader.ts
var g = "#version 300 es\nin vec2 position;\nvoid main() { gl_Position = vec4(position, 0.0, 1.0); }", _ = {
	full: 1,
	smooth: .6,
	reduced: 0,
	off: 0
}, v = "200px", y = 40 + Math.random() * 40, b = /* @__PURE__ */ new WeakMap();
function x(e, t, n) {
	let r = e.createShader(t);
	return r ? (e.shaderSource(r, n), e.compileShader(r), r) : null;
}
function S(e, t, n, r) {
	let { density: i, pointer: a } = r;
	e.useProgram(t);
	let o = e.createBuffer();
	e.bindBuffer(e.ARRAY_BUFFER, o), e.bufferData(e.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), e.STATIC_DRAW);
	let s = e.getAttribLocation(t, "position");
	e.enableVertexAttribArray(s), e.vertexAttribPointer(s, 2, e.FLOAT, !1, 0, 0);
	let c = /* @__PURE__ */ new Map(), l = (n) => (c.has(n) || c.set(n, e.getUniformLocation(t, n)), c.get(n) ?? null), u = {
		x: 0,
		y: 0,
		on: 0,
		vx: 0,
		vy: 0
	}, d = y, f = performance.now(), m = 0, g = 0, v = () => {
		e.uniform1f(l("time"), d);
		for (let [t, n] of Object.entries(r.values ?? {})) e.uniform1f(l(t), n);
		e.drawArrays(e.TRIANGLES, 0, 3);
	}, x = (t) => {
		if (!a) return !1;
		let n = +!!a.inside;
		u.on < .01 && n && Object.assign(u, {
			x: a.x,
			y: a.y,
			vx: 0,
			vy: 0
		});
		let r = 1 - Math.exp(-t * 12), i = (a.x - u.x) * r, o = (a.y - u.y) * r;
		u.x += i, u.y += o;
		let s = 1 - Math.exp(-t * 8);
		return u.vx += (i / Math.max(t, .001) - u.vx) * s, u.vy += (o / Math.max(t, .001) - u.vy) * s, u.on += (n - u.on) * (1 - Math.exp(-t * 5)), e.uniform4f(l("pointer"), u.x, u.y, u.on, 0), e.uniform2f(l("drift"), u.vx, u.vy), n === 1 || u.on > .003;
	}, S = () => {
		let t = n.parentElement ?? n;
		for (let [n, i] of Object.entries(r.colors)) {
			let r = p(t, i);
			e.uniform3f(l(n), r[0] / 255, r[1] / 255, r[2] / 255);
		}
		let [i, a, o] = p(t, "var(--iro-bg)");
		e.uniform1f(l("dark"), +(.2126 * i + .7152 * a + .0722 * o < 128)), v();
	}, C = () => {
		let t = i * (devicePixelRatio || 1);
		n.width = Math.max(1, Math.round(n.clientWidth * t)), n.height = Math.max(1, Math.round(n.clientHeight * t)), e.viewport(0, 0, n.width, n.height), e.uniform2f(l("resolution"), n.width, n.height), e.uniform1f(l("scale"), n.width / Math.max(1, n.clientWidth)), v();
	}, w = (e) => {
		g = requestAnimationFrame(w);
		let t = Math.min((e - f) / 1e3, .1);
		f = e;
		let i = r.still ? 0 : _[h(n)];
		d += t * i * (r.speed ?? 1), r.tick?.(t * i);
		let a = x(t);
		!a && e - m < 33 || !a && i === 0 || (m = e, v());
	}, T = n.closest("[data-iro-style]"), E = new MutationObserver(() => requestAnimationFrame(S));
	T && E.observe(T, {
		attributes: !0,
		attributeFilter: [
			"data-iro-style",
			"data-iro-theme",
			"data-iro-accent"
		]
	});
	let D = matchMedia("(prefers-color-scheme: dark)");
	D.addEventListener("change", S);
	let O = new ResizeObserver(C);
	return O.observe(n), S(), C(), b.set(n, v), g = requestAnimationFrame(w), {
		stop: () => {
			b.delete(n), cancelAnimationFrame(g), y = d, E.disconnect(), O.disconnect(), D.removeEventListener("change", S), e.deleteBuffer(o);
		},
		refresh: S
	};
}
function C(e, t, n) {
	let r = x(e, e.VERTEX_SHADER, g), i = x(e, e.FRAGMENT_SHADER, n.fragment), a = e.createProgram();
	if (!r || !i || !a) return null;
	e.attachShader(a, r), e.attachShader(a, i), e.linkProgram(a);
	let o = e.getExtension("KHR_parallel_shader_compile"), s = 0, c = null, l = () => {
		e.isContextLost() || (o && !e.getProgramParameter(a, o.COMPLETION_STATUS_KHR) ? s = requestAnimationFrame(l) : e.getProgramParameter(a, e.LINK_STATUS) ? c = S(e, a, t, n) : t.remove());
	};
	return l(), {
		stop: () => {
			cancelAnimationFrame(s), c?.stop(), e.deleteProgram(a), e.deleteShader(r), e.deleteShader(i);
		},
		refresh: () => c?.refresh()
	};
}
function w(e) {
	b.get(e)?.();
}
function T(e, t) {
	if (!("WebGL2RenderingContext" in globalThis)) return null;
	let n = null, r = null, i = !1, a = () => {
		r?.stop(), r = null, n && i && ((r = C(n, e, t)) || e.remove());
	}, o = null, s = (s) => {
		s !== i && (i = s, s ? n?.isContextLost() ? o?.restoreContext() : (n ??= e.getContext("webgl2", {
			antialias: !1,
			alpha: t.transparent ?? !1,
			premultipliedAlpha: !0,
			powerPreference: "low-power"
		}), o ??= n?.getExtension("WEBGL_lose_context") ?? null, n ? a() : e.remove()) : (r?.stop(), r = null, o?.loseContext()));
	}, c = (e) => e.preventDefault(), l = () => i && o?.restoreContext();
	e.addEventListener("webglcontextlost", c), e.addEventListener("webglcontextlost", l), e.addEventListener("webglcontextrestored", a);
	let u = new IntersectionObserver((e) => s(e.at(-1)?.isIntersecting ?? !1), { rootMargin: v });
	return u.observe(e), {
		stop: () => {
			u.disconnect(), e.removeEventListener("webglcontextlost", c), e.removeEventListener("webglcontextlost", l), e.removeEventListener("webglcontextrestored", a), s(!1);
		},
		refresh: () => r?.refresh()
	};
}
// src/effects/backdrop/layers.ts
var E = {
	mesh: s,
	ink: o,
	paper: c,
	contours: r,
	aurora: n,
	dust: i,
	rain: l,
	grid: a,
	spotlight: u
}, D = {
	speed: [
		1,
		0,
		4
	],
	intensity: [
		1,
		0,
		2
	]
}, O = [
	"grid",
	"contours",
	"paper",
	"rain"
], k = {
	bg: "var(--iro-bg)",
	fg: "var(--iro-fg)",
	muted: "var(--iro-fg-4)"
}, A = (e) => ({
	...D,
	...E[e].settings
});
function j(e, [t, n, r]) {
	let i = typeof e == "boolean" ? Number(e) : e;
	return typeof i == "number" && Number.isFinite(i) ? Math.min(r, Math.max(n, i)) : t;
}
var M = Object.keys(E);
Object.fromEntries(M.map((e) => [e, A(e)]));
function N(t, n, r) {
	let i = M.filter((e) => n[e]), a = {}, o = { ...k };
	for (let e of i) a[`${e}_time`] = 40 + Math.random() * 40;
	let s = {
		fragment: "",
		colors: o,
		values: a,
		density: i.some((e) => O.includes(e)) ? 1 : .5,
		transparent: !0,
		still: !1,
		pointer: r,
		tick: (e) => {
			for (let t of i) a[`${t}_time`] += e * a[`${t}_speed`];
		}
	}, c = (e) => {
		for (let t of i) {
			let n = typeof e[t] == "object" ? { ...e[t] } : {};
			for (let [e, r] of Object.entries(A(t))) a[`${t}_${e}`] = j(n[e], r);
			E[t].colors.forEach((e, r) => {
				o[`${t}_c${r + 1}`] = n.colors?.[r] ?? e;
			});
		}
		s.still = i.every((e) => a[`${e}_speed`] === 0 || e === "paper" && a.paper_animated === 0);
	};
	c(n), s.fragment = `#version 300 es
precision highp float;
uniform vec2 resolution;
uniform float scale;
uniform float time;
uniform float dark;
uniform vec4 pointer;
uniform vec2 drift;
${Object.keys(k).map((e) => `uniform vec3 ${e};`).join("\n")}
${i.map((e) => [
		`uniform float ${e}_time;`,
		...Object.keys(A(e)).map((t) => `uniform float ${e}_${t};`),
		...[
			1,
			2,
			3
		].map((t) => `uniform vec3 ${e}_c${t};`)
	].join("\n")).join("\n")}
out vec4 fragColor;

const float PI = 3.14159265;
float sat(float x) { return clamp(x, 0.0, 1.0); }
${e}

vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }

// A layer's color at a multiple of its strength, still a valid premultiplied color.
vec4 tone(vec4 color, float amount) {
  color *= amount;
  float a = min(color.a, 1.0);
  return vec4(min(color.rgb, vec3(a)), a);
}
${i.map((e) => E[e].glsl).join("\n")}

void main() {
  vec2 size = resolution / scale;
  vec2 px = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y) / scale;
  vec4 color = vec4(0.0);
  ${i.map((e) => `color = over(tone(${e}(px, size), ${e}_intensity), color);`).join("\n  ")}
  // Two random numbers a pixel, one less the other, keep the long gradients from banding.
  vec2 grain = random(ivec2(gl_FragCoord.xy));
  color.rgb += (grain.x - grain.y) / 255.0 * color.a;
  fragColor = color;
}`;
	let l = T(t, s);
	return l && {
		stop: l.stop,
		update: (e) => {
			c(e), l.refresh();
		}
	};
}
// src/effects/options.ts
function P(e, t, n, r) {
	return typeof e == "number" && Number.isFinite(e) ? Math.min(r, Math.max(n, e)) : t;
}
function F(e, t) {
	if (!e) return {
		x: t.left + t.width / 2,
		y: t.top + t.height / 2
	};
	if (!(e instanceof Element)) return e;
	let n = e.getBoundingClientRect();
	return {
		x: n.left + n.width / 2,
		y: n.top + n.height / 2
	};
}
// src/effects/backdrop/liquid.ts
var I = `#version 300 es
precision highp float;
uniform vec2 resolution;
uniform float time;
uniform float dark;
uniform float liquid_intensity;
uniform vec3 colorA;
uniform vec3 colorB;
uniform vec3 colorC;
uniform vec3 colorD;
out vec4 fragColor;
${e}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.y * 1.15;
  float t = time * 0.05;
  // Noise moved by noise moved by noise: it pours and folds instead of drifting.
  vec2 q = vec2(fbm(uv + vec2(0.0, t), 3), fbm(uv + vec2(5.2, 1.3) - t, 3));
  vec2 r = vec2(fbm(uv + 1.9 * q + vec2(1.7, 9.2) + 0.7 * t, 3), fbm(uv + 1.9 * q + vec2(8.3, 2.8) - 0.6 * t, 3));
  vec2 p = uv * 0.8 + 2.1 * r;
  float f = fbm(p, 2);
  // How the surface tilts toward the light, up and to the left.
  float tilt = (fbm(p + vec2(0.045, -0.06), 2) - f) * -9.0;

  vec3 color = mix(colorA, colorB, smoothstep(-0.45, 0.2, f));
  color = mix(color, colorC, smoothstep(0.06, 0.42, length(q)) * 0.8);
  color = mix(color, colorD, smoothstep(0.02, 0.32, r.x) * 0.7);
  // Satin: a wide soft shine on what faces the light, shade on what turns from it.
  float shine = smoothstep(0.0, 0.8, tilt);
  float shade = smoothstep(0.0, -0.8, tilt);
  color += (color - colorA * 0.5) * 1.2 * dark * shine * shine;
  color = mix(color, vec3(1.0), (1.0 - dark) * 0.5 * shine * shine);
  color = mix(color, colorA * mix(0.97, 0.75, dark), 0.4 * shade);

  color = mix(colorA, color, liquid_intensity);
  vec2 grain = random(ivec2(gl_FragCoord.xy));
  fragColor = vec4(clamp(color + (grain.x - grain.y) / 255.0, 0.0, 1.0), 1.0);
}`, L = [
	76,
	87,
	91
];
function R(e, t = {}) {
	let n = {
		fragment: I,
		colors: {},
		values: {},
		density: .5,
		speed: 1
	}, r = (e) => {
		n.speed = P(e.speed, 1, 0, 4), n.values = { liquid_intensity: P(e.intensity, 1, 0, 2) }, n.colors = {
			colorA: "var(--iro-bg)",
			...Object.fromEntries(L.map((t, n) => [`color${"BCD"[n]}`, `color-mix(in oklab, var(--iro-bg) ${t}%, ${e.colors?.[n] ?? `var(--iro-glow-${n + 1})`})`]))
		};
	};
	r(t);
	let i = T(e, n);
	return i && {
		stop: i.stop,
		update: (e) => {
			r(e), i.refresh();
		}
	};
}
// src/effects/backdrop/pointer.ts
function z(e) {
	let t = (t) => {
		if (t.pointerType === "touch") return;
		let n = e.getBoundingClientRect();
		r.x = t.clientX - n.left, r.y = t.clientY - n.top;
		let i = h(e);
		r.inside = (i === "full" || i === "smooth") && r.x >= 0 && r.y >= 0 && r.x <= n.width && r.y <= n.height;
	}, n = (e) => {
		e.relatedTarget || (r.inside = !1);
	}, r = {
		x: 0,
		y: 0,
		inside: !1,
		stop: () => {
			window.removeEventListener("pointermove", t), document.removeEventListener("pointerout", n);
		}
	};
	return window.addEventListener("pointermove", t, { passive: !0 }), document.addEventListener("pointerout", n), r;
}
// src/effects/backdrop/backdrop.ts
var B = /* @__PURE__ */ new WeakMap();
function V(e, t, n = "div") {
	let r = document.createElement(n);
	return r.className = `iro-backdrop-${t}`, e.appendChild(r), r;
}
function H(e, t, n) {
	let r = V(e, t, "canvas"), i = n(r);
	return i || r.remove(), i;
}
var U = (e) => [e.liquid ? "liquid" : "", ...M.filter((t) => e[t])].join(" ");
function W(e) {
	B.get(e)?.stop(), B.delete(e);
}
function G(e, t = {}) {
	W(e), e.classList.add("iro-backdrop"), e.setAttribute("aria-hidden", "true"), V(e, "glows");
	let n = typeof t.liquid == "object" ? t.liquid : {}, r = t.liquid ? H(e, "liquid", (e) => R(e, n)) : null, i = t.spotlight || t.grid ? z(e) : void 0, a = U(t), o = M.some((e) => t[e]) ? H(e, "layers", (e) => N(e, t, i)) : null;
	return V(e, "grain"), V(e, "vignette"), B.set(e, {
		shape: a,
		liquid: r,
		layers: o,
		stop: () => {
			r?.stop(), o?.stop(), i?.stop(), e.replaceChildren(), e.classList.remove("iro-backdrop");
		}
	}), () => W(e);
}
function K(e, t) {
	let n = B.get(e);
	return !n || n.shape !== U(t) ? G(e, t) : (n.liquid?.update(typeof t.liquid == "object" ? t.liquid : {}), n.layers?.update(t), () => W(e));
}
export { w as a, p as c, F as i, e as l, K as n, h as o, P as r, m as s, G as t };
