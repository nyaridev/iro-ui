import { a as e, c as t, i as n, l as r, n as i, o as a, r as o, s, t as c } from "./backdrop-BcF6iIIq.js";
// src/effects/feedback/animate.ts
var l = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new WeakMap();
async function d(e, t, n, r) {
	let i = l.get(e);
	i || (i = /* @__PURE__ */ new Map(), l.set(e, i)), i.get(t)?.cancel();
	let a = e.animate(n, r);
	i.set(t, a), await a.finished.catch(() => void 0), i.get(t) === a && i.delete(t);
}
function f(e, t) {
	let n = u.get(e);
	if (!n) {
		let { position: t, isolation: r } = getComputedStyle(e), i = {
			position: e.style.position,
			isolation: e.style.isolation
		};
		t === "static" && (e.style.position = "relative"), r !== "isolate" && (e.style.isolation = "isolate"), n = {
			parts: 0,
			undo: () => Object.assign(e.style, i)
		}, u.set(e, n);
	}
	let r = n;
	r.parts++;
	let i = document.createElement("span");
	return i.className = t, i.setAttribute("aria-hidden", "true"), e.appendChild(i), [i, () => {
		i.isConnected && (i.remove(), --r.parts > 0 || (r.undo(), u.delete(e)));
	}];
}
function p(e, t, n) {
	let { width: r, height: i } = e.getBoundingClientRect();
	return Math.min(t, n / Math.max(r, i, 1));
}
function m(e, t) {
	return Array.from({ length: e + 1 }, (n, r) => ({
		...t(r / e),
		easing: "linear"
	}));
}
function h(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
function g(e, n, r, i, a) {
	let o = t(e, r), c = (e) => ({
		outline: `2px solid ${s(o, e)}`,
		outlineOffset: "2px"
	}), l = [c(0)];
	for (let e = 0; e < i; e++) l.push(c(.9), c(e === i - 1 ? 0 : .15));
	return d(e, n, l, { duration: a });
}
// src/effects/feedback/bounce.ts
var _ = {
	full: [
		[
			.1,
			.5,
			1
		],
		[
			.5,
			.77,
			.42
		],
		[
			.77,
			.92,
			.12
		]
	],
	smooth: [[
		0,
		.84,
		.55
	]]
};
function v(e, t) {
	let n = 0, r = 0;
	for (let [i, a, o] of _[t ? "full" : "smooth"]) {
		let t = (e - i) / (a - i);
		t > 0 && t < 1 && (n = o * 4 * t * (1 - t)), e >= a && (r = Math.max(r, Math.sqrt(o) * Math.exp(-(e - a) / .07)));
	}
	return [n, r];
}
async function y(e, t, n, r) {
	for (let t of e.querySelectorAll(":scope > .iro-pool")) for (let e of t.getAnimations()) e.cancel();
	let [i, a] = f(e, "iro-pool"), o = m(48, (e) => {
		let [r, i] = v(e, n);
		return {
			transform: `translateY(${(t * r).toFixed(2)}px) scale(${(.86 + .2 * r + .16 * i).toFixed(3)}, ${(1 + .3 * r).toFixed(3)})`,
			opacity: ((.5 - .3 * r + .5 * i) * h(0, .08, e) * (1 - h(.8, 1, e))).toFixed(3)
		};
	});
	await i.animate(o, { duration: r }).finished.catch(() => void 0), a();
}
async function b(e, t = {}) {
	let n = a(e);
	if (n === "off") return;
	let r = o(t.speed, 1, .25, 4);
	if (n === "reduced") return g(e, "bounce", "var(--iro-accent)", 1, 520 / r);
	let i = n === "full", s = 16 * o(t.height, 1, .25, 3), c = i ? p(e, .01, 1.4) : 0, l = (i ? 900 : 480) / r;
	return y(e, s, i, l), d(e, "bounce", m(48, (e) => {
		let t = s * v(e, i)[0], n = e < .1 ? -8 * Math.sin(Math.PI * e / .1) : 0;
		for (let [t, r, a] of _[i ? "full" : "smooth"]) {
			let i = (e - t) / (r - t);
			i > 0 && i < 1 && (n += 6 * a * (1 - 2 * i) ** 2 * Math.min(1, i * 5));
			let o = e - r;
			o >= 0 && (n -= 11 * Math.sqrt(a) * Math.exp(-o / .035) * Math.cos(o * 42));
		}
		return {
			translate: `0 ${(-t).toFixed(2)}px`,
			scale: `${(1 - c * n * .8).toFixed(4)} ${(1 + c * n).toFixed(4)}`,
			transformOrigin: "50% 100%"
		};
	}), { duration: l });
}
// src/effects/feedback/burst.ts
var x = "M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z", S = 9, C = 16, w = 9, ee = 950, te = 460, ne = 420;
function re(e, t, n, r) {
	return m(28, (i) => {
		let a = 1 - Math.exp(-4.6 * i), o = Math.cos(e) * t * a, s = Math.sin(e) * t * a + 18 * i * i, c = .78 + .22 * Math.sin(r + i * 26);
		return {
			transform: `translate(${o.toFixed(1)}px, ${s.toFixed(1)}px) rotate(${(n * a).toFixed(0)}deg) scale(${(.2 + .8 * h(0, .2, i) - .65 * h(.5, 1, i)).toFixed(3)})`,
			opacity: (h(.02, .1, i) * (1 - h(.55, 1, i)) * c).toFixed(3)
		};
	});
}
function ie(e, t) {
	return m(20, (n) => {
		let r = 1 - (1 - n) ** 3, i = 1 - (1 - Math.max(0, (n - .12) / .88)) ** 2;
		return {
			transform: `rotate(${e.toFixed(3)}rad) translateX(${(t * (.16 + .84 * Math.min(i, r))).toFixed(1)}px) scaleX(${(.84 * Math.max(0, r - i)).toFixed(3)})`,
			opacity: (h(0, .08, n) * (1 - h(.6, 1, n))).toFixed(3)
		};
	});
}
function ae(e) {
	if (a(e) !== "full") return;
	let t = e.getBoundingClientRect(), n = e.closest("[data-iro-style]") ?? document.body, r = Math.min(1.7, Math.max(1, Math.hypot(t.width, t.height) / 48)), i = document.createElement("span");
	i.className = "iro-burst", i.setAttribute("aria-hidden", "true"), i.style.left = `${t.left + t.width / 2}px`, i.style.top = `${t.top + t.height / 2}px`, i.innerHTML = `<i class="iro-burst-bloom"></i>${"<i class=\"iro-burst-ray\"></i>".repeat(w)}${"<i class=\"iro-burst-speck\"></i>".repeat(C)}${`<svg class="iro-burst-star" viewBox="0 0 24 24"><path d="${x}"/></svg>`.repeat(S)}`, n.appendChild(i);
	let [o, ...s] = [...i.children];
	o.animate(m(16, (e) => ({
		transform: `scale(${(r * (.3 + .8 * (1 - (1 - e) ** 3))).toFixed(3)})`,
		opacity: (h(0, .1, e) * (1 - e) ** 1.6).toFixed(3)
	})), {
		duration: ne,
		fill: "both"
	}), s.slice(0, w).forEach((e, t) => {
		let n = (t + .5) / w * 2 * Math.PI + .16 * Math.sin(t * 4), i = (34 + t * 5 % 4 * 6) * r;
		e.style.width = `${i}px`, e.animate(ie(n, i), {
			duration: te,
			fill: "both"
		});
	}), s.slice(w).forEach((e, t) => {
		let n = t - C, [i, a, o] = n >= 0 ? [
			n / S * 2 * Math.PI + .4 + .2 * Math.sin(n * 5),
			30 + n * 5 % 4 * 7,
			(8 + n * 7 % 4 * 2.5) * Math.sqrt(r)
		] : [
			t / C * 2 * Math.PI + .1 + .3 * Math.sin(t * 3),
			18 + t * 7 % 5 * 9,
			2 + t % 3 * .9
		];
		e.style.setProperty("--size", `${o.toFixed(1)}px`);
		let s = (n % 2 ? -1 : 1) * (110 + t * 31 % 90), c = ee - t * 37 % 5 * 60;
		e.animate(re(i, a * r, s, t * 1.9), {
			duration: c,
			fill: "both"
		});
	}), setTimeout(() => i.remove(), 1e3);
}
// src/effects/feedback/confetti.ts
var oe = 110, se = 2.8, ce = 3.4, le = 150, T = {
	side: 420,
	top: 400,
	bottom: 480
}, ue = [
	"accent",
	"spark",
	"pink",
	"yellow",
	"success"
].map((e) => `var(--iro-${e})`), de = 12, E = (e, t) => (.5 + e * (.7548777 + .1031 * t) + t * .5698403) % 1, et = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, D = (e) => .7 + .6 * E(e, 10);
function tt(e, t) {
	let n = -Math.PI / 2 + (E(e, 1) - .5) * 2.3, r = (460 + 620 * E(e, 2)) * D(e), i = (1 - Math.exp(-3.4 * t)) / ce, a = 10 + 22 * E(e, 3), o = 3 + 3 * E(e, 4), s = 1 - Math.exp(-1.6 * t);
	return {
		x: Math.cos(n) * r * i + Math.sin(t * o + e) * a * s,
		y: Math.sin(n) * r * i + le * D(e) * (.7 + .6 * E(e, 5)) * (t - i),
		turn: e + (E(e, 6) - .5) * 9 * t + .5 * Math.sin(t * o + e),
		tip: Math.cos(t * (6 + 9 * E(e, 7)) + e * 2),
		solid: et(0, .05, t) * (1 - et(se * (.55 + .2 * E(e, 8)), se * (.8 + .2 * E(e, 8)), t))
	};
}
function nt(e, t, n, r) {
	let { x: i, y: a, turn: o, tip: s, solid: c } = tt(t, n);
	if (c <= 0) return;
	let l = (e) => r[Math.round((e + 1) / 2 * 11)];
	e.save(), e.translate(i, a), e.globalAlpha = c;
	let u = (6 + 4 * E(t, 9)) * D(t), d = t % 3 == 0 ? u * 1.7 : u;
	e.rotate(o), e.scale(1, Math.sign(s || 1) * Math.max(Math.abs(s), .08)), e.fillStyle = l(s), e.beginPath(), t % 5 == 4 ? e.arc(0, 0, u / 2, 0, 2 * Math.PI) : e.rect(-d / 2, -u / 2, d, t % 3 == 0 ? u * .55 : u), e.fill(), e.restore();
}
function rt(e) {
	if (a(e) !== "full") return;
	let n = e.getBoundingClientRect(), r = document.createElement("canvas"), i = r.getContext("2d");
	if (!i) return;
	let o = ue.map((n) => {
		let r = t(e, n);
		return Array.from({ length: de }, (e, t) => s(function(e, t) {
			let n = t > 0 ? .66 + .34 * t : .6 - .12 * t, r = .45 * et(.82, 1, t);
			return e.map((e) => Math.round(e * n + (255 - e * n) * r));
		}(r, t / 11 * 2 - 1)));
	}), [c, l] = [n.left + n.width / 2, n.top + n.height / 2], [u, d] = [T.side * 2, T.top + T.bottom], f = Math.min(devicePixelRatio || 1, 2);
	r.className = "iro-confetti", r.setAttribute("aria-hidden", "true"), r.width = u * f, r.height = d * f, Object.assign(r.style, {
		left: `${c - T.side}px`,
		top: `${l - T.top}px`,
		width: `${u}px`
	}), document.body.appendChild(r);
	let p = performance.now(), m = Array.from({ length: oe }, (e, t) => t).sort((e, t) => D(e) - D(t)), h = () => {
		let e = (performance.now() - p) / 1e3;
		if (e >= se) return r.remove();
		i.setTransform(f, 0, 0, f, T.side * f, T.top * f), i.clearRect(-T.side, -T.top, u, d);
		for (let t of m) nt(i, t, e, o[t % o.length]);
		requestAnimationFrame(h);
	};
	h();
}
// src/effects/feedback/flash.ts
async function it(e, n = {}) {
	let r = a(e);
	if (r === "off") return;
	let i = o(n.speed, 1, .25, 4);
	for (let t of e.querySelectorAll(":scope > .iro-sweep, :scope > .iro-sweep > .iro-stroke")) for (let e of t.getAnimations()) e.cancel();
	let [c, l] = f(e, "iro-under iro-sweep"), u = t(e, n.color ?? "var(--iro-yellow)"), d = (e) => s(u, e);
	if (r === "reduced") return c.style.backgroundColor = d(.26), await c.animate([
		{
			opacity: 0,
			offset: 0
		},
		{
			opacity: 1,
			offset: .12,
			easing: "ease-out"
		},
		{
			opacity: 0,
			offset: 1
		}
	], { duration: 1200 / i }).finished.catch(() => void 0), l();
	let p = document.createElement("span");
	p.className = "iro-stroke", p.style.backgroundImage = `linear-gradient(100deg, ${d(0)} 2%, ${d(.17)} 22%, ${d(.24)} 62%, ${d(.6)} 67%, ${d(0)} 69%)`, c.appendChild(p);
	let g = m(48, (e) => ({
		transform: `translateX(${(-70 + 45 * (1 - (1 - Math.min(1, e / .32)) ** 2.4) + 4 * e + 66 * h(.42, 1.06, e) ** 1.3).toFixed(2)}%)`,
		opacity: (1 - h(.62, 1, e)).toFixed(3)
	}));
	await p.animate(g, { duration: (r === "full" ? 1250 : 1e3) / i }).finished.catch(() => void 0), l();
}
// src/effects/feedback/light.ts
function at(e, n, r = 1) {
	let i = t(e, n), a = getComputedStyle(e).boxShadow, o = a && a !== "none" ? `, ${a}` : "", c = (e) => s(i, Math.min(e * r, 1));
	return {
		glow: (e, t, n) => [
			`0 0 ${(e * .35).toFixed(1)}px ${(t * .5).toFixed(1)}px ${c(n * .5)}`,
			`0 0 ${e.toFixed(1)}px ${t.toFixed(1)}px ${c(n * .32)}`,
			`0 0 ${(e * 2.6).toFixed(1)}px ${(t * 1.5).toFixed(1)}px ${c(n * .18)}`,
			`inset 0 0 ${(e * .8).toFixed(1)}px 0px ${c(n * .2)}${o}`
		].join(", "),
		waves: (e, t, n = .3) => [`0 0 0 1.5px ${c(e)}`, ...t.map(([e, t]) => `0 0 ${(1 + e * n).toFixed(1)}px ${e.toFixed(1)}px ${c(t)}`)].join(", ") + o,
		struck: (e, t, n) => `0 0 0 1.5px ${c(e)}, inset ${(-15 * t).toFixed(1)}px 0 18px -8px ${c(n)}${o}`
	};
}
async function ot(e, n, r, i, a, o) {
	for (let t of e.querySelectorAll(":scope > .iro-under > .iro-sheen")) for (let e of t.getAnimations()) e.cancel();
	let [c, l] = f(e, "iro-under"), u = document.createElement("span");
	u.className = "iro-sheen";
	let d = t(e, n);
	u.style.backgroundImage = `linear-gradient(105deg, ${s(d, 0)} 25%, ${s(d, r)} 50%, ${s(d, 0)} 75%)`, c.appendChild(u);
	let p = m(30, (e) => ({ transform: `translateX(${(-100 + 200 * h(a, o, e)).toFixed(1)}%)` }));
	await u.animate(p, {
		duration: i,
		fill: "both"
	}).finished.catch(() => void 0), l();
}
function O(e, t, n) {
	let r = Math.min(1, Math.max(0, e));
	return [t * (1 - (1 - r) ** 2.6), n * Math.min(1, r * 12) * (1 - r) ** 1.5];
}
// src/effects/feedback/heartbeat.ts
var st = "M12 20.6C5.4 15.9 2.6 12.6 2.6 8.9 2.6 6 4.8 3.9 7.5 3.9c1.8 0 3.5.9 4.5 2.5 1-1.6 2.7-2.5 4.5-2.5 2.7 0 4.9 2.1 4.9 5 0 3.7-2.8 7-9.4 11.7z", ct = [
	2,
	0,
	4,
	1,
	5,
	3
], lt = .13, ut = .36, dt = (e, t) => Math.exp(-(((e - t) / (e < t ? .055 : .1)) ** 2));
async function en(e, n, r, i) {
	let [a, o] = f(e, "iro-under iro-flush"), c = t(e, n);
	a.style.backgroundImage = `radial-gradient(120% 130% at 50% 60%, ${s(c, .34)}, ${s(c, .12)} 60%, ${s(c, .05)})`;
	let l = m(30, (e) => ({ opacity: i(e).toFixed(3) }));
	await a.animate(l, { duration: r }).finished.catch(() => void 0), o();
}
function tn(e, n, r) {
	let i = e.getBoundingClientRect(), a = document.createElement("span");
	a.className = "iro-burst", a.setAttribute("aria-hidden", "true"), Object.assign(a.style, {
		left: `${i.left + i.width / 2}px`,
		top: `${i.top}px`
	}), a.innerHTML = `<svg class="iro-heart" viewBox="0 0 24 24"><path d="${st}"/></svg>`.repeat(ct.length), (e.closest("[data-iro-style]") ?? document.body).appendChild(a);
	let o = s(t(e, n)), c = Math.min(i.width * .7, 110), l = [...a.children].map((e, t) => {
		let n = e, i = ((t + .5) / ct.length - .5) * c, a = 9 + t * 7 % 4 * 2, s = 34 + t * 11 % 5 * 9;
		n.style.setProperty("--size", `${a}px`), n.style.color = o;
		let l = m(28, (e) => {
			let n = Math.sin(e * 5 + t * 2.1) * 5 * e, r = h(0, .2, e) * (1 + .25 * Math.sin(Math.PI * h(.05, .4, e)));
			return {
				transform: `translate(${(i + n).toFixed(1)}px, ${(6 - s * (1 - (1 - e) ** 1.9)).toFixed(1)}px) rotate(${(Math.cos(e * 5 + t * 2.1) * 14).toFixed(1)}deg) scale(${r.toFixed(3)})`,
				opacity: (h(0, .12, e) * (1 - h(.5, 1, e))).toFixed(3)
			};
		}), u = {
			duration: (900 + t % 3 * 130) / r,
			delay: (100 + ct[t] * 60) / r
		};
		return n.animate(l, {
			...u,
			fill: "both"
		}).finished;
	});
	Promise.allSettled(l).then(() => a.remove());
}
async function nn(e, t = {}) {
	let n = a(e);
	if (n === "off") return;
	let r = o(t.speed, 1, .25, 4), i = t.color ?? "var(--iro-pink)", s = n === "full", c = (n === "reduced" ? 900 : 1e3) / r, l = (e) => (dt(e, lt) + .6 * dt(e, ut)) * h(0, .05, e), u = (e) => Math.max(l(e), .55 * h(.05, lt, e)) * (1 - h(.45, 1, e));
	for (let t of e.querySelectorAll(":scope > .iro-flush")) for (let e of t.getAnimations()) e.cancel();
	let f = en(e, i, c, u);
	if (n === "reduced") return f;
	s && tn(e, i, r);
	let { waves: g } = at(e, i), _ = p(e, s ? .075 : .035, s ? 10 : 5), v = s ? 16 : 7;
	await d(e, "heartbeat", m(50, (e) => ({
		scale: (1 + _ * (l(e) - .14 * dt(e, .24)) * (1 - h(.62, .9, e))).toFixed(4),
		boxShadow: g(.6 * u(e), [O((e - lt + .03) / .55, v, .34), O((e - ut + .03) / .6, v * .75, .24)])
	})), { duration: c });
}
// src/effects/feedback/pulse.ts
async function rn(e, t = {}) {
	let n = a(e);
	if (n === "off") return;
	let r = o(t.speed, 1, .25, 4), i = o(t.strength, 1, .25, 3), s = Math.round(o(t.count, 1, 1, 3)), { glow: c, waves: l } = at(e, t.color ?? "var(--iro-spark)", i);
	if (n === "reduced") return d(e, "pulse", [
		{ boxShadow: c(18, 2, 0) },
		{ boxShadow: c(18, 2, 1) },
		{ boxShadow: c(18, 2, 0) }
	], {
		duration: 700 / r,
		iterations: s
	});
	let u = (n === "full" ? 22 : 10) * i;
	return d(e, "pulse", m(44, (e) => ({ boxShadow: l(.85 * h(0, .07, e) * (1 - h(.3, .9, e)), [O((e - .03) / .72, u, .34), O((e - .24) / .74, u * .72, .3)]) })), {
		duration: (n === "full" ? 1150 : 800) / r,
		iterations: s
	});
}
// src/effects/feedback/shake.ts
async function an(e, t = {}) {
	let n = a(e);
	if (n === "off") return;
	let r = o(t.speed, 1, .25, 4);
	if (n === "reduced") return g(e, "shake", "var(--iro-danger)", 2, 640 / r);
	let i = o(t.strength, 1, .25, 3), s = n === "full", c = s ? 4.5 : 3, l = (s ? 11 : 5) * i, u = s ? p(e, .02, 2.5) * (180 / Math.PI) * i : 0, { struck: f } = at(e, "var(--iro-danger)");
	return d(e, "shake", m(36, (e) => {
		let t = (1 - e) ** 1.7, n = e * c * 2 * Math.PI, r = Math.sin(n);
		return {
			translate: `${(l * r * t).toFixed(2)}px 0`,
			rotate: `${(u * Math.sin(n - .7) * t * h(0, .08, e)).toFixed(3)}deg`,
			boxShadow: f(.8 * h(0, .08, e) * (1 - h(.3, 1, e)), Math.max(-1, Math.min(1, r * 3)), .85 * Math.abs(r) * t ** .6)
		};
	}), { duration: (s ? 560 : 380) / r });
}
// src/effects/feedback/success.ts
var on = .4, sn = .55, cn = 7, ln = (e) => {
	let t = Math.min(1, e / on);
	return t * t * (2.1 - 1.1 * t);
};
function un(e) {
	let [t, n] = [e.offsetWidth, e.offsetHeight], r = parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, i = Math.max(0, Math.min(r, t / 2, n / 2) - .75), [a, o, s, c] = [
		.75,
		.75,
		t - .75,
		n - .75
	], l = t / 2;
	return {
		size: [t, n],
		paths: [`M${l} ${o}H${s - i}A${i} ${i} 0 0 1 ${s} ${o + i}V${c - i}A${i} ${i} 0 0 1 ${s - i} ${c}H${l}`, `M${l} ${o}H${a + i}A${i} ${i} 0 0 0 ${a} ${o + i}V${c - i}A${i} ${i} 0 0 0 ${a + i} ${c}H${l}`]
	};
}
async function dn(e, n, r) {
	let { size: i, paths: a } = un(e), [o, c] = f(e, "iro-trace");
	Object.assign(o.style, {
		left: `${-e.clientLeft}px`,
		top: `${-e.clientTop}px`
	});
	let l = Array.from({ length: 8 }, (e, t) => t);
	o.innerHTML = `<svg width="${i[0]}" height="${i[1]}">${a.map((e) => l.map((t) => `<path pathLength="1" d="${e}" stroke-width="${t ? 1.1 + 1.5 * t / cn : 1.5}"/>`).join("")).join("")}</svg>`;
	let u = o.firstElementChild;
	u.style.color = s(t(e, n));
	let d = [...u.querySelectorAll("path")].map((e, t) => {
		let n = t % 8;
		return e.style.opacity = n ? "0.34" : "0.4", e.animate(m(40, (e) => {
			let t = ln(e), r = sn * (1 - (n - 1) / cn) * (1 - h(on, .56, e)), i = n ? Math.max(0, t - r) : 0;
			return {
				strokeDasharray: `${(t - i).toFixed(4)} 3`,
				strokeDashoffset: `${(-i).toFixed(4)}`,
				strokeOpacity: +(t - i > .002)
			};
		}), { duration: r }).finished;
	}), p = u.animate(m(24, (e) => ({ opacity: h(0, .05, e) * (1 - h(.44, .86, e)) })), { duration: r });
	await Promise.all([p.finished, ...d]).catch(() => void 0), c();
}
async function er(e, t = {}) {
	let n = a(e);
	if (n === "off") return;
	let r = o(t.speed, 1, .25, 4), i = t.color ?? "var(--iro-success)", { glow: s, waves: c } = at(e, i);
	if (n === "reduced") return d(e, "success", [
		{ boxShadow: s(16, 2, 0) },
		{ boxShadow: s(16, 2, 1) },
		{ boxShadow: s(16, 2, 0) }
	], { duration: 700 / r });
	let l = n === "full", u = l ? p(e, .035, 9) : p(e, .014, 4), f = l ? 18 : 8, h = (l ? 1050 : 800) / r;
	for (let t of e.querySelectorAll(":scope > .iro-trace *")) for (let e of t.getAnimations()) e.cancel();
	return dn(e, i, h), ot(e, i, .2, h, .34, .8200000000000001), d(e, "success", m(48, (e) => {
		let t = Math.max(0, e - on + .02), n = Math.exp(-t * 8.5) * Math.sin(t * 15) * 1.65;
		return {
			scale: (1 + u * n).toFixed(4),
			boxShadow: c(0, [O(t / .6, f, .3), O((t - .05) / .6, f * .5, .2)], .7)
		};
	}), { duration: h });
}
// src/effects/feedback/tap.ts
async function tr(e, t = {}) {
	let r = a(e);
	if (r === "off") return;
	let i = o(t.speed, 1, .25, 4), s = e.getBoundingClientRect(), c = n(t.from, s), l = c.x - s.left, u = c.y - s.top, g = Math.hypot(Math.max(l, s.width - l), Math.max(u, s.height - u)), [_, v] = f(e, "iro-tap"), y = document.createElement("span");
	y.className = "iro-tap-ink", Object.assign(y.style, {
		left: `${l - g}px`,
		top: `${u - g}px`,
		width: `${2 * g}px`,
		height: `${2 * g}px`
	}), _.appendChild(y);
	let b = .4 + .6 * p(e, 1, 60), x = r === "reduced" ? [
		{ opacity: 0 },
		{ opacity: .16 * b },
		{ opacity: 0 }
	] : [
		{
			transform: "scale(0.05)",
			opacity: .75 * b,
			easing: "cubic-bezier(0.2, 0.55, 0.35, 1)"
		},
		{
			transform: "scale(0.95)",
			opacity: .42 * b,
			offset: .6,
			easing: "ease-out"
		},
		{
			transform: "scale(1.2)",
			opacity: 0
		}
	];
	r === "reduced" && (y.style.background = "currentColor");
	let S = (r === "full" ? 720 : 460) / i;
	if (r === "full") {
		let t = p(e, .03, 3);
		d(e, "tap", m(24, (e) => ({ scale: (1 - t * h(0, .12, e) * (1 - h(.14, .5, e))).toFixed(4) })), { duration: S });
	}
	await y.animate(x, { duration: S }).finished.catch(() => void 0), v();
}
// src/effects/feedback/wiggle.ts
async function nr(e, t = {}) {
	let n = a(e);
	if (n === "off") return;
	let r = o(t.speed, 1, .25, 4);
	if (n === "reduced") return g(e, "wiggle", "var(--iro-accent)", 1, 520 / r);
	let i = n === "full", s = p(e, i ? .1 : .044, i ? 10 : 4.5) * (180 / Math.PI), c = i ? p(e, .04, 8) : 0, l = (i ? 760 : 480) / r;
	return ot(e, "var(--iro-accent)", .26, l, .08, .72), d(e, "wiggle", m(40, (e) => ({
		rotate: `${(-s * Math.sin(e * 3.25 * 2 * Math.PI) * (1 - e) ** 1.5).toFixed(3)}deg`,
		scale: (1 + c * h(0, .12, e) * (1 - h(.6, 1, e))).toFixed(4)
	})), { duration: l });
}
var rr = "#version 300 es\nlayout(location = 0) in vec2 corner;\nlayout(location = 1) in vec4 line;\nlayout(location = 2) in vec2 girth;\nlayout(location = 3) in vec4 tint;\nuniform vec2 canvasFrom, canvasSize;\nout vec2 at;\nflat out vec4 ends;\nflat out vec2 wide;\nflat out vec4 color;\nvoid main() {\n  float room = girth.x * 0.5 + girth.y + 1.0;\n  vec2 way = line.zw - line.xy;\n  float far = length(way);\n  way = far > 0.001 ? way / far : vec2(1.0, 0.0);\n  vec2 middle = (line.xy + line.zw) * 0.5;\n  at = middle + way * corner.x * (far * 0.5 + room) + vec2(-way.y, way.x) * corner.y * room;\n  ends = line;\n  wide = girth;\n  color = tint;\n  vec2 place = (at - canvasFrom) / canvasSize * 2.0 - 1.0;\n  gl_Position = vec4(place.x, -place.y, 0.0, 1.0);\n}", ir = "#version 300 es\nprecision highp float;\nuniform float ratio;\nin vec2 at;\nflat in vec4 ends;\nflat in vec2 wide;\nflat in vec4 color;\nout vec4 fragColor;\nvoid main() {\n  vec2 way = ends.zw - ends.xy;\n  float along = clamp(dot(at - ends.xy, way) / max(dot(way, way), 0.0001), 0.0, 1.0);\n  float far = length(at - ends.xy - way * along);\n  // Thinner than a pixel, it fades instead of breaking up; its tail thins out behind it.\n  float half_ = wide.x * 0.5 * mix(0.35, 1.0, along);\n  float body = clamp((half_ - far) * ratio + 0.5, 0.0, 1.0) * min(half_ * 2.0 * ratio, 1.0);\n  float glow = wide.y > 0.0 ? 0.35 * exp(-4.0 * far * far / (wide.y * wide.y)) : 0.0;\n  float a = color.a * max(body, glow) * mix(0.25, 1.0, along);\n  fragColor = vec4(color.rgb * a, a);\n}";
function ar(e) {
	let t = e.createProgram();
	for (let [n, r] of [[e.VERTEX_SHADER, rr], [e.FRAGMENT_SHADER, ir]]) {
		let i = e.createShader(n);
		e.shaderSource(i, r), e.compileShader(i), e.attachShader(t, i), e.deleteShader(i);
	}
	if (e.linkProgram(t), !e.getProgramParameter(t, e.LINK_STATUS)) return null;
	let n = e.createVertexArray();
	e.bindVertexArray(n), e.bindBuffer(e.ARRAY_BUFFER, e.createBuffer()), e.bufferData(e.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		1,
		-1,
		-1,
		1,
		1,
		1
	]), e.STATIC_DRAW), e.enableVertexAttribArray(0), e.vertexAttribPointer(0, 2, e.FLOAT, !1, 0, 0);
	let r = e.createBuffer();
	e.bindBuffer(e.ARRAY_BUFFER, r);
	for (let [t, n, r] of [
		[
			1,
			4,
			0
		],
		[
			2,
			2,
			4
		],
		[
			3,
			4,
			6
		]
	]) e.enableVertexAttribArray(t), e.vertexAttribPointer(t, n, e.FLOAT, !1, 40, r * 4), e.vertexAttribDivisor(t, 1);
	e.bindVertexArray(null);
	let i = (n) => {
		let r = e.getParameter(e.CURRENT_PROGRAM);
		e.useProgram(t), n(), e.useProgram(r);
	};
	return {
		place: (n, r, a) => i(() => {
			e.uniform2f(e.getUniformLocation(t, "canvasFrom"), n[0], n[1]), e.uniform2f(e.getUniformLocation(t, "canvasSize"), r[0], r[1]), e.uniform1f(e.getUniformLocation(t, "ratio"), a);
		}),
		draw: (t, a) => {
			a && i(() => {
				e.bindVertexArray(n), e.bindBuffer(e.ARRAY_BUFFER, r), e.bufferData(e.ARRAY_BUFFER, t.subarray(0, a * 10), e.DYNAMIC_DRAW), e.enable(e.BLEND), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA), e.drawArraysInstanced(e.TRIANGLE_STRIP, 0, 4, a), e.disable(e.BLEND), e.bindVertexArray(null);
			});
		}
	};
}
// src/effects/window/state.ts
var or = ["clip-path", "opacity"], k = /* @__PURE__ */ new WeakMap(), A = /* @__PURE__ */ new WeakMap(), sr = (e) => Math.min(1, Math.max(0, e));
function j(e) {
	cancelAnimationFrame(k.get(e) ?? 0);
	let t = (A.get(e) ?? 0) + 1;
	return A.set(e, t), t;
}
function cr(e) {
	for (let t of or) e.style.removeProperty(t);
}
function lr(e) {
	j(e), e.dataset.iroReveal = "closed", cr(e), e.style.clipPath = "circle(0px at 50% 50%)", e.style.opacity = "0";
}
function ur(e, t, n) {
	let r = j(e), i = () => A.get(e) === r;
	return new Promise((r) => {
		let a = performance.now(), o = !1, s = () => {
			if (!o) {
				if (o = !0, !i()) return r(!1);
				cancelAnimationFrame(k.get(e) ?? 0), n(1), r(!0);
			}
		}, c = (l) => {
			if (o) return;
			if (!i()) return o = !0, r(!1);
			let u = sr((l - a) / t);
			n(u), u < 1 ? k.set(e, requestAnimationFrame(c)) : s();
		};
		k.set(e, requestAnimationFrame(c)), setTimeout(s, t + 500);
	});
}
async function M(e, t, n, r, i) {
	let s = t === "open";
	if (!function(e, t) {
		let n = e.dataset.iroReveal ?? "open";
		return !(t === "closing" ? n === "closed" || n === "closing" : n === "open" || n === "opening") && (j(e), e.dataset.iroReveal = t, !0);
	}(e, s ? "opening" : "closing")) return;
	let c = () => s ? function(e) {
		j(e), e.dataset.iroReveal = "open", cr(e);
	}(e) : lr(e);
	cr(e), s && (e.style.opacity = "0");
	let l = a(e), u = o(n.speed, 1, .25, 4);
	if ((l === "off" || l === "reduced") && i?.(), l === "off") return c();
	l === "reduced" ? await ur(e, (s ? 180 : 140) / u, (t) => e.style.opacity = String(s ? t : 1 - t)) && c() : await r(l === "full", u) && c();
}
function dr(e) {
	lr(e);
}
// src/effects/window/glsl.ts
var N = "#version 300 es\nin vec2 position;\nvoid main() { gl_Position = vec4(position, 0.0, 1.0); }", P = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D shot;
/** The window's size, and where the window and the canvas start: all in CSS pixels. */
uniform vec2 size;
uniform vec2 shotInset;
uniform vec2 shotSize;
uniform vec2 canvasFrom;
uniform vec2 canvasSize;
/** Canvas pixels per CSS pixel. */
uniform float ratio;
/** The window's corner radius. */
uniform float corner;
/** 1 on a dark look. */
uniform float dark;
/** 1 in full motion, 0 in smooth. */
uniform float full;
/** A new number every time it plays. */
uniform float seed;
uniform vec3 bg, fg, accent, spark, glow1, glow2, glow3;
out vec4 fragColor;

