import { useLayoutEffect as e, useRef as t, useState as n } from "react";
import { jsx as r } from "react/jsx-runtime";
// src/components/shared/cx.ts
function i(...e) {
	return e.filter(Boolean).join(" ");
}
// src/components/resize-grip/ResizeGrip.tsx
var a = 16, o = 64, s = {
	width: 900,
	height: 360
};
function c({ target: c, axis: l = "y", side: u = "end", fitSize: d, maxFit: f = s, label: p = "Resize", onResize: m, className: h }) {
	let g = t(null), _ = l !== "y", v = l !== "x", y = u === "start" ? -1 : 1, b = d ? "fits the content" : "goes back to the default size", [x, S] = n(0), C = () => {
		let e = c.current?.getBoundingClientRect();
		e && S(Math.round(l === "x" ? e.width : e.height));
	};
	e(C, []);
	let w = (e, t) => {
		let n = c.current;
		n && (_ && (n.style.width = `${Math.max(0, e)}px`), v && (n.style.height = `${Math.max(0, t)}px`));
	}, T = () => {
		let e = c.current;
		if (!e) return;
		_ && (e.style.width = ""), v && (e.style.height = "");
		let t = e.getBoundingClientRect(), n = d?.() ?? {};
		_ && n.width && n.width > t.width && (e.style.width = `${Math.min(n.width, f.width)}px`), v && n.height && n.height > t.height && (e.style.height = `${Math.min(n.height, f.height)}px`), C(), m?.(!0);
	}, E = (e) => {
		let t = c.current?.getBoundingClientRect();
		t && e.button === 0 && (e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), g.current = {
			x: e.clientX,
			y: e.clientY,
			width: t.width,
			height: t.height
		});
	}, D = (e) => {
		let t = g.current;
		t && w(t.width + y * (e.clientX - t.x), t.height + y * (e.clientY - t.y));
	}, O = () => {
		g.current && (g.current = null, C(), m?.(!1));
	};
	return /* @__PURE__ */ r("div", {
		role: "separator",
		tabIndex: 0,
		"aria-label": `${p}. Double-click or Enter ${b}`,
		"aria-orientation": l === "x" ? "vertical" : "horizontal",
		"aria-valuenow": x,
		"aria-valuemin": 0,
		"aria-valuemax": l === "x" ? f.width : f.height,
		title: `Drag to resize; a double-click ${b}`,
		"data-axis": l,
		"data-side": u,
		onPointerDown: E,
		onPointerMove: D,
		onPointerUp: O,
		onPointerCancel: O,
		onDoubleClick: T,
		onKeyDown: (e) => {
			if (e.key === "Enter") {
				e.preventDefault(), T();
				return;
			}
			let t = e.shiftKey ? o : a, n = {
				ArrowUp: [0, -t],
				ArrowDown: [0, t],
				ArrowLeft: [-t, 0],
				ArrowRight: [t, 0]
			}[e.key], r = c.current?.getBoundingClientRect();
			!n || !r || n[0] && !_ || n[1] && !v || (e.preventDefault(), w(r.width + y * n[0], r.height + y * n[1]), C(), m?.(!1));
		},
		className: i("iro-resize-grip", h),
		children: /* @__PURE__ */ r("span", { className: "iro-resize-grip-mark" })
	});
}
// src/components/syntax-text/classes.ts
function l(e) {
	let t = e.type === "paren" ? ` iro-syntax-d${Math.min(e.depth ?? 1, 3)}` : "";
	return `iro-syntax-${e.type}${t}`;
}
// src/components/syntax-text/tokenize.ts
var u = /<lora:([^:>\n]*)(?::([^>\n]*))?>/gi, d = /<lora:[^>\n]*$/gim, f = /__([^\s_][^\s]*?)__/g, p = /\bBREAK\b/g, m = /\{[^{}]*\|[^{}]*\}/g, h = /\\[\\()[\]]/g, g = /:\s*([+-]?(?:\d+\.?\d*|\.\d+))\s*$/;
function _(e) {
	let t = [], n = new Uint8Array(e.length), r = (e, t) => n.fill(1, e, t);
	for (let n of e.matchAll(h)) t.push({
		from: n.index,
		to: n.index + 2,
		type: "escape"
	}), r(n.index, n.index + 2);
	for (let n of e.matchAll(u)) {
		let e = n.index, i = e + n[0].length, a = n[1] ?? "", o = n[2];
		if (!a.trim() || o !== void 0 && !/^\s*[+-]?(\d+\.?\d*|\.\d+)\s*(:.*)?$/.test(o)) t.push({
			from: e,
			to: i,
			type: "invalid",
			message: a.trim() ? "LoRA strength must be a number" : "LoRA tag has no name"
		});
		else {
			t.push({
				from: e,
				to: i,
				type: "lora"
			});
			let n = e + 6;
			if (t.push({
				from: n,
				to: n + a.length,
				type: "lora-name"
			}), o !== void 0) {
				let e = n + a.length + 1;
				t.push({
					from: e,
					to: e + o.length,
					type: "lora-strength"
				});
			}
		}
		r(e, i);
	}
	for (let i of e.matchAll(d)) n[i.index] || (t.push({
		from: i.index,
		to: i.index + i[0].length,
		type: "invalid",
		message: "LoRA tag is missing its closing >"
	}), r(i.index, i.index + i[0].length));
	for (let i of e.matchAll(f)) n[i.index] || (t.push({
		from: i.index,
		to: i.index + i[0].length,
		type: "wildcard"
	}), r(i.index, i.index + i[0].length));
	for (let i of e.matchAll(m)) if (!n[i.index]) for (let a = i.index; a < i.index + i[0].length; a++) {
		let i = e[a];
		n[a] || i !== "{" && i !== "}" && i !== "|" || (t.push({
			from: a,
			to: a + 1,
			type: "choice"
		}), r(a, a + 1));
	}
	for (let i of e.matchAll(p)) n[i.index] || (t.push({
		from: i.index,
		to: i.index + 5,
		type: "break"
	}), r(i.index, i.index + 5));
	let i = [];
	for (let r = 0; r < e.length; r++) {
		if (n[r]) continue;
		let a = e[r];
		if (a === "(" || a === "[") i.push({
			ch: a,
			at: r
		});
		else if (a === ")" || a === "]") {
			let n = a === ")" ? "(" : "[", o = i[i.length - 1];
			if (!o || o.ch !== n) {
				t.push({
					from: r,
					to: r + 1,
					type: "invalid",
					message: `Unmatched "${a}"`
				});
				continue;
			}
			i.pop();
			let s = i.filter((e) => e.ch === n).length + 1, c = n === "(" ? "paren" : "bracket";
			if (t.push({
				from: o.at,
				to: o.at + 1,
				type: c,
				depth: s
			}), t.push({
				from: r,
				to: r + 1,
				type: c,
				depth: s
			}), n === "(") {
				let n = e.slice(o.at + 1, r), i = g.exec(n);
				if (i) {
					let e = o.at + 1 + (i.index ?? 0);
					t.push({
						from: e,
						to: r,
						type: "weight"
					});
				}
			}
		}
	}
	for (let e of i) t.push({
		from: e.at,
		to: e.at + 1,
		type: "invalid",
		message: `"${e.ch}" is never closed`
	});
	return t.sort((e, t) => e.from - t.from || t.to - e.to);
}
export { i, l as n, c as r, _ as t };