const float PI = 3.14159265;

float sat(float x) { return clamp(x, 0.0, 1.0); }
float between(float a, float b, float x) { return sat((x - a) / (b - a)); }

/** The window's picture at px, its shadow included; clear beyond. */
vec4 picture(vec2 px) {
  vec2 at = (px + shotInset) / shotSize;
  return texture(shot, at) * step(0.0, min(min(at.x, at.y), min(1.0 - at.x, 1.0 - at.y)));
}

/** The same from a smaller copy (0 the picture itself, 1 half its size…), for where neighbors land far apart. */
vec4 picture(vec2 px, float level) {
  vec2 at = (px + shotInset) / shotSize;
  return textureLod(shot, at, level) * step(0.0, min(min(at.x, at.y), min(1.0 - at.x, 1.0 - at.y)));
}

/** Pixels from the window's rounded edge: under zero inside. */
float edgeOf(vec2 px) {
  vec2 q = abs(px - size * 0.5) - size * 0.5 + corner;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
}

vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }

/** Light added on top: it brightens what's there, and shows on nothing as itself. */
vec4 lit(vec4 under, vec3 light) {
  return vec4(under.rgb + light, max(under.a, min(max(light.r, max(light.g, light.b)), 1.0)));
}

${r}`, F = "\nvoid main() {\n  vec2 px = canvasFrom + vec2(gl_FragCoord.x / ratio, canvasSize.y - gl_FragCoord.y / ratio);\n  vec4 color = max(effect(px), 0.0);\n  color.a = min(color.a, 1.0);\n  // A premultiplied color never outshines its alpha: what's brighter than white stays white.\n  fragColor = vec4(min(color.rgb, color.a), color.a);\n}", ei = /* @__PURE__ */ new Map(), ti = (e) => e.trim().replace(/^["']|["']$/g, "");
function ni(e) {
	return [...e.matchAll(/U\+([0-9A-F?]+)(?:-([0-9A-F]+))?/gi)].map(([, e, t]) => [Number.parseInt(e.replaceAll("?", "0"), 16), Number.parseInt(t ?? e.replaceAll("?", "F"), 16)]);
}
function* ri(e, t) {
	for (let n of e) if (n instanceof CSSFontFaceRule) {
		let { style: e } = n, r = /url\(["']?([^"')]+)["']?\)/.exec(e.getPropertyValue("src"))?.[1];
		if (!r) continue;
		let i = e.getPropertyValue("unicode-range");
		yield {
			family: ti(e.getPropertyValue("font-family")),
			descriptors: [
				"font-family",
				"font-style",
				"font-weight",
				"font-stretch",
				"unicode-range"
			].map((t) => [t, e.getPropertyValue(t)]).flatMap(([e, t]) => t ? `${e}:${t};` : []).join(""),
			url: new URL(r, t).href,
			ranges: ni(i)
		};
	} else n instanceof CSSImportRule ? n.styleSheet && (yield* ii(n.styleSheet)) : "cssRules" in n && (yield* ri(n.cssRules, t));
}
function* ii(e) {
	try {
		yield* ri(e.cssRules, e.href ?? document.baseURI);
	} catch {}
}
function ai(e) {
	let t = ei.get(e);
	return t || ((t = fetch(e).then((t) => t.ok ? t.blob() : Promise.reject(Error(e))).then((e) => new Promise((t, n) => {
		let r = new FileReader();
		r.onload = () => t(r.result), r.onerror = () => n(r.error), r.readAsDataURL(e);
	}))).catch(() => ei.delete(e)), ei.set(e, t)), t;
}
async function oi(e) {
	let t = [];
	for (let n of [...document.styleSheets, ...document.adoptedStyleSheets]) for (let r of ii(n)) {
		let n = e.get(r.family);
		if (!n) continue;
		let i = (e) => r.ranges.some(([t, n]) => e >= t && e <= n);
		(!r.ranges.length || [...n].some(i)) && t.push(r);
	}
	let n = t.map(async ({ descriptors: e, url: t }) => ai(t).then((t) => `@font-face{${e}src:url(${t})}`, () => ""));
	return (await Promise.all(n)).join("");
}
// src/effects/window/picture/properties.ts
var si = (e) => e.trim().split(/\s+/), I = (e) => [
	"top",
	"right",
	"bottom",
	"left"
].map((t) => e.replace("*", t)).join(" "), ci = si("\n  color direction font-family font-feature-settings font-kerning font-optical-sizing font-size font-stretch font-style\n  font-variant-caps font-variant-east-asian font-variant-ligatures font-variant-numeric font-variation-settings\n  font-weight hyphens letter-spacing line-height list-style-position list-style-type overflow-wrap tab-size text-align\n  text-indent text-rendering text-shadow text-transform text-wrap-mode text-wrap-style visibility white-space-collapse\n  word-break word-spacing writing-mode border-collapse border-spacing -webkit-text-fill-color\n  -webkit-text-stroke-color -webkit-text-stroke-width\n"), li = si(`
  display position ${I("*")} z-index float clear box-sizing width height min-width min-height max-width max-height
  aspect-ratio ${I("margin-*")} ${I("padding-*")}
  ${I("border-*-width")} ${I("border-*-style")} ${I("border-*-color")}
  border-top-left-radius border-top-right-radius border-bottom-right-radius border-bottom-left-radius corner-shape
  background-color background-image background-position-x background-position-y background-size background-repeat
  background-origin background-clip background-attachment background-blend-mode
  box-shadow opacity overflow-x overflow-y clip-path filter backdrop-filter mix-blend-mode isolation
  mask-image mask-position mask-size mask-repeat mask-origin mask-clip mask-composite mask-mode
  transform transform-origin transform-style translate rotate scale perspective perspective-origin backface-visibility
  flex-direction flex-wrap flex-grow flex-shrink flex-basis order
  align-items align-self align-content justify-content justify-items justify-self row-gap column-gap
  grid-template-columns grid-template-rows grid-template-areas grid-auto-flow grid-auto-columns grid-auto-rows
  grid-row-start grid-row-end grid-column-start grid-column-end
  outline-width outline-style outline-color outline-offset
  text-decoration-line text-decoration-style text-decoration-color text-decoration-thickness text-underline-offset
  text-overflow vertical-align object-fit object-position unicode-bidi column-count column-width
  -webkit-line-clamp -webkit-box-orient
`), ui = si("\n  fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-dasharray\n  stroke-dashoffset stop-color stop-opacity paint-order vector-effect transform transform-origin transform-box\n  opacity display visibility translate rotate scale filter mix-blend-mode text-anchor dominant-baseline\n  font-family font-size font-weight color clip-path\n  mask-image mask-position mask-size mask-repeat mask-origin mask-clip mask-composite mask-mode\n"), di = "http://www.w3.org/1999/xhtml", ea = 120, ta = 1200, L = null, na = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, R = (e) => e.replace(na, "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll("\"", "&quot;");
function ra() {
	if (L) return L;
	let e = document.createElement("div");
	e.style.all = "initial", document.body.appendChild(e);
	let t = getComputedStyle(e);
	return L = new Map([...ci, ...li].map((e) => [e, t.getPropertyValue(e)])), e.remove(), L;
}
function ia(e, t) {
	let n = `iro-file-${[...e].reduce((e, t) => Math.imul(e, 31) + t.charCodeAt(0) >>> 0, 7)}-`;
	return t.files.has(n) || t.files.set(n, ai(e).catch(() => "data:,")), n;
}
var aa = (e, t) => e.replace(/url\("(?!data:|#)([^"]+)"\)/g, (e, n) => `url("${ia(n, t)}")`);
function oa(e, t, n) {
	let r = ra(), i = "";
	for (let n of ci) {
		let a = e.getPropertyValue(n);
		a !== (t ? t.getPropertyValue(n) : r.get(n)) && (i += `${n}:${a};`);
	}
	for (let t of li) {
		let a = e.getPropertyValue(t);
		a !== r.get(t) && (i += `${t}:${a.includes("url(") ? aa(a, n) : a};`);
	}
	return i;
}
function sa(e, t, n) {
	for (let r of t.fontFamily.split(",").map(ti)) {
		let t = n.fonts.get(r);
		t || (t = /* @__PURE__ */ new Set(), n.fonts.set(r, t));
		for (let n of e) t.add(n.codePointAt(0) ?? 0), t.add(n.toUpperCase().codePointAt(0) ?? 0);
	}
}
var z = (e, t) => `<div style="${R(e)}">${t}</div>`;
function B(e, t, n) {
	return sa(e, t, n), R(e);
}
function ca(e, t, n, r) {
	let i = getComputedStyle(e, t), { content: a } = i;
	if (a === "none" || a === "normal" || i.display === "none") return "";
	let o = /^"((?:[^"\\]|\\.)*)"/.exec(a)?.[1].replace(/\\(.)/g, "$1") ?? "";
	return z(oa(i, n, r), B(o, i, r));
}
function la(e, t, n) {
	if (e instanceof HTMLSelectElement) return B(e.selectedOptions[0]?.label ?? "", t, n);
	let r = e instanceof HTMLInputElement && e.type === "password" ? "•".repeat(e.value.length) : e.value;
	if (r) return B(r, t, n);
	let i = getComputedStyle(e, "::placeholder");
	return `<span style="${R(`color:${i.color};-webkit-text-fill-color:${i.color};opacity:${i.opacity}`)}">${B(e.placeholder, t, n)}</span>`;
}
function ua(t, n) {
	try {
		if (t instanceof HTMLImageElement) {
			let e = t.currentSrc || t.src;
			return e && (e.startsWith("data:") ? e : ia(e, n));
		}
		if (t instanceof HTMLCanvasElement) return e(t), t.toDataURL();
		let r = document.createElement("canvas");
		return r.width = t.videoWidth, r.height = t.videoHeight, r.getContext("2d")?.drawImage(t, 0, 0), r.toDataURL();
	} catch {
		return "";
	}
}
function da(e) {
	let t = e.cloneNode(!0), n = t.querySelectorAll("*");
	return e.querySelectorAll("*").forEach((e, t) => {
		let r = getComputedStyle(e), i = ui.map((e) => `${e}:${r.getPropertyValue(e)}`).join(";");
		n[t].setAttribute("style", i);
	}), t.removeAttribute("class"), new XMLSerializer().serializeToString(t);
}
function eo(e, t, n, r = "") {
	let i = getComputedStyle(e);
	if (i.display === "none") return "";
	let a = oa(i, t, n);
	if (e instanceof SVGSVGElement) {
		let t = [
			"fill",
			"stroke",
			"stroke-width",
			"stroke-linecap",
			"stroke-linejoin"
		].map((e) => `${e}:${i.getPropertyValue(e)};`).join("");
		return da(e).replace(/^<svg([^>]*?)(?:\sstyle="[^"]*")?([^>]*)>/, (e, n, i) => `<svg${n}${i} style="${R(a + t + r)}">`);
	}
	let o = "";
	if (e instanceof HTMLElement) {
		(e.scrollTop || e.scrollLeft) && (o = `translate:${-e.scrollLeft}px ${-e.scrollTop}px;`);
		let { borderLeftWidth: t, borderRightWidth: n, paddingRight: r, overflowY: s } = i, c = e.offsetWidth - e.clientWidth - parseFloat(t) - parseFloat(n);
		/auto|scroll/.test(s) && (c > 0 && i.boxSizing === "border-box" && (a += `padding-right:${parseFloat(r) + c}px;`), a += "overflow:hidden;");
	}
	if (i.position === "sticky" && (a += "position:relative;inset:auto;"), a += r, e instanceof HTMLBRElement) return "<br/>";
	if (e instanceof HTMLCanvasElement || e instanceof HTMLImageElement || e instanceof HTMLVideoElement) {
		let t = ua(e, n);
		return t ? `<img alt="" src="${R(t)}" style="${R(a)}"/>` : z(a, "");
	}
	if (e instanceof HTMLTextAreaElement) return z(`${a}white-space:pre-wrap;`, `<div style="${o}">${la(e, i, n)}</div>`);
	if (e instanceof HTMLInputElement || e instanceof HTMLSelectElement) {
		let t = i.display.startsWith("inline") ? "inline-flex" : "flex";
		return z(`${a}display:${t};align-items:center;white-space:pre;overflow:hidden;`, la(e, i, n));
	}
	let s = ca(e, "::before", i, n);
	for (let t of (e.shadowRoot ?? e).childNodes) t instanceof Text ? s += B(t.data, i, n) : t instanceof Element && (s += eo(t, i, n, o));
	return s += ca(e, "::after", i, n), z(a, s);
}
function to(e) {
	let t = e.boxShadow.replace(/[\w-]+\([^)]*\)/g, "").split(",").map((e) => {
		if (e.includes("inset")) return 0;
		let [t = 0, n = 0, r = 0, i = 0] = (e.match(/-?[\d.]+(?=px)/g) ?? []).map(Number);
		return Math.max(Math.abs(t), Math.abs(n)) + r + i;
	});
	return Math.min(ea, Math.ceil(Math.max(0, ...t)) + 2);
}
async function no(e, t) {
	let n = to(getComputedStyle(e)), r = e.getBoundingClientRect(), i = (e) => e - Math.floor((e - n) * t) / t, [a, o] = [i(r.left), i(r.top)], { offsetWidth: s, offsetHeight: c } = e, l = {
		fonts: /* @__PURE__ */ new Map(),
		files: /* @__PURE__ */ new Map()
	}, u = eo(e, null, l, `position:absolute;inset:auto;left:${a}px;top:${o}px;margin:0;box-sizing:border-box;width:${s}px;height:${c}px;min-width:0;min-height:0;max-width:none;max-height:none;transform:none;translate:none;rotate:none;scale:none;opacity:1;clip-path:none;filter:none;mask:none;visibility:visible;`), [d, ...f] = await Promise.all([oi(l.fonts), ...[...l.files].map(async ([e, t]) => [e, await t])]);
	for (let [e, t] of f) u = u.replaceAll(e, t);
	let [p, m] = [s + a + n, c + o + n], h = document.createElement("canvas");
	h.width = Math.ceil(p * t), h.height = Math.ceil(m * t);
	let g = new Image();
	g.width = h.width, g.height = h.height, g.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${h.width}" height="${h.height}" viewBox="0 0 ${h.width / t} ${h.height / t}"><foreignObject width="100%" height="100%"><body xmlns="${di}" style="margin:0"><style>${R(d).replaceAll("&quot;", "\"")}</style>${u}</body></foreignObject></svg>`)}`, await g.decode();
	let _ = h.getContext("2d", { willReadFrequently: !0 });
	return _ ? (_.drawImage(g, 0, 0), /^((?!chrome|android).)*safari/i.test(navigator.userAgent) && (await new Promise((e) => setTimeout(e, 60)), _.clearRect(0, 0, h.width, h.height), _.drawImage(g, 0, 0)), _.getImageData(0, 0, 1, 1), {
		canvas: h,
		left: a,
		top: o,
		width: s,
		height: c
	}) : null;
}
// src/effects/window/surface.ts
var ro = 2, io = 120, ao = {
	bg: "var(--iro-bg)",
	fg: "var(--iro-fg)",
	accent: "var(--iro-accent)",
	spark: "var(--iro-spark)",
	glow1: "var(--iro-glow-1)",
	glow2: "var(--iro-glow-2)",
	glow3: "var(--iro-glow-3)"
}, V = [];
function oo() {
	for (let e = V.pop(); e; e = V.pop()) if (!e.gl.isContextLost()) return e;
	let e = document.createElement("canvas");
	e.setAttribute("aria-hidden", "true"), e.className = "iro-effect-canvas";
	let t = e.getContext("webgl2", {
		antialias: !1,
		premultipliedAlpha: !0
	});
	return t ? (t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), t.STATIC_DRAW), t.enableVertexAttribArray(0), t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0), {
		canvas: e,
		gl: t,
		programs: /* @__PURE__ */ new Map()
	}) : null;
}
function so(e) {
	e.canvas.remove(), e.canvas.removeAttribute("style"), V.length ? e.gl.getExtension("WEBGL_lose_context")?.loseContext() : V.push(e);
}
async function co({ gl: e, programs: t }, [n, r]) {
	let i = t.get(n + r);
	if (i) return i;
	let a = e.createProgram(), o = [[e.VERTEX_SHADER, n], [e.FRAGMENT_SHADER, r]].map(([t, n]) => {
		let r = e.createShader(t);
		return e.shaderSource(r, n), e.compileShader(r), e.attachShader(a, r), r;
	});
	e.bindAttribLocation(a, 0, "position"), e.linkProgram(a);
	let s = e.getExtension("KHR_parallel_shader_compile");
	for (; s && !e.isContextLost() && !e.getProgramParameter(a, s.COMPLETION_STATUS_KHR);) await new Promise((e) => setTimeout(e, 4));
	let c = e.getProgramParameter(a, e.LINK_STATUS);
	for (let t of o) e.deleteShader(t);
	return c ? (t.set(n + r, a), a) : null;
}
function lo(e, t) {
	let n = e.createTexture();
	e.bindTexture(e.TEXTURE_2D, n), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA8, e.RGBA, e.UNSIGNED_BYTE, t.canvas), e.generateMipmap(e.TEXTURE_2D), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
	let r = e.getExtension("EXT_texture_filter_anisotropic");
	return r && e.texParameterf(e.TEXTURE_2D, r.TEXTURE_MAX_ANISOTROPY_EXT, 8), n;
}
function uo(e, t, n) {
	for (let [r, i] of Object.entries(n)) {
		let n = e.getUniformLocation(t, r);
		n && (typeof i == "number" ? e.uniform1f(n, i) : i.length === 2 ? e.uniform2fv(n, i) : i.length === 3 ? e.uniform3fv(n, i) : e.uniform4fv(n, i));
	}
}
function es(e, { full: n, colors: r }, i) {
	let a = Object.entries({
		...ao,
		...r
	}), [o, s, c] = t(e, ao.bg), l = parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0;
	return {
		corner: Math.min(l, i.width / 2, i.height / 2),
		dark: +(.2126 * o + .7152 * s + .0722 * c < 128),
		full: +!!n,
		seed: Math.floor(Math.random() * 1e3),
		...Object.fromEntries(a.map(([n, r]) => [n, t(e, r).map((e) => e / 255)]))
	};
}
async function ts(e, t) {
	let { room: n, duration: r, opening: i } = t, a = () => ur(e, r, (t) => e.style.opacity = String(i ? t : 1 - t)), o = function(e) {
		let t = A.get(e);
		return () => A.get(e) === t;
	}(e), s = oo();
	if (!s) return a();
	let { canvas: c, gl: l } = s, u = Math.min(devicePixelRatio || 1, ro), [d, ...f] = await Promise.all([function(e, t) {
		let n = new Promise((e) => setTimeout(() => e(null), ta));
		return Promise.race([no(e, t).catch(() => null), n]);
	}(e, u), ...t.shaders.map((e) => co(s, e))]);
	if (!o() || !d || f.includes(null)) return so(s), o() ? a() : !1;
	let p = e.getBoundingClientRect(), m = (e, t) => t(e * u) / u, h = m(Math.max(0, p.left - n.left), Math.floor), g = m(Math.max(0, p.top - n.top), Math.floor), _ = Math.max(1, m(Math.min(innerWidth, p.right + n.right) - h, Math.ceil)), v = Math.max(1, m(Math.min(innerHeight, p.bottom + n.bottom) - g, Math.ceil));
	c.width = Math.round(_ * u), c.height = Math.round(v * u), Object.assign(c.style, {
		left: `${h}px`,
		top: `${g}px`,
		width: `${_}px`,
		height: `${v}px`
	}), l.viewport(0, 0, c.width, c.height);
	let y = lo(l, d), b = {
		...es(e, t, d),
		size: [d.width, d.height],
		shotInset: [d.left, d.top],
		shotSize: [d.canvas.width / u, d.canvas.height / u],
		canvasFrom: [h - p.left, g - p.top],
		canvasSize: [_, v],
		ratio: u
	}, x = f.map((e) => {
		let t = (t = {}) => {
			l.useProgram(e), uo(l, e, t);
		};
		return t(b), { use: t };
	}), S = b.corner, C = t.start({
		gl: l,
		picture: d,
		ratio: u,
		shaders: x,
		cover: () => l.drawArrays(l.TRIANGLES, 0, 3),
		sparks: () => (s.sparks === void 0 && (s.sparks = ar(l)), s.sparks?.place(b.canvasFrom, b.canvasSize, u), s.sparks)
	});
	document.body.appendChild(c);
	let w = await ur(e, r, (t) => {
		l.clear(l.COLOR_BUFFER_BIT), C(t), e.style.opacity = "0";
	});
	if (l.deleteTexture(y), !w || !i) return so(s), w;
	let ee = h + _ - p.right, te = g + v - p.bottom;
	return c.style.clipPath = `inset(${p.top - g}px ${ee}px ${te}px ${p.left - h}px round ${S}px)`, c.animate({ opacity: [1, 0] }, io).finished.then(() => so(s)), !0;
}
function H(e, t) {
	return ts(e, {
		...t,
		shaders: [[N, P + t.glsl + F]],
		start: (e) => {
			let n = new Float32Array((t.sparks?.most ?? 0) * 10), r = t.sparks ? e.sparks() : null;
			return t.ready?.(e), (i) => {
				e.shaders[0].use(t.draw(i)), e.cover(), r && t.sparks && r.draw(n, t.sparks.draw(i, n));
			};
		}
	});
}
// src/effects/window/black-hole.ts
var ns = "\nuniform float fallen, wind, hole, feed, clock, flash, reach;\n\n/** From a glow's faint edge to its hottest: the look's colors, then white. */\nvec3 embers(float t) {\n  vec3 color = mix(glow2, accent, smoothstep(0.0, 0.4, t));\n  color = mix(color, spark, smoothstep(0.35, 0.75, t));\n  return mix(color, vec3(1.0), smoothstep(0.7, 1.25, t));\n}\n\nvec2 turned(vec2 p, float angle) {\n  float c = cos(angle);\n  float s = sin(angle);\n  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);\n}\n\nvec4 effect(vec2 px) {\n  vec2 p = px - size * 0.5;\n  float r = max(length(p), 0.001);\n  vec4 color = vec4(0.0);\n\n  if (r > hole) {\n    // Light bends around the hole, so what's by it is seen from the far side of where it is.\n    float seen = max(r - hole * hole * 0.55 / r, 0.001);\n    // Free fall: from rest, r^1.5 shrinks evenly. The winding grows with how many times nearer it came.\n    float from = pow(pow(seen, 1.5) + fallen, 2.0 / 3.0);\n    float turn = wind * log(from / seen);\n    color = picture(size * 0.5 + turned(p, turn) * from / r);\n    // Light climbing out from near the hole is dimmed; what's drawn out glows.\n    float near = hole / r;\n    color.rgb *= sqrt(max(1.0 - near * 0.92, 0.0));\n    color.rgb += embers(0.55) * color.a * feed * 0.5 * pow(near, 1.6);\n  }\n\n  if (hole > 0.3) {\n    float edge = r / hole;\n    // The glow it all stands in.\n    float haze = exp(-(edge - 1.0) * 0.85) * step(1.0, edge) * feed;\n    color = lit(color, embers(0.2) * haze * mix(0.3, 0.5, dark));\n\n    // The disk's far side, its light lifted over the hole and a fainter copy under it.\n    vec2 q = turned(p, 0.32);\n    float beam = 1.0 - 0.62 * q.x / r;\n    float lifted = q.y < 0.0 ? 1.0 : 0.42;\n    float halo = exp(-pow((edge - 1.36) / 0.17, 2.0)) * mix(lifted, 1.0, smoothstep(0.3, 0.0, abs(q.y) / r) * 0.5);\n    // The thin ring of light that went right round.\n    float ring = exp(-pow((edge - 1.06) * hole / 1.1, 2.0));\n    float bright = (halo * 0.72 + ring * 0.95) * beam * feed;\n\n    // The disk itself, seen nearly from its edge: streaks that go round faster the nearer they are.\n    vec2 e = vec2(q.x, q.y / 0.2);\n    float far = length(e) / hole;\n    if (far > 1.4 && far < 7.0) {\n      vec2 way = turned(e / hole, clock * 7.0 / pow(far, 1.5));\n      float streaks = 0.7 + 0.55 * noise(way * 1.15 + seed) + 0.4 * noise(vec2(far * 2.6, seed));\n      float band = smoothstep(1.4, 1.9, far) * exp(-(far - 1.7) * 0.72) * smoothstep(7.0, 4.5, far);\n      // Its near side crosses in front of the hole; its far side is behind.\n      float shown = q.y > 0.0 ? 1.0 : smoothstep(0.98, 1.04, edge);\n      bright = max(bright, band * streaks * (1.0 - 0.6 * e.x / (far * hole)) * shown * feed * 1.15);\n    }\n\n    float solid = smoothstep(hole + 0.7, hole - 0.7, r);\n    color = over(vec4(0.0, 0.0, 0.0, solid), color);\n    float strong = sat(bright * 1.3);\n    color = vec4(embers(bright) * strong, strong) + color * (1.0 - strong * 0.75);\n  }\n\n  // The flash as it closes: a point, a flare along the disk, and a ring running out.\n  if (flash > 0.0 && flash < 1.0) {\n    float fade = (1.0 - flash) * (1.0 - flash);\n    vec2 q = turned(p, 0.32);\n    float point = (exp(-r / (3.0 + 7.0 * fade)) + 0.25 * exp(-r / (reach * 0.12))) * fade;\n    float flare = exp(-abs(q.y) / 1.2) * exp(-abs(q.x) / (reach * 0.26)) * fade * 1.2;\n    float out_ = reach * 0.62 * (1.0 - pow(1.0 - flash, 3.0));\n    float ring = exp(-pow((r - out_) / (1.0 + 2.0 * flash), 2.0)) * fade * 0.7;\n    float light = point * 1.4 + flare + ring;\n    float strong = sat(light);\n    color = over(vec4(embers(0.35 + light) * strong, strong), color);\n  }\n  return color;\n}", rs = 700, U = (e) => Math.min(1, Math.max(0, e)), is = (e, t) => e + Math.random() * (t - e), as = (e, t, n) => {
	let r = U((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function os(e, t, n) {
	let [r, i] = n, { data: a, width: o } = e.getImageData(0, 0, e.canvas.width, e.canvas.height);
	return Array.from({ length: rs }, () => {
		let [e, n] = [Math.random() * r, Math.random() * i], s = (Math.floor((n + t.top) * t.ratio) * o + Math.floor((e + t.left) * t.ratio)) * 4;
		return {
			from: Math.hypot(e - r / 2, n - i / 2),
			angle: Math.atan2(n - i / 2, e - r / 2),
			late: is(.62, .97),
			size: is(.8, 2.4),
			color: [
				a[s] / 255,
				a[s + 1] / 255,
				a[s + 2] / 255
			]
		};
	});
}
function ss(e, n, r, i, a) {
	let { offsetWidth: o, offsetHeight: s } = e, c = Math.hypot(o, s) / 2, l = c ** 1.5 * 1.04, u = Math.min(48, Math.max(12, Math.min(o, s) * .13)), d = n ? 1.15 : .5, [f, p] = i ? [n ? 720 : 460, n ? 120 : 60] : [n ? 1120 : 700, n ? 380 : 240], m = f + p, h = n ? 170 : 110, [g, _, v] = t(e, "var(--iro-bg)"), y = .2126 * g + .7152 * _ + .0722 * v < 128, b = t(e, "var(--iro-accent)"), x = [], S = !1, C = (e) => {
		let t = (i ? 1 - e : e) * m, n = U(t / f), r = U((t - f) / p);
		return {
			t: n,
			u: r,
			fallen: l * (i ? n ** 1.7 : n ** 2.1),
			hole: u * as(0, i ? .7 : .45, n) * (1 - U(r / .4) ** 2)
		};
	}, w = () => {
		S || a?.(), S = !0;
	};
	return H(e, {
		glsl: ns,
		room: {
			top: 60,
			right: 60,
			bottom: 60,
			left: 60
		},
		duration: m / r,
		opening: i,
		full: n,
		ready: ({ picture: e, ratio: t }) => {
			let r = e.canvas.getContext("2d");
			n && r && (x = os(r, {
				left: e.left,
				top: e.top,
				ratio: t
			}, [o, s]));
		},
		draw: (e) => {
			let { t, u: n, fallen: r, hole: a } = C(e);
			return !i && e * m >= f - h && w(), {
				fallen: r,
				hole: a,
				reach: c,
				wind: d,
				feed: as(.04, .4, t) * (1 - n ** 2),
				clock: e * m / 1e3,
				flash: i ? 0 : U((n - .22) / .78)
			};
		},
		sparks: {
			most: rs,
			draw: (e, t) => {
				let { t: n, u: r, fallen: i, hole: a } = C(e);
				if (n < .02) return 0;
				let c = 0;
				for (let e of x) {
					let n = (t) => {
						let n = e.from ** 1.5 - t, r = n > 0 ? n ** (2 / 3) : 0;
						return [r, e.angle - d * Math.log(Math.max(e.from, 1) / Math.max(r, 1))];
					}, l = i * (e.late + (1 - e.late) * r), [u, f] = n(l);
					if (u < a * 1.02 + 1) continue;
					let p = (u ** 1.5 + i) ** (2 / 3), m = f + d * Math.log(p / u), h = U(Math.max(Math.abs(Math.cos(m) * p) - o / 2, Math.abs(Math.sin(m) * p) - s / 2) / 14) * U(1 - r * 2.4);
					if (h <= 0) continue;
					let g = (e, t) => [o / 2 + Math.cos(t) * e, s / 2 + Math.sin(t) * e], [_, v] = g(u, f), [x, S] = g(...n(l * .955)), C = U(a * 2.2 / u - .45), w = e.color.map((e, t) => {
						let n = y ? e : e + (b[t] / 255 - e) * .6;
						return n + (1 - n) * C * .7;
					});
					t.set([
						x,
						S,
						_,
						v,
						e.size,
						2.5 * C,
						...w,
						h * .95
					], c++ * 10);
				}
				return c;
			}
		}
	}).then((e) => (e && !i && w(), e));
}
function cs(e, t = {}) {
	let { almostGone: n } = t;
	return M(e, "close", t, (t, r) => ss(e, t, r, !1, n), () => n?.());
}
function ls(e, t = {}) {
	return M(e, "open", t, (t, n) => ss(e, t, n, !0));
}
// src/effects/window/noise.ts
function us(e, t) {
	let n = Math.imul(e, 1664525) + 0x3c6ef35f >>> 0, r = Math.imul(t, 1664525) + 0x3c6ef35f >>> 0;
	for (let e = 0; e < 2; e++) n = n + Math.imul(r, 1664525) >>> 0, r = r + Math.imul(n, 1664525) >>> 0, n = (n ^ n >>> 16) >>> 0, r = (r ^ r >>> 16) >>> 0;
	return [(n >>> 8) / 16777216, (r >>> 8) / 16777216];
}
function ds(e, t) {
	let [n, r] = [Math.floor(e), Math.floor(t)], [i, a] = [e - n, t - r], o = (e) => e * e * e * (e * (e * 6 - 15) + 10), s = (e, t) => {
		let [o, s] = us(n + e, r + t);
		return (o * 2 - 1) * (i - e) + (s * 2 - 1) * (a - t);
	}, [c, l] = [o(i), o(a)], u = s(0, 0) + (s(1, 0) - s(0, 0)) * c;
	return 1.4 * (u + (s(0, 1) + (s(1, 1) - s(0, 1)) * c - u) * l);
}
// src/effects/window/burn.ts
var ec = "\nuniform float level, sway, flames, clock, heat;\n\n/** The color of something this hot, from 0 (cold) to 1 (white-hot). */\nvec3 blackbody(float t) {\n  return vec3(min(t * 2.3, 1.0), pow(t, 1.9) * 1.02, pow(t, 4.5) * 0.92) * smoothstep(0.0, 0.25, t);\n}\n\n/** Pixels the fire still has to go to reach px; under zero where it has burned. */\nfloat ahead(vec2 px) {\n  return size.y - px.y + sway * (noise(px / 150.0 + seed) + 0.4 * noise(px / 58.0 - seed)) - level;\n}\n\nvec4 effect(vec2 px) {\n  float rough = ahead(px);\n  if (rough > 150.0) return picture(px);\n  if (rough < -40.0) return vec4(0.0);\n  // The edge itself is ragged, as torn paper is.\n  float s = rough + 11.0 * fbm(px / 17.0 + seed, 3) + 2.5 * noise(px / 3.6);\n\n  // The air shimmers over the heat, and bends what's behind it.\n  float hot = exp(-max(s, 0.0) / 42.0) * heat;\n  vec2 shimmer = vec2(noise(vec2(px.x / 19.0, (px.y + clock * 190.0) / 27.0)), noise(vec2(px.x / 23.0 + 9.0, (px.y + clock * 170.0) / 21.0)));\n  vec4 color = picture(px + shimmer * 3.2 * hot * full);\n\n  // Browning, then black, with cracks still glowing in it.\n  float grain = 7.0 * noise(px / 9.0 + 31.0) + 3.0 * noise(px / 3.1);\n  float brown = 1.0 - smoothstep(8.0, 64.0, s + grain * 1.6);\n  float black = 1.0 - smoothstep(1.0, 19.0, s + grain);\n  color.rgb *= mix(vec3(1.0), vec3(0.62, 0.4, 0.22), brown);\n  color.rgb *= 1.0 - 0.93 * black;\n  float crack = pow(1.0 - min(abs(noise(px / 6.5 + 70.0)) * 2.4, 1.0), 5.0);\n  float pulse = 0.55 + 0.45 * noise(vec2(px.x / 30.0, px.y / 30.0 - clock * 2.6));\n  color.rgb += blackbody(0.52 * pulse) * crack * black * smoothstep(17.0, 3.0, s) * color.a * heat;\n  float there = smoothstep(-0.8, 0.8, s);\n  color *= there;\n\n  // The burning edge, brightest in the gusts.\n  float gust = 0.72 + 0.4 * noise(vec2(px.x / 26.0 + clock * 1.7, px.y / 26.0 + clock * 2.3));\n  float rim = exp(-abs(s - 0.6) / 1.9) + 0.35 * exp(-abs(s) / 6.0);\n\n  // What's burning is straight below: flames only climb off the window, not off the empty air beside it.\n  float below = px.y + s;\n  float fuel = smoothstep(-4.0, 14.0, below) * smoothstep(size.y + 14.0, size.y - 2.0, below);\n  float lean = 7.0 * noise(vec2(px.x / 50.0, px.y / 60.0 + clock * 2.0)) * sat(s / 30.0);\n  float beside = abs(px.x + lean - size.x * 0.5) - size.x * 0.5;\n  float around = fuel * smoothstep(46.0, -40.0, beside);\n  fuel *= smoothstep(6.0, -10.0, beside) * smoothstep(size.y + 1.0, size.y - 4.0, px.y);\n  rim *= smoothstep(1.0, -1.0, beside) * smoothstep(-1.0, 1.0, below) * step(px.y, size.y) * heat;\n\n  // Tongues: noise that streams upward and is pulled thin the higher it gets.\n  float tall = flames * (0.72 + 0.55 * noise(vec2(px.x / 74.0 + seed, clock * 1.5))) * fuel * heat;\n  float rise = s / max(tall, 1.0);\n  float fire = 0.0;\n  if (rise < 1.6 && tall > 1.0) {\n    vec2 q = vec2(px.x / 25.0, (px.y + clock * 235.0) / 58.0);\n    q.x += 0.75 * noise(vec2(px.x / 44.0, (px.y + clock * 150.0) / 62.0)) * sat(rise + 0.2);\n    float turmoil = fbm(q + seed, 4);\n    fire = sat(1.12 - rise + turmoil * (0.9 + 0.9 * sat(rise))) * exp(min(s, 0.0) / 5.0);\n    // Thin at its root, where the paper shows through, and stronger in the gusts.\n    fire *= fire * smoothstep(1.6, 0.9, rise) * mix(0.5, 1.0, smoothstep(0.0, 16.0, s)) * (0.62 + 0.5 * gust);\n  }\n  float warmth = max(sat(fire * 0.95), rim * gust * 0.95);\n  vec3 light = blackbody(sat(warmth));\n  // Thick flame hides what's behind it; thin flame only lights it.\n  float solid = sat(warmth * 1.25);\n  color = vec4(light * solid, solid) + color * (1.0 - solid * 0.82);\n\n  // Its glow on the window and in the air around.\n  float glow = exp(-max(s, 0.0) / (flames * 0.75)) * exp(min(s, 0.0) / 9.0) * around * heat * (0.8 + 0.3 * gust);\n  return lit(color, vec3(1.0, 0.36, 0.08) * glow * mix(0.1, 0.17, dark));\n}", tc = 1500, nc = (e) => Math.min(1, Math.max(0, e)), W = (e, t) => e + Math.random() * (t - e);
function rc(e) {
	let t = .95 - .62 * e;
	return [
		Math.min(1, t * 2.3),
		t ** 1.9 * 1.02,
		t ** 4.5 * .92
	];
}
function ic(e, n, r, i) {
	let { offsetWidth: a, offsetHeight: o } = e, [s, c, l] = t(e, "var(--iro-bg)"), u = .2126 * s + .7152 * c + .0722 * l < 128, d = n ? 1700 : 950, f = Math.min(n ? 74 : 34, 24 + o * .2), p = Math.min(o * .22, 95), m = Math.floor(Math.random() * 1e3), h = -p * .72, g = o + p * .8 + 14, _ = (e, t) => o - t + p * (ds(e / 150 + m, t / 150 + m) + .4 * ds(e / 58 - m, t / 58 - m)), v = Math.min(tc, Math.round(a * o / (n ? 95 : 320))), y = Array.from({ length: v }, () => {
		let [e, t] = [Math.random() * a, Math.random() * o], r = Math.random() < .2;
		return {
			x: e,
			y: t,
			when: nc((_(e, t) - h) / (g - h)) ** (1 / 1.15),
			life: r ? W(.5, 1) : W(.25, .95),
			vx: W(-22, 22),
			rise: (r ? W(20, 60) : W(50, 190)) * (n ? 1 : .5),
			sway: W(0, Math.PI * 2),
			size: r ? W(1.4, 2.8) : W(.7, 1.9),
			ash: r
		};
	}), b = (e, t) => {
		let n = Math.sin(e.sway + t * 6) * 9 + Math.sin(e.sway * 3 + t * 13) * 3;
		return [e.x + e.vx * t + n * t * 1.6, e.y - e.rise * t - 70 * t * t];
	};
	return H(e, {
		glsl: ec,
		room: {
			top: 170,
			right: 60,
			bottom: 30,
			left: 60
		},
		duration: d / r,
		opening: i,
		full: n,
		draw: (e) => {
			let t = i ? 1 - e : e;
			return {
				seed: m,
				sway: p,
				flames: f,
				level: h + (g - h) * t ** 1.15,
				clock: e * d / 1e3 + 5,
				heat: nc(t / .05) * nc((1 - t) / .08)
			};
		},
		sparks: {
			most: v,
			draw: (e, t) => {
				let n = i ? 1 - e : e, r = 0;
				for (let e of y) {
					let i = (n - e.when) * d / 1e3;
					if (i < 0 || i > e.life) continue;
					let a = i / e.life, [o, s] = b(e, i), [c, l] = b(e, Math.max(0, i - .022)), f = .7 + .3 * Math.sin(e.sway * 7 + i * 40), p = e.ash && a > .25, m = p ? u ? [
						.42,
						.38,
						.36
					] : [
						.2,
						.17,
						.15
					] : rc(a), h = p ? .55 * (1 - a) : (1 - a) ** .8 * f, g = p ? 0 : e.size * 3.2 * (1 - a);
					t.set([
						c,
						l,
						o,
						s,
						e.size * (1 - .45 * a),
						g,
						...m,
						h
					], r++ * 10);
				}
				return r;
			}
		}
	});
}
function ac(e, t = {}) {
	return M(e, "close", t, (t, n) => ic(e, t, n, !1));
}
function oc(e, t = {}) {
	return M(e, "open", t, (t, n) => ic(e, t, n, !0));
}
// src/effects/window/crt.ts
var sc = "\nuniform vec3 beam;\n/** How much of its width and height the picture has left. */\nuniform vec2 left;\n/** All 0 to 1: how much it looks like a tube, how overexposed it is, how much of the picture shows, how brightly what\n *  was there glows on, and how unsteady it is. */\nuniform float tube, burn, shown, ghost, shaky;\n/** The bright line: half its length, half its height, and how bright. */\nuniform vec3 line;\nuniform float clock;\n\nfloat bright(vec3 rgb) { return dot(rgb, vec3(0.2126, 0.7152, 0.0722)); }\n\nvec4 effect(vec2 px) {\n  vec2 half_ = size * 0.5;\n  vec2 c = px - half_;\n  // The glass bulges toward you.\n  vec2 n = c / half_;\n  vec2 bulged = c * (1.0 + tube * 0.05 * n.yx * n.yx);\n  vec2 at = bulged / left;\n\n  // Rows slip sideways as the tube loses its hold on them.\n  float slip = shaky * (3.5 * noise(vec2(at.y / 7.0, clock * 38.0)) + 9.0 * noise(vec2(at.y / 60.0, clock * 11.0 + 7.0)));\n  at.x += slip * full;\n  at += half_;\n\n  // Red and blue land beside green, more so toward the edges.\n  vec2 off = (at - half_) / half_ * tube * (1.1 + 5.0 * shaky);\n  vec4 color = picture(at);\n  if (tube > 0.0) {\n    // Past the picture's edge there's no other place to land.\n    vec4 red = picture(at + off);\n    vec4 blue = picture(at - off);\n    color.r = red.r + color.r * (1.0 - red.a);\n    color.b = blue.b + color.b * (1.0 - blue.a);\n  }\n  float inside = 1.0 - smoothstep(-0.5, 0.5, edgeOf(at));\n  // Its shadow goes: there's only the tube now.\n  color *= mix(1.0 - sat(tube * 3.0), 1.0, inside);\n  color.rgb = min(color.rgb, color.a);\n\n  // Phosphor: triads of red, green and blue, with the scan beam's rows across them.\n  vec3 triad = 0.74 + 0.26 * cos(2.0 * PI * (bulged.x / 3.0 - vec3(0.0, 1.0, 2.0) / 3.0));\n  float rows = 0.76 + 0.24 * cos(2.0 * PI * bulged.y / 3.0);\n  // Bright phosphor blooms over the gaps between them.\n  float mesh = tube * mix(0.55, 1.0, full) * mix(1.0, 0.3, bright(color.rgb));\n  color.rgb *= mix(vec3(1.0), triad * rows * 1.62, mesh);\n  // Darker into the corners of the glass.\n  color.rgb *= 1.0 - tube * 0.3 * sat(dot(n * n, n * n) * 0.5);\n\n  // The same light on fewer rows: it burns out toward the beam's color.\n  float light = bright(color.rgb);\n  color.rgb = mix(color.rgb, light * mix(vec3(1.0), beam, 0.35), 0.55 * burn) * (1.0 + 2.2 * burn);\n  color.rgb += burn * burn * mix(vec3(1.0), beam, 0.45) * mix(0.3, 0.55, dark) * color.a;\n  color = vec4(min(color.rgb, color.a), color.a) * shown;\n\n  // What was on the screen glows on in the phosphor, softer every moment.\n  if (ghost > 0.0) {\n    vec4 was = picture(bulged + half_, 1.0);\n    float glass = 1.0 - smoothstep(-0.5, 0.5, edgeOf(bulged + half_));\n    float still = ghost * glass * mix(0.2, 0.05 + 0.75 * bright(was.rgb), dark) * rows;\n    color = over(color, vec4(beam * still, still));\n  }\n\n  if (line.z <= 0.0) return color;\n  // The line, its bloom, and the flare a lens draws along it.\n  vec2 q = vec2(max(abs(c.x) - line.x, 0.0), max(abs(c.y) - line.y, 0.0));\n  float far = length(q);\n  float core = exp(-far * far / 1.6);\n  float bloom = 0.62 * exp(-far / 5.0) + 0.3 * exp(-far / 20.0);\n  float flare = 0.5 * exp(-abs(c.y) / 1.5) * exp(-q.x / 46.0);\n  vec3 glow = beam * (bloom + flare) + mix(vec3(1.0), beam, 0.12) * core;\n  // It's all gone before the canvas ends.\n  glow *= line.z * smoothstep(0.0, 24.0, 70.0 - max(edgeOf(px), 0.0));\n  return lit(color, glow);\n}", cc = (e) => Math.min(1, Math.max(0, e)), G = (e, t, n) => e + (t - e) * n, K = (e, t, n) => cc((n - e) / (t - e)), q = (e, t, n) => {
	let r = K(e, t, n);
	return r * r * (3 - 2 * r);
}, lc = (e) => 1 - (1 - e) ** 3, uc = (e) => 1 + 2.2 * (e - 1) ** 3 + 1.2 * (e - 1) ** 2;
function dc(e, t, n) {
	let r = K(.12, .44, e) ** 2.4, i = q(.45, .68, e), a = (1 + (n ? .05 : 0) * r) * G(1, .004, i), o = q(.26, .44, e) * (1 - q(.7, 1, e));
	return {
		left: [a, G(1, .006, r)],
		tube: q(0, .12, e),
		burn: r * (n ? 1 : .6),
		shown: 1 - K(.46, .54, e),
		ghost: q(.2, .44, e) * (1 - K(.44, .98, e)) ** 2.2,
		shaky: n ? q(.02, .2, e) * .5 : 0,
		line: [
			t / 2 * a * (1 - i) + 1.5 * i,
			G(.6, 1.8, i) * (1 - .6 * K(.7, 1, e)),
			o
		]
	};
}
function el(e, t, n) {
	let r = lc(K(0, .14, e)), i = q(.12, .34, e), a = K(.32, .72, e), o = n ? uc(a) : lc(a);
	return {
		left: [1 + (n ? .05 : 0) * (1 - a), G(.006, 1, o)],
		tube: 1 - q(.7, 1, e),
		burn: (1 - lc(a)) * (n ? 1 : .6),
		shown: K(.3, .36, e),
		ghost: 0,
		shaky: n ? .9 * (1 - K(.4, .92, e)) ** 2 : 0,
		line: [
			G(1.5, t / 2, i),
			G(1.8, .6, i) * r,
			r * (1 - q(.34, .5, e))
		]
	};
}
function tl(e, t, n, r, i) {
	let { offsetWidth: a } = e, o = t ? r ? 760 : 720 : 460;
	return H(e, {
		glsl: sc,
		room: {
			top: 70,
			right: 70,
			bottom: 70,
			left: 70
		},
		duration: o / n,
		opening: r,
		full: t,
		colors: { beam: i.color ?? "var(--iro-spark)" },
		draw: (e) => ({
			...(r ? el : dc)(e, a, t),
			clock: e * o / 1e3
		})
	});
}
function nl(e, t = {}) {
	return M(e, "close", t, (n, r) => tl(e, n, r, !1, t));
}
function rl(e, t = {}) {
	return M(e, "open", t, (n, r) => tl(e, n, r, !0, t));
}
// src/effects/window/disperse.ts
var il = 2.5, al = 6e4, ol = "\nuniform float t, cell;\n/** How long a grain flies, of the whole. */\nconst float LIFE = 0.44;\n/** When the front reaches a grain: the side the wind blows to goes first. */\nfloat taken(ivec2 grain) {\n  vec2 p = (vec2(grain) + 0.5) * cell;\n  vec2 at = p / size;\n  float way = 0.82 * (1.0 - at.x) + 0.18 * at.y;\n  float ragged = 0.5 + 0.8 * fbm(p / 90.0 + seed, 3);\n  return (1.0 - LIFE) * clamp(0.02 + 0.76 * way + 0.2 * ragged + 0.05 * random(grain).x, 0.0, 1.0);\n}", sl = `${ol}
vec4 effect(vec2 px) {
  vec4 own = picture(px);
  // The window's shadow goes with it.
  if (edgeOf(px) > 0.5) return own * (1.0 - smoothstep(0.0, 0.35, t));
  float left = taken(ivec2(floor(px / cell))) - t;
  if (left <= 0.0) return vec4(0.0);
  // It glows just before it goes.
  float heat = exp(-left / 0.016) * step(0.0001, t) * mix(0.4, 0.62, dark);
  vec3 light = mix(accent, spark, 0.5 + 0.5 * noise(px / 38.0));
  return vec4(mix(own.rgb, light * own.a, heat), own.a);
}`, cl = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 size, canvasFrom, canvasSize;
uniform float seed, full;
uniform float columns;
flat out vec2 from;
flat out vec4 look;
out vec2 at;
${r}
${ol}
void main() {
  ivec2 grain = ivec2(gl_InstanceID % int(columns), gl_InstanceID / int(columns));
  vec2 h = random(grain + 4096);
  float age = (t - taken(grain)) / (LIFE * mix(0.7, 1.0, h.x));
  gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  if (age <= 0.0 || age >= 1.0) return;
  from = (vec2(grain) + 0.5) * cell;
  float far = mix(0.4, 1.0, full);
  // The gust carries it up and away, faster and faster; eddies toss it, wide slow ones and small quick ones.
  vec2 way = vec2(1.0, -0.42) * 300.0 * pow(age, 1.8) * mix(0.55, 1.3, h.y);
  vec2 wide = from / 110.0 + vec2(-1.6 * t, 0.9 * t) + seed;
  vec2 small = from / 26.0 + vec2(-3.0 * t, 1.4 * t) + seed;
  way += vec2(noise(wide), noise(wide + 37.0)) * 130.0 * pow(age, 1.3);
  way += vec2(noise(small), noise(small + 37.0)) * 34.0 * age;
  // One in forty comes toward you.
  float near = step(0.975, h.x);
  float half_ = cell * 0.5 * mix(1.0, mix(0.62, 1.6, near), smoothstep(0.0, 0.5, age));
  look = vec4(smoothstep(0.0, 0.2, age), 1.0 - smoothstep(0.45, 1.0, age), h.y, smoothstep(0.0, 0.35, age));
  at = vec2(float(gl_VertexID % 2), float(gl_VertexID / 2)) * 2.0 - 1.0;
  vec2 place = (from + way * far + at * half_ - canvasFrom) / canvasSize * 2.0 - 1.0;
  gl_Position = vec4(place.x, -place.y, 0.0, 1.0);
}`, ll = "\nuniform float cell;\nflat in vec2 from;\nflat in vec4 look;\nin vec2 at;\nvoid main() {\n  // A grain starts as its own piece of the window and ends as a dot of its color.\n  vec4 own = picture(from + at * cell * 0.5 * (1.0 - look.x));\n  float dot_ = 1.0 - smoothstep(0.55, 1.0, length(at));\n  own *= mix(1.0, dot_, look.x) * look.y;\n  vec3 light = mix(accent, spark, look.z);\n  own.rgb = mix(own.rgb, light * own.a, look.w * mix(0.5, 0.72, dark));\n  fragColor = own;\n}";
function ul(e, t, n, r) {
	let { offsetWidth: i, offsetHeight: a } = e, o = Math.max(il, Math.sqrt(i * a / al)), s = Math.ceil(i / o), c = s * Math.ceil(a / o);
	return ts(e, {
		shaders: [[N, P + sl + F], [cl, P + ll]],
		room: {
			top: 220,
			right: 380,
			bottom: 80,
			left: 60
		},
		duration: (r ? t ? 1250 : 720 : t ? 1400 : 800) / n,
		opening: r,
		full: t,
		start: ({ gl: e, shaders: [t, n], cover: i }) => {
			let a = e.createVertexArray();
			return (l) => {
				let u = r ? .88 * (1 - l) : l;
				t.use({
					t: u,
					cell: o
				}), i(), n.use({
					t: u,
					cell: o,
					columns: s
				}), e.bindVertexArray(a), e.enable(e.BLEND), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA), e.drawArraysInstanced(e.TRIANGLE_STRIP, 0, 4, c), e.disable(e.BLEND), e.bindVertexArray(null);
			};
		}
	});
}
function dl(e, t = {}) {
	return M(e, "close", t, (t, n) => ul(e, t, n, !1));
}
function eu(e, t = {}) {
	return M(e, "open", t, (t, n) => ul(e, t, n, !0));
}
var J = 40, tu = `
/** The sheet from the side, top to bottom: where each line is seen, how much farther than the window it is (as a scale),
 *  which line of the window it is, and how it's lit. */
uniform vec4 lines[90];
uniform float folded, gone;
/** What's seen of it: its top, its bottom. */
uniform vec2 ends;

vec4 effect(vec2 px) {
  float middle = size.x * 0.5;
  vec4 color = vec4(0.0);
  float nearest = 1e9;
  for (int i = 0; i < 89; i++) {
    vec4 a = lines[i];
    vec4 b = lines[i + 1];
    if ((px.y - a.x) * (px.y - b.x) > 0.0 || a.x == b.x) continue;
    float k = (px.y - a.x) / (b.x - a.x);
    float far = mix(a.y, b.y, k);
    // Where the sheet is folded over itself, the nearer panel is what's seen.
    if (far >= nearest) continue;
    vec2 at = vec2(middle + (px.x - middle) * far, mix(a.z, b.z, k));
    float out_ = max(max(-at.x, at.x - size.x), max(-at.y, at.y - size.y));
    if (out_ > ${J}.0) continue;
    // Panels seen nearly from their edge show many lines of the window in each pixel.
    float level = max(log2(max(abs(b.z - a.z) / max(abs(b.x - a.x), 0.01), 1.0)) - 0.5, 0.0);
    vec4 here = picture(at, min(level, 5.0));
    // The window's own shadow stays behind.
    if (out_ > 0.0 && here.a < 0.98) here *= 1.0 - sat(folded * 4.0);
    if (here.a <= 0.0) continue;
    nearest = far;
    float grain = 1.0 + 0.035 * noise(at / 1.9) * folded;
    float light = mix(a.w, b.w, k);
    here.rgb *= light * grain;
    // Shade hardly shows on a dark sheet: there the light does, on what faces it.
    here.rgb += dark * folded * here.a * (0.02 + 0.17 * smoothstep(0.62, 1.08, light)) * grain;
    color = here;
  }
  // The shadow it drops on the page, wider as it gathers.
  vec2 half_ = vec2(size.x * 0.5, (ends.y - ends.x) * 0.5);
  vec2 q = abs(px - vec2(middle, (ends.x + ends.y) * 0.5 + 7.0)) - half_ + 8.0;
  float off = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 8.0;
  float shadow = 0.26 * folded * (1.0 - gone) * smoothstep(20.0, -8.0, off);
  color.rgb = min(color.rgb, color.a);
  return over(color * (1.0 - gone), vec4(0.0, 0.0, 0.0, shadow));
}`, nu = (e) => Math.min(1, Math.max(0, e)), ru = (e) => e * e * e * (e * (e * 6 - 15) + 10);
function iu(e, t, n, r, i) {
	let a = Array.from({ length: r }, (t, n) => {
		let a = i ? .16 * (r - 1 - n) / Math.max(1, r - 1) : 0, o = i ? 1.5 : 1.42;
		return (n % 2 ? -1 : 1) * o * ru(nu((e - a) / (i ? .56 : .74)));
	}), o = n / r, s = Math.min(9, o * .16), c = (e) => {
		let t = Math.min(r - 1, Math.max(0, Math.floor(e / o))), n = e - t * o, i = a[t], [c, l] = [a[t - 1] ?? i, a[t + 1] ?? i];
		return n < s ? i += (c - i) * .5 * (1 - n / s) ** 2 : n > o - s && (i += (l - i) * .5 * (1 - (o - n) / s) ** 2), i + .2 * Math.sin(a[t] * 2) * Math.cos(Math.PI * n / o);
	}, l = [], [u, d] = [0, 0];
	for (let e = 0; e <= 87; e++) {
		let t = n * e / 87, r = c(t);
		l.push({
			y: u,
			z: d,
			s: t,
			angle: r
		});
		let i = c(t + n / 87 / 2);
		u += Math.cos(i) * n / 87, d += Math.sin(i) * n / 87;
	}
	let [f, p] = [Math.min(...l.map((e) => e.z)), Math.max(...l.map((e) => e.z))], m = n / 2 - l[87].y / 2, h = nu(i ? (e - .74) / .26 : (e - .72) / .28), g = i ? 46 * h * h : 0, _ = Math.max(t, n) * 2.2, v = Math.max(...a.map(Math.abs)) / 1.5, [y, b] = [l[0], l[87]], x = [
		{
			...y,
			y: y.y - J * Math.cos(y.angle),
			z: y.z - J * Math.sin(y.angle),
			s: -40
		},
		...l,
		{
			...b,
			y: b.y + J * Math.cos(b.angle),
			z: b.z + J * Math.sin(b.angle),
			s: n + J
		}
	].map((e) => {
		let t = 1 - (e.z - (p + f) / 2) / _ + .1 * h, r = n / 2 + (e.y + m - n / 2) / t - g, i = Math.cos(e.angle) + .62 * Math.sin(e.angle), a = p > f ? 1 - (e.z - f) / (p - f) : 0, o = Math.min(1.08, Math.max(.42, i * .62 + .38)) * (1 - .3 * v * a ** 2);
		return [
			r,
			t,
			e.s,
			o
		];
	});
	return {
		lines: x.flat(),
		folded: v,
		gone: h,
		ends: [x[1][0], x[88][0]]
	};
}
function au(e, t, n, r) {
	let { offsetWidth: i, offsetHeight: a } = e, o = t ? Math.max(3, Math.min(6, Math.round(a / 85))) : 2;
	return H(e, {
		glsl: tu,
		room: {
			top: 80,
			right: 80,
			bottom: 60,
			left: 80
		},
		duration: (t ? 1100 : 650) / n,
		opening: r,
		full: t,
		draw: (e) => iu(r ? 1 - e : e, i, a, o, t)
	});
}
function ou(e, t = {}) {
	return M(e, "close", t, (t, n) => au(e, t, n, !1));
}
function su(e, t = {}) {
	return M(e, "open", t, (t, n) => au(e, t, n, !0));
}
// src/effects/window/genie.ts
var cu = "\nuniform vec2 mouth;\nuniform float depth, upright, flipped, bend, pinch, slide;\n\n/** How far in the funnel's sides are at `down`: 0 as wide as the window, 1 as wide as the target. */\nfloat funnel(float down) {\n  float u = sat(down / depth);\n  float curve = u * u * u * (u * (u * 6.0 - 15.0) + 10.0);\n  return pinch * mix(u, pow(curve, max(bend, 1.0)), min(bend, 1.0));\n}\n\nvec4 effect(vec2 px) {\n  vec2 q = upright > 0.5 ? px : px.yx;\n  vec2 whole = upright > 0.5 ? size : size.yx;\n  if (flipped > 0.5) q.y = whole.y - q.y;\n\n  float in_ = funnel(q.y);\n  float left = mix(0.0, mouth.x, in_);\n  float right = mix(whole.x, mouth.y, in_);\n  float across = (q.x - left) / (right - left);\n  vec2 at = vec2(across * whole.x, q.y - slide * depth);\n\n  // The sides turn away from the light where the funnel is steep, as cloth drawn through a ring does.\n  float narrow = 1.0 - (right - left) / whole.x;\n  float rim = pow(abs(across * 2.0 - 1.0), 3.0);\n  float shade = 1.0 - narrow * (0.05 + 0.2 * rim) - 0.12 * narrow * narrow * between(0.6, 1.0, q.y / depth);\n  float sheen = 0.025 * narrow * exp(-pow((across - 0.36) / 0.13, 2.0));\n\n  if (flipped > 0.5) at.y = whole.y - at.y;\n  vec4 color = picture(upright > 0.5 ? at : at.yx);\n  color.rgb = color.rgb * shade + sheen * color.a;\n  // It goes in at the target; until the funnel is there, nothing is cut off under the window.\n  float end = depth + (1.0 - pinch) * 160.0;\n  return color * (1.0 - smoothstep(end - 6.0, end, q.y));\n}", lu = (e) => Math.min(1, Math.max(0, e)), uu = (e) => e * e * e * (e * (e * 6 - 15) + 10);
function du(e, t) {
	let n = (t.left + t.width / 2 - (e.left + e.width / 2)) / e.width, r = (t.top + t.height / 2 - (e.top + e.height / 2)) / e.height;
	return Math.abs(r) >= Math.abs(n) ? r >= 0 ? "bottom" : "top" : n >= 0 ? "right" : "left";
}
function ed(e, t, n, r, i) {
	var a;
	let s = e.getBoundingClientRect(), c = (a = i.target) instanceof Element ? a.getBoundingClientRect() : a ?? new DOMRect(innerWidth / 2 - 24, innerHeight - 12, 48, 8), l = du(s, c), u = l === "top" || l === "bottom", d = u ? c.left - s.left : c.top - s.top, f = {
		bottom: c.top + 4 - s.top,
		top: s.bottom - c.bottom + 4,
		right: c.left + 4 - s.left,
		left: s.right - c.right + 4
	}[l], p = {
		mouth: [d, d + Math.max(4, u ? c.width : c.height)],
		depth: Math.max(f, 1),
		upright: +!!u,
		flipped: +(l === "top" || l === "left"),
		bend: o(i.bend, 1, 0, 2) * (t ? 1 : .5)
	};
	return H(e, {
		glsl: cu,
		room: {
			top: Math.max(40, s.top - c.top + 40),
			right: Math.max(40, c.right - s.right + 40),
			bottom: Math.max(40, c.bottom - s.bottom + 40),
			left: Math.max(40, s.left - c.left + 40)
		},
		duration: (t ? r ? 620 : 680 : 440) / n,
		opening: r,
		full: t,
		draw: (e) => {
			let t = r ? 1 - e : e;
			return {
				...p,
				pinch: uu(lu(t / .55)),
				slide: lu((t - .18) / .82) ** 2.2
			};
		}
	});
}
function td(e, t = {}) {
	return M(e, "close", t, (n, r) => ed(e, n, r, !1, t));
}
function nd(e, t = {}) {
	return M(e, "open", t, (n, r) => ed(e, n, r, !0, t));
}
// src/effects/window/ink-bleed.ts
var rd = "\nuniform vec3 ink;\n/** How far through it is, how far the print runs in pixels, how much ink it takes on, and how strong its rims are. */\nuniform float t, runs, dyed, rims;\n\n/** When the wet front gets to a place: from where each drop lands, along the fibers. */\nfloat arrives(vec2 px) {\n  float near = 9.0;\n  for (int i = 0; i < 4; i++) {\n    vec2 drop = (0.12 + 0.76 * random(ivec2(int(seed), i * 7 + 3))) * size;\n    // They don't all land at once.\n    near = min(near, length(px - drop) / (0.55 * length(size)) + 0.09 * float(i));\n  }\n  float fibers = 0.5 * noise(vec2(px.x / 5.0, px.y / 17.0)) + 0.5 * noise(px / 3.0 + 31.0);\n  return max(near + 0.26 * fbm(px / 60.0 + seed, 4) + 0.035 * fibers, 0.0);\n}\n\nvec4 effect(vec2 px) {\n  vec2 p = px / 78.0 + seed;\n  // Noise bent by noise: it swirls and fingers as pigment does in water.\n  vec2 bend = vec2(fbm(p, 3), fbm(p + 5.2, 3));\n  float streak = noise(vec2(px.x / 13.0 + 3.0 * bend.x, px.y / 120.0 + seed));\n  float pools = fbm(p * 0.9 + 1.7 * bend, 4);\n\n  float since = t * 1.75 - 0.72 * arrives(px);\n  float wet = sat(since);\n  float far = wet * wet * runs;\n  // It runs down, further in streaks, and spreads to the sides.\n  vec2 run = vec2(42.0 * bend.x + 5.0 * streak, -(20.0 + 46.0 * max(streak + 0.35, 0.0)) + 26.0 * bend.y) * far;\n  float soft = log2(1.0 + 3.0 * wet * runs);\n  // The pigments part: some hold to the paper, some go with the water.\n  vec4 color = picture(px + run, soft);\n  vec4 slow = picture(px + run * 0.72, soft);\n  vec4 quick = picture(px + run * 1.3, soft);\n  // Past the window's edge there's no paper for them to be on.\n  float solid = color.a;\n  color.r = slow.r * solid + color.r * (1.0 - slow.a);\n  color.b = quick.b * solid + color.b * (1.0 - quick.a);\n\n  // They settle in the paper's grain, and the whole takes on the ink.\n  float grain = 0.5 * noise(px / 1.7) + 0.5 * noise(px / 4.3 + 11.0);\n  color.rgb = mix(color.rgb, ink * color.a, wet * dyed * (1.0 + 0.9 * grain));\n\n  // The front's edge, feathered on its wet side.\n  float line = smoothstep(0.0, 0.012, since) * exp(-max(since, 0.0) * 26.0);\n  color.rgb = mix(color.rgb, ink * color.a, 0.75 * line * rims * color.a);\n\n  // It washes out where it's been wet longest and the paper holds least.\n  float level = mix(-0.55, 0.42, 1.0 - pow(1.0 - between(0.3, 1.0, t), 1.6));\n  float held = pools + 0.3 * (1.0 - wet) + 0.05 * grain - level;\n  float keep = smoothstep(-0.02, 0.035, held);\n  float rim = exp(-max(held, 0.0) * 15.0) * wet;\n  color.rgb = mix(color.rgb, ink * color.a, sat(rim * rims));\n  // Past the rim a pale stain stays a moment longer.\n  float stain = 0.22 * smoothstep(-0.17, 0.0, held) * wet * rims;\n  color = color * keep + vec4(ink, 1.0) * color.a * stain * (1.0 - keep);\n  return color * (1.0 - smoothstep(0.88, 1.0, t));\n}", id = (e) => Math.min(1, Math.max(0, e)), ad = (e, t, n) => {
	let r = id((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function od(e, t, n, r, i) {
	return H(e, {
		glsl: rd,
		room: {
			top: 40,
			right: 40,
			bottom: 40,
			left: 40
		},
		duration: (t ? 1350 : 850) / n,
		opening: r,
		full: t,
		colors: { ink: i.color ?? "light-dark(color-mix(in oklab, var(--iro-fg) 80%, var(--iro-accent)), color-mix(in oklab, var(--iro-accent) 72%, var(--iro-bg)))" },
		draw: (e) => {
			let n = r ? 1 - e : e;
			return {
				t: n,
				runs: t ? 1 : .45,
				dyed: t ? .34 : .24,
				rims: ad(0, .06, n) * (1 - ad(.88, 1, n)) * (t ? .85 : .6)
			};
		}
	});
}
function sd(e, t = {}) {
	return M(e, "close", t, (n, r) => od(e, n, r, !1, t));
}
function cd(e, t = {}) {
	return M(e, "open", t, (n, r) => od(e, n, r, !0, t));
}
// src/effects/window/peel.ts
var ld = 40, ud = "\n/** Which way the sheet lifts from, as a direction; how far along it the roll lies, and its radius. */\nuniform vec2 way;\nuniform float roll, radius;\n/** How far along the roll has slipped away, 0 to 1. */\nuniform float gone;\n\n/** How much of the sheet is at a point, 0 or 1, soft at its edge. */\nfloat sheet(vec2 px) { return sat(0.5 - edgeOf(px) * ratio); }\n\n/** The back of the sheet at a point of it: paper, with the print faint through it. */\nvec3 back(vec2 px) {\n  vec3 paper = mix(bg, fg, mix(0.03, 0.13, dark));\n  vec4 print = picture(px, 1.5);\n  float fiber = 1.0 + 0.03 * noise(px / 2.1) + 0.03 * noise(px / vec2(31.0, 7.0));\n  return mix(paper, print.rgb + paper * (1.0 - print.a), 0.16) * fiber;\n}\n\nvec4 effect(vec2 px) {\n  // Along the way it peels, from the window's middle; the roll's shadow and light go by how far from it.\n  float along = dot(px - size * 0.5, way);\n  float off = along - roll;\n  float r = radius;\n  vec4 color = vec4(0.0);\n\n  // The sheet that's still flat, in the roll's shadow.\n  if (off < r) {\n    vec4 flat_ = picture(px);\n    // Under the roll the sheet has already bent up.\n    float under = off > 0.0 ? 0.0 : 1.0;\n    float shade = 0.5 * exp(-max(-off - r * 0.55, 0.0) / (r * 0.9));\n    flat_.rgb *= 1.0 - shade * mix(0.75, 1.0, dark);\n    color = flat_ * under;\n  }\n\n  // Its shadow on the page it has left, as wide as the sheet is there.\n  vec2 foot = px - way * off;\n  float wide = smoothstep(r * 0.6, -r * 0.6, edgeOf(foot));\n  float fall = 0.34 * exp(-max(off - r * 0.4, 0.0) / (r * 1.1)) * step(0.0, off) * wide;\n  color = over(color, vec4(0.0, 0.0, 0.0, fall));\n\n  // The roll: each turn lies under the last, and where the last has no sheet the one inside it shows.\n  float s = off / r;\n  if (abs(s) < 1.0) {\n    float turn = asin(s);\n    float soft = sat((1.0 - abs(s)) * r * ratio);\n    // Up the near side first: the front of the sheet, bending away.\n    vec2 rise = px + way * (r * turn - off);\n    if (s > 0.0) {\n      vec4 front = picture(rise) * sheet(rise) * soft;\n      front.rgb *= 0.35 + 0.65 * cos(turn);\n      color = over(front, color);\n    }\n    // Then over the top and around, its back to you.\n    for (int i = 2; i >= 0; i--) {\n      vec2 at = px + way * (r * (PI - turn + 2.0 * PI * float(i)) - off);\n      float here = sheet(at) * soft;\n      if (here <= 0.0) continue;\n      vec3 paper = back(at);\n      // The light is up and to the left: it runs along the roll as a sheen, and the far side turns from it.\n      float facing = cos(turn + 0.55);\n      float light = 0.46 + 0.6 * max(facing, 0.0);\n      float sheen = pow(max(cos(turn + 0.42), 0.0), 22.0);\n      paper = paper * light + mix(vec3(0.16), mix(accent, vec3(1.0), 0.45) * 0.34, dark) * sheen;\n      // Turns further in lie in the shade.\n      paper *= 1.0 - 0.18 * float(i);\n      color = over(vec4(min(paper, 1.0) * here, here), color);\n    }\n  }\n  return color * (1.0 - gone);\n}", dd = (e) => Math.min(1, Math.max(0, e)), ef = (e) => e * e * e * (e * (e * 6 - 15) + 10);
function tf(e, t, n, r) {
	let { offsetWidth: i, offsetHeight: a } = e, o = t ? .62 : Math.PI / 2, s = [Math.cos(o), Math.sin(o)], c = (i * s[0] + a * s[1]) / 2, l = Math.min(46, Math.max(15, Math.min(i, a) * (t ? .085 : .12)));
	return H(e, {
		glsl: ud,
		room: {
			top: 70,
			right: 90,
			bottom: 90,
			left: 90
		},
		duration: (t ? 1200 : 750) / n,
		opening: r,
		full: t,
		draw: (e) => {
			let t = r ? 1 - e : e, n = dd((t - .82) / .18), i = .4 * ef(dd(t / .92)) + .6 * dd(t / .92), a = l * (.34 + .66 * Math.min(1, i * 1.8)), o = c + a - (2 * c + a * 2 + ld * .3) * i;
			return {
				way: s,
				roll: o,
				radius: a,
				gone: n * n
			};
		}
	});
}
function nf(e, t = {}) {
	return M(e, "close", t, (t, n) => tf(e, t, n, !1));
}
function rf(e, t = {}) {
	return M(e, "open", t, (t, n) => tf(e, t, n, !0));
}
// src/effects/window/reveal.ts
var af = "\n/** How far out the drop reaches, how large the picture is, how far it sways, and how much of it all shows. */\nuniform float radius, scale, sway, shown;\n/** All 0 to 1: how bright its rim is, how turned around the picture is behind it, how uneven its edge is. */\nuniform float glow, flip, wobble;\nuniform float clock;\n\nvec4 effect(vec2 px) {\n  vec2 c = (px - size * 0.5) / scale;\n  float r = length(c);\n  vec2 way = c / max(r, 0.001);\n  // Its edge pulls to and fro, as a drop's does.\n  float uneven = 0.1 * noise(way * 0.9 + vec2(clock * 1.4, seed)) + 0.028 * noise(way * 2.1 - vec2(clock * 2.2, seed));\n  float edge = radius + min(radius, 260.0) * wobble * uneven;\n  float deep = edge - r;\n  float inside = sat(deep * scale + 0.5);\n\n  // The window's own edges hold still: only what's in it bends.\n  float own = edgeOf(size * 0.5 + c);\n  float loose = 1.0 - smoothstep(-46.0, -2.0, own);\n\n  // Round toward its rim like a lens, with a few ripples running in from it.\n  float wide = clamp(edge * 0.55, 8.0, 74.0);\n  float up = 1.0 - sat(deep / wide);\n  float bend = glow * loose * (46.0 * (1.0 - sqrt(max(1.0 - up * up, 0.0))) + 5.0 * sin(deep / 7.5) * exp(-max(deep, 0.0) / 42.0));\n  vec2 p = c / 92.0 + seed;\n  vec2 moved = sway * loose * vec2(fbm(p + vec2(clock * 0.9, 0.0), 2), fbm(p + vec2(7.3, clock * 0.8), 2));\n  vec2 at = size * 0.5 + c + moved;\n  vec4 color = picture(at - way * bend);\n  if (glow > 0.0) {\n    color.r = picture(at - way * bend * 1.16).r;\n    color.b = picture(at - way * bend * 0.84).b;\n    color.rgb = min(color.rgb, color.a);\n  }\n\n  // Lights and darks turned around, each hue staying itself, in a band behind the rim.\n  float band = 0.62 * flip * smoothstep(34.0, 6.0, deep) * loose;\n  float light = dot(color.rgb, vec3(0.213, 0.715, 0.072));\n  color.rgb = clamp(mix(color.rgb, color.rgb + color.a - 2.0 * light, band), 0.0, color.a);\n  color *= inside;\n\n  // Its rim: light gathers in a thin line, more where it faces the light and across from there.\n  float window = 1.0 - smoothstep(-6.0, 6.0, own);\n  float side = dot(way, vec2(-0.6, -0.8));\n  float faces = 0.45 + 0.55 * pow(abs(side), 3.0);\n  float thin = exp(-pow((deep - 2.0) / 1.5, 2.0));\n  float halo = deep > 0.0 ? exp(-deep / 11.0) : exp(deep / 7.0);\n  float bright = glow * window;\n  // On a light window the halo is a tint; on a dark one, light.\n  float tint = (1.0 - dark) * 0.42 * halo * bright;\n  color = over(vec4(accent * tint, tint), color);\n  vec3 shine = accent * 0.6 * halo * dark + mix(spark, vec3(1.0), 0.45) * thin * faces;\n  // A soft spot of light on the glass itself.\n  shine += vec3(0.9, 0.95, 1.0) * 0.22 * pow(max(side, 0.0), 6.0) * smoothstep(0.1, 0.55, up) * inside;\n  return lit(color, shine * bright) * shown;\n}", of = (e) => Math.min(1, Math.max(0, e)), Y = (e, t, n) => {
	let r = of((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function sf(e) {
	if (e >= 1) return 1;
	let t = .5, n = Math.log(250) / t, r = n * Math.sqrt(1 - t * t);
	return 1 - Math.exp(-.5 * n * e) * (Math.cos(r * e) + t * n / r * Math.sin(r * e));
}
function cf(e, t, n) {
	let r = 1 - (1 - e) ** 3.4;
	return {
		radius: t * r,
		scale: n ? .92 + .08 * sf(e) : .97 + .03 * r,
		sway: (n ? 62 : 24) * (1 - e) ** 2.2,
		shown: of(e * 14),
		glow: 1 - Y(.45, .95, e),
		flip: n ? 1 - Y(.12, .5, e) : 0,
		wobble: (n ? 1 : .45) * (1 - Y(.3, .9, e))
	};
}
function lf(e, t, n) {
	return {
		radius: t * (1 - e ** 2.2),
		scale: 1 - .06 * e,
		sway: (n ? 40 : 16) * e,
		shown: 1 - Y(.88, 1, e),
		glow: Y(0, .3, e),
		flip: n ? Y(.2, .7, e) : 0,
		wobble: (n ? 1 : .45) * Y(0, .4, e)
	};
}
function uf(e, t, n, r) {
	let i = Math.hypot(e.offsetWidth / 2, e.offsetHeight / 2) + 24, a = r ? t ? 780 : 460 : t ? 300 : 220;
	return H(e, {
		glsl: af,
		room: {
			top: 40,
			right: 40,
			bottom: 40,
			left: 40
		},
		duration: a / n,
		opening: r,
		full: t,
		draw: (e) => ({
			...(r ? cf : lf)(e, i, t),
			clock: e * a / 1e3
		})
	});
}
function df(e, t = {}) {
	return M(e, "open", t, (t, n) => uf(e, t, n, !0));
}
function ep(e, t = {}) {
	return M(e, "close", t, (t, n) => uf(e, t, n, !1));
}
// src/effects/window/ripple.ts
var X = 256, tp = 40, np = 1.35, rp = {
	after: .17,
	strength: .7
}, ip = `
/** The water's height and slope from the drop outward, two places in each, \`apart\` pixels from the next. */
uniform vec4 water[${X / 2}];
uniform vec2 drop;
uniform float apart, depth, shine, front, clear, edge, wet, closing;

/** Toward the light: the top left, and halfway from there to you. */
const vec3 LIGHT = vec3(-0.55, -0.6, 0.58);
const vec3 HALFWAY = vec3(-0.31, -0.338, 0.889);

vec2 place(int i) { vec4 two = water[i / 2]; return i % 2 == 0 ? two.xy : two.zw; }
vec2 waterAt(float r) {
  float at = clamp(r / apart, 0.0, 254.0);
  int i = int(at);
  return mix(place(i), place(i + 1), at - float(i));
}

vec4 effect(vec2 px) {
  vec2 d = px - drop;
  float r = length(d);
  vec2 way = d / max(r, 0.001);
  // No ring is quite round.
  float far = r + 5.0 * sat(r / 60.0) * noise(px / 70.0 + seed);
  vec2 here = waterAt(far);
  float curve = (waterAt(far + 2.0).y - waterAt(max(far - 2.0, 0.0)).y) * 0.25 + here.y / max(far, 8.0);

  // Behind the front, the window washes away along an uneven edge that the waves carry to and fro.
  float ragged = far + 22.0 * fbm(px / 46.0 + seed, 3) + 9.0 * here.x;
  float outside = smoothstep(clear, edge, ragged);
  float shown = closing > 0.5 ? outside : 1.0 - outside;
  vec4 color = picture(px - way * here.y * depth) * shown;

  float inside = 1.0 - smoothstep(-1.0, 0.5, edgeOf(px));
  if (inside <= 0.0) return color;
  // Where the window is gone, a film of water is left.
  float film = mix(0.05, 0.075, dark) * wet * (1.0 - shown) * inside * smoothstep(front * 1.02, front * 0.7, far) * (1.0 + 0.6 * here.x);
  color = over(color, vec4(accent * film, film));
  float body = max(color.a, 0.45 * wet * (1.0 - shown) * inside * sat(abs(here.y) * 3.0));

  // Lit by how it's sloped, and by the light its curves gather below them.
  vec3 normal = normalize(vec3(-way * here.y * 0.85, 1.0));
  float facing = dot(normal, LIGHT) / LIGHT.z;
  color.rgb *= mix(1.0, clamp(facing, 0.35, 1.5), mix(0.4, 0.55, dark) * shine);
  float gathered = clamp(1.0 / max(1.0 + curve * 13.0, 0.3), 0.0, 2.6) - 1.0;
  color.rgb *= 1.0 + 0.42 * shine * gathered;
  float toward = max(dot(normal, HALFWAY), 0.0);
  // Still water shines back evenly: only what the waves add is seen.
  float glint = pow(toward, 60.0) * 1.1 + 0.3 * max(pow(toward, 9.0) - pow(HALFWAY.z, 9.0), 0.0);
  color.rgb += vec3(0.95, 0.98, 1.0) * glint * shine * body;
  color.a = max(color.a, min(glint * shine * body, 1.0));
  return color;
}`, ap = (e) => Math.min(1, Math.max(0, e)), Z = (e, t, n) => {
	let r = ap((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function op(e) {
	if (e < 3) {
		let t = (e / 3) ** 2;
		return 1 + t * (-2.2499997 + t * (1.2656208 + t * (-.3163866 + t * (.0444479 - t * .0039444))));
	}
	let t = 3 / e, n = .79788456 + t * (-77e-8 + t * (-.0055274 + t * (-9512e-8 + t * .00137237))), r = e - .78539816 + t * (-.04166397 + t * (-3954e-8 + t * (.00262573 - t * 54125e-8)));
	return n * Math.cos(r) / Math.sqrt(e);
}
function sp(e) {
	let t = Math.min(62, Math.max(24, e * .12)), n = Math.PI * 2 / t, r = (e + 60) / 254, i = Array.from({ length: tp }, (t, i) => {
		let a = .3 + 2.4 * i / 39;
		return {
			strength: Math.exp(-(((a - 1) / .45) ** 2)) * a,
			speed: np * e * n * Math.sqrt((a + a ** 3) / 2),
			dies: .55 * a * a,
			high: Float32Array.from({ length: X }, (e, t) => op(a * n * r * t))
		};
	}), a = i.reduce((e, { strength: t }) => e + t, 0), o = new Float32Array(X), s = Array(X * 2).fill(0);
	return {
		apart: r,
		at: (e, c) => {
			o.fill(0);
			for (let t of i) {
				let n = (e) => e > 0 ? Math.cos(t.speed * e) * Math.exp(-t.dies * e) : 0, r = rp.strength * Z(0, .06, e - rp.after), i = t.strength / a * (n(e) + r * n(e - rp.after));
				for (let e = 0; e < X; e++) o[e] += i * t.high[e];
			}
			for (let e = 0; e < X; e++) {
				let i = 2.6 * c * (1 + r * e / t) ** .42, a = (o[Math.min(e + 1, 255)] - o[Math.max(e - 1, 0)]) / (2 * r * n);
				s[e * 2] = o[e] * i, s[e * 2 + 1] = a * i;
			}
			return s;
		}
	};
}
function cp(e, t, r, i, a) {
	let { offsetWidth: o, offsetHeight: s } = e, c = e.getBoundingClientRect(), l = n(a.from, c), u = ap((l.x - c.left) / c.width) * o, d = ap((l.y - c.top) / c.height) * s, f = Math.hypot(Math.max(u, o - u), Math.max(d, s - d)), { apart: p, at: m } = sp(f);
	return H(e, {
		glsl: ip,
		room: {
			top: 40,
			right: 40,
			bottom: 40,
			left: 40
		},
		duration: (t ? 1350 : 850) / r,
		opening: i,
		full: t,
		draw: (e) => {
			let n = e * (1.2 - .2 * e), r = np * f * n, a = Z(0, .05, e) * (1 - e) ** .5;
			return {
				water: m(n, a * (t ? 1 : .5)),
				drop: [u, d],
				apart: p,
				depth: t ? 12 : 10,
				shine: (t ? 1 : .7) * (1 - Z(.8, 1, e)),
				front: r,
				clear: r * (.2 + .7 * e * e) - 14 * (1 - e),
				edge: r * (.75 + .25 * e) + 12,
				wet: Z(0, .15, e) * (1 - Z(.6, 1, e)),
				closing: +!i
			};
		}
	});
}
function lp(e, t = {}) {
	return M(e, "close", t, (n, r) => cp(e, n, r, !1, t));
}
function up(e, t = {}) {
	return M(e, "open", t, (n, r) => cp(e, n, r, !0, t));
}
var dp = 5, em = 16, tm = 3, nm = `
uniform vec2 blow;
uniform float count;
/** Each spoke's angle, how it bends, and where the wedge after it is split farther out (its angle, or none at 9). */
uniform vec4 spokes[14];
/** How far out each wedge's cross cracks are; the split starts at the last. Then the way they lean. */
uniform vec4 crosses[14];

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
  return vec4(float(own * ${dp} + band) / 255.0, min(edge / 16.0, 1.0), 0.0, 1.0);
}`, rm = "\nuniform float left;\nvec4 effect(vec2 px) {\n  vec2 out_ = max(-px, px - size);\n  return max(out_.x, out_.y) > 0.0 ? picture(px) * left : vec4(0.0);\n}", im = "#version 300 es\nlayout(location = 0) in vec2 corner;\nlayout(location = 1) in vec4 box;\nlayout(location = 2) in vec4 hang;\nlayout(location = 3) in vec4 turn;\nlayout(location = 4) in vec4 rest;\nuniform vec2 size, canvasFrom, canvasSize;\nuniform float distance_;\nout vec2 at;\nflat out vec4 way;\nflat out vec4 about;\n\nvec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }\n\nvoid main() {\n  at = mix(box.xy, box.zw, corner * 0.5 + 0.5);\n  way = turn;\n  about = rest;\n  vec3 place = turned(turn, vec3(at - hang.xy, -rest.w)) + vec3(hang.xy + hang.zw, rest.x);\n  // Seen from in front of the window's middle.\n  float w = 1.0 - place.z / distance_;\n  vec2 seen = (size * 0.5 + (place.xy - size * 0.5) / w - canvasFrom) / canvasSize * 2.0 - 1.0;\n  gl_Position = vec4(vec2(seen.x, -seen.y) * w, 0.0, w);\n}", am = `${P}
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
}`, Q = (e) => Math.min(1, Math.max(0, e)), om = (e, t, n) => {
	let r = Q((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, $ = (e, t) => e + Math.random() * (t - e);
function sm(e) {
	let t = 10 + Math.floor(Math.random() * 4), n = Math.random() * Math.PI * 2, r = Math.PI * 2 / t, i = Array.from({ length: t }, (e, t) => n + (t + $(-.32, .32)) * r);
	return {
		spokes: i.map((n, a) => {
			let o = (a + 1 < t ? i[a + 1] : i[0] + Math.PI * 2) - n, s = o > r * .85 && Math.random() < .75 ? n + o * $(.38, .62) : 9;
			return {
				angle: n,
				bend: $(-.16, .16) / e,
				split: s === 9 ? 9 : Math.atan2(Math.sin(s), Math.cos(s))
			};
		}),
		crosses: i.map(() => [
			Math.random() < .85 ? e * $(.1, .19) : 0,
			Math.random() < .6 ? e * $(.28, .42) : 0,
			e * $(.52, .72),
			$(-.24, .24)
		])
	};
}
function cm({ spokes: e, crosses: t }, n, r) {
	let i = Math.PI * 2, a = (e) => (e % i + i) % i, [o, s] = [Math.hypot(n, r), Math.atan2(r, n)], c = 0, l = 99;
	e.forEach((e, t) => {
		let n = a(s - e.angle - e.bend * o);
		n < l && ([l, c] = [n, t]);
	});
	let u = e[(c + 1) % e.length], d = t[c], f = e[c].angle + .5 * a(u.angle - e[c].angle) + d[3], p = n * Math.cos(f) + r * Math.sin(f), m = 0;
	for (let e = 0; e < 3; e++) d[e] > 0 && p > d[e] && (m = e + 1);
	let { split: h } = e[c];
	return h < 8 && p > d[2] && a(s - h + Math.PI) > Math.PI && (m = 4), c * dp + m;
}
function lm(e, [t, n], r, i) {
	let a = /* @__PURE__ */ new Map(), o = Math.max(2.5, Math.max(r, i) / 130);
	for (let s = 0; s <= i + o; s += o) for (let i = 0; i <= r + o; i += o) {
		let r = cm(e, i - t, s - n), o = a.get(r);
		o ? (o[0] = Math.min(o[0], i), o[1] = Math.min(o[1], s), o[2] = Math.max(o[2], i), o[3] = Math.max(o[3], s)) : a.set(r, [
			i,
			s,
			i,
			s
		]);
	}
	let s = o + 6;
	for (let e of a.values()) e[0] = Math.max(0, e[0] - s), e[1] = Math.max(0, e[1] - s), e[2] = Math.min(r, e[2] + s), e[3] = Math.min(i, e[3] + s);
	return a;
}
function um(e, [t, n], r, i) {
	let a = [(e[0] + e[2]) / 2, (e[1] + e[3]) / 2], [o, s] = [a[0] - t, a[1] - n], c = Math.hypot(o, s) || 1, l = 1 - Math.min(1, c / r), u = i ? $(25, 70) + 190 * l ** 2 : 8, d = [
		-s / c + $(-.7, .7),
		o / c + $(-.7, .7),
		$(-.6, .6)
	], f = Math.hypot(...d) || 1;
	return {
		box: e,
		hang: a,
		delay: (i ? .13 : .05) * (1 - l) + $(0, .05),
		speed: [
			o / c * u,
			s / c * u * .6 + (i ? $(-60, 10) : 0),
			i ? $(40, 130) + 260 * l : 0
		],
		axis: [
			d[0] / f,
			d[1] / f,
			d[2] / f
		],
		spin: i ? $(2.2, 6.4) : 0,
		loose: $(-1, 1)
	};
}
function dm([e, t], n, r) {
	return Array.from({ length: 170 }, (i, a) => {
		let o = a < 60, s = Math.random() * Math.PI * 2, c = o ? Math.random() * 10 : n * Math.random() ** 1.6 * .8, l = o ? $(60, 420) : $(20, 160);
		return {
			at: [e + Math.cos(s) * c, t + Math.sin(s) * c],
			speed: [Math.cos(s) * l, Math.sin(s) * l - (o ? 60 : 20)],
			when: o ? 0 : r + c / n * .12,
			life: $(.25, .65),
			size: $(.6, 1.9)
		};
	});
}
function eh({ gl: e, picture: t, ratio: n, shaders: r, cover: i }, { spokes: a, crosses: o }, s) {
	let { width: c, height: l } = t, u = e.createTexture();
	e.activeTexture(e.TEXTURE1), e.bindTexture(e.TEXTURE_2D, u);
	let [d, f] = [Math.max(1, Math.round(c * n)), Math.max(1, Math.round(l * n))];
	e.texStorage2D(e.TEXTURE_2D, 1, e.RGBA8, d, f), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.activeTexture(e.TEXTURE0);
	let p = e.createFramebuffer();
	e.bindFramebuffer(e.FRAMEBUFFER, p), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, u, 0);
	let m = e.getParameter(e.VIEWPORT);
	e.viewport(0, 0, d, f), r[0].use({
		canvasFrom: [0, 0],
		canvasSize: [c, l],
		blow: s,
		count: a.length
	});
	let h = e.getParameter(e.CURRENT_PROGRAM), g = (t, n) => e.uniform4fv(e.getUniformLocation(h, t), n);
	g("spokes", a.flatMap(({ angle: e, bend: t, split: n }) => [
		e,
		t,
		n,
		0
	])), g("crosses", o.flat()), i(), e.bindFramebuffer(e.FRAMEBUFFER, null), e.deleteFramebuffer(p), e.viewport(m[0], m[1], m[2], m[3]);
	let _ = e.createVertexArray();
	e.bindVertexArray(_);
	let v = e.createBuffer();
	e.bindBuffer(e.ARRAY_BUFFER, v), e.bufferData(e.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		1,
		-1,
		-1,
		1,
		1,
		1
	]), e.STATIC_DRAW), e.enableVertexAttribArray(0), e.vertexAttribPointer(0, 2, e.FLOAT, !1, 0, 0);
	let y = e.createBuffer();
	e.bindBuffer(e.ARRAY_BUFFER, y);
	for (let t = 0; t < 4; t++) e.enableVertexAttribArray(t + 1), e.vertexAttribPointer(t + 1, 4, e.FLOAT, !1, 64, t * 16), e.vertexAttribDivisor(t + 1, 1);
	return e.bindVertexArray(null), r[2].use(), e.uniform1i(e.getUniformLocation(e.getParameter(e.CURRENT_PROGRAM), "chart"), 1), {
		draw: (t, n) => {
			e.activeTexture(e.TEXTURE1), e.bindTexture(e.TEXTURE_2D, u), e.activeTexture(e.TEXTURE0), r[2].use(n), e.bindVertexArray(_), e.bindBuffer(e.ARRAY_BUFFER, y), e.bufferData(e.ARRAY_BUFFER, t, e.DYNAMIC_DRAW), e.enable(e.BLEND), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA), e.drawArraysInstanced(e.TRIANGLE_STRIP, 0, 4, t.length / em), e.disable(e.BLEND), e.bindVertexArray(null);
		},
		stop: () => {
			e.deleteTexture(u), e.deleteVertexArray(_), e.deleteBuffer(v), e.deleteBuffer(y);
		}
	};
}
async function th(e, t, r, i, a) {
	let { offsetWidth: o, offsetHeight: s } = e, c = e.getBoundingClientRect(), l = n(a.from, c), u = [Q((l.x - c.left) / c.width) * o, Q((l.y - c.top) / c.height) * s], d = Math.max(Math.hypot(u[0], u[1]), Math.hypot(o - u[0], u[1]), Math.hypot(u[0], s - u[1]), Math.hypot(o - u[0], s - u[1])), f = sm(d), p = [...lm(f, u, o, s)].map(([e, n]) => [e, um(n, u, d, t)]), m = t ? .09 : .06, h = i ? t ? .2 : .1 : t ? .3 : .18, g = t ? .8 : .42, _ = t ? 2300 : 1100, v = t ? dm(u, d, h) : [], y = () => {}, b = await ts(e, {
		shaders: [
			[N, P + nm + F],
			[N, P + rm + F],
			[im, am]
		],
		room: {
			top: 140,
			right: 220,
			bottom: t ? 760 : 120,
			left: 220
		},
		duration: (h + g) * 1e3 / r,
		opening: i,
		full: t,
		start: (e) => {
			let n = eh(e, f, u), r = v.length ? e.sparks() : null;
			y = n.stop;
			let a = new Float32Array(v.length * 10);
			return (c) => {
				let l = (i ? 1 - c : c) * (h + g), f = om(0, m * 1.6, l), y = p.flatMap(([e, n]) => {
					let r = Math.max(0, l - h - n.delay), i = n.spin * r + n.loose * .012 * f, [a, o] = [Math.sin(i / 2), Math.cos(i / 2)], [s, c, u] = n.axis, d = 1 - om(t ? .42 : .12, t ? .74 : .38, r);
					if (d <= 0) return [];
					let [p, m, g] = n.speed, v = (t) => [
						...n.box,
						...n.hang,
						p * r + n.loose * .35 * f,
						m * r + .5 * _ * r * r,
						s * a,
						c * a,
						u * a,
						o,
						g * r,
						d,
						e,
						t
					], y = 1 - 2 * (s * a * s * a + c * a * c * a) < 0, b = r > 0 && t ? [v(tm), v(0)] : [v(0)];
					return [{
						z: g * r,
						numbers: (y ? b.reverse() : b).flat()
					}];
				});
				if (y.sort((e, t) => e.z - t.z), e.shaders[1].use({ left: 1 - om(h, h + .1, l) }), e.cover(), n.draw(new Float32Array(y.flatMap(({ numbers: e }) => e)), {
					distance_: Math.max(o, s) * 2.2,
					blow: [...u],
					grown: d * 1.25 * (1 - (1 - Q(l / m)) ** 3),
					broken: om(h - .02, h + .05, l),
					crushed: Math.min(d * .1, 22)
				}), !r) return;
				let b = 0;
				for (let { at: e, speed: t, when: n, life: r, size: i } of v) {
					let o = l - n;
					if (o <= 0 || o > r) continue;
					let s = (n) => [e[0] + t[0] * n, e[1] + t[1] * n + .35 * _ * n * n], [c, u] = s(o), [d, f] = s(Math.max(0, o - .012)), p = .55 + .45 * Math.sin(o * 60 + i * 40);
					a.set([
						d,
						f,
						c,
						u,
						i,
						0,
						.8,
						.88,
						.92,
						(1 - o / r) * p
					], b++ * 10);
				}
				r.draw(a, b);
			};
		}
	});
	return y(), b;
}
function nh(e, t = {}) {
	return M(e, "close", t, (n, r) => th(e, n, r, !1, t));
}
function rh(e, t = {}) {
	return M(e, "open", t, (n, r) => th(e, n, r, !0, t));
}
export { b as bounce, ae as burst, cs as closeBlackHole, ac as closeBurn, nl as closeCrt, dl as closeDisperse, ou as closeFold, td as closeGenie, sd as closeInkBleed, nf as closePeel, ep as closeReveal, lp as closeRipple, nh as closeShatter, rt as confetti, it as flash, nn as heartbeat, dr as hideWindow, a as motionOf, c as mountBackdrop, ls as openBlackHole, oc as openBurn, rl as openCrt, eu as openDisperse, su as openFold, nd as openGenie, cd as openInkBleed, rf as openPeel, df as openReveal, up as openRipple, rh as openShatter, rn as pulse, an as shake, er as success, tr as tap, i as updateBackdrop, nr as wiggle };
