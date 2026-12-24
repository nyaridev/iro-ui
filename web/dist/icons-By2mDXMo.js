// \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, n = "class=\"iro-icon-lines\" stroke-width=\"2.75\"", r = "class=\"iro-icon-shape\" stroke-width=\"2\"", i = 5.25, a = 5.75, o = "__ID__", s = (e, t) => `<mask id="${e}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32"><rect x="-4" y="-4" width="32" height="32" fill="white"/>${t}</mask>`;
function c(e, { body: t = "", hole: c = "", cut: l = "", split: ee = "", pieces: u = t, bold: d = "", slash: f = "" }) {
	let p = c || l, m = p ? s(o, (l ? `<g color="black" stroke="black" ${r}>${l}</g>` : "") + (c ? `<g fill="black" stroke="none">${c}</g>` : "")) : "", h = u ? `<g fill="currentColor" ${r}${p ? ` mask="url(#${o})"` : ""}>${u}</g>` : "", g = d ? `<g ${n}>${d}</g>` : "";
	if (!f) return {
		name: e,
		line: `${t}${c}${l}${ee}${d}`,
		solid: `${m}${h}${g}`
	};
	let _ = (e, t) => s(e, `<g stroke="black" stroke-width="${t}">${f}</g>`);
	return {
		name: e,
		line: `${_(`${o}-line`, i)}<g mask="url(#${o}-line)">${t}${c}${l}${ee}${d}</g>${f}`,
		solid: `${m}${_(`${o}-slash`, a)}<g mask="url(#${o}-slash)">${h}${g}</g><g ${n}>${f}</g>`
	};
}
function l(e, t, n = "", r = "") {
	let i = (e) => n ? `${s(e, `<g color="black" stroke="black">${n}</g>`)}<g mask="url(#${e})">${t}</g>${r}` : `${t}${r}`;
	return {
		name: e,
		line: i(`${o}-line`),
		solid: i(o)
	};
}
function ee({ line: e, solid: t }, n) {
	return {
		line: e.replaceAll(o, n),
		solid: t.replaceAll(o, n)
	};
}
var u = (e) => `<path d="${e}"/>`, d = (e, t, n) => `<circle cx="${e}" cy="${t}" r="${n}"/>`, f = (e, t, n, r, i = 0) => `<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${i}"/>`, p = (e, t, n, r) => `<ellipse cx="${e}" cy="${t}" rx="${n}" ry="${r}"/>`, m = (e) => `<path fill="currentColor" stroke="none" fill-rule="evenodd" d="${e}"/>`, h = (e, t, n = "round") => `<path stroke-width="${e}"${n === "flat" ? " stroke-linecap=\"butt\" stroke-linejoin=\"miter\"" : ""} d="${t}"/>`, g = (e, t, n = 1.25) => n === 1.25 ? u(`M${e - .125} ${t}h.25M${e} ${t - .125}v.25`) : `<g fill="currentColor">${d(e, t, .625)}<circle cx="${e}" cy="${t}" r="1" stroke="none"/></g>`, _ = d(12, 12, 9), v = f(3, 4.5, 18, 15, 3), te = f(3, 3.5, 18, 13, 3), ne = u("M12 16.5v4M8 20.5h8"), y = u("M7.25 19h10a4.25 4.25 0 0 0 .95-8.4 5.9 5.9 0 0 0-11.7-.4 4.45 4.45 0 0 0 .75 8.8z"), b = f(3.5, 3.5, 17, 17, 3), re = u("M9.85 4.4 2.9 16.5a2.5 2.5 0 0 0 2.15 3.75h13.9a2.5 2.5 0 0 0 2.15-3.75L14.15 4.4a2.5 2.5 0 0 0-4.3 0z"), ie = u("M7.6 3h8.8L21 7.6v8.8L16.4 21H7.6L3 16.4V7.6z"), ae = u("M15.4 4.1a2.5 2.5 0 0 1 3.5 0l1 1a2.5 2.5 0 0 1 0 3.5L9 19.5l-5.5 1 1-5.5z"), oe = u("m12.9 6.6 4.5 4.5"), se = `${u("m14.31 5.19 1.09-1.09a2.5 2.5 0 0 1 3.5 0l1 1a2.5 2.5 0 0 1 0 3.5l-1.09 1.09z")}${u("m11.49 8.01 4.5 4.5L9 19.5l-5.5 1 1-5.5z")}`, x = u("m3.5 3.5 17 17"), ce = u("M3.5 15.5v2a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-2"), le = u("M12.5 4.2a2.5 2.5 0 0 1 3.5 0l3.3 3.3a2.5 2.5 0 0 1 0 3.5l-8.5 8.5H7.5l-3.4-3.4a2.5 2.5 0 0 1 0-3.5z"), ue = u("m8.25 8.45 6.8 6.8M10.8 19.5h9.7"), de = `${u("M9.66 7.04 12.5 4.2a2.5 2.5 0 0 1 3.5 0l3.3 3.3a2.5 2.5 0 0 1 0 3.5l-2.84 2.84z")}${u("m6.84 9.86 6.8 6.8-2.84 2.84H7.5l-3.4-3.4a2.5 2.5 0 0 1 0-3.5z")}<path fill="none" d="M10.8 19.5h9.7"/>`, fe = u("M8.86 4.42a3.44 3.44 0 0 1 6.28 0 3.44 3.44 0 0 1 4.44 4.44 3.44 3.44 0 0 1 0 6.28 3.44 3.44 0 0 1-4.44 4.44 3.44 3.44 0 0 1-6.28 0 3.44 3.44 0 0 1-4.44-4.44 3.44 3.44 0 0 1 0-6.28 3.44 3.44 0 0 1 4.44-4.44z"), pe = u("M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16"), S = (e, t, n, r, [i, a, o, s]) => u(`M${e + i} ${t}h${n - i - a}a${a} ${a} 0 0 1 ${a} ${a}v${r - a - o}a${o} ${o} 0 0 1 ${-o} ${o}h${o + s - n}a${s} ${s} 0 0 1 ${-s} ${-s}v${s + i - r}a${i} ${i} 0 0 1 ${i} ${-i}z`), C = (e, t) => u(`M${e} ${t - 3}v6M${e - 3} ${t}h6`), w = (e, t) => u(`M${e - 3} ${t}h6`), T = (e, t) => u(`m${e - 2.75} ${t - 2.75} 5.5 5.5m0-5.5-5.5 5.5`), E = (e, t) => u(`m${e - 3.75} ${t} 2.5 2.5 5-5`), me = [
	"m-2.25-1.25a2.25 2.25 0 0 1 4.5 0v2.5a2.25 2.25 0 0 1-4.5 0z",
	"m-1.5-2.25 2-1.25v7",
	"m-2.1-1.9a2.15 2.15 0 0 1 4.2.5c0 2-4.2 2.9-4.2 4.9h4.4",
	"m-2-3.5h3.9l-2.3 2.7a2.15 2.15 0 1 1-1.6 3.15"
], D = (e, t, n) => u(`M${t} ${n}${me[e]}`), O = (e) => `<g transform="rotate(45 12 12)">${e}</g>`, he = (e, t) => u(`M${e} ${t - 3}v6m-2.75-2.75 2.75 2.75 2.75-2.75`), ge = (e, t) => u(`M${e} ${t + 3}v-6m-2.75 2.75 2.75-2.75 2.75 2.75`), _e = (e, t) => `${u(`M${e} ${t - 3.25}v3`)}${g(e, t + 3.25)}`, ve = (e, t) => `<path fill="currentColor" d="M${e} ${t + 2.75}s-3.25-1.75-3.25-4a1.75 1.75 0 0 1 3.25-.9 1.75 1.75 0 0 1 3.25.9c0 2.25-3.25 4-3.25 4z"/>`, ye = (e, t) => `<path fill="currentColor" d="M${e} ${t - 3.25}l.88 2.04 2.21.21-1.66 1.46.48 2.17-1.91-1.13-1.91 1.13.48-2.17-1.66-1.46 2.21-.21z"/>`, k = (e, t) => `${g(e, t - 2.5, 1.75)}<path fill="currentColor" d="M${e - 2.75} ${t + 3}c0-1 1.2-1.65 2.75-1.65s2.75.65 2.75 1.65z"/>`, be = (e, t) => u(`M${e + 3.1} ${t + 2.17}a3.78 3.78 0 1 1-3.1-5.95 4 4 0 0 1 2.77 1.11l1 1.09m0-2.75v2.75h-2.75`), xe = d(16.25, 16.75, 5), Se = u("M16.25 15v1.75l1.2.8"), Ce = u("m12.25 21.25.8-3.5 4.6-4.6a1.9 1.9 0 0 1 2.7 2.7l-4.6 4.6z"), we = "<circle fill=\"none\" cx=\"16.25\" cy=\"16.75\" r=\"2.75\"/>", Te = u("M16.25 13.5V12M16.25 20v1.5M19.06 15.13l1.3-.75M13.44 18.38l-1.3.75M19.06 18.38l1.3.75M13.44 15.13l-1.3-.75"), Ee = d(15.5, 16, 4), et = u("M18.35 18.85 21 21.5"), tt = f(12, 15.75, 8.5, 5.75, 1.5), nt = u("M14 15.75V14a2.25 2.25 0 0 1 4.5 0v1.75"), rt = u("m13 20.5 6.75-6.75M14.5 13.75h5.25V19"), it = /* @__PURE__ */ t({
	ArrowDownCircleIcon: () => Ct,
	ArrowDownIcon: () => ut,
	ArrowDownLeftIcon: () => tn,
	ArrowDownRightIcon: () => nn,
	ArrowLeftCircleIcon: () => wt,
	ArrowLeftIcon: () => st,
	ArrowRightCircleIcon: () => Tt,
	ArrowRightIcon: () => ct,
	ArrowToBottomIcon: () => un,
	ArrowToLeftIcon: () => sn,
	ArrowToRightIcon: () => cn,
	ArrowToTopIcon: () => ln,
	ArrowUpCircleIcon: () => dt,
	ArrowUpIcon: () => lt,
	ArrowUpLeftIcon: () => Et,
	ArrowUpRightIcon: () => en,
	ArrowsHorizontalIcon: () => rn,
	ArrowsVerticalIcon: () => an,
	CornerDownLeftIcon: () => dn,
	CornerDownRightIcon: () => fn,
	CornerUpLeftIcon: () => pn,
	CornerUpRightIcon: () => mn,
	DownloadIcon: () => bt,
	ExpandIcon: () => mt,
	ExternalLinkIcon: () => gt,
	FullscreenExitIcon: () => bn,
	FullscreenIcon: () => yn,
	LogInIcon: () => _t,
	LogOutIcon: () => vt,
	MergeIcon: () => _n,
	MoveIcon: () => on,
	ShrinkIcon: () => ht,
	SplitIcon: () => vn,
	SwapHorizontalIcon: () => ft,
	SwapVerticalIcon: () => pt,
	TrayInIcon: () => xt,
	TrayOutIcon: () => St,
	UTurnLeftIcon: () => hn,
	UTurnRightIcon: () => gn,
	UploadIcon: () => yt
}), at = u("M14.5 3.5h3a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-3"), ot = u("M3.5 14.5H8l1.5 2h5l1.5-2h4.5v3a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3z"), st = /* @__PURE__ */ c("arrow-left", { bold: u("M19.5 12h-15M10 6.5 4.5 12l5.5 5.5") }), ct = /* @__PURE__ */ c("arrow-right", { bold: u("M4.5 12h15M14 6.5l5.5 5.5-5.5 5.5") }), lt = /* @__PURE__ */ c("arrow-up", { bold: u("M12 19.5v-15M6.5 10 12 4.5l5.5 5.5") }), ut = /* @__PURE__ */ c("arrow-down", { bold: u("M12 4.5v15M6.5 14l5.5 5.5 5.5-5.5") }), dt = /* @__PURE__ */ c("arrow-up-circle", {
	body: _,
	cut: u("M12 16V8M9.25 10.75 12 8l2.75 2.75")
}), ft = /* @__PURE__ */ c("swap-horizontal", { bold: u("M3.5 7.5h17M17.25 4.25l3.25 3.25-3.25 3.25M20.5 16.5h-17M6.75 13.25 3.5 16.5l3.25 3.25") }), pt = /* @__PURE__ */ c("swap-vertical", { bold: u("M7.5 3.5v17M4.25 17.25l3.25 3.25 3.25-3.25M16.5 20.5v-17M13.25 6.75l3.25-3.25 3.25 3.25") }), mt = /* @__PURE__ */ c("expand", { bold: u("M14.25 3.5h6.25v6.25M20.5 3.5 14 10M9.75 20.5H3.5v-6.25M3.5 20.5 10 14") }), ht = /* @__PURE__ */ c("shrink", { bold: u("M20.5 3.5 14 10M14 3.75V10h6.25M3.5 20.5 10 14M10 20.25V14H3.75") }), gt = /* @__PURE__ */ c("external-link", { bold: u("M14.25 3.5h6.25v6.25M20.5 3.5l-9 9M18.5 14v3.5a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3H10") }), _t = /* @__PURE__ */ c("log-in", { bold: `${at}${u("M3.5 12H15M10.5 7.5 15 12l-4.5 4.5")}` }), vt = /* @__PURE__ */ c("log-out", { bold: `${at}${u("M15 12H3.5M8 7.5 3.5 12 8 16.5")}` }), yt = /* @__PURE__ */ c("upload", { bold: `${u("M12 15V3.5M7.5 8 12 3.5 16.5 8")}${ce}` }), bt = /* @__PURE__ */ c("download", { bold: `${u("M12 3.5V15M7.5 10.5 12 15l4.5-4.5")}${ce}` }), xt = /* @__PURE__ */ c("tray-in", {
	body: ot,
	bold: u("M12 3v8.5M7.5 7l4.5 4.5L16.5 7")
}), St = /* @__PURE__ */ c("tray-out", {
	body: ot,
	bold: u("M12 11.5V3M7.5 7.5 12 3l4.5 4.5")
}), Ct = /* @__PURE__ */ c("arrow-down-circle", {
	body: _,
	cut: u("M12 8v8M9.25 13.25 12 16l2.75-2.75")
}), wt = /* @__PURE__ */ c("arrow-left-circle", {
	body: _,
	cut: u("M16 12H8M10.75 9.25 8 12l2.75 2.75")
}), Tt = /* @__PURE__ */ c("arrow-right-circle", {
	body: _,
	cut: u("M8 12h8M13.25 9.25 16 12l-2.75 2.75")
}), Et = /* @__PURE__ */ c("arrow-up-left", { bold: u("M17.5 17.5l-11-11M6.5 14.25V6.5h7.75") }), en = /* @__PURE__ */ c("arrow-up-right", { bold: u("M6.5 17.5l11-11M9.75 6.5h7.75v7.75") }), tn = /* @__PURE__ */ c("arrow-down-left", { bold: u("M17.5 6.5l-11 11M6.5 9.75v7.75h7.75") }), nn = /* @__PURE__ */ c("arrow-down-right", { bold: u("M6.5 6.5l11 11M17.5 9.75v7.75H9.75") }), rn = /* @__PURE__ */ c("arrows-horizontal", { bold: u("M3.5 12h17M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5") }), an = /* @__PURE__ */ c("arrows-vertical", { bold: u("M12 3.5v17M7.5 8 12 3.5 16.5 8M7.5 16l4.5 4.5 4.5-4.5") }), on = /* @__PURE__ */ c("move", { bold: u("M12 2.75v18.5M2.75 12h18.5M9 5.75l3-3 3 3M9 18.25l3 3 3-3M5.75 9l-3 3 3 3M18.25 9l3 3-3 3") }), sn = /* @__PURE__ */ c("arrow-to-left", { bold: u("M3.75 5v14M20.25 12H8M12.5 7.5 8 12l4.5 4.5") }), cn = /* @__PURE__ */ c("arrow-to-right", { bold: u("M20.25 5v14M3.75 12H16M11.5 7.5 16 12l-4.5 4.5") }), ln = /* @__PURE__ */ c("arrow-to-top", { bold: u("M5 3.75h14M12 20.25V8M7.5 12.5 12 8l4.5 4.5") }), un = /* @__PURE__ */ c("arrow-to-bottom", { bold: u("M5 20.25h14M12 3.75V16M7.5 11.5 12 16l4.5-4.5") }), dn = /* @__PURE__ */ c("corner-down-left", { bold: u("M19.5 4.75V11a3 3 0 0 1-3 3h-12M9 9.5 4.5 14 9 18.5") }), fn = /* @__PURE__ */ c("corner-down-right", { bold: u("M4.5 4.75V11a3 3 0 0 0 3 3h12M15 9.5l4.5 4.5-4.5 4.5") }), pn = /* @__PURE__ */ c("corner-up-left", { bold: u("M19.5 19.25V13a3 3 0 0 0-3-3h-12M9 14.5 4.5 10 9 5.5") }), mn = /* @__PURE__ */ c("corner-up-right", { bold: u("M4.5 19.25V13a3 3 0 0 1 3-3h12M15 14.5l4.5-4.5L15 5.5") }), hn = /* @__PURE__ */ c("u-turn-left", { bold: u("M19.75 20.5V9a5.5 5.5 0 0 0-11 0v8.5M4.25 13l4.5 4.5 4.5-4.5") }), gn = /* @__PURE__ */ c("u-turn-right", { bold: u("M4.25 20.5V9a5.5 5.5 0 0 1 11 0v8.5M10.75 13l4.5 4.5 4.5-4.5") }), _n = /* @__PURE__ */ c("merge", { bold: u("M12 3.5V12l-8.5 8.5M12 12l8.5 8.5M7.5 8 12 3.5 16.5 8") }), vn = /* @__PURE__ */ c("split", { bold: u("M12 20.5V12L3.5 3.5M20.5 3.5 12 12M3.5 8.75V3.5h5.25M15.25 3.5h5.25v5.25") }), yn = /* @__PURE__ */ c("fullscreen", { bold: pe }), bn = /* @__PURE__ */ c("fullscreen-exit", { bold: u("M8.5 3.5v2a3 3 0 0 1-3 3h-2M15.5 3.5v2a3 3 0 0 0 3 3h2M20.5 15.5h-2a3 3 0 0 0-3 3v2M3.5 15.5h2a3 3 0 0 1 3 3v2") }), xn = /* @__PURE__ */ t({
	AppsIcon: () => ar,
	AsteriskIcon: () => sr,
	AtSignIcon: () => cr,
	CheckDoubleIcon: () => or,
	CheckIcon: () => Tn,
	CloseIcon: () => wn,
	GripHorizontalIcon: () => ir,
	GripIcon: () => tr,
	MenuIcon: () => nr,
	MenuLeftIcon: () => rr,
	MinusIcon: () => Cn,
	MoreHorizontalIcon: () => En,
	MoreVerticalIcon: () => er,
	PlusIcon: () => Sn
}), Sn = /* @__PURE__ */ c("plus", { bold: u("M12 4.5v15M4.5 12h15") }), Cn = /* @__PURE__ */ c("minus", { bold: u("M4.5 12h15") }), wn = /* @__PURE__ */ c("close", { bold: u("m6 6 12 12M18 6 6 18") }), Tn = /* @__PURE__ */ c("check", { bold: u("m4.5 12.5 5 5 10-10") }), En = /* @__PURE__ */ c("more-horizontal", { bold: `${g(5, 12, 1.75)}${g(12, 12, 1.75)}${g(19, 12, 1.75)}` }), er = /* @__PURE__ */ c("more-vertical", { bold: `${g(12, 5, 1.75)}${g(12, 12, 1.75)}${g(12, 19, 1.75)}` }), tr = /* @__PURE__ */ c("grip", { bold: `${g(8.5, 5.5, 1.75)}${g(15.5, 5.5, 1.75)}${g(8.5, 12, 1.75)}${g(15.5, 12, 1.75)}${g(8.5, 18.5, 1.75)}${g(15.5, 18.5, 1.75)}` }), nr = /* @__PURE__ */ c("menu", { bold: u("M3.5 6h17M3.5 12h17M3.5 18h17") }), rr = /* @__PURE__ */ c("menu-left", { bold: u("M3.5 6h17M3.5 12h12M3.5 18h7") }), ir = /* @__PURE__ */ c("grip-horizontal", { bold: `${g(5.5, 8.5, 1.75)}${g(5.5, 15.5, 1.75)}${g(12, 8.5, 1.75)}${g(12, 15.5, 1.75)}${g(18.5, 8.5, 1.75)}${g(18.5, 15.5, 1.75)}` }), ar = /* @__PURE__ */ c("apps", { bold: `${g(5, 5, 1.75)}${g(12, 5, 1.75)}${g(19, 5, 1.75)}${g(5, 12, 1.75)}${g(12, 12, 1.75)}${g(19, 12, 1.75)}${g(5, 19, 1.75)}${g(12, 19, 1.75)}${g(19, 19, 1.75)}` }), or = /* @__PURE__ */ c("check-double", { bold: u("m2.25 12.25 4.25 4.25 9.25-9.25M12.5 16.5l9.25-9.25") }), sr = /* @__PURE__ */ c("asterisk", { bold: u("M12 4v16M5.07 8l13.86 8M5.07 16l13.86-8") }), cr = /* @__PURE__ */ c("at-sign", { bold: `${d(12, 12, 4)}${u("M16 12v1a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.6 7.2")}` }), lr = /* @__PURE__ */ t({
	CaretDownIcon: () => _r,
	CaretLeftIcon: () => ti,
	CaretRightIcon: () => ni,
	CaretUpDownIcon: () => ri,
	CaretUpIcon: () => ei,
	ChevronDownCircleIcon: () => Cr,
	ChevronDownIcon: () => ur,
	ChevronFirstIcon: () => xr,
	ChevronLastIcon: () => Sr,
	ChevronLeftCircleIcon: () => Tr,
	ChevronLeftIcon: () => fr,
	ChevronRightCircleIcon: () => Er,
	ChevronRightIcon: () => pr,
	ChevronUpCircleIcon: () => wr,
	ChevronUpIcon: () => dr,
	ChevronsDownIcon: () => yr,
	ChevronsLeftIcon: () => hr,
	ChevronsLeftRightIcon: () => br,
	ChevronsRightIcon: () => gr,
	ChevronsUpDownIcon: () => mr,
	ChevronsUpIcon: () => vr
}), ur = /* @__PURE__ */ c("chevron-down", { bold: u("m6.5 9.25 5.5 5.5 5.5-5.5") }), dr = /* @__PURE__ */ c("chevron-up", { bold: u("m6.5 14.75 5.5-5.5 5.5 5.5") }), fr = /* @__PURE__ */ c("chevron-left", { bold: u("M14.75 6.5 9.25 12l5.5 5.5") }), pr = /* @__PURE__ */ c("chevron-right", { bold: u("m9.25 6.5 5.5 5.5-5.5 5.5") }), mr = /* @__PURE__ */ c("chevrons-up-down", { bold: u("M7.5 8.5 12 4l4.5 4.5M7.5 15.5 12 20l4.5-4.5") }), hr = /* @__PURE__ */ c("chevrons-left", { bold: u("M11 6.5 5.5 12l5.5 5.5M18.5 6.5 13 12l5.5 5.5") }), gr = /* @__PURE__ */ c("chevrons-right", { bold: u("m13 6.5 5.5 5.5-5.5 5.5M5.5 6.5 11 12l-5.5 5.5") }), _r = /* @__PURE__ */ c("caret-down", { body: u("M7 9.5h10l-5 5.5z") }), vr = /* @__PURE__ */ c("chevrons-up", { bold: u("M6.5 11 12 5.5l5.5 5.5M6.5 18.5 12 13l5.5 5.5") }), yr = /* @__PURE__ */ c("chevrons-down", { bold: u("m6.5 13 5.5 5.5 5.5-5.5M6.5 5.5 12 11l5.5-5.5") }), br = /* @__PURE__ */ c("chevrons-left-right", { bold: u("M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5") }), xr = /* @__PURE__ */ c("chevron-first", { bold: u("M7 6v12M17 6.5 11.5 12l5.5 5.5") }), Sr = /* @__PURE__ */ c("chevron-last", { bold: u("M17 6v12M7 6.5l5.5 5.5L7 17.5") }), Cr = /* @__PURE__ */ c("chevron-down-circle", {
	body: _,
	cut: u("m8.75 10.5 3.25 3.25 3.25-3.25")
}), wr = /* @__PURE__ */ c("chevron-up-circle", {
	body: _,
	cut: u("m8.75 13.5 3.25-3.25 3.25 3.25")
}), Tr = /* @__PURE__ */ c("chevron-left-circle", {
	body: _,
	cut: u("M13.5 8.75 10.25 12l3.25 3.25")
}), Er = /* @__PURE__ */ c("chevron-right-circle", {
	body: _,
	cut: u("M10.5 8.75 13.75 12l-3.25 3.25")
}), ei = /* @__PURE__ */ c("caret-up", { body: u("M7 14.5h10l-5-5.5z") }), ti = /* @__PURE__ */ c("caret-left", { body: u("M14.5 7v10L9 12z") }), ni = /* @__PURE__ */ c("caret-right", { body: u("M9.5 7v10l5.5-5z") }), ri = /* @__PURE__ */ c("caret-up-down", { body: u("M7 9.5h10L12 4zM7 14.5h10L12 20z") }), ii = /* @__PURE__ */ t({
	BarcodeIcon: () => aa,
	CrosshairIcon: () => ra,
	CursorClickIcon: () => oa,
	EyeIcon: () => _i,
	EyeOffIcon: () => vi,
	FilterIcon: () => di,
	FilterOffIcon: () => Si,
	FilterPlusIcon: () => xi,
	FocusIcon: () => ta,
	KnobIcon: () => Ti,
	PinIcon: () => gi,
	PinOffIcon: () => Ci,
	PowerIcon: () => hi,
	QrCodeIcon: () => ia,
	ScanIcon: () => na,
	SearchCheckIcon: () => yi,
	SearchCloseIcon: () => bi,
	SearchIcon: () => fi,
	SettingsIcon: () => li,
	SlidersIcon: () => ui,
	SlidersVerticalIcon: () => wi,
	ToggleLeftIcon: () => Ei,
	ToggleRightIcon: () => ea,
	ZoomInIcon: () => pi,
	ZoomOutIcon: () => mi
}), ai = u("M2.25 12S5.75 5 12 5s9.75 7 9.75 7-3.5 7-9.75 7-9.75-7-9.75-7z"), oi = ["M10.88 5.08C11.24 5.03 11.61 5 12 5c6.25 0 9.75 7 9.75 7s-.54 1.08-1.57 2.38", "M13.12 18.92c-.36.05-.73.08-1.12.08-6.25 0-9.75-7-9.75-7s.54-1.08 1.57-2.38"], si = u("M3.3 4.5h12.9a1 1 0 0 1 .76 1.65L11.75 12.25v5.25l-4 2v-7.25L2.54 6.15A1 1 0 0 1 3.3 4.5z"), A = d(10.5, 10.5, 7), j = u("m20.5 20.5-5-5"), ci = u("M9 5.5h6a6.5 6.5 0 0 1 0 13H9a6.5 6.5 0 0 1 0-13z"), li = /* @__PURE__ */ c("settings", {
	body: u("M9.81 5.25l.4-2.48a9.4 9.4 0 0 1 3.58 0l.4 2.48a7.1 7.1 0 0 1 2.56 1.47l2.34-.89a9.4 9.4 0 0 1 1.8 3.11l-1.95 1.58a7.1 7.1 0 0 1 0 2.96l1.95 1.58a9.4 9.4 0 0 1-1.8 3.11l-2.34-.89a7.1 7.1 0 0 1-2.56 1.47l-.4 2.48a9.4 9.4 0 0 1-3.58 0l-.4-2.48a7.1 7.1 0 0 1-2.56-1.47l-2.34.89a9.4 9.4 0 0 1-1.8-3.11l1.95-1.58a7.1 7.1 0 0 1 0-2.96L3.11 8.94a9.4 9.4 0 0 1 1.8-3.11l2.34.89a7.1 7.1 0 0 1 2.56-1.47z"),
	hole: d(12, 12, 2.5)
}), ui = /* @__PURE__ */ c("sliders", {
	body: `${d(16, 6, 2.25)}${d(8, 12, 2.25)}${d(14, 18, 2.25)}`,
	bold: u("M3.5 6h10.25M18.25 6h2.25M3.5 12h2.25M10.25 12h10.25M3.5 18h8.25M16.25 18h4.25")
}), di = /* @__PURE__ */ c("filter", { body: u("M4.6 4.5h14.8a1 1 0 0 1 .77 1.64l-5.92 7.06v5.05l-4.5 2.25v-7.3L3.83 6.14A1 1 0 0 1 4.6 4.5z") }), fi = /* @__PURE__ */ c("search", {
	body: A,
	bold: j
}), pi = /* @__PURE__ */ c("zoom-in", {
	body: A,
	cut: C(10.5, 10.5),
	bold: j
}), mi = /* @__PURE__ */ c("zoom-out", {
	body: A,
	cut: w(10.5, 10.5),
	bold: j
}), hi = /* @__PURE__ */ c("power", { bold: u("M12 3v8.5M6.55 6a8.5 8.5 0 1 0 10.9 0") }), gi = /* @__PURE__ */ c("pin", {
	body: u("M9.5 3.5h5v5.25l3.4 3.9a1 1 0 0 1-.75 1.65H6.85a1 1 0 0 1-.75-1.65l3.4-3.9z"),
	bold: u("M8 3.5h8M12 14.3V21")
}), _i = /* @__PURE__ */ c("eye", {
	body: ai,
	hole: d(12, 12, 3)
}), vi = /* @__PURE__ */ c("eye-off", {
	body: oi.map(u).join(""),
	pieces: oi.map((e) => u(`${e}z`)).join(""),
	bold: x
}), yi = /* @__PURE__ */ c("search-check", {
	body: A,
	cut: u("m7.75 10.75 2 2 3.5-3.5"),
	bold: j
}), bi = /* @__PURE__ */ c("search-close", {
	body: A,
	cut: u("m8 8 5 5m0-5-5 5"),
	bold: j
}), xi = /* @__PURE__ */ c("filter-plus", {
	body: si,
	bold: C(18.75, 15.75)
}), Si = /* @__PURE__ */ c("filter-off", {
	body: si,
	bold: T(19.25, 17.5)
}), Ci = /* @__PURE__ */ c("pin-off", {
	body: u("M6 3h5v5.25l3.4 3.9a1 1 0 0 1-.75 1.65H3.35a1 1 0 0 1-.75-1.65L6 8.25z"),
	bold: `${u("M4.5 3h8M8.5 13.8V20.5")}${T(19.25, 18.75)}`
}), wi = /* @__PURE__ */ c("sliders-vertical", {
	body: `${d(6, 16, 2.25)}${d(12, 8, 2.25)}${d(18, 14, 2.25)}`,
	bold: u("M6 3.5v10.25M6 18.25v2.25M12 3.5v2.25M12 10.25v10.25M18 3.5v8.25M18 16.25v4.25")
}), Ti = /* @__PURE__ */ c("knob", {
	body: d(12, 13, 5.25),
	cut: u("m12 13 1.35-1.35"),
	bold: u("M5.64 19.36a9 9 0 1 1 12.72 0")
}), Ei = /* @__PURE__ */ c("toggle-left", {
	body: ci,
	hole: d(9, 12, 3)
}), ea = /* @__PURE__ */ c("toggle-right", {
	body: ci,
	hole: d(15, 12, 3)
}), ta = /* @__PURE__ */ c("focus", {
	body: d(12, 12, 3),
	bold: pe
}), na = /* @__PURE__ */ c("scan", { bold: `${pe}${u("M3.5 12h17")}` }), ra = /* @__PURE__ */ c("crosshair", { bold: `${d(12, 12, 7)}${u("M12 2.5V8M12 16v5.5M2.5 12H8M16 12h5.5")}` }), ia = /* @__PURE__ */ c("qr-code", {
	body: `${f(3, 3, 7, 7, 1.5)}${f(14, 3, 7, 7, 1.5)}${f(3, 14, 7, 7, 1.5)}`,
	cut: `${g(6.5, 6.5)}${g(17.5, 6.5)}${g(6.5, 17.5)}`,
	bold: `${g(14.25, 14.25)}${g(20.75, 14.25)}${g(17.5, 17.5)}${g(14.25, 20.75)}${g(20.75, 20.75)}`
}), aa = /* @__PURE__ */ c("barcode", { bold: `${u("M3.5 5v14M14.25 5v14")}<path fill="currentColor" d="M7.75 5H10v14H7.75zM18.5 5h2v14h-2z"/>` }), oa = /* @__PURE__ */ c("cursor-click", {
	body: u("M9.28 10.48l3.44 9.84c.28.8 1.4.8 1.68 0l1.52-4.4 4.4-1.52c.8-.28.8-1.4 0-1.68L10.48 9.28a.92.92 0 0 0-1.2 1.2z"),
	bold: u("M17 17l3.75 3.75M9.75 2.75V5M2.75 9.75H5M4.5 4.5l1.6 1.6")
}), sa = /* @__PURE__ */ t({
	BackspaceIcon: () => po,
	BezierIcon: () => To,
	BringFrontIcon: () => vo,
	BrushIcon: () => no,
	CompassDrawingIcon: () => _o,
	CopyIcon: () => _a,
	CropIcon: () => co,
	DuplicateIcon: () => va,
	EraserIcon: () => ga,
	EyedropperIcon: () => oo,
	FlipHorizontalIcon: () => So,
	FlipVerticalIcon: () => Co,
	GroupIcon: () => bo,
	HighlighterIcon: () => ao,
	LassoIcon: () => fo,
	LinkIcon: () => Ca,
	PaintBucketIcon: () => io,
	PaintRollerIcon: () => ro,
	PenIcon: () => eo,
	PenToolIcon: () => to,
	PencilIcon: () => ha,
	PencilLineIcon: () => Ta,
	PencilOffIcon: () => Ea,
	ReplaceIcon: () => Eo,
	RulerIcon: () => ho,
	RulerTriangleIcon: () => go,
	SaveIcon: () => Sa,
	ScissorsIcon: () => ya,
	SelectAllIcon: () => uo,
	SelectIcon: () => lo,
	SendBackIcon: () => yo,
	SprayCanIcon: () => so,
	StampIcon: () => mo,
	TransformIcon: () => wo,
	TrashIcon: () => ba,
	TrashRestoreIcon: () => xa,
	UngroupIcon: () => xo,
	UnlinkIcon: () => wa
}), ca = (e) => `<g transform="translate(-1 -1)">${e}</g>`, la = u("M3.5 7v-.5a3 3 0 0 1 3-3H7M11 3.5h2M17 3.5h.5a3 3 0 0 1 3 3V7M20.5 11v2M20.5 17v.5a3 3 0 0 1-3 3H17M13 20.5h-2M7 20.5h-.5a3 3 0 0 1-3-3V17M3.5 13v-2"), ua = u("m5.5 7 .8 11.2A3 3 0 0 0 9.3 21h5.4a3 3 0 0 0 3-2.8L18.5 7z"), da = u("M3.5 7h17M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"), fa = f(8, 8, 13, 13, 3), pa = u("M15 4.4A3 3 0 0 0 12.5 3H6a3 3 0 0 0-3 3v6.5A3 3 0 0 0 4.4 15"), ma = (e) => `<g transform="rotate(-45 12 12)">${u(e)}</g>`, ha = /* @__PURE__ */ c("pencil", {
	body: ae,
	split: oe,
	pieces: se
}), ga = /* @__PURE__ */ c("eraser", {
	body: le,
	split: ue,
	pieces: de
}), _a = /* @__PURE__ */ c("copy", {
	body: fa,
	bold: pa
}), va = /* @__PURE__ */ c("duplicate", {
	body: fa,
	cut: C(14.5, 14.5),
	bold: pa
}), ya = /* @__PURE__ */ c("scissors", {
	body: `${d(6.5, 6.5, 3.25)}${d(6.5, 17.5, 3.25)}`,
	bold: u("m8.9 8.9 11.6 11.6M8.9 15.1 20.5 3.5")
}), ba = /* @__PURE__ */ c("trash", {
	body: ua,
	cut: u("M10 11.25v5.5M14 11.25v5.5"),
	bold: da
}), xa = /* @__PURE__ */ c("trash-restore", {
	body: ua,
	cut: u("M12 17.25v-6M9.25 14 12 11.25 14.75 14"),
	bold: da
}), Sa = /* @__PURE__ */ c("save", {
	body: u("M6.5 3.5h8.75a2 2 0 0 1 1.4.6l3.25 3.25a2 2 0 0 1 .6 1.4v8.75a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3z"),
	split: u("M8 3.5v4.25h6.5V3.5M7.5 20.5v-6.25h9v6.25"),
	pieces: `${u("M6.5 3.5H7v4.25a1.5 1.5 0 0 0 1.5 1.5H14a1.5 1.5 0 0 0 1.5-1.5V3.52a2 2 0 0 1 1.15.58l3.25 3.25a2 2 0 0 1 .6 1.4v8.75a3 3 0 0 1-3 3v-4.75a1.5 1.5 0 0 0-1.5-1.5H8a1.5 1.5 0 0 0-1.5 1.5v4.75a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3z")}${f(10, 17.5, 4, 3, .5)}`
}), Ca = /* @__PURE__ */ c("link", { bold: ma("M9.75 16.25H5.5a4.25 4.25 0 0 1 0-8.5h4.25M14.25 7.75h4.25a4.25 4.25 0 0 1 0 8.5h-4.25M8.5 12h7") }), wa = /* @__PURE__ */ c("unlink", { bold: `${ma("M7.9 16.25H5.5a4.25 4.25 0 0 1 0-8.5h2.4M16.1 7.75h2.4a4.25 4.25 0 0 1 0 8.5h-2.4")}${x}` }), Ta = /* @__PURE__ */ c("pencil-line", {
	body: ae,
	split: oe,
	pieces: se,
	bold: u("M14 20.5h6.5")
}), Ea = /* @__PURE__ */ c("pencil-off", {
	body: ca(ae),
	split: ca(oe),
	pieces: ca(se),
	bold: T(19, 19)
}), eo = /* @__PURE__ */ c("pen", {
	body: O(`${u("M9.25 11.75V3.5a1.5 1.5 0 0 1 1.5-1.5h2.5a1.5 1.5 0 0 1 1.5 1.5v8.25")}${u("M7.75 11.75h8.5l-1 5.75L12 23l-3.25-5.5z")}`),
	pieces: O(`${u("M10.75 2h2.5a1.5 1.5 0 0 1 1.5 1.5v6.25h-5.5V3.5a1.5 1.5 0 0 1 1.5-1.5z")}${u("M8.1 13.75h7.8l-.65 3.75L12 23l-3.25-5.5z")}`)
}), to = /* @__PURE__ */ c("pen-tool", {
	body: `${f(7.5, 3, 9, 4, 1)}${u("M8 7 5 14.25 12 21.5l7-7.25L16 7")}`,
	pieces: `${f(7.5, 3, 9, 2, 1)}${u("M7.2 9 5 14.25l7 7.25 7-7.25L16.8 9z")}`,
	cut: `${g(12, 12.25, 1.75)}${u("M12 12.5v4.25")}`
}), no = /* @__PURE__ */ c("brush", {
	body: O(`${u("M10 12.75 9.6 4a2.4 2.4 0 0 1 4.8 0L14 12.75z")}${u("M10 12.75h4c1.75 1.75 2.25 3.5 1.75 5.5-.5 1.9-2.25 2.9-3.75 4.75-1.5-1.85-3.25-2.85-3.75-4.75-.5-2 0-3.75 1.75-5.5z")}`),
	pieces: O(`${u("M11.1 9.5 10.75 2.75a1.25 1.25 0 0 1 2.5 0L12.9 9.5z")}${u("M9.75 13.25h4.5c1.75 1.75 2 3 1.5 5-.5 1.9-2.25 2.9-3.75 4.75-1.5-1.85-3.25-2.85-3.75-4.75-.5-2-.25-3.25 1.5-5z")}`)
}), ro = /* @__PURE__ */ c("paint-roller", {
	body: `${f(3.5, 3.5, 13, 5.5, 1.5)}${f(8, 15.5, 4, 5.5, 1)}`,
	bold: u("M16.5 6.25H18a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-6a2 2 0 0 0-2 2v1.25")
}), io = /* @__PURE__ */ c("paint-bucket", {
	body: u("M10.25 4.5 18 12.25l-6.1 6.1a2.5 2.5 0 0 1-3.5 0L4.15 14.1a2.5 2.5 0 0 1 0-3.5zM19.25 16.25c1.1 1.4 1.75 2.4 1.75 3.35a1.75 1.75 0 0 1-3.5 0c0-.95.65-1.95 1.75-3.35z"),
	split: u("M3.5 12.25H18"),
	bold: u("m7.25 2.5 2.4 2.6")
}), ao = /* @__PURE__ */ c("highlighter", {
	body: `<g transform="rotate(45 12 12)">${f(7.75, 2, 8.5, 7.25, 1.5)}${u("M8.5 9.25l1.25 2.5v5l4.5-2.25v-2.75l1.25-2.5")}</g>`,
	pieces: `<g transform="rotate(45 12 12)">${f(7.75, 2, 8.5, 4.75, 1.5)}${u("M8.75 9.8h6.5l-1 2v2.7l-4.5 2.25V11.8z")}</g>`,
	bold: u("M3.5 20.5h17")
}), oo = /* @__PURE__ */ c("eyedropper", {
	body: O(`${f(9.25, 2.5, 5.5, 7.5, 1.5)}<path fill="none" d="M9.5 10v8.75l2.5 3.5 2.5-3.5V10"/>`),
	bold: O(u("M7.25 10h9.5"))
}), so = /* @__PURE__ */ c("spray-can", {
	body: `${u("M3.75 12.75a3.5 3.5 0 0 1 3.5-3.5h3a3.5 3.5 0 0 1 3.5 3.5v7a1.5 1.5 0 0 1-1.5 1.5h-7a1.5 1.5 0 0 1-1.5-1.5z")}${u("M6.75 9.25V5h4v4.25")}`,
	cut: g(8.75, 15.25, 1.75),
	bold: `${g(15, 6, 1.75)}${g(20, 3.5, 1.75)}${g(20, 8.75, 1.75)}`
}), co = /* @__PURE__ */ c("crop", { bold: u("M6.5 2.5v12a3 3 0 0 0 3 3h12M2.5 6.5h12a3 3 0 0 1 3 3v12") }), lo = /* @__PURE__ */ c("select", { bold: la }), uo = /* @__PURE__ */ c("select-all", {
	body: f(8.25, 8.25, 7.5, 7.5, 1),
	bold: la
}), fo = /* @__PURE__ */ c("lasso", {
	body: d(6.5, 14.75, 2.25),
	bold: u("M4.4 12.2A5.3 5.3 0 0 1 3 8.75C3 5.5 7 3 12 3s9 2.5 9 5.75-4 5.75-9 5.75c-.9 0-1.75-.1-2.6-.25M6.5 17c0 2.5 1.75 4 4.25 4 1.75 0 2.75-.75 4.25-.75")
}), po = /* @__PURE__ */ c("backspace", {
	body: u("M9 5h9a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9a3 3 0 0 1-2.3-1.1l-3.8-4.6a2 2 0 0 1 0-2.6l3.8-4.6A3 3 0 0 1 9 5z"),
	cut: T(13.5, 12)
}), mo = /* @__PURE__ */ c("stamp", {
	body: u("M12 3a3.5 3.5 0 0 1 3.5 3.5c0 1.75-1 2.75-1 4.5 0 1.1.75 2 2 2h1a3 3 0 0 1 3 3v.5h-17V16a3 3 0 0 1 3-3h1c1.25 0 2-.9 2-2 0-1.75-1-2.75-1-4.5A3.5 3.5 0 0 1 12 3z"),
	bold: u("M5.5 20.75h13")
}), ho = /* @__PURE__ */ c("ruler", {
	body: `<g transform="rotate(-45 12 12)">${f(2.25, 7.75, 19.5, 8.5, 1.5)}</g>`,
	split: `<g transform="rotate(-45 12 12)">${u("M7.1 7.75v3M12 7.75v3M16.9 7.75v3")}</g>`,
	pieces: `<g transform="rotate(-45 12 12)">${u("M3.75 7.75H5.5v3a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-3h1.7v3a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-3h1.7v3a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-3h1.75a1.5 1.5 0 0 1 1.5 1.5v5.5a1.5 1.5 0 0 1-1.5 1.5H3.75a1.5 1.5 0 0 1-1.5-1.5v-5.5a1.5 1.5 0 0 1 1.5-1.5z")}</g>`
}), go = /* @__PURE__ */ c("ruler-triangle", {
	body: u("M3.5 4.3a.75.75 0 0 1 1.28-.53L20.23 19.22a.75.75 0 0 1-.53 1.28H5.5a2 2 0 0 1-2-2z"),
	cut: "<path fill=\"currentColor\" d=\"M7.75 13.25v3h3z\"/>"
}), _o = /* @__PURE__ */ c("compass-drawing", {
	body: d(12, 5, 2.25),
	bold: u("M11.2 7.1 6 20.5M12.8 7.1 18 20.5M4 12.5c2.25 2 5 3 8 3s5.75-1 8-3")
}), vo = /* @__PURE__ */ c("bring-front", {
	body: f(7.5, 7.5, 9, 9, 1.5),
	bold: u("M3.5 11.5V5A1.5 1.5 0 0 1 5 3.5h6.5M20.5 12.5V19a1.5 1.5 0 0 1-1.5 1.5h-6.5")
}), yo = /* @__PURE__ */ c("send-back", {
	body: `${f(3.5, 3.5, 7.5, 7.5, 1.5)}${f(13, 13, 7.5, 7.5, 1.5)}`,
	bold: u("M7.25 14.75v.75a1.5 1.5 0 0 0 1.5 1.5h.5M14.75 7h.75A1.5 1.5 0 0 1 17 8.5v.75")
}), bo = /* @__PURE__ */ c("group", { bold: `${pe}<g fill="currentColor">${f(7.75, 7.75, 3, 3, .5)}${d(14.75, 14.75, 1.5)}</g>` }), xo = /* @__PURE__ */ c("ungroup", {
	body: `${f(3.5, 3.5, 7.5, 7.5, 1.5)}${d(16.75, 16.75, 3.75)}`,
	bold: u("M15 3.5h2.5a3 3 0 0 1 3 3V9M9 20.5H6.5a3 3 0 0 1-3-3V15")
}), So = /* @__PURE__ */ c("flip-horizontal", {
	body: u("M8 6v12.5H2.75zM16 6v12.5h5.25z"),
	bold: u("M12 3.5v17")
}), Co = /* @__PURE__ */ c("flip-vertical", {
	body: u("M6 8h12.5V2.75zM6 16h12.5v5.25z"),
	bold: u("M3.5 12h17")
}), wo = /* @__PURE__ */ c("transform", {
	body: `${f(3, 3, 4, 4, 1)}${f(17, 3, 4, 4, 1)}${f(3, 17, 4, 4, 1)}${f(17, 17, 4, 4, 1)}`,
	bold: u("M7 5h10M7 19h10M5 7v10M19 7v10")
}), To = /* @__PURE__ */ c("bezier", {
	body: `${f(9.75, 3.5, 4.5, 4.5, 1)}${f(2.75, 16, 4.5, 4.5, 1)}${f(16.75, 16, 4.5, 4.5, 1)}`,
	bold: `${g(3.5, 5.75, 1.75)}${g(20.5, 5.75, 1.75)}${u("M3.5 5.75h6.25M14.25 5.75h6.25M10 8C7 9.25 5 12.25 5 16M14 8c3 1.25 5 4.25 5 8")}`
}), Eo = /* @__PURE__ */ c("replace", {
	body: `${f(3.5, 3.5, 6, 6, 1.5)}${f(14.5, 14.5, 6, 6, 1.5)}`,
	bold: u("M13.5 4.25H16a2 2 0 0 1 2 2V11M15.25 8.25 18 11l2.75-2.75M10.5 19.75H8a2 2 0 0 1-2-2V13M3.25 15.75 6 13l2.75 2.75")
}), es = /* @__PURE__ */ t({
	HistoryIcon: () => is,
	RedoIcon: () => os,
	RefreshAlertIcon: () => fs,
	RefreshCheckIcon: () => ds,
	RefreshIcon: () => rs,
	RefreshOffIcon: () => us,
	RepeatIcon: () => hs,
	RepeatOnceIcon: () => gs,
	RotateLeftIcon: () => ps,
	RotateRightIcon: () => ms,
	ShuffleIcon: () => ss,
	SortAlphaIcon: () => _s,
	SortAscIcon: () => cs,
	SortDescIcon: () => ls,
	UndoIcon: () => as
}), ts = u("M3.5 10.5a8.75 8.75 0 0 1 15-3.75l2 2M20.5 3.5v5.25h-5.25M10.83 20.07A8.75 8.75 0 0 1 5.5 17.25L3.5 15.25M3.5 20.5v-5.25h5.25"), ns = u("M3.5 11V8.75a3 3 0 0 1 3-3h14M17.25 2.5l3.25 3.25L17.25 9M20.5 13v2.25a3 3 0 0 1-3 3h-14M6.75 15 3.5 18.25l3.25 3.25"), rs = /* @__PURE__ */ c("refresh", { bold: u("M3.5 10.5a8.75 8.75 0 0 1 15-3.75l2 2M20.5 3.5v5.25h-5.25M20.5 13.5a8.75 8.75 0 0 1-15 3.75l-2-2M3.5 20.5v-5.25h5.25") }), is = /* @__PURE__ */ c("history", { bold: u("M3.54 15.08A9 9 0 1 0 12 3a9.5 9.5 0 0 0-6.6 2.65L3 8.25M3 3v5.25h5.25M12 7.5V12l3.25 2") }), as = /* @__PURE__ */ c("undo", { bold: u("M8 13.5 3.5 9 8 4.5M3.5 9h11a5.75 5.75 0 0 1 0 11.5H11") }), os = /* @__PURE__ */ c("redo", { bold: u("M16 13.5 20.5 9 16 4.5M20.5 9h-11a5.75 5.75 0 0 0 0 11.5H13") }), ss = /* @__PURE__ */ c("shuffle", { bold: u("M3.5 6.75H5c4.75 0 6 10.5 10.75 10.5h4.75M3.5 17.25H5c4.75 0 6-10.5 10.75-10.5h4.75M17.25 3.5l3.25 3.25L17.25 10M17.25 14l3.25 3.25-3.25 3.25") }), cs = /* @__PURE__ */ c("sort-asc", { bold: u("M6.75 20.5v-17M3.5 6.75 6.75 3.5 10 6.75M14.5 6h1.75M14.5 12h4M14.5 18h6.25") }), ls = /* @__PURE__ */ c("sort-desc", { bold: u("M6.75 3.5v17M3.5 17.25l3.25 3.25L10 17.25M14.5 6h6.25M14.5 12h4M14.5 18h1.75") }), us = /* @__PURE__ */ c("refresh-off", { bold: `${u("M9.9 4.1a8.75 8.75 0 0 1 8.6 2.65l2 2M20.5 3.5v5.25h-5.25M14.1 19.9a8.75 8.75 0 0 1-8.6-2.65l-2-2M3.5 20.5v-5.25h5.25")}${x}` }), ds = /* @__PURE__ */ c("refresh-check", { bold: `${ts}${E(17.5, 17.75)}` }), fs = /* @__PURE__ */ c("refresh-alert", { bold: `${ts}${u("M18 13v2.5")}${g(18, 20, 1.75)}` }), ps = /* @__PURE__ */ c("rotate-left", { bold: u("M3.54 15.08A9 9 0 1 0 12 3a9.5 9.5 0 0 0-6.6 2.65L3 8.25M3 3v5.25h5.25") }), ms = /* @__PURE__ */ c("rotate-right", { bold: u("M20.46 15.08A9 9 0 1 1 12 3a9.5 9.5 0 0 1 6.6 2.65L21 8.25M21 3v5.25h-5.25") }), hs = /* @__PURE__ */ c("repeat", { bold: ns }), gs = /* @__PURE__ */ c("repeat-once", { bold: `${ns}${u("m11 10.25 1.5-.75v5")}` }), _s = /* @__PURE__ */ c("sort-alpha", { bold: u("M6.75 3.5v17M3.5 17.25l3.25 3.25L10 17.25M13.5 10.25V7a3.75 3.75 0 0 1 7.5 0v3.25M13.5 8H21M14.25 14.25h6l-6 6.75h6") }), vs = /* @__PURE__ */ t({
	AwardIcon: () => wc,
	BalloonIcon: () => rl,
	BoltIcon: () => ac,
	BoltOffIcon: () => xc,
	BookmarkCheckIcon: () => vc,
	BookmarkIcon: () => ec,
	BookmarkPlusIcon: () => _c,
	BookmarksIcon: () => yc,
	CrownIcon: () => nc,
	FireIcon: () => nl,
	FlagCheckeredIcon: () => bc,
	FlagIcon: () => tc,
	GemIcon: () => ic,
	GiftIcon: () => tl,
	HashIcon: () => uc,
	HeartHalfIcon: () => mc,
	HeartIcon: () => Es,
	HeartOffIcon: () => gc,
	HeartPlusIcon: () => hc,
	LightbulbIcon: () => cc,
	LightbulbOffIcon: () => Sc,
	MedalIcon: () => Tc,
	PartyIcon: () => il,
	RibbonIcon: () => Ec,
	SparkleIcon: () => oc,
	StarHalfIcon: () => dc,
	StarIcon: () => Ts,
	StarOffIcon: () => pc,
	StarPlusIcon: () => fc,
	TagIcon: () => lc,
	TagsIcon: () => Cc,
	ThumbtackIcon: () => al,
	TicketIcon: () => el,
	TrophyIcon: () => rc,
	WandIcon: () => sc
}), ys = "M12 3 14.76 8.95 21.27 9.74 16.47 14.2 17.73 20.64 12 17.45 6.27 20.64 7.53 14.2 2.73 9.74 9.24 8.95z", bs = "M12 17.45l-5.73 3.19L7.53 14.2l-4.8-4.46 6.51-.79L12 3l2.76 5.95 6.51.79-2.17 2.02", xs = "M12 20.5S3 15.3 3 9.4a4.9 4.9 0 0 1 9-2.7 4.9 4.9 0 0 1 9 2.7c0 5.9-9 11.1-9 11.1z", Ss = u("M6 6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v15l-6-4.5L6 21z"), Cs = "M11.52 17.72l-5.25 2.92L7.53 14.2l-4.8-4.46 6.51-.79L12 3l2.76 5.95 6.51.79-1.44 1.34", ws = "<path fill=\"none\" d=\"M12 8.5C11.1 4.5 9.4 2.75 7.4 2.75a2.88 2.88 0 0 0 0 5.75M12 8.5c.9-4 2.6-5.75 4.6-5.75a2.88 2.88 0 0 1 0 5.75\"/>", Ts = /* @__PURE__ */ c("star", { body: u(ys) }), Es = /* @__PURE__ */ c("heart", { body: u(xs) }), ec = /* @__PURE__ */ c("bookmark", { body: Ss }), tc = /* @__PURE__ */ c("flag", {
	body: u("M5 4.5h13.2a.75.75 0 0 1 .62 1.17L16 9.75l2.82 4.08a.75.75 0 0 1-.62 1.17H5z"),
	bold: u("M5 2.75V21")
}), nc = /* @__PURE__ */ c("crown", { body: u("M5 19.25 3 7.75l5.25 3.75L12 4.5l3.75 7L21 7.75l-2 11.5z") }), rc = /* @__PURE__ */ c("trophy", {
	body: u("M6.5 5A1.5 1.5 0 0 1 8 3.5h8A1.5 1.5 0 0 1 17.5 5v4.5a5.5 5.5 0 0 1-11 0z"),
	bold: u("M6.5 10H5.25a2.5 2.5 0 0 1 0-5H6.5M17.5 10h1.25a2.5 2.5 0 0 0 0-5H17.5M12 15v5.5M8 20.5h8")
}), ic = /* @__PURE__ */ c("gem", {
	body: u("M12 2.5 20 7v10l-8 4.5L4 17V7z"),
	cut: u("m12 7.25 3.9 2.25v5L12 16.75 8.1 14.5v-5z")
}), ac = /* @__PURE__ */ c("bolt", { body: u("M13.5 2.75 4.5 13.5h6.25l-.25 7.75 9-11h-6.25z") }), oc = /* @__PURE__ */ c("sparkle", { body: u("M12 2.75c.9 5.7 3.55 8.35 9.25 9.25-5.7.9-8.35 3.55-9.25 9.25-.9-5.7-3.55-8.35-9.25-9.25 5.7-.9 8.35-3.55 9.25-9.25z") }), sc = /* @__PURE__ */ c("wand", { bold: u("M3.5 20.5 14 10M18.25 3.25v5M15.75 5.75h5M7.25 3.5v5M4.75 6h5M18.5 14v5M16 16.5h5") }), cc = /* @__PURE__ */ c("lightbulb", {
	body: u("M9 17c0-1.3-.6-2.1-1.5-3a6.5 6.5 0 1 1 9 0c-.9.9-1.5 1.7-1.5 3z"),
	bold: u("M10 21h4")
}), lc = /* @__PURE__ */ c("tag", {
	body: u("M3.5 6.5a3 3 0 0 1 3-3h5.25a3 3 0 0 1 2.1.9l6.75 6.75a3 3 0 0 1 0 4.25l-5.2 5.2a3 3 0 0 1-4.25 0L4.4 13.85a3 3 0 0 1-.9-2.1z"),
	cut: g(8.5, 8.5, 1.75)
}), uc = /* @__PURE__ */ c("hash", { bold: u("M4.5 8.75h16M3.5 15.25h16M10 3.5l-2.5 17M16.5 3.5l-2.5 17") }), dc = /* @__PURE__ */ c("star-half", { bold: `${u(ys)}<path fill="currentColor" d="M12 3v14.45l-5.73 3.19L7.53 14.2l-4.8-4.46 6.51-.79z"/>` }), fc = /* @__PURE__ */ c("star-plus", {
	body: u(bs),
	pieces: u(`${bs}A6.6 6.6 0 0 0 12 17.45z`),
	bold: C(18.75, 18.25)
}), pc = /* @__PURE__ */ c("star-off", {
	body: u(Cs),
	pieces: u(`${Cs}A7.25 7.25 0 0 0 11.52 17.72z`),
	bold: T(18.75, 18.25)
}), mc = /* @__PURE__ */ c("heart-half", { bold: `${u(xs)}<path fill="currentColor" d="M12 20.5S3 15.3 3 9.4a4.9 4.9 0 0 1 9-2.7z"/>` }), hc = /* @__PURE__ */ c("heart-plus", {
	body: u(xs),
	cut: C(12, 13)
}), gc = /* @__PURE__ */ c("heart-off", {
	body: u("M10.08 16.47C10.08 16.47 2.52 12.1 2.52 7.15A4.12 4.12 0 0 1 10.08 4.88A4.12 4.12 0 0 1 17.64 7.15C17.64 12.1 10.08 16.47 10.08 16.47z"),
	bold: T(19.25, 18.75)
}), _c = /* @__PURE__ */ c("bookmark-plus", {
	body: Ss,
	cut: u("M12 7.5v5M9.5 10h5")
}), vc = /* @__PURE__ */ c("bookmark-check", {
	body: Ss,
	cut: u("m9.25 10.25 2 2 3.5-3.5")
}), yc = /* @__PURE__ */ c("bookmarks", {
	body: u("M4.5 9.5A2.5 2.5 0 0 1 7 7h6a2.5 2.5 0 0 1 2.5 2.5v11.75l-5.5-4-5.5 4z"),
	bold: u("M9.25 3h6.25a4 4 0 0 1 4 4v11")
}), bc = /* @__PURE__ */ c("flag-checkered", {
	body: u("M4 4h15a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 15H4z"),
	split: "<path fill=\"currentColor\" stroke=\"none\" d=\"M9.5 4H15v5.5H9.5zM4 9.5h5.5V15H4zM15 9.5h5.5v4A1.5 1.5 0 0 1 19 15h-4z\"/>",
	pieces: "<path fill=\"none\" d=\"M4 4h15a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 15H4z\"/><path stroke=\"none\" d=\"M4 4h5.5v5.5H4zM15 4h4a1.5 1.5 0 0 1 1.5 1.5v4H15zM9.5 9.5H15V15H9.5z\"/>",
	bold: u("M4 2.75V21")
}), xc = /* @__PURE__ */ c("bolt-off", {
	body: u("M10.6 2.75 2.5 12.45h5.63l-.23 7 8.1-9.92h-5.62z"),
	bold: T(19.25, 18.75)
}), Sc = /* @__PURE__ */ c("lightbulb-off", {
	body: u("M6 17c0-1.3-.6-2.1-1.5-3a6.5 6.5 0 1 1 9 0c-.9.9-1.5 1.7-1.5 3z"),
	bold: `${u("M7 21h4")}${T(19.25, 18.75)}`
}), Cc = /* @__PURE__ */ c("tags", {
	body: u("M2.8 7.95a2.4 2.4 0 0 1 2.4-2.4h4.2a2.4 2.4 0 0 1 1.68.72l5.4 5.4a2.4 2.4 0 0 1 0 3.4l-4.16 4.16a2.4 2.4 0 0 1-3.4 0l-5.4-5.4a2.4 2.4 0 0 1-.72-1.68z"),
	cut: g(6.8, 9.55),
	bold: u("m13.75 3.65 5.38 5.38a6.15 6.15 0 0 1 0 8.7l-1.63 1.62")
}), wc = /* @__PURE__ */ c("award", {
	body: `${d(12, 9, 6)}${u("M8.25 13.75 7 21.25l5-2.75 5 2.75-1.25-7.5")}`,
	hole: d(12, 9, 2.5)
}), Tc = /* @__PURE__ */ c("medal", {
	body: d(12, 15, 6),
	hole: d(12, 15, 2.5),
	bold: u("m5.5 3 4.1 6.5M18.5 3l-4.1 6.5")
}), Ec = /* @__PURE__ */ c("ribbon", {
	body: u("M12 9 5.6 4.6A1.65 1.65 0 0 0 3 6v6a1.65 1.65 0 0 0 2.6 1.4zM12 9l6.4-4.4A1.65 1.65 0 0 1 21 6v6a1.65 1.65 0 0 1-2.6 1.4z"),
	bold: u("M7.5 20 12 10l4.5 10")
}), el = /* @__PURE__ */ c("ticket", {
	body: u("M3 9.25V7.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1.75a2.75 2.75 0 0 0 0 5.5v1.75a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1.75a2.75 2.75 0 0 0 0-5.5z"),
	cut: `${g(14, 8.5)}${g(14, 12)}${g(14, 15.5)}`
}), tl = /* @__PURE__ */ c("gift", {
	body: `${ws}${f(3, 8.5, 18, 4.5, 1.5)}${u("M4.5 13v4.5a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3V13")}`,
	split: u("M12 8.5v12"),
	pieces: `${ws}${S(3, 8.5, 18, 2.5, [
		1.25,
		1.25,
		.5,
		.5
	])}${S(4.5, 15, 5.5, 5.5, [
		.5,
		.5,
		.5,
		3
	])}${S(14, 15, 5.5, 5.5, [
		.5,
		.5,
		3,
		.5
	])}`
}), nl = /* @__PURE__ */ c("fire", { body: u("M13 2.75c.25 3.5 5.75 5.5 5.75 11.5a6.75 6.75 0 0 1-13.5 0c0-2.5.5-4.5 1.25-6.25.4 2.25 1.5 4 3.75 4.75C9.5 9 10.5 5.25 13 2.75z") }), rl = /* @__PURE__ */ c("balloon", {
	body: u("M12 2.5a6 6 0 0 1 6 6c0 3.5-2.75 6-6 7.5-3.25-1.5-6-4-6-7.5a6 6 0 0 1 6-6zM12 16l1 1.25h-2z"),
	cut: u("M12 6a2.5 2.5 0 0 1 2.5 2.5"),
	bold: u("M12 17.25c0 2-2.25 1.75-2.25 4.25")
}), il = /* @__PURE__ */ c("party", {
	body: u("M8.3 8.6 3.6 19.4a.75.75 0 0 0 1 1l10.8-4.7z"),
	bold: `${u("M12 7c.7-1.2.75-2.5.25-3.75M17 12c1.2-.7 2.5-.75 3.75-.25M15.75 8.25l1.5-1.5")}${g(20.5, 3.5, 1.75)}`
}), al = /* @__PURE__ */ c("thumbtack", {
	body: `<g transform="rotate(45 12 12)">${u("M9 3.7h6v5.75l3.9 4.4a1 1 0 0 1-.75 1.65H5.85a1 1 0 0 1-.75-1.65L9 9.45z")}</g>`,
	bold: `<g transform="rotate(45 12 12)">${u("M7.5 3.7h9M12 15.5v8.5")}</g>`
}), ol = /* @__PURE__ */ t({
	ApertureIcon: () => sd,
	AudioBarsIcon: () => nu,
	CameraFlipIcon: () => uu,
	CameraIcon: () => bl,
	CameraOffIcon: () => lu,
	CaptionsIcon: () => ld,
	CaptionsOffIcon: () => ud,
	CastIcon: () => md,
	ClapperboardIcon: () => fu,
	ContrastIcon: () => iu,
	DiscIcon: () => xu,
	EjectIcon: () => ed,
	ExposureIcon: () => cd,
	FastForwardIcon: () => Tu,
	FilmIcon: () => du,
	GuitarIcon: () => vd,
	HeadphonesIcon: () => hu,
	HeadsetIcon: () => gu,
	ImageIcon: () => vl,
	ImageOffIcon: () => od,
	ImagePlusIcon: () => ad,
	ImagesIcon: () => yl,
	MagicEraserIcon: () => bd,
	MicIcon: () => tu,
	MicOffIcon: () => pu,
	MicVocalIcon: () => mu,
	MusicIcon: () => vu,
	MusicNoteIcon: () => yu,
	PaletteIcon: () => au,
	PauseCircleIcon: () => nd,
	PauseIcon: () => Sl,
	PianoIcon: () => _d,
	PictureFrameIcon: () => gd,
	PictureInPictureIcon: () => dd,
	PixelIcon: () => ou,
	PlayCircleIcon: () => td,
	PlayIcon: () => xl,
	PlaylistIcon: () => bu,
	PodcastIcon: () => Cu,
	ProjectorIcon: () => hd,
	RadioIcon: () => Su,
	RecordIcon: () => wu,
	RewindIcon: () => Eu,
	ScreenShareIcon: () => fd,
	ScreenShareOffIcon: () => pd,
	SkipBackIcon: () => wl,
	SkipForwardIcon: () => Tl,
	SpeakerIcon: () => _u,
	StickerIcon: () => yd,
	StopCircleIcon: () => rd,
	StopIcon: () => Cl,
	VideoIcon: () => su,
	VideoOffIcon: () => cu,
	VolumeIcon: () => El,
	VolumeLowIcon: () => id,
	VolumeOffIcon: () => eu,
	WaveIcon: () => ru
}), sl = u("M3 10a3 3 0 0 1 3-3h1.1a2 2 0 0 0 1.65-.9l.6-.9A2 2 0 0 1 11 4.3h2a2 2 0 0 1 1.65.9l.6.9a2 2 0 0 0 1.65.9H18a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"), cl = u("M3 9.75a1 1 0 0 1 1-1h3l4.5-4v14.5l-4.5-4H4a1 1 0 0 1-1-1z"), ll = "M11.09 16.15L5.2 16.15A2.7 2.7 0 0 1 2.5 13.45L2.5 7.6A2.7 2.7 0 0 1 5.2 4.9L6.19 4.9A1.8 1.8 0 0 0 7.67 4.09L8.22 3.28A1.8 1.8 0 0 1 9.7 2.47L11.5 2.47A1.8 1.8 0 0 1 12.99 3.28L13.53 4.09A1.8 1.8 0 0 0 15.01 4.9L16 4.9A2.7 2.7 0 0 1 18.7 7.6L18.7 10.77", ul = "M12.54 16.15H5.2a2.7 2.7 0 0 1-2.7-2.7V7.6a2.7 2.7 0 0 1 2.7-2.7h.99a1.8 1.8 0 0 0 1.48-.81l.55-.81a1.8 1.8 0 0 1 1.48-.81h1.8a1.8 1.8 0 0 1 1.49.81l.54.81a1.8 1.8 0 0 0 1.48.81H16a2.7 2.7 0 0 1 2.7 2.7v3.97", dl = (e) => ({
	body: u("M20 12.79v4.71a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h5"),
	split: u("M20 16.25 15.75 12l-8.5 8.5"),
	pieces: `${u("m13.6 11.32-8.71 8.71A3 3 0 0 1 3 17.5v-9a3 3 0 0 1 3-3h5a7.25 7.25 0 0 0 2.6 5.82z")}${u("m10.08 20.5 5.67-5.67 3.96 3.96A3 3 0 0 1 17 20.5z")}`,
	cut: g(8, 10.5, 1.75),
	bold: e
}), fl = u("M3.5 8a1.25 1.25 0 0 1 2-1l5.94 4.4a.75.75 0 0 1 0 1.2L5.5 17a1.25 1.25 0 0 1-2-1zM12.25 8a1.25 1.25 0 0 1 2-1l5.94 4.4a.75.75 0 0 1 0 1.2L14.25 17a1.25 1.25 0 0 1-2-1z"), pl = u("M20.5 8a1.25 1.25 0 0 0-2-1l-5.94 4.4a.75.75 0 0 0 0 1.2L18.5 17a1.25 1.25 0 0 0 2-1zM11.75 8a1.25 1.25 0 0 0-2-1L3.81 11.4a.75.75 0 0 0 0 1.2L9.75 17a1.25 1.25 0 0 0 2-1z"), ml = (e) => `<g transform="translate(.5 1)">${e}</g>`, hl = (e) => `<g transform="rotate(-13 3.5 10)">${e}</g>`, gl = (e, t) => u(`M${e - 2} ${t - 1.73}a2 2 0 1 0 0 3.46M${e + 4.5} ${t - 1.73}a2 2 0 1 0 0 3.46`), _l = "M12.21 17.5H5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6.34", vl = /* @__PURE__ */ c("image", {
	body: v,
	split: u("m21 14-4.5-4.5-10 10"),
	pieces: `${u("M3 7.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3.67l-4.5-4.5L4.3 18.87A3 3 0 0 1 3 16.5z")}${u("m9.33 19.5 7.17-7.17 4.4 4.4A3 3 0 0 1 18 19.5z")}`,
	cut: g(8.25, 9.75, 1.75)
}), yl = /* @__PURE__ */ c("images", {
	body: f(3, 7, 14, 13.5, 3),
	split: u("m17 15.5-3.25-3.25-8.25 8.25"),
	pieces: `${u("M3 10a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2.67l-3.25-3.25-10 10A3 3 0 0 1 3 17.5z")}${u("m8.33 20.5 5.42-5.42 2.9 2.9A3 3 0 0 1 14 20.5z")}`,
	cut: g(7.5, 11.5, 1.75),
	bold: u("M7.5 3H17a4 4 0 0 1 4 4v9")
}), bl = /* @__PURE__ */ c("camera", {
	body: sl,
	hole: d(12, 13, 3)
}), xl = /* @__PURE__ */ c("play", { body: u("M7 5.25v13.5a1.5 1.5 0 0 0 2.3 1.27l10.6-6.75a1.5 1.5 0 0 0 0-2.54L9.3 3.98A1.5 1.5 0 0 0 7 5.25z") }), Sl = /* @__PURE__ */ c("pause", { body: `${f(5.5, 4, 4.5, 16, 1.5)}${f(14, 4, 4.5, 16, 1.5)}` }), Cl = /* @__PURE__ */ c("stop", { body: f(5, 5, 14, 14, 3) }), wl = /* @__PURE__ */ c("skip-back", {
	body: u("M20 5.5v13a1.5 1.5 0 0 1-2.35 1.25l-9.25-6.5a1.5 1.5 0 0 1 0-2.5l9.25-6.5A1.5 1.5 0 0 1 20 5.5z"),
	bold: u("M3.75 4.5v15")
}), Tl = /* @__PURE__ */ c("skip-forward", {
	body: u("M4 5.5v13a1.5 1.5 0 0 0 2.35 1.25l9.25-6.5a1.5 1.5 0 0 0 0-2.5l-9.25-6.5A1.5 1.5 0 0 0 4 5.5z"),
	bold: u("M20.25 4.5v15")
}), El = /* @__PURE__ */ c("volume", {
	body: cl,
	bold: u("M15.25 9.25a4 4 0 0 1 0 5.5M18 5.75a9 9 0 0 1 0 12.5")
}), eu = /* @__PURE__ */ c("volume-off", {
	body: cl,
	bold: T(18.25, 12)
}), tu = /* @__PURE__ */ c("mic", {
	body: f(8.5, 2.75, 7, 11.5, 3.5),
	bold: u("M4.5 10.75a7.5 7.5 0 0 0 15 0M12 18.25v3")
}), nu = /* @__PURE__ */ c("audio-bars", { bold: u("M3.5 10v4M7.75 6.5v11M12 3.5v17M16.25 7.5v9M20.5 10v4") }), ru = /* @__PURE__ */ c("wave", { bold: u("M3 12c2-5.5 4-5.5 6 0s4 5.5 6 0 4-5.5 6 0") }), iu = /* @__PURE__ */ c("contrast", { bold: `${_}<path fill="currentColor" stroke="none" d="M12 3a9 9 0 0 1 0 18z"/>` }), au = /* @__PURE__ */ c("palette", {
	body: u("M12 3a9 9 0 0 0 0 18c1.5 0 2.2-1.15 1.7-2.4l-.4-1a1.9 1.9 0 0 1 1.75-2.6h2.2A3.75 3.75 0 0 0 21 11.25C21 6.7 17 3 12 3z"),
	cut: `${g(7.5, 12)}${g(9.75, 7.75)}${g(14.5, 7.5)}`
}), ou = /* @__PURE__ */ c("pixel", {
	body: u("M7 3.5h10V7h3.5v10H17v3.5H7V17H3.5V7H7z"),
	cut: u("M9.25 10.5v3M14.75 10.5v3")
}), su = /* @__PURE__ */ c("video", { body: `${f(3, 6, 12.5, 12, 3)}${u("m15.5 10.5 4.3-2.6a.8.8 0 0 1 1.2.7v6.8a.8.8 0 0 1-1.2.7l-4.3-2.6")}` }), cu = /* @__PURE__ */ c("video-off", {
	body: `${f(2.5, 3.25, 11.5, 11, 3)}${u("m14 7 4-2.4a.85.85 0 0 1 1.3.75v6.8a.85.85 0 0 1-1.3.75l-4-2.4")}`,
	bold: T(19.25, 18.75)
}), lu = /* @__PURE__ */ c("camera-off", {
	body: u(ul),
	pieces: u(`${ul}a7.2 7.2 0 0 0-6.16 4.58z`),
	hole: d(10.6, 10.4, 2.5),
	bold: T(19.25, 18.75)
}), uu = /* @__PURE__ */ c("camera-flip", {
	body: u(ll),
	pieces: u(`${ll}A7.25 7.25 0 0 0 11.09 16.15z`),
	hole: d(10.4, 10.25, 2.25),
	bold: be(18.1, 18)
}), du = /* @__PURE__ */ c("film", {
	body: f(3.5, 3.5, 17, 17, 3),
	split: u("M8 3.5v17M16 3.5v17M3.5 9H8M3.5 15H8M16 9h4.5M16 15h4.5"),
	pieces: `${S(10, 3.5, 4, 17, [
		.5,
		.5,
		.5,
		.5
	])}${S(3.5, 3.5, 2.5, 3.5, [
		2.5,
		0,
		0,
		0
	])}${u("M3.5 11H6v2H3.5zM18 11h2.5v2H18z")}${S(3.5, 17, 2.5, 3.5, [
		0,
		0,
		0,
		2.5
	])}${S(18, 3.5, 2.5, 3.5, [
		0,
		2.5,
		0,
		0
	])}${S(18, 17, 2.5, 3.5, [
		0,
		0,
		2.5,
		0
	])}`
}), fu = /* @__PURE__ */ c("clapperboard", {
	body: `${S(3.5, 10, 17, 10.5, [
		.5,
		1,
		3,
		3
	])}${hl(S(3.5, 6, 17, 4, [
		1,
		1,
		1,
		.5
	]))}`,
	split: hl(u("M9 10l1.75-4M14.75 10l1.75-4")),
	pieces: `${S(3.5, 11.75, 17, 8.75, [
		.5,
		.5,
		3,
		3
	])}${hl(u("M4.5 5.9h2.75l-1.5 2.75H3.5V6.9a1 1 0 0 1 1-1zM11.5 5.9h2.25l-1.5 2.75H10zM18 5.9h1.5a1 1 0 0 1 1 1v1.75h-4z"))}`
}), pu = /* @__PURE__ */ c("mic-off", {
	body: u("M8.75 2.5a2.75 2.75 0 0 1 2.75 2.75v4.5a2.75 2.75 0 0 1-5.5 0v-4.5A2.75 2.75 0 0 1 8.75 2.5z"),
	bold: `${u("M2.5 9.75a6.25 6.25 0 0 0 12.5 0M8.75 16v4.5")}${T(19, 19)}`
}), mu = /* @__PURE__ */ c("mic-vocal", {
	body: O(`${d(12, 6.25, 4.25)}${u("M9.25 9.5 10 22.25h4l.75-12.75")}`),
	pieces: O(`${d(12, 6.25, 4.25)}${u("m9.55 14 .45 8.25h4l.45-8.25z")}`)
}), hu = /* @__PURE__ */ c("headphones", {
	body: `${f(3, 13, 4.5, 7.5, 1.5)}${f(16.5, 13, 4.5, 7.5, 1.5)}`,
	bold: u("M4.25 13v-1.25a7.75 7.75 0 0 1 15.5 0V13")
}), gu = /* @__PURE__ */ c("headset", {
	body: `${f(3, 10.5, 4.5, 7, 1.5)}${f(16.5, 10.5, 4.5, 7, 1.5)}`,
	bold: `${u("M4.25 10.5a7.75 7.75 0 0 1 15.5 0M19.25 17.5A3.25 3.25 0 0 1 16 20.75h-3")}${g(12.5, 20.75, 1.75)}`
}), _u = /* @__PURE__ */ c("speaker", {
	body: f(5, 3, 14, 18, 3),
	cut: g(12, 7),
	hole: d(12, 14.25, 3)
}), vu = /* @__PURE__ */ c("music", {
	body: `${d(6.5, 17.75, 2.75)}${d(17.25, 15.75, 2.75)}`,
	pieces: `${d(6.5, 17.75, 3.125)}${d(17.25, 15.75, 3.125)}`,
	bold: u("M9.25 17.75V6L20 3.75v12")
}), yu = /* @__PURE__ */ c("music-note", {
	body: d(9, 17.5, 3),
	pieces: d(9, 17.5, 3.375),
	bold: u("M12 17.5v-14c.25 3.25 5.25 3.25 5.25 7.75")
}), bu = /* @__PURE__ */ c("playlist", {
	body: d(14.5, 17, 2.5),
	pieces: d(14.5, 17, 2.875),
	bold: u("M3.5 4.5h17M3.5 10H12M3.5 15.5H8M17 17V9.5l3.75 1.25")
}), xu = /* @__PURE__ */ c("disc", {
	body: _,
	cut: `${g(12, 12, 1.75)}${u("M12 6.5a5.5 5.5 0 0 1 5.5 5.5M12 17.5A5.5 5.5 0 0 1 6.5 12")}`
}), Su = /* @__PURE__ */ c("radio", {
	body: f(3, 8.5, 18, 11.5, 3),
	hole: d(8.75, 14.25, 2.5),
	cut: u("M15 12.25h2.25M15 16.25h2.25"),
	bold: u("m6.5 8.5 10.5-5")
}), Cu = /* @__PURE__ */ c("podcast", { bold: `${g(12, 11.5, 1.75)}${u("M6.5 18.6a9 9 0 1 1 11 0M8.6 15.1a5 5 0 1 1 6.8 0M12 16.75V21")}` }), wu = /* @__PURE__ */ c("record", { bold: `${_}<circle fill="currentColor" cx="12" cy="12" r="5"/>` }), Tu = /* @__PURE__ */ c("fast-forward", { body: fl }), Eu = /* @__PURE__ */ c("rewind", { body: pl }), ed = /* @__PURE__ */ c("eject", {
	body: u("M11.02 4.26a1.25 1.25 0 0 1 1.96 0l6.44 8.22a1.25 1.25 0 0 1-.99 2.02H5.57a1.25 1.25 0 0 1-.99-2.02z"),
	bold: u("M4.5 19.5h15")
}), td = /* @__PURE__ */ c("play-circle", {
	body: _,
	cut: "<path fill=\"currentColor\" d=\"M10.25 8.75v6.5L15.25 12z\"/>"
}), nd = /* @__PURE__ */ c("pause-circle", {
	body: _,
	cut: u("M9.75 9v6M14.25 9v6")
}), rd = /* @__PURE__ */ c("stop-circle", {
	body: _,
	cut: `<g fill="currentColor">${f(9.75, 9.75, 4.5, 4.5, .5)}</g>`
}), id = /* @__PURE__ */ c("volume-low", {
	body: cl,
	bold: u("M15.25 9.25a4 4 0 0 1 0 5.5")
}), ad = /* @__PURE__ */ c("image-plus", dl(C(18.25, 5.75))), od = /* @__PURE__ */ c("image-off", dl(T(18.25, 5.75))), sd = /* @__PURE__ */ c("aperture", {
	body: _,
	split: u("M15.94 12.69L9.31 20.59M13.37 15.76L3.21 13.97M9.43 15.06L5.9 5.38M8.06 11.31L14.69 3.41M10.63 8.24L20.79 10.03M14.57 8.94L18.1 18.62"),
	cut: u("M15.94 12.69L10.82 18.8M13.37 15.76L5.52 14.37M9.43 15.06L6.7 7.57M8.06 11.31L13.18 5.2M10.63 8.24L18.48 9.63M14.57 8.94L17.3 16.43")
}), cd = /* @__PURE__ */ c("exposure", {
	body: f(3.5, 3.5, 17, 17, 3),
	split: u("M4.38 19.62 19.62 4.38"),
	pieces: `${u("M3.5 17.67V6.5a3 3 0 0 1 3-3h11.17z")}${u("M20.5 6.33V17.5a3 3 0 0 1-3 3H6.33z")}`,
	cut: u("M8.5 6.75v3.5M6.75 8.5h3.5M13.75 15.5h3.5")
}), ld = /* @__PURE__ */ c("captions", {
	body: v,
	cut: gl(12, 12)
}), ud = /* @__PURE__ */ c("captions-off", {
	body: u(_l),
	pieces: u(`${_l}a7.2 7.2 0 0 0-7.79 5.66z`),
	cut: gl(11, 9),
	bold: T(19.25, 19)
}), dd = /* @__PURE__ */ c("picture-in-picture", {
	body: f(12.5, 12.5, 8.5, 7, 1.5),
	bold: u("M8.5 18.5H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1")
}), fd = /* @__PURE__ */ c("screen-share", {
	body: te,
	cut: ge(12, 10),
	bold: ne
}), pd = /* @__PURE__ */ c("screen-share-off", {
	body: te,
	cut: T(12, 10),
	bold: ne
}), md = /* @__PURE__ */ c("cast", { bold: `${g(3.25, 19.25, 1.75)}${u("M3.05 7A3 3 0 0 1 6 4.5h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-2.35M3 14.5a5 5 0 0 1 5 5M3 10.75a8.75 8.75 0 0 1 8.75 8.75")}` }), hd = /* @__PURE__ */ c("projector", {
	body: f(3, 8.25, 18, 10.5, 3),
	cut: `<circle fill="currentColor" cx="15" cy="13.5" r="2"/>${u("M7 13.5h1.5")}`,
	bold: u("M6.5 18.75v2.25M17.5 18.75v2.25M15 2.75v1.5M9.75 3.25l.9 1.35M20.25 3.25l-.9 1.35")
}), gd = /* @__PURE__ */ c("picture-frame", {
	body: f(3.5, 7.5, 17, 13, 1.5),
	hole: f(7.5, 11.5, 9, 5, .5),
	bold: u("m7.75 7.5 4.25-4.5 4.25 4.5")
}), _d = /* @__PURE__ */ c("piano", { bold: `${f(3.5, 4, 17, 16, 3)}<path fill="currentColor" stroke="none" d="M7.75 4h2.85v7.75a.75.75 0 0 1-.75.75H8.5a.75.75 0 0 1-.75-.75zM13.4 4h2.85v7.75a.75.75 0 0 1-.75.75h-1.35a.75.75 0 0 1-.75-.75z"/>${u("M9.17 12.5V20M14.83 12.5V20")}` }), vd = /* @__PURE__ */ c("guitar", {
	body: `<g transform="rotate(45 12 12) translate(0 .5)">${u("M12 7.2a3.57 3.57 0 0 1 2.4 6.2 4.75 4.75 0 1 1-4.8 0A3.57 3.57 0 0 1 12 7.2z")}</g>`,
	cut: `<g transform="rotate(45 12 12) translate(0 .5)">${g(12, 17.25, 1.75)}</g>`,
	bold: `<g transform="rotate(45 12 12) translate(0 .5)">${u("M12 1.5v5.7")}<path fill="currentColor" d="M10.75-.25h2.5v2h-2.5z"/></g>`
}), yd = /* @__PURE__ */ c("sticker", {
	body: u("M21 12a9 9 0 1 0-9 9z"),
	split: u("M21 12h-4a5 5 0 0 0-5 5v4"),
	pieces: `${u("M20.75 10H17a7 7 0 0 0-7 7v3.78A9 9 0 1 1 20.75 10z")}${u("M14 17a3 3 0 0 1 3-3h2.15L14 19.15z")}`
}), bd = /* @__PURE__ */ c("magic-eraser", {
	body: ml(le),
	split: ml(ue),
	pieces: ml(de),
	bold: u("M4.75 3v4M2.75 5h4")
}), xd = /* @__PURE__ */ t({
	AlertCircleIcon: () => af,
	AlertOctagonIcon: () => mf,
	AlertTriangleIcon: () => rf,
	BanIcon: () => uf,
	BellDotIcon: () => ep,
	BellIcon: () => ff,
	BellOffIcon: () => pf,
	BellPlusIcon: () => Ef,
	BellRingIcon: () => tp,
	CheckBadgeIcon: () => hf,
	CheckCircleIcon: () => of,
	CheckSquareIcon: () => gf,
	CircleDashedIcon: () => bf,
	CircleDotIcon: () => xf,
	CloseCircleIcon: () => sf,
	CloseSquareIcon: () => _f,
	HelpIcon: () => nf,
	InfoIcon: () => tf,
	LoaderIcon: () => df,
	LoaderRaysIcon: () => Sf,
	MinusCircleIcon: () => cf,
	MinusSquareIcon: () => vf,
	PlusCircleIcon: () => lf,
	PlusSquareIcon: () => yf,
	ProgressHalfIcon: () => wf,
	ProgressQuarterIcon: () => Cf,
	ProgressThreeQuartersIcon: () => Tf,
	SirenIcon: () => np
}), Sd = u("M12 2.75a6.5 6.5 0 0 0-6.5 6.5v2.4c0 .9-.25 1.75-.75 2.5l-.65 1A1.25 1.25 0 0 0 5.15 17h13.7a1.25 1.25 0 0 0 1.05-1.85l-.65-1c-.5-.75-.75-1.6-.75-2.5v-2.4a6.5 6.5 0 0 0-6.5-6.5z"), Cd = ["M9.19 3.39A6.5 6.5 0 0 1 18.5 9.25v2.4c0 .41.05.81.15 1.2", "M5.5 11.3v.35c0 .9-.25 1.75-.75 2.5l-.65 1A1.25 1.25 0 0 0 5.15 17h6.05"], M = u("M10 21h4"), wd = "A6.5 6.5 0 0 0 5.5 9.25v2.4c0 .9-.25 1.75-.75 2.5l-.65 1A1.25 1.25 0 0 0 5.15 17h13.7a1.25 1.25 0 0 0 1.05-1.85l-.65-1", Td = `M12.47 2.77${wd}c-.39-.58-.63-1.23-.71-1.91`, Ed = `M12.92 2.81${wd}c-.5-.75-.75-1.6-.75-2.5v-.42`, ef = (e) => `<path fill="currentColor" d="${e}"/>`, tf = /* @__PURE__ */ c("info", {
	body: _,
	cut: `${u("M12 11.75v4.75")}${g(12, 7.75)}`
}), nf = /* @__PURE__ */ c("help", {
	body: _,
	cut: `${u("M9.2 9.25a2.8 2.8 0 0 1 5.6.25c0 1.9-2.8 2.1-2.8 3.75")}${g(12, 17)}`
}), rf = /* @__PURE__ */ c("alert-triangle", {
	body: re,
	cut: `${u("M12 8.5v4.25")}${g(12, 16.5)}`
}), af = /* @__PURE__ */ c("alert-circle", {
	body: _,
	cut: `${u("M12 7.5v4.75")}${g(12, 16.25)}`
}), of = /* @__PURE__ */ c("check-circle", {
	body: _,
	cut: E(12, 12.25)
}), sf = /* @__PURE__ */ c("close-circle", {
	body: _,
	cut: T(12, 12)
}), cf = /* @__PURE__ */ c("minus-circle", {
	body: _,
	cut: w(12, 12)
}), lf = /* @__PURE__ */ c("plus-circle", {
	body: _,
	cut: C(12, 12)
}), uf = /* @__PURE__ */ c("ban", { bold: `${_}${u("m5.65 5.65 12.7 12.7")}` }), df = /* @__PURE__ */ c("loader", { bold: u("M12 3a9 9 0 1 0 9 9") }), ff = /* @__PURE__ */ c("bell", {
	body: Sd,
	bold: M
}), pf = /* @__PURE__ */ c("bell-off", {
	body: Cd.map(u).join(""),
	pieces: Cd.map((e) => u(`${e}z`)).join(""),
	bold: `${M}${x}`
}), mf = /* @__PURE__ */ c("alert-octagon", {
	body: ie,
	cut: `${u("M12 7.5v4.75")}${g(12, 16.25)}`
}), hf = /* @__PURE__ */ c("check-badge", {
	body: fe,
	cut: E(12, 12.25)
}), gf = /* @__PURE__ */ c("check-square", {
	body: b,
	cut: E(12, 12.25)
}), _f = /* @__PURE__ */ c("close-square", {
	body: b,
	cut: T(12, 12)
}), vf = /* @__PURE__ */ c("minus-square", {
	body: b,
	cut: w(12, 12)
}), yf = /* @__PURE__ */ c("plus-square", {
	body: b,
	cut: C(12, 12)
}), bf = /* @__PURE__ */ c("circle-dashed", { bold: u("M9.38 3.39a9 9 0 0 1 5.24 0M18.14 5.42a9 9 0 0 1 2.63 4.55M20.77 14.03a9 9 0 0 1-2.63 4.55M14.62 20.61a9 9 0 0 1-5.24 0M5.86 18.58a9 9 0 0 1-2.63-4.55M3.23 9.97a9 9 0 0 1 2.63-4.55") }), xf = /* @__PURE__ */ c("circle-dot", {
	body: _,
	cut: `<g fill="currentColor">${d(12, 12, 2.5)}</g>`
}), Sf = /* @__PURE__ */ c("loader-rays", { bold: u("M12 3v4M12 17v4M3 12h4M17 12h4M5.64 5.64l2.82 2.82M15.54 15.54l2.82 2.82M5.64 18.36l2.82-2.82M15.54 8.46l2.82-2.82") }), Cf = /* @__PURE__ */ c("progress-quarter", { bold: `${_}${ef("M12 12V7.75A4.25 4.25 0 0 1 16.25 12z")}` }), wf = /* @__PURE__ */ c("progress-half", { bold: `${_}${ef("M12 7.75a4.25 4.25 0 0 1 0 8.5z")}` }), Tf = /* @__PURE__ */ c("progress-three-quarters", { bold: `${_}${ef("M12 12V7.75A4.25 4.25 0 1 1 7.75 12z")}` }), Ef = /* @__PURE__ */ c("bell-plus", {
	body: u(Td),
	pieces: u(`${Td}a6.5 6.5 0 0 1-6.07-9.47z`),
	bold: `${M}${C(18.25, 5.75)}`
}), ep = /* @__PURE__ */ c("bell-dot", {
	body: u(Ed),
	pieces: u(`${Ed}A5.75 5.75 0 0 1 12.92 2.81z`),
	bold: `${M}<circle fill="currentColor" cx="18" cy="5.5" r="2"/>`
}), tp = /* @__PURE__ */ c("bell-ring", {
	body: u("M12 4.46a5.72 5.72 0 0 0-5.72 5.72v2.11c0 .79-.22 1.54-.66 2.2l-.57.88A1.1 1.1 0 0 0 5.97 17h12.06a1.1 1.1 0 0 0 .92-1.63l-.57-.88c-.44-.66-.66-1.41-.66-2.2v-2.11A5.72 5.72 0 0 0 12 4.46z"),
	bold: `${M}${u("M2.6 8.55A9.5 9.5 0 0 1 5.05 3.75M21.4 8.55a9.5 9.5 0 0 0-2.45-4.8")}`
}), np = /* @__PURE__ */ c("siren", {
	body: `${u("M6 17V12.75a6 6 0 0 1 12 0V17")}${f(3.5, 17, 17, 4, 1.5)}`,
	cut: u("M9.5 13a2.5 2.5 0 0 1 2.5-2.5"),
	bold: u("M12 2.5V3M5.1 5.85l-.7-.7M18.9 5.85l.7-.7")
}), rp = /* @__PURE__ */ t({
	BlocksIcon: () => gp,
	BranchIcon: () => lp,
	ComponentIcon: () => _p,
	CubeIcon: () => ap,
	FlowIcon: () => cp,
	GoalIcon: () => yp,
	HierarchyIcon: () => hp,
	LayersIcon: () => op,
	MilestoneIcon: () => vp,
	NetworkIcon: () => pp,
	PuzzleIcon: () => fp,
	SitemapIcon: () => mp,
	StackIcon: () => sp,
	StairsIcon: () => dp,
	TargetIcon: () => up
}), ip = (e, t) => u(`M${e - .35} ${t - 3.15}a.5.5 0 0 1 .7 0l2.8 2.8a.5.5 0 0 1 0 .7l-2.8 2.8a.5.5 0 0 1-.7 0l-2.8-2.8a.5.5 0 0 1 0-.7z`), ap = /* @__PURE__ */ c("cube", {
	body: u("M12 2.75l8 4.5v9.5l-8 4.5-8-4.5v-9.5z"),
	split: u("m4 7.25 8 4.5 8-4.5M12 11.75v9.5"),
	pieces: `${u("m12 2.75 5.96 3.35L12 9.46 6.04 6.1z")}${u("M20 9.55v7.2l-6 3.37v-7.2z")}${u("M4 9.55v7.2l6 3.37v-7.2z")}`
}), op = /* @__PURE__ */ c("layers", {
	body: u("m12 3 9 4.75-9 4.75-9-4.75z"),
	bold: u("m3 12 9 4.75L21 12M3 16.25 12 21l9-4.75")
}), sp = /* @__PURE__ */ c("stack", {
	body: f(10.5, 10.5, 10.5, 10.5, 3),
	bold: u("M6.5 17.5v-8a3 3 0 0 1 3-3h8M2.5 13.5v-8a3 3 0 0 1 3-3h8")
}), cp = /* @__PURE__ */ c("flow", {
	body: `${f(3, 3.5, 5.5, 6, 1.5)}${f(15.5, 9, 5.5, 6, 1.5)}${f(3, 14.5, 5.5, 6, 1.5)}`,
	bold: u("M8.5 6.5H10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8.5M12 12h3.5")
}), lp = /* @__PURE__ */ c("branch", {
	body: `${d(6.5, 5.5, 2.5)}${d(6.5, 18.5, 2.5)}${d(17.5, 5.5, 2.5)}`,
	bold: u("M6.5 8v8M17.5 8v.5a4 4 0 0 1-4 4h-3a4 4 0 0 0-4 3.5")
}), up = /* @__PURE__ */ c("target", {
	body: _,
	cut: d(12, 12, 5),
	bold: g(12, 12)
}), dp = /* @__PURE__ */ c("stairs", { bold: u("M3 20.5h4.5V15h5V9.5h5V4H21") }), fp = /* @__PURE__ */ c("puzzle", { body: u("M6 7.5h1.9a2.6 2.6 0 1 1 5.1 0h1.5A2.5 2.5 0 0 1 17 10v1.5a2.6 2.6 0 1 1 0 5.1V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18v-8A2.5 2.5 0 0 1 6 7.5z") }), pp = /* @__PURE__ */ c("network", {
	body: d(12, 12, 3.5),
	bold: `${g(4.5, 4.5, 1.75)}${g(19.5, 4.5, 1.75)}${g(4.5, 19.5, 1.75)}${g(19.5, 19.5, 1.75)}${u("m4.5 4.5 5.02 5.02M19.5 4.5l-5.02 5.02M4.5 19.5l5.02-5.02M19.5 19.5l-5.02-5.02")}`
}), mp = /* @__PURE__ */ c("sitemap", {
	body: `${f(9, 3.5, 6, 5.5, 1.5)}${f(3, 15, 6, 5.5, 1.5)}${f(15, 15, 6, 5.5, 1.5)}`,
	bold: u("M12 9v3M6 15v-1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1")
}), hp = /* @__PURE__ */ c("hierarchy", {
	body: d(12, 5.5, 2.5),
	bold: `${g(4.75, 19.75, 1.75)}${g(12, 19.75, 1.75)}${g(19.25, 19.75, 1.75)}${u("M12 8v11.75M4.75 19.75V15a2 2 0 0 1 2-2h10.5a2 2 0 0 1 2 2v4.75")}`
}), gp = /* @__PURE__ */ c("blocks", { body: `${f(8.75, 3.5, 6.5, 6.5, 1.5)}${f(3.5, 14, 6.5, 6.5, 1.5)}${f(14, 14, 6.5, 6.5, 1.5)}` }), _p = /* @__PURE__ */ c("component", { body: `${ip(12, 5.75)}${ip(18.25, 12)}${ip(12, 18.25)}${ip(5.75, 12)}` }), vp = /* @__PURE__ */ c("milestone", {
	body: u("M5 5.5h11a1.5 1.5 0 0 1 1.1.5l2.7 2.95a.8.8 0 0 1 0 1.1L17.1 13a1.5 1.5 0 0 1-1.1.5H5A1.5 1.5 0 0 1 3.5 12V7A1.5 1.5 0 0 1 5 5.5z"),
	bold: u("M12 3v2.5M12 13.5V21")
}), yp = /* @__PURE__ */ c("goal", {
	body: u("M19.88 9.21a9 9 0 1 1-5.09-5.09"),
	split: u("M16.5 12.59a5 5 0 1 1-5.09-5.09"),
	pieces: u("M19.88 9.21a9 9 0 1 1-5.09-5.09L8.95 9.95a3.6 3.6 0 0 0 5.1 5.1z"),
	bold: `${u("M11.5 12.5l6.9-6.9")}<path fill="currentColor" d="M18.4 5.6V3.85l1.5-1.5V4.1h1.75l-1.5 1.5z"/>`
}), bp = /* @__PURE__ */ t({
	AnvilIcon: () => gm,
	AxeIcon: () => im,
	BarrierIcon: () => vm,
	BroomIcon: () => tm,
	BucketIcon: () => mm,
	CraneIcon: () => ym,
	DiceIcon: () => em,
	DrillIcon: () => sm,
	FireExtinguisherIcon: () => xm,
	FlaskIcon: () => Tp,
	GavelIcon: () => hm,
	GearsIcon: () => dm,
	HammerIcon: () => nm,
	HardHatIcon: () => _m,
	HookIcon: () => bm,
	LadderIcon: () => fm,
	NutIcon: () => lm,
	PickaxeIcon: () => am,
	RocketIcon: () => wp,
	ScaleIcon: () => Ep,
	ScrewIcon: () => um,
	ScrewdriverIcon: () => rm,
	ShovelIcon: () => om,
	TapeMeasureIcon: () => pm,
	ToolboxIcon: () => Cp,
	ToolsIcon: () => cm,
	WateringCanIcon: () => Cm,
	WeightIcon: () => Sm,
	WrenchIcon: () => Sp
}), xp = (e, t, n, r, i) => Array.from({ length: i }, (a, o) => `<g transform="rotate(${360 / i * o} ${e} ${t})">${u(`M${e + n} ${t}H${e + r}`)}</g>`).join(""), Sp = /* @__PURE__ */ c("wrench", { body: u("M16.84 3.98a6 6 0 0 0-8.04 7.4l-5.11 5.11a2.7 2.7 0 0 0 3.82 3.82l5.11-5.11a6 6 0 0 0 7.4-8.04l-2.83 2.83h-3.18V6.81z") }), Cp = /* @__PURE__ */ c("toolbox", {
	body: f(3, 8, 18, 12, 3),
	split: u("M3 13.25h18M8 11.75v3M16 11.75v3"),
	pieces: `${S(3, 8, 18, 3.25, [
		3,
		3,
		.5,
		.5
	])}${S(3, 15.25, 18, 4.75, [
		.5,
		.5,
		3,
		3
	])}${u("M8 11.25v4M16 11.25v4")}`,
	bold: u("M8.5 8V6.5a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3V8")
}), wp = /* @__PURE__ */ c("rocket", {
	body: `${u("M12 2.5c3.25 2.4 4.75 5.9 4.75 9.75v4.25h-9.5v-4.25C7.25 8.4 8.75 4.9 12 2.5z")}${u("M7.25 11.5 3.5 15v4.5l3.75-3zM16.75 11.5l3.75 3.5v4.5l-3.75-3z")}`,
	cut: g(12, 10.25, 1.75),
	bold: u("M12 20.25v1.25")
}), Tp = /* @__PURE__ */ c("flask", {
	body: u("M9.5 3v5.75l-5 8.1A2.75 2.75 0 0 0 6.85 21h10.3a2.75 2.75 0 0 0 2.35-4.15l-5-8.1V3z"),
	split: u("M6 14.5h12"),
	bold: u("M8 3h8")
}), Ep = /* @__PURE__ */ c("scale", {
	body: u("m5.5 6.5-3 7a3.1 3.1 0 0 0 6 0zM18.5 6.5l-3 7a3.1 3.1 0 0 0 6 0z"),
	bold: u("M12 3.5v17M8 20.5h8M5.5 6.5h13")
}), em = /* @__PURE__ */ c("dice", {
	body: f(3.5, 3.5, 17, 17, 3),
	cut: `${g(8, 8)}${g(16, 8)}${g(12, 12)}${g(8, 16)}${g(16, 16)}`
}), tm = /* @__PURE__ */ c("broom", {
	body: O(u("M8.75 11h6.5l2 8.5H6.75z")),
	split: O(u("M10.25 17v2.5M13.75 17v2.5")),
	pieces: O(u("M8.75 11h6.5l.9 3.75h-8.3zM7.85 14.75H9L7.9 19.5H6.75zM11.4 14.75h1.2v4.75h-1.2zM16.15 14.75H15l1.1 4.75h1.15z")),
	bold: O(u("M12 .75V11"))
}), nm = /* @__PURE__ */ c("hammer", { body: O(`${u("M7.5 3.75h6.75c2.5 0 4.35 1.5 5 4.1a.7.7 0 0 1-1.05.75c-1.05-.65-2.2-.85-3.7-.85v2H7.5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z")}${u("M10.25 9.75h3.5v11.5a1.5 1.5 0 0 1-1.5 1.5h-.5a1.5 1.5 0 0 1-1.5-1.5z")}`) }), rm = /* @__PURE__ */ c("screwdriver", {
	body: O(u("M8.75 4.25a3.25 3.25 0 0 1 6.5 0V10a1.5 1.5 0 0 1-1.5 1.5h-3.5a1.5 1.5 0 0 1-1.5-1.5z")),
	cut: O(u("M12 5.25v2.25")),
	bold: O(`${u("M12 11.5v10.75")}<path fill="currentColor" d="M11 19h2v3.25h-2z"/>`)
}), im = /* @__PURE__ */ c("axe", {
	body: O(u("M7.5 6.5h4.5c1.9-.35 3.4-1.35 4.5-2.7a.75.75 0 0 1 1.2.05c1.9 2.95 1.9 7.85 0 10.8a.75.75 0 0 1-1.2.05c-1.1-1.35-2.6-2.35-4.5-2.7H7.5a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1z")),
	bold: O(u("M9.5 12v11.5"))
}), am = /* @__PURE__ */ c("pickaxe", {
	body: O(u("M2.6 10.15C4.75 6 8 3.75 12 3.75s7.25 2.25 9.4 6.4a.7.7 0 0 1-1 .9C17.75 9.4 15 8.65 12 8.65s-5.75.75-8.4 2.4a.7.7 0 0 1-1-.9z")),
	bold: O(u("M12 8.65V23.5"))
}), om = /* @__PURE__ */ c("shovel", {
	body: O(u("M8.25 14h7.5a1 1 0 0 1 1 1v2.5c0 2.6-1.75 4.5-4.25 5.9a1 1 0 0 1-1 0c-2.5-1.4-4.25-3.3-4.25-5.9V15a1 1 0 0 1 1-1z")),
	bold: O(u("M12 14V2.25M8.75 2.25h6.5"))
}), sm = /* @__PURE__ */ c("drill", {
	body: `${u("M2.5 6A1.5 1.5 0 0 1 4 4.5L12.5 4.5A1.5 1.5 0 0 1 14 6L14 10.25A1.5 1.5 0 0 1 12.5 11.75L10.17 11.75A.5 .5 0 0 0 9.68 12.17L9.1 15.67A.5 .5 0 0 0 9.59 16.25L9.75 16.25A1.5 1.5 0 0 1 11.25 17.75L11.25 19A1.5 1.5 0 0 1 9.75 20.5L4 20.5A1.5 1.5 0 0 1 2.5 19L2.5 17.75A1.5 1.5 0 0 1 4 16.25L3.55 16.25A.5 .5 0 0 0 4.05 15.81L4.44 12.31A.5 .5 0 0 0 3.94 11.75L4 11.75A1.5 1.5 0 0 1 2.5 10.25z")}${u("M14 6h2.25a1 1 0 0 1 1 1V9.25a1 1 0 0 1-1 1H14z")}`,
	cut: u("M6.25 8.15h4"),
	bold: u("M17.25 8.15h4.5")
}), cm = /* @__PURE__ */ c("tools", {
	body: O(u("M9.75 16.5a1.5 1.5 0 0 1 1.5-1.5h2.5a1.5 1.5 0 0 1 1.5 1.5V20a2.75 2.75 0 0 1-5.5 0z")),
	bold: O(u("M12.5 15V.5M2.1 9.05a3.5 3.5 0 1 1 0 5.4M7.85 11.75H23.25"))
}), lm = /* @__PURE__ */ c("nut", {
	body: u("M6.43 4.62A2 2 0 0 1 8.17 3.6L15.83 3.6A2 2 0 0 1 17.57 4.62L21.19 11.02A2 2 0 0 1 21.19 12.98L17.57 19.38A2 2 0 0 1 15.83 20.4L8.17 20.4A2 2 0 0 1 6.43 19.38L2.81 12.98A2 2 0 0 1 2.81 11.02z"),
	hole: d(12, 12, 4.25)
}), um = /* @__PURE__ */ c("screw", {
	body: `${f(5.25, 2.75, 13.5, 4, 1.5)}${u("M8.75 6.75h6.5v10.5L12.7 21a.85.85 0 0 1-1.4 0l-2.55-3.75z")}`,
	split: u("M8.75 12.25l6.5-2M8.75 16.75l6.5-2"),
	pieces: `${f(5.25, 2.75, 13.5, 4, 1.5)}${u("M8.75 6.75h6.5v1.1l-6.5 2zM8.75 13.35l6.5-2v1.3l-6.5 2zM8.9 18.05l6.35-1.95v1.15L12.7 21a.85.85 0 0 1-1.4 0z")}`
}), dm = /* @__PURE__ */ c("gears", {
	body: `${d(8.6, 15.4, 4.5)}${d(17.9, 5.8, 2.25)}`,
	cut: g(8.6, 15.4, 1.75),
	bold: `<g transform="rotate(22.5 8.6 15.4)">${xp(8.6, 15.4, 4.5, 6.6, 8)}</g>${xp(17.9, 5.8, 2.25, 4, 6)}`
}), fm = /* @__PURE__ */ c("ladder", { bold: u("M8 2.75L6.25 21.25M16 2.75l1.75 18.5M7.62 6.75h8.76M7.05 12.75h9.9M6.49 18.75h11.02") }), pm = /* @__PURE__ */ c("tape-measure", {
	body: `${u("M3 10a6.75 6.75 0 0 1 13.5 0v10.5H6a3 3 0 0 1-3-3z")}<path fill="none" d="M16.5 20.5h5V17"/>`,
	hole: d(9.75, 10.5, 2.5)
}), mm = /* @__PURE__ */ c("bucket", {
	body: u("M4.75 9.5h14.5l-1.55 9.45a2 2 0 0 1-1.97 1.68H8.27a2 2 0 0 1-1.97-1.68z"),
	bold: u("M3.25 9.5h17.5M5.25 9.5a6.75 6.75 0 0 1 13.5 0")
}), hm = /* @__PURE__ */ c("gavel", {
	body: `<g transform="rotate(-45 9.5 9)">${f(5.5, 5.5, 8, 7, .5)}</g>`,
	bold: `<g transform="rotate(-45 9.5 9)">${u("M5.5 4.5v9M13.5 4.5v9M9.5 12.5V24")}</g>${u("M3 20.75h8")}`
}), gm = /* @__PURE__ */ c("anvil", { body: u("M9 5.25h11a1 1 0 0 1 1 1v1.5a1 1 0 0 1-1 1c-2.25 0-3.75 1.5-3.75 3.5 0 1.75.9 3 2.5 3.75v2.25a1.5 1.5 0 0 1-1.5 1.5h-7.5a1.5 1.5 0 0 1-1.5-1.5V16c1.6-.75 2.5-2 2.5-3.75 0-.9-.3-1.6-.85-2.1C6.25 9.9 3.75 8.75 2.9 6.35a.85.85 0 0 1 .8-1.1z") }), _m = /* @__PURE__ */ c("hard-hat", {
	body: u("M4.5 17v-1.5a7.5 7.5 0 0 1 5-7.07V6.75a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.68a7.5 7.5 0 0 1 5 7.07V17z"),
	split: u("M9.5 8.43V10M14.5 8.43V10"),
	cut: u("M9.5 10v3.9M14.5 10v3.9"),
	bold: u("M2.75 17.25h18.5")
}), vm = /* @__PURE__ */ c("barrier", {
	body: f(2.5, 3.75, 19, 9.5, 1.5),
	cut: u("M6.6 9.75l1.9-2.5M11.05 9.75l1.9-2.5M15.5 9.75l1.9-2.5"),
	bold: u("M6.5 13.25v7M17.5 13.25v7M4.25 20.25h4.5M15.25 20.25h4.5")
}), ym = /* @__PURE__ */ c("crane", {
	body: f(2.5, 8.5, 3.5, 4.5, .5),
	bold: u("M10 3v18M2.87 8.5h18.6M10 3l8.25 5.5M6.5 21h7M18.25 8.5v5a2.4 2.4 0 1 1-2.4 2.4")
}), bm = /* @__PURE__ */ c("hook", {
	body: f(9.5, 2.5, 6.5, 5, 1.5),
	bold: u("M12.75 7.5v2.25c0 1 .55 1.6 1.4 2.1A5.1 5.1 0 1 1 7 18")
}), xm = /* @__PURE__ */ c("fire-extinguisher", {
	body: u("M9 12a3.5 3.5 0 0 1 3.5-3.5h2A3.5 3.5 0 0 1 18 12v7a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z"),
	cut: u("M12.5 13.5h2"),
	bold: u("M13.5 8.5V5M10.25 5H13l5-2.25M10.25 5A5 5 0 0 0 5.25 10v3")
}), Sm = /* @__PURE__ */ c("weight", {
	body: u("M7.4 9.5h9.2a1.75 1.75 0 0 1 1.7 1.35l1.75 7.25a2 2 0 0 1-1.95 2.4H5.9a2 2 0 0 1-1.95-2.4L5.7 10.85A1.75 1.75 0 0 1 7.4 9.5z"),
	bold: d(12, 6.25, 3)
}), Cm = /* @__PURE__ */ c("watering-can", {
	body: u("M8.75 10.25h8.75l.7 8.05a2 2 0 0 1-2 2.2H10a2 2 0 0 1-2-2.2z"),
	bold: u("M8.2 16.5L4.25 8.5M2.25 9.5l4-2M11 10.25c0-3.25 1.75-5.75 4.75-5.75a5 5 0 0 1 5 5c0 2.4-1.1 4.35-2.9 5.5")
}), wm = /* @__PURE__ */ t({
	AlignBoxBottomIcon: () => ag,
	AlignBoxCenterIcon: () => tg,
	AlignBoxLeftIcon: () => eg,
	AlignBoxMiddleIcon: () => ig,
	AlignBoxRightIcon: () => ng,
	AlignBoxTopIcon: () => rg,
	AppWindowIcon: () => lh,
	ArtboardIcon: () => cg,
	AspectRatioIcon: () => uh,
	ColumnsIcon: () => ih,
	ColumnsTwoIcon: () => fg,
	CompareIcon: () => ch,
	DashboardIcon: () => bh,
	DistributeHorizontalIcon: () => og,
	DistributeVerticalIcon: () => sg,
	FormIcon: () => dg,
	GalleryHorizontalIcon: () => xh,
	GalleryVerticalIcon: () => Sh,
	GridDenseIcon: () => vh,
	GridIcon: () => th,
	KanbanIcon: () => yh,
	LayoutEditIcon: () => fh,
	ListCloseIcon: () => wh,
	ListFilterIcon: () => Th,
	ListIcon: () => oh,
	ListPlusIcon: () => Ch,
	ListTreeIcon: () => Eh,
	MosaicIcon: () => nh,
	PanelBottomIcon: () => _h,
	PanelTopIcon: () => gh,
	RowsIcon: () => rh,
	RowsTwoIcon: () => pg,
	ScaleUpIcon: () => dh,
	SidebarCloseIcon: () => hh,
	SidebarIcon: () => sh,
	SidebarOpenIcon: () => mh,
	SidebarRightIcon: () => ph,
	TableIcon: () => ah,
	TabsIcon: () => ug,
	WindowsIcon: () => lg
}), N = (e, t) => f(e, t, 6.5, 6.5, 1.5), Tm = S(3, 4.5, 18, 3, [
	3,
	3,
	.5,
	.5
]), Em = (e) => ({
	body: v,
	split: u("M8.75 4.5v15"),
	pieces: `${S(3, 4.5, 3.75, 15, [
		3,
		.5,
		.5,
		3
	])}${S(10.75, 4.5, 10.25, 15, [
		.5,
		3,
		3,
		.5
	])}`,
	cut: u(e)
}), eh = u("M3.5 5.5h17M3.5 11.75h7M3.5 18h7"), th = /* @__PURE__ */ c("grid", { body: `${N(3.5, 3.5)}${N(14, 3.5)}${N(3.5, 14)}${N(14, 14)}` }), nh = /* @__PURE__ */ c("mosaic", { body: `${f(3.5, 3.5, 8, 6.5, 1.5)}${f(15.5, 3.5, 5, 6.5, 1.5)}${f(3.5, 14, 5, 6.5, 1.5)}${f(12.5, 14, 8, 6.5, 1.5)}` }), rh = /* @__PURE__ */ c("rows", {
	body: v,
	split: u("M3 9.5h18M3 14.5h18"),
	pieces: `${Tm}${S(3, 11.5, 18, 1, [
		.5,
		.5,
		.5,
		.5
	])}${S(3, 16.5, 18, 3, [
		.5,
		.5,
		3,
		3
	])}`
}), ih = /* @__PURE__ */ c("columns", {
	body: v,
	split: u("M9 4.5v15M15 4.5v15"),
	pieces: `${S(3, 4.5, 4, 15, [
		3,
		.5,
		.5,
		3
	])}${S(11, 4.5, 2, 15, [
		.5,
		.5,
		.5,
		.5
	])}${S(17, 4.5, 4, 15, [
		.5,
		3,
		3,
		.5
	])}`
}), ah = /* @__PURE__ */ c("table", {
	body: v,
	split: u("M3 9.5h18M3 14.5h18M9.5 9.5v10"),
	pieces: `${Tm}${S(3, 11.5, 4.5, 1, [
		.5,
		.5,
		.5,
		.5
	])}${S(11.5, 11.5, 9.5, 1, [
		.5,
		.5,
		.5,
		.5
	])}${S(3, 16.5, 4.5, 3, [
		.5,
		.5,
		.5,
		3
	])}${S(11.5, 16.5, 9.5, 3, [
		.5,
		.5,
		3,
		.5
	])}`
}), oh = /* @__PURE__ */ c("list", { bold: `${u("M9.5 6h11M9.5 12h11M9.5 18h11")}${g(4.5, 6, 1.75)}${g(4.5, 12, 1.75)}${g(4.5, 18, 1.75)}` }), sh = /* @__PURE__ */ c("sidebar", {
	body: v,
	split: u("M10.5 4.5v15"),
	pieces: `${S(3, 4.5, 5.5, 15, [
		3,
		.5,
		.5,
		3
	])}${S(12.5, 4.5, 8.5, 15, [
		.5,
		3,
		3,
		.5
	])}`,
	cut: `${g(6.5, 8.5)}${g(6.5, 12.25)}`
}), ch = /* @__PURE__ */ c("compare", { bold: `${u("M8 4.5H6a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h2M12 2.5v19")}<path fill="currentColor" d="M16 4.5h2a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-2z"/>` }), lh = /* @__PURE__ */ c("app-window", {
	body: f(3, 3.5, 18, 17, 3),
	split: u("M3 10.75h18"),
	pieces: `${S(3, 3.5, 18, 5.25, [
		3,
		3,
		.5,
		.5
	])}${S(3, 12.75, 18, 7.75, [
		.5,
		.5,
		3,
		3
	])}`,
	cut: `${g(7, 7)}${g(11, 7)}`
}), uh = /* @__PURE__ */ c("aspect-ratio", {
	body: v,
	cut: u("M7 11.5v-3h3M17 12.5v3h-3")
}), dh = /* @__PURE__ */ c("scale-up", {
	body: f(3.5, 12.5, 8, 8, 1.5),
	bold: u("M14.25 3.5h6.25v6.25M20.5 3.5l-6 6M3.5 8.75V6.5a3 3 0 0 1 3-3H10M15.25 20.5h2.25a3 3 0 0 0 3-3V14")
}), fh = /* @__PURE__ */ c("layout-edit", { body: `${N(3.5, 3.5)}${N(3.5, 14)}${N(14, 3.5)}${u("m13.75 21 .7-3 3.9-3.9a1.6 1.6 0 0 1 2.3 2.3l-3.9 3.9z")}` }), ph = /* @__PURE__ */ c("sidebar-right", {
	body: v,
	split: u("M13.5 4.5v15"),
	pieces: `${S(3, 4.5, 8.5, 15, [
		3,
		.5,
		.5,
		3
	])}${S(15.5, 4.5, 5.5, 15, [
		.5,
		3,
		3,
		.5
	])}`,
	cut: `${g(17.5, 8.5)}${g(17.5, 12.25)}`
}), mh = /* @__PURE__ */ c("sidebar-open", Em("m13.5 9 3 3-3 3")), hh = /* @__PURE__ */ c("sidebar-close", Em("m16.5 9-3 3 3 3")), gh = /* @__PURE__ */ c("panel-top", {
	body: v,
	split: u("M3 9.25h18"),
	pieces: `${S(3, 4.5, 18, 2.75, [
		2.25,
		2.25,
		.5,
		.5
	])}${S(3, 11.25, 18, 8.25, [
		.5,
		.5,
		3,
		3
	])}`
}), _h = /* @__PURE__ */ c("panel-bottom", {
	body: v,
	split: u("M3 14.75h18"),
	pieces: `${S(3, 4.5, 18, 8.25, [
		3,
		3,
		.5,
		.5
	])}${S(3, 16.75, 18, 2.75, [
		.5,
		.5,
		2.25,
		2.25
	])}`
}), vh = /* @__PURE__ */ c("grid-dense", {
	body: b,
	split: u("M9.17 3.5v17M14.83 3.5v17M3.5 9.17h17M3.5 14.83h17"),
	pieces: [
		3.5,
		10.2,
		16.9
	].flatMap((e) => [
		3.5,
		10.2,
		16.9
	].map((t) => f(t, e, 3.6, 3.6, .5))).join("")
}), yh = /* @__PURE__ */ c("kanban", {
	body: b,
	cut: u("M8 8v8M12 8v5M16 8v2.5")
}), bh = /* @__PURE__ */ c("dashboard", { body: `${f(3.5, 3.5, 6.5, 17, 1.5)}${N(14, 3.5)}${N(14, 14)}` }), xh = /* @__PURE__ */ c("gallery-horizontal", {
	body: f(8.25, 4.5, 7.5, 15, 1.5),
	bold: u("M3 7h.25A1.25 1.25 0 0 1 4.5 8.25v7.5A1.25 1.25 0 0 1 3.25 17H3M21 7h-.25a1.25 1.25 0 0 0-1.25 1.25v7.5A1.25 1.25 0 0 0 20.75 17H21")
}), Sh = /* @__PURE__ */ c("gallery-vertical", {
	body: f(4.5, 8.25, 15, 7.5, 1.5),
	bold: u("M7 3v.25A1.25 1.25 0 0 0 8.25 4.5h7.5A1.25 1.25 0 0 0 17 3.25V3M7 21v-.25a1.25 1.25 0 0 1 1.25-1.25h7.5A1.25 1.25 0 0 1 17 20.75V21")
}), Ch = /* @__PURE__ */ c("list-plus", { bold: `${eh}${C(17.5, 16)}` }), wh = /* @__PURE__ */ c("list-close", { bold: `${eh}${T(17.5, 16)}` }), Th = /* @__PURE__ */ c("list-filter", { bold: u("M3.5 6h17M7 12h10M10.5 18h3") }), Eh = /* @__PURE__ */ c("list-tree", { bold: u("M19.75 5h-15v11.5a2 2 0 0 0 2 2h1.5M4.75 12h3.5M12.25 12h7.5M12.25 18.5h7.5") }), eg = /* @__PURE__ */ c("align-box-left", {
	body: `${f(7.75, 5, 12.75, 5, 1.5)}${f(7.75, 14, 7.5, 5, 1.5)}`,
	bold: u("M3.5 3.5v17")
}), tg = /* @__PURE__ */ c("align-box-center", {
	body: `${f(4, 5, 16, 5, 1.5)}${f(7.5, 14, 9, 5, 1.5)}`,
	bold: u("M12 3v2M12 10v4M12 19v2")
}), ng = /* @__PURE__ */ c("align-box-right", {
	body: `${f(3.5, 5, 12.75, 5, 1.5)}${f(8.75, 14, 7.5, 5, 1.5)}`,
	bold: u("M20.5 3.5v17")
}), rg = /* @__PURE__ */ c("align-box-top", {
	body: `${f(5, 7.75, 5, 12.75, 1.5)}${f(14, 7.75, 5, 7.5, 1.5)}`,
	bold: u("M3.5 3.5h17")
}), ig = /* @__PURE__ */ c("align-box-middle", {
	body: `${f(5, 4, 5, 16, 1.5)}${f(14, 7.5, 5, 9, 1.5)}`,
	bold: u("M3 12h2M10 12h4M19 12h2")
}), ag = /* @__PURE__ */ c("align-box-bottom", {
	body: `${f(5, 3.5, 5, 12.75, 1.5)}${f(14, 8.75, 5, 7.5, 1.5)}`,
	bold: u("M3.5 20.5h17")
}), og = /* @__PURE__ */ c("distribute-horizontal", {
	body: f(9, 6, 6, 12, 1.5),
	bold: u("M4 3.5v17M20 3.5v17")
}), sg = /* @__PURE__ */ c("distribute-vertical", {
	body: f(6, 9, 12, 6, 1.5),
	bold: u("M3.5 4h17M3.5 20h17")
}), cg = /* @__PURE__ */ c("artboard", {
	body: "<path fill=\"none\" d=\"M7 7h10v10H7z\"/>",
	bold: u("M7 2.5v1M17 2.5v1M7 20.5v1M17 20.5v1M2.5 7h1M2.5 17h1M20.5 7h1M20.5 17h1")
}), lg = /* @__PURE__ */ c("windows", {
	body: f(8, 9, 13, 11.5, 3),
	split: u("M8 14h13"),
	pieces: `${S(8, 9, 13, 3, [
		2.5,
		2.5,
		.5,
		.5
	])}${S(8, 16, 13, 4.5, [
		.5,
		.5,
		3,
		3
	])}`,
	bold: u("M4.25 15.45A3 3 0 0 1 3 13V6.5a3 3 0 0 1 3-3h8.5a3 3 0 0 1 2.6 1.5")
}), ug = /* @__PURE__ */ c("tabs", {
	body: v,
	split: u("M11 4.5V8a1.5 1.5 0 0 0 1.5 1.5H21"),
	pieces: `${u("M6 4.5h2.5a.5.5 0 0 1 .5.5v4.5a2 2 0 0 0 2 2h9.5a.5.5 0 0 1 .5.5v4.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3z")}${S(13, 4.5, 8, 3, [
		.5,
		2.5,
		.5,
		.5
	])}`
}), dg = /* @__PURE__ */ c("form", {
	body: b,
	cut: `${u("m7 8.75 1.5 1.5 2.75-2.75M14.25 8.75h2.5M14.25 15.5h2.5")}${g(9, 15.5, 1.75)}`
}), fg = /* @__PURE__ */ c("columns-two", {
	body: v,
	split: u("M12 4.5v15"),
	pieces: `${S(3, 4.5, 7, 15, [
		3,
		.5,
		.5,
		3
	])}${S(14, 4.5, 7, 15, [
		.5,
		3,
		3,
		.5
	])}`
}), pg = /* @__PURE__ */ c("rows-two", {
	body: v,
	split: u("M3 12h18"),
	pieces: `${S(3, 4.5, 18, 5.5, [
		3,
		3,
		.5,
		.5
	])}${S(3, 14, 18, 5.5, [
		.5,
		.5,
		3,
		3
	])}`
}), mg = /* @__PURE__ */ t({
	BookIcon: () => r_,
	BookMarkedIcon: () => l1,
	BookOpenIcon: () => u1,
	BooksIcon: () => d1,
	ClipboardCheckIcon: () => e1,
	ClipboardCloseIcon: () => E_,
	ClipboardIcon: () => t_,
	ClipboardListIcon: () => t1,
	ClipboardPasteIcon: () => n1,
	ClipboardPlusIcon: () => T_,
	FileAlertIcon: () => l_,
	FileAudioIcon: () => h_,
	FileChartIcon: () => m_,
	FileCheckIcon: () => o_,
	FileClockIcon: () => y_,
	FileCloseIcon: () => a_,
	FileCodeIcon: () => e_,
	FileDownloadIcon: () => s_,
	FileEditIcon: () => x_,
	FileHeartIcon: () => f_,
	FileIcon: () => Cg,
	FileImageIcon: () => v_,
	FileInfoIcon: () => Eg,
	FileLinkIcon: () => C_,
	FileLockIcon: () => S_,
	FileMinusIcon: () => i_,
	FilePlusIcon: () => Tg,
	FileQuestionIcon: () => u_,
	FileSearchIcon: () => b_,
	FileTableIcon: () => __,
	FileTerminalIcon: () => p_,
	FileTextIcon: () => wg,
	FileUploadIcon: () => c_,
	FileUserIcon: () => d_,
	FileVideoIcon: () => g_,
	FilesIcon: () => w_,
	NewspaperIcon: () => s1,
	NoteIcon: () => r1,
	NoteTextIcon: () => i1,
	NotebookIcon: () => a1,
	PaperclipIcon: () => n_,
	ReceiptIcon: () => o1,
	ScrollIcon: () => c1
}), P = u("M13.5 3H8a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8.5z"), F = u("M13.5 3v4a1.5 1.5 0 0 0 1.5 1.5h4"), I = `${u("M8 3h4v5a2 2 0 0 0 2 2h5v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z")}${u("m15.25 4.75 2 2h-2z")}`, L = (e) => ({
	body: P,
	split: F,
	pieces: I,
	cut: e
}), hg = "M17.5 8.25 12 2.75H6.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h1.97", R = (e, t = {}) => ({
	body: `${u(hg)}${e}`,
	split: u("M12 2.75v4a1.5 1.5 0 0 0 1.5 1.5h4"),
	pieces: `${u("M6.5 2.75h4v7.4a8.75 8.75 0 0 0-2.03 10.6H6.5a3 3 0 0 1-3-3v-12a3 3 0 0 1 3-3zM13.75 4.5l2 2h-2z")}${e}`,
	...t
}), gg = `${u("M8 4.75a3 3 0 0 0-3 3V18a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V7.75a3 3 0 0 0-3-3")}${f(8, 2.5, 8, 4.5, 1.5)}`, _g = `${u("M6 4.75V7.5A1.5 1.5 0 0 0 7.5 9h9A1.5 1.5 0 0 0 18 7.5V4.75a1 1 0 0 1 1 1V18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5.75a1 1 0 0 1 1-1z")}${f(9.5, 2.5, 5, 3, 1.5)}`, z = (e) => ({
	body: gg,
	pieces: _g,
	cut: e
}), vg = u("M6.5 3.5h11a3 3 0 0 1 3 3V14L14 20.5H6.5a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3z"), yg = u("M20.5 14H17a3 3 0 0 0-3 3v3.5"), bg = `${u("M6.5 3.5h11a3 3 0 0 1 3 3V12H17a5 5 0 0 0-5 5v3.5H6.5a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3z")}${u("M16 17a1 1 0 0 1 1-1h1.25L16 18.25z")}`, xg = `${u("M5 18.25V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v10H7.25A2.25 2.25 0 0 0 5 18.25z")}<path fill="none" d="M5 18.25A2.75 2.75 0 0 0 7.75 21h9.75a1.5 1.5 0 0 0 1.5-1.5V16"/>`, Sg = `<g transform="rotate(-10 18.6 12.25)">${f(16.6, 4.2, 4, 16.1, 1.5)}</g>`, Cg = /* @__PURE__ */ c("file", {
	body: P,
	split: F,
	pieces: I
}), wg = /* @__PURE__ */ c("file-text", {
	body: P,
	split: F,
	pieces: I,
	cut: u("M9 13h6M9 16.75h3.5")
}), Tg = /* @__PURE__ */ c("file-plus", {
	body: P,
	split: F,
	pieces: I,
	cut: C(12, 14.25)
}), Eg = /* @__PURE__ */ c("file-info", {
	body: P,
	split: F,
	pieces: I,
	cut: `${u("M12 15v2.5")}${g(12, 11.25)}`
}), e_ = /* @__PURE__ */ c("file-code", {
	body: P,
	split: F,
	pieces: I,
	cut: u("m10.25 12.25-2 2 2 2M13.75 12.25l2 2-2 2")
}), t_ = /* @__PURE__ */ c("clipboard", {
	body: gg,
	pieces: _g
}), n_ = /* @__PURE__ */ c("paperclip", { bold: `<g transform="rotate(45 12 12) translate(.75 0)">${u("M10 8v6.25a2 2 0 0 0 4 0V6.5a4 4 0 0 0-8 0V15a6 6 0 0 0 12 0V8")}</g>` }), r_ = /* @__PURE__ */ c("book", {
	body: xg,
	cut: u("M9.5 7.5h5")
}), i_ = /* @__PURE__ */ c("file-minus", L(w(12, 14.25))), a_ = /* @__PURE__ */ c("file-close", L(T(12, 14.5))), o_ = /* @__PURE__ */ c("file-check", L(E(12, 14.5))), s_ = /* @__PURE__ */ c("file-download", L(he(12, 14.5))), c_ = /* @__PURE__ */ c("file-upload", L(ge(12, 14.5))), l_ = /* @__PURE__ */ c("file-alert", L(_e(12, 14.25))), u_ = /* @__PURE__ */ c("file-question", L(`${u("M9.53 12.05a1.9 1.9 0 0 1 3.62.8c0 1.1-1.9 1.05-1.9 1.95")}${g(11.25, 18)}`)), d_ = /* @__PURE__ */ c("file-user", L(k(12, 14.5))), f_ = /* @__PURE__ */ c("file-heart", L(ve(12, 14.75))), p_ = /* @__PURE__ */ c("file-terminal", L(u("m8.5 12.25 2.25 2.25-2.25 2.25M13.25 16.75h2.25"))), m_ = /* @__PURE__ */ c("file-chart", L(u("M8.5 17v-1.75M12 17v-4.75M15.5 17v-3.25"))), h_ = /* @__PURE__ */ c("file-audio", L(`${u("M13.25 16.25V11.5l2.25 1.25")}${g(12.65, 16.5, 1.75)}`)), g_ = /* @__PURE__ */ c("file-video", L("<path fill=\"currentColor\" d=\"M10.5 12v5l4.25-2.5z\"/>")), __ = /* @__PURE__ */ c("file-table", L(u("M8.5 13H10M14 13h1.5M8.5 17H10M14 17h1.5"))), v_ = /* @__PURE__ */ c("file-image", {
	body: P,
	split: `${F}${u("m5 17.75 4.25-4.25 7.4 7.4")}`,
	pieces: `${u("M8 3h4v5a2 2 0 0 0 2 2h5v8a3 3 0 0 1-.61 1.81l-9.14-9.14L5 14.92V6a3 3 0 0 1 3-3zM15.25 4.75l2 2h-2z")}${u("M9.25 16.33 13.92 21H8a3 3 0 0 1-2.32-1.1z")}`,
	cut: g(15.5, 13.25)
}), y_ = /* @__PURE__ */ c("file-clock", R(xe, { cut: Se })), b_ = /* @__PURE__ */ c("file-search", R(Ee, { bold: et })), x_ = /* @__PURE__ */ c("file-edit", R(Ce)), S_ = /* @__PURE__ */ c("file-lock", R(tt, { bold: nt })), C_ = /* @__PURE__ */ c("file-link", R("", { bold: rt })), w_ = /* @__PURE__ */ c("files", {
	body: u("M9.5 7H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-5.5z"),
	split: u("M9.5 7v4a1.5 1.5 0 0 0 1.5 1.5h4"),
	pieces: u("M6 7h2v5a2 2 0 0 0 2 2h5v4a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3zM11.25 8.75l2 2h-2z"),
	bold: u("M8 3h6.1a3 3 0 0 1 2.12.88l2.9 2.9A3 3 0 0 1 20 8.9V16")
}), T_ = /* @__PURE__ */ c("clipboard-plus", z(C(12, 14.25))), E_ = /* @__PURE__ */ c("clipboard-close", z(T(12, 14.25))), e1 = /* @__PURE__ */ c("clipboard-check", z(E(12, 14.5))), t1 = /* @__PURE__ */ c("clipboard-list", z(`${g(8.75, 12)}${g(8.75, 16.25)}${u("M12.25 12h3M12.25 16.25h3")}`)), n1 = /* @__PURE__ */ c("clipboard-paste", z(he(12, 14.25))), r1 = /* @__PURE__ */ c("note", {
	body: vg,
	split: yg,
	pieces: bg
}), i1 = /* @__PURE__ */ c("note-text", {
	body: vg,
	split: yg,
	pieces: bg,
	cut: u("M8 8h8M8 12h3")
}), a1 = /* @__PURE__ */ c("notebook", {
	body: f(6, 3, 14, 18, 3),
	cut: u("M12 7.5h4"),
	bold: u("M4 7.5h4M4 12h4M4 16.5h4")
}), o1 = /* @__PURE__ */ c("receipt", {
	body: u("M5 6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v15l-2.35-2-2.3 2L12 19l-2.35 2-2.3-2L5 21z"),
	cut: u("M9 8h6M9 12h6")
}), s1 = /* @__PURE__ */ c("newspaper", {
	body: `${u("M7 6a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 21 6v10.5a3 3 0 0 1-3 3H5A2 2 0 0 0 7 17.5z")}<path fill="none" d="M7 9H4.5A1.5 1.5 0 0 0 3 10.5v7a2 2 0 0 0 2 2"/>`,
	cut: u("M11 8.5h6M11 12h6M11 15.5h3")
}), c1 = /* @__PURE__ */ c("scroll", {
	body: `${u("M5.75 3.5A2.25 2.25 0 0 1 8 5.75v12.5a2.25 2.25 0 0 0 4.5 0V16H18V6.5a3 3 0 0 0-3-3z")}<path fill="none" d="M5.75 3.5A2.25 2.25 0 0 0 3.5 5.75V7A1.5 1.5 0 0 0 5 8.5h3M10.25 20.5h8.25A2.5 2.5 0 0 0 21 18v-.5a1.5 1.5 0 0 0-1.5-1.5H18"/>`,
	cut: u("M12 8h2.25M12 11.75h2.25")
}), l1 = /* @__PURE__ */ c("book-marked", {
	body: xg,
	cut: "<path fill=\"currentColor\" d=\"M10.25 7v5L12 10.75 13.75 12V7z\"/>"
}), u1 = /* @__PURE__ */ c("book-open", {
	body: u("M12 7.25a13.5 13.5 0 0 0-7.75-3A1.25 1.25 0 0 0 3 5.5v10.75a1.25 1.25 0 0 0 1.25 1.25A13.5 13.5 0 0 1 12 20.25a13.5 13.5 0 0 1 7.75-2.75A1.25 1.25 0 0 0 21 16.25V5.5a1.25 1.25 0 0 0-1.25-1.25A13.5 13.5 0 0 0 12 7.25z"),
	split: u("M12 7.25v13"),
	pieces: u("M10 5.95a13.5 13.5 0 0 0-5.75-1.7A1.25 1.25 0 0 0 3 5.5v10.75a1.25 1.25 0 0 0 1.25 1.25A13.5 13.5 0 0 1 10 19zM14 5.95a13.5 13.5 0 0 1 5.75-1.7A1.25 1.25 0 0 1 21 5.5v10.75a1.25 1.25 0 0 1-1.25 1.25A13.5 13.5 0 0 0 14 19z")
}), d1 = /* @__PURE__ */ c("books", {
	body: `${f(3, 4, 9, 16.5, 1.5)}${Sg}`,
	split: u("M7.5 4v16.5"),
	pieces: `${S(3, 4, 2.5, 16.5, [
		1.25,
		.5,
		.5,
		1.25
	])}${S(9.5, 4, 2.5, 16.5, [
		.5,
		1.25,
		1.25,
		.5
	])}${Sg}`
}), f1 = /* @__PURE__ */ t({
	AlarmIcon: () => w1,
	CalendarCheckIcon: () => r0,
	CalendarClockIcon: () => o0,
	CalendarCloseIcon: () => i0,
	CalendarDaysIcon: () => a0,
	CalendarIcon: () => C1,
	CalendarMinusIcon: () => n0,
	CalendarPlusIcon: () => t0,
	ClockAlertIcon: () => c0,
	ClockIcon: () => S1,
	ClockPlusIcon: () => s0,
	HourglassIcon: () => e0,
	StopwatchIcon: () => T1,
	TimerIcon: () => E1
}), p1 = f(3.5, 5, 17, 16, 3), m1 = u("M3.5 10.5h17"), h1 = `${S(3.5, 5, 17, 3.5, [
	3,
	3,
	.5,
	.5
])}${S(3.5, 12.5, 17, 8.5, [
	.5,
	.5,
	3,
	3
])}`, g1 = u("M8 2.75v4M16 2.75v4"), _1 = "M11.44 20.75H6a3 3 0 0 1-3-3v-10a3 3 0 0 1 3-3h10.5a3 3 0 0 1 3 3v2.5", v1 = "M11.44 20.75H6a3 3 0 0 1-3-3v-5a.5.5 0 0 1 .5-.5h10.68a7.25 7.25 0 0 0-2.74 8.5z", y1 = (e, t = v1) => ({
	body: u(_1),
	split: u("M3 10.25h16.5"),
	pieces: `${S(3, 4.75, 16.5, 3.5, [
		3,
		3,
		.5,
		.5
	])}${u(t)}`,
	bold: `${u("M7.5 2.5v4M15 2.5v4")}${e}`
}), b1 = "M12.33 20.99A9 9 0 1 1 21 11.98", x1 = (e) => ({
	body: u(b1),
	pieces: u(`${b1}A6.75 6.75 0 0 0 12.33 20.99z`),
	cut: u("M12 7v5l-3 1.75"),
	bold: e
}), S1 = /* @__PURE__ */ c("clock", {
	body: _,
	cut: u("M12 7v5l3.25 2")
}), C1 = /* @__PURE__ */ c("calendar", {
	body: p1,
	split: m1,
	pieces: h1,
	bold: g1
}), w1 = /* @__PURE__ */ c("alarm", {
	body: d(12, 13.25, 7.25),
	cut: u("M12 9.25v4l2.5 1.5"),
	bold: u("M2.75 6.75 6 3.5M21.25 6.75 18 3.5M6.75 18.75 5 20.75M17.25 18.75l1.75 2")
}), T1 = /* @__PURE__ */ c("stopwatch", {
	body: d(12, 13.5, 7.75),
	cut: u("M12 9.25v4.25"),
	bold: u("M9.5 2.5h5M12 2.5v3.25M18.25 7l1.5-1.5")
}), E1 = /* @__PURE__ */ c("timer", { bold: u("M12 6.5V3a9 9 0 1 1-7.05 3.4M12 12 8.5 8.5") }), e0 = /* @__PURE__ */ c("hourglass", {
	body: u("M6.75 3v2.75C6.75 9 10.25 9.75 10.25 12s-3.5 3-3.5 6.25V21h10.5v-2.75c0-3.25-3.5-4-3.5-6.25s3.5-3 3.5-6.25V3z"),
	bold: u("M5 3h14M5 21h14")
}), t0 = /* @__PURE__ */ c("calendar-plus", y1(C(18.25, 18.25))), n0 = /* @__PURE__ */ c("calendar-minus", y1(w(18.25, 18.25))), r0 = /* @__PURE__ */ c("calendar-check", y1(E(18, 18.5), "M10.94 20.75H6a3 3 0 0 1-3-3v-5a.5.5 0 0 1 .5-.5h10.18a7.25 7.25 0 0 0-2.74 8.5z")), i0 = /* @__PURE__ */ c("calendar-close", y1(T(18.25, 18.25))), a0 = /* @__PURE__ */ c("calendar-days", {
	body: p1,
	split: m1,
	pieces: h1,
	cut: `${g(7.5, 15.75, 1.75)}${g(12, 15.75, 1.75)}${g(16.5, 15.75, 1.75)}`,
	bold: g1
}), o0 = /* @__PURE__ */ c("calendar-clock", {
	body: `${u("M10.06 20.75H6a3 3 0 0 1-3-3v-10a3 3 0 0 1 3-3h10.5a3 3 0 0 1 3 3v1")}${d(17.25, 17.25, 4.5)}`,
	split: u("M3 10.25h10.38"),
	pieces: `${S(3, 4.75, 16.5, 3.5, [
		3,
		3,
		.5,
		.5
	])}${u("M10.06 20.75H6a3 3 0 0 1-3-3v-5a.5.5 0 0 1 .5-.5h7.51a8 8 0 0 0-.95 8.5z")}${d(17.25, 17.25, 4.5)}`,
	cut: u("M17.25 16v1.25l.9.6"),
	bold: u("M7.5 2.5v4M15 2.5v4")
}), s0 = /* @__PURE__ */ c("clock-plus", x1(C(18.5, 18.25))), c0 = /* @__PURE__ */ c("clock-alert", x1(`${u("M18.5 15v2.25")}${g(18.5, 21.25)}`)), l0 = /* @__PURE__ */ t({
	ArchiveIcon: () => ev,
	ArchiveRestoreIcon: () => nv,
	BoxIcon: () => iy,
	BoxOpenIcon: () => ay,
	CloudAlertIcon: () => ty,
	CloudCheckIcon: () => ey,
	CloudDownloadIcon: () => Ev,
	CloudOffIcon: () => ry,
	CloudSyncIcon: () => ny,
	CloudUploadIcon: () => Tv,
	DatabaseCheckIcon: () => Sv,
	DatabaseIcon: () => tv,
	DatabaseOffIcon: () => wv,
	DatabasePlusIcon: () => xv,
	DatabaseSyncIcon: () => Cv,
	FileCabinetIcon: () => uy,
	FolderCheckIcon: () => iv,
	FolderClockIcon: () => hv,
	FolderCloseIcon: () => av,
	FolderCodeIcon: () => dv,
	FolderDownloadIcon: () => ov,
	FolderEditIcon: () => pv,
	FolderHeartIcon: () => lv,
	FolderIcon: () => x0,
	FolderImageIcon: () => yv,
	FolderLinkIcon: () => gv,
	FolderLockIcon: () => mv,
	FolderMinusIcon: () => rv,
	FolderMoveIcon: () => w0,
	FolderOpenIcon: () => S0,
	FolderPlusIcon: () => C0,
	FolderSearchIcon: () => fv,
	FolderSettingsIcon: () => vv,
	FolderStarIcon: () => cv,
	FolderSyncIcon: () => _v,
	FolderTreeIcon: () => bv,
	FolderUploadIcon: () => sv,
	FolderUserIcon: () => uv,
	FoldersIcon: () => T0,
	HardDriveIcon: () => dy,
	InboxIcon: () => E0,
	PackageCheckIcon: () => cy,
	PackageIcon: () => oy,
	PackagePlusIcon: () => sy,
	PackageSearchIcon: () => ly,
	SdCardIcon: () => py,
	UsbDriveIcon: () => fy
}), B = u("M3 7.5a3 3 0 0 1 3-3h2.9a2 2 0 0 1 1.5.7l1 1.15a2 2 0 0 0 1.5.65H18a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"), u0 = "M7.63 18.25H6a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h2.9a2 2 0 0 1 1.5.7l1 1.15a2 2 0 0 0 1.5.65H18a3 3 0 0 1 3 3v.65", V = (e, t = {}) => ({
	body: `${u(u0)}${e}`,
	pieces: `${u(`${u0}A8.75 8.75 0 0 0 7.63 18.25z`)}${e}`,
	...t
}), d0 = u("M3.5 8.75 5.6 4.9A2.75 2.75 0 0 1 8 3.5h8a2.75 2.75 0 0 1 2.4 1.4l2.1 3.85v8.75a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3z"), f0 = f(3, 4, 18, 5, 1.5), p0 = u("M4.5 9v8.5a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3V9"), m0 = `${S(3, 4, 18, 3, [
	1.5,
	1.5,
	.5,
	.5
])}${S(4.5, 11, 15, 9.5, [
	.5,
	.5,
	3,
	3
])}`, h0 = (e) => ({
	body: `${p(11, 5.5, 8, 2.5)}${u("M3 5.5v13C3 19.88 6.58 21 11 21M19 10.86V5.5")}`,
	split: u("M3 12c0 1.38 3.58 2.5 8 2.5"),
	pieces: `${p(11, 5, 8, 2)}${u("M11.71 13.99 11 14c-4.42 0-8-.9-8-2V9c0 1.1 3.58 2 8 2s8-.9 8-2v1.86a7.25 7.25 0 0 0-7.29 3.13z")}${u("M11 21c-4.42 0-8-.9-8-2v-3c0 1.06 3.31 1.93 7.5 2a7.25 7.25 0 0 0 .65 3z")}`,
	bold: e
}), g0 = "M18.16 9.28A5.9 5.9 0 0 0 6.5 9.2a4.45 4.45 0 0 0 .75 8.8h3.16", _0 = (e) => ({
	body: u(g0),
	pieces: u(`${g0}a7.25 7.25 0 0 1 7.75-8.72z`),
	bold: e
}), v0 = (e, t = {}) => ({
	body: `${u("M11.07 19.5H5.5a3 3 0 0 1-3-3V7.75L4.6 3.9A2.75 2.75 0 0 1 7 2.5h8a2.75 2.75 0 0 1 2.4 1.4l2.1 3.85v3.61")}${e}`,
	split: `<g transform="translate(-1 -1)">${y0}</g>`,
	pieces: `${u("M7 2.5h2v3.25H3.6l1-1.85A2.75 2.75 0 0 1 7 2.5zM15 2.5h-2v3.25h5.4l-1-1.85A2.75 2.75 0 0 0 15 2.5z")}${u("M11.07 19.5H5.5a3 3 0 0 1-3-3v-6.25a.5.5 0 0 1 .5-.5h16a.5.5 0 0 1 .5.5v1.11a7.25 7.25 0 0 0-8.43 8.14z")}${e}`,
	...t
}), y0 = u("M3.5 8.75H9M15 8.75h5.5M9 3.5v8.25l3-1.5 3 1.5V3.5"), b0 = u("M8 3.5v3.25H4.6l1-1.85A2.75 2.75 0 0 1 8 3.5zM16 3.5v3.25h3.4l-1-1.85A2.75 2.75 0 0 0 16 3.5zM11 3.5h2v6.2l-1-.5-1 .5z"), x0 = /* @__PURE__ */ c("folder", { body: B }), S0 = /* @__PURE__ */ c("folder-open", { body: `${u("M3.9 18.6l2.2-6.1A2 2 0 0 1 8 11.25h11.5a1.75 1.75 0 0 1 1.6 2.4l-1.95 4.7a2 2 0 0 1-1.85 1.15H6a3 3 0 0 1-2.1-.9z")}<path fill="none" d="M3.9 18.6a3 3 0 0 1-.9-2.1v-9a3 3 0 0 1 3-3h2.9a2 2 0 0 1 1.5.7l1 1.15a2 2 0 0 0 1.5.65H16a3 3 0 0 1 3 3v1"/>` }), C0 = /* @__PURE__ */ c("folder-plus", {
	body: B,
	cut: C(12, 13.25)
}), w0 = /* @__PURE__ */ c("folder-move", {
	body: B,
	cut: u("M8.75 13.25h6.5M12.5 10.5l2.75 2.75L12.5 16")
}), T0 = /* @__PURE__ */ c("folders", {
	body: u("M3 11a2.5 2.5 0 0 1 2.5-2.5h2.1a2 2 0 0 1 1.5.7l.6.7a2 2 0 0 0 1.5.6h3.3A2.5 2.5 0 0 1 17 13v5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 18z"),
	bold: u("M7.4 4.5a2.5 2.5 0 0 1 2.1-1h2.1a2 2 0 0 1 1.5.7l.6.7a2 2 0 0 0 1.5.6h3.3A2.5 2.5 0 0 1 21 8v6.5")
}), E0 = /* @__PURE__ */ c("inbox", {
	body: v,
	split: u("M3 13h4.5L9 15.75h6L16.5 13H21"),
	pieces: `${u("M3 7.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3V11h-5.69l-1.5 2.75h-3.62L8.69 11H3z")}${u("M3 15h3.31l1.5 2.75h8.38L17.69 15H21v1.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z")}`
}), ev = /* @__PURE__ */ c("archive", {
	body: `${f0}${p0}`,
	pieces: m0,
	cut: u("M10 14h4")
}), tv = /* @__PURE__ */ c("database", {
	body: `${p(12, 5.5, 8, 2.5)}${u("M4 5.5v13C4 19.88 7.58 21 12 21s8-1.12 8-2.5v-13")}`,
	split: u("M4 12c0 1.38 3.58 2.5 8 2.5s8-1.12 8-2.5"),
	pieces: `${p(12, 5, 8, 2)}${u("M4 9c0 1.1 3.58 2 8 2s8-.9 8-2v3c0 1.1-3.58 2-8 2s-8-.9-8-2z")}${u("M4 16c0 1.1 3.58 2 8 2s8-.9 8-2v3c0 1.1-3.58 2-8 2s-8-.9-8-2z")}`
}), nv = /* @__PURE__ */ c("archive-restore", {
	body: `${f0}${p0}`,
	pieces: m0,
	cut: u("M12 17.25v-4.5M9.5 15.25l2.5-2.5 2.5 2.5")
}), rv = /* @__PURE__ */ c("folder-minus", {
	body: B,
	cut: w(12, 13.25)
}), iv = /* @__PURE__ */ c("folder-check", {
	body: B,
	cut: E(12, 13.5)
}), av = /* @__PURE__ */ c("folder-close", {
	body: B,
	cut: T(12, 13.25)
}), ov = /* @__PURE__ */ c("folder-download", {
	body: B,
	cut: he(12, 13.25)
}), sv = /* @__PURE__ */ c("folder-upload", {
	body: B,
	cut: ge(12, 13.25)
}), cv = /* @__PURE__ */ c("folder-star", {
	body: B,
	cut: ye(12, 13.5)
}), lv = /* @__PURE__ */ c("folder-heart", {
	body: B,
	cut: ve(12, 13.25)
}), uv = /* @__PURE__ */ c("folder-user", {
	body: B,
	cut: k(12, 13.25)
}), dv = /* @__PURE__ */ c("folder-code", {
	body: B,
	cut: u("m10 11-2.25 2.25L10 15.5M14 11l2.25 2.25L14 15.5")
}), fv = /* @__PURE__ */ c("folder-search", V(Ee, { bold: et })), pv = /* @__PURE__ */ c("folder-edit", V(Ce)), mv = /* @__PURE__ */ c("folder-lock", V(tt, { bold: nt })), hv = /* @__PURE__ */ c("folder-clock", V(xe, { cut: Se })), gv = /* @__PURE__ */ c("folder-link", V("", { bold: rt })), _v = /* @__PURE__ */ c("folder-sync", V("", { bold: be(16, 17.25) })), vv = /* @__PURE__ */ c("folder-settings", V(we, { bold: Te })), yv = /* @__PURE__ */ c("folder-image", {
	body: B,
	split: u("m21 16.75-5-5-7.75 7.75"),
	pieces: `${u("M3 7.5a3 3 0 0 1 3-3h2.9a2 2 0 0 1 1.5.7l1 1.15a2 2 0 0 0 1.5.65H18a3 3 0 0 1 3 3v3.92l-5-5L5.47 19.45A3 3 0 0 1 3 16.5z")}${u("M11.08 19.5 16 14.58l4.08 4.08A3 3 0 0 1 18 19.5z")}`,
	cut: g(8, 11.5, 1.75)
}), bv = /* @__PURE__ */ c("folder-tree", {
	body: `${u("M11 5.25a1.75 1.75 0 0 1 1.75-1.75h1.4a1.5 1.5 0 0 1 1.1.5l.45.5a1.5 1.5 0 0 0 1.1.5h1.95a1.75 1.75 0 0 1 1.75 1.75V8.5a1.75 1.75 0 0 1-1.75 1.75h-6A1.75 1.75 0 0 1 11 8.5z")}${u("M11 15.5a1.75 1.75 0 0 1 1.75-1.75h1.4a1.5 1.5 0 0 1 1.1.5l.45.5a1.5 1.5 0 0 0 1.1.5h1.95a1.75 1.75 0 0 1 1.75 1.75v2a1.75 1.75 0 0 1-1.75 1.75h-6A1.75 1.75 0 0 1 11 18.75z")}`,
	bold: u("M4 3.5v10.75a3 3 0 0 0 3 3h4M4 7h7")
}), xv = /* @__PURE__ */ c("database-plus", h0(C(17.75, 18))), Sv = /* @__PURE__ */ c("database-check", h0(E(17.75, 18))), Cv = /* @__PURE__ */ c("database-sync", h0(be(17.75, 18))), wv = /* @__PURE__ */ c("database-off", h0(T(17.75, 18))), Tv = /* @__PURE__ */ c("cloud-upload", {
	body: y,
	cut: ge(12, 12.75)
}), Ev = /* @__PURE__ */ c("cloud-download", {
	body: y,
	cut: he(12, 12.75)
}), ey = /* @__PURE__ */ c("cloud-check", {
	body: y,
	cut: u("m9.25 12.75 2 2 3.5-3.5")
}), ty = /* @__PURE__ */ c("cloud-alert", {
	body: y,
	cut: _e(12, 12)
}), ny = /* @__PURE__ */ c("cloud-sync", _0(be(17.5, 16.5))), ry = /* @__PURE__ */ c("cloud-off", _0(T(17.5, 16.5))), iy = /* @__PURE__ */ c("box", {
	body: d0,
	split: u("M3.5 8.75h17M12 3.5v5.25"),
	pieces: `${u("M8 3.5h2v3.25H4.6l1-1.85A2.75 2.75 0 0 1 8 3.5zM16 3.5h-2v3.25h5.4l-1-1.85A2.75 2.75 0 0 0 16 3.5z")}${S(3.5, 10.75, 17, 9.75, [
		.5,
		.5,
		3,
		3
	])}`
}), ay = /* @__PURE__ */ c("box-open", {
	body: `${u("M5 9.5v7.25a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V9.5")}${u("M12 9.5H5L2.5 4.25h7zM12 9.5h7l2.5-5.25h-7z")}`,
	pieces: `${u("M4 7.5 2.5 4.25h6.45L10.5 7.5zM20 7.5l1.5-3.25h-6.45L13.5 7.5z")}${S(5, 11.5, 14, 8.25, [
		.5,
		.5,
		3,
		3
	])}`
}), oy = /* @__PURE__ */ c("package", {
	body: d0,
	split: y0,
	pieces: `${b0}${u("M4 10.75h4v2.1a1 1 0 0 0 1.45.9L12 12.5l2.55 1.25a1 1 0 0 0 1.45-.9v-2.1h4a.5.5 0 0 1 .5.5v6.25a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-6.25a.5.5 0 0 1 .5-.5z")}`
}), sy = /* @__PURE__ */ c("package-plus", v0("", { bold: C(18.25, 18.5) })), cy = /* @__PURE__ */ c("package-check", v0("", { bold: E(18.25, 18.5) })), ly = /* @__PURE__ */ c("package-search", v0(d(17.75, 18, 3.25), { bold: u("m20.05 20.3 1.7 1.7") })), uy = /* @__PURE__ */ c("file-cabinet", {
	body: f(5, 3, 14, 18, 3),
	split: u("M5 12h14"),
	pieces: `${S(5, 3, 14, 7, [
		3,
		3,
		.5,
		.5
	])}${S(5, 14, 14, 7, [
		.5,
		.5,
		3,
		3
	])}`,
	cut: u("M10.5 7.25h3M10.5 16.75h3")
}), dy = /* @__PURE__ */ c("hard-drive", {
	body: u("M3 11.5 5.6 6A2.75 2.75 0 0 1 8.1 4.5h7.8A2.75 2.75 0 0 1 18.4 6L21 11.5v5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"),
	split: u("M3 11.5h18"),
	pieces: `${u("M3.95 9.5 5.6 6A2.75 2.75 0 0 1 8.1 4.5h7.8A2.75 2.75 0 0 1 18.4 6l1.65 3.5z")}${S(3, 13.5, 18, 6, [
		.5,
		.5,
		3,
		3
	])}`,
	cut: `${g(13.5, 16)}${g(17, 16)}`
}), fy = /* @__PURE__ */ c("usb-drive", {
	body: `<g transform="rotate(45 12 12)">${f(7.5, 8.5, 9, 13, 3)}</g>`,
	cut: `<g transform="rotate(45 12 12)">${g(12, 17.25, 1.75)}</g>`,
	bold: `<g transform="rotate(45 12 12)">${u("M8.75 8.5V3.75A1.25 1.25 0 0 1 10 2.5h4a1.25 1.25 0 0 1 1.25 1.25V8.5")}</g>`
}), py = /* @__PURE__ */ c("sd-card", {
	body: u("M11.25 3H16a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9.25a2 2 0 0 1 .6-1.4l4.25-4.25a2 2 0 0 1 1.4-.6z"),
	cut: u("M11.25 7.25v3M15 7.25v3")
}), my = /* @__PURE__ */ t({
	BrainIcon: () => Ey,
	ChatSparkleIcon: () => e2,
	FileSparkleIcon: () => i2,
	ImageSparkleIcon: () => t2,
	PencilSparkleIcon: () => n2,
	RobotOffIcon: () => a2,
	SearchSparkleIcon: () => r2,
	SparklesIcon: () => Ty
}), hy = (e, t, n) => `<path fill="currentColor" d="M${e} ${t - 9.25 * n}c${[
	.9,
	5.7,
	3.55,
	8.35,
	9.25,
	9.25,
	-5.7,
	.9,
	-8.35,
	3.55,
	-9.25,
	9.25,
	-.9,
	-5.7,
	-3.55,
	-8.35,
	-9.25,
	-9.25,
	5.7,
	-.9,
	8.35,
	-3.55,
	9.25,
	-9.25
].map((e) => Math.round(e * n * 100) / 100).join(" ")}z"/>`, gy = hy(6, 6, .36), _y = "M12.71 4c4.9.1 8.79 3.56 8.79 7.75 0 4.25-4 7.75-9 7.75-1.2 0-2.4-.2-3.5-.6L4.5 21l1.1-4.1a7.2 7.2 0 0 1-2.06-4.35", vy = "M12.94 5.06a7 7 0 1 1-7.88 7.88", yy = "M11.6 19H5.75a3 3 0 0 1-3-3v-5.75a3 3 0 0 1 3-3h7.5a3 3 0 0 1 3 3v1.63", by = "M12 5.5a2.9 2.9 0 0 0-5.5.5 3.5 3.5 0 0 0-2.4 5.4 3.75 3.75 0 0 0 1.25 5.85A3.4 3.4 0 0 0 12 18.5z", xy = "M10 4.1A2.9 2.9 0 0 0 6.5 6a3.5 3.5 0 0 0-2.4 5.4 3.75 3.75 0 0 0 1.25 5.85A3.4 3.4 0 0 0 10 20z", Sy = u("M4.1 11.4c2 0 3.4.6 4 2.1"), Cy = (e) => `<g transform="matrix(-1 0 0 1 24 0)">${e}</g>`, wy = (e) => `<g transform="translate(1 1)">${e}</g>`, Ty = /* @__PURE__ */ c("sparkles", {
	body: u("M10 5.25c.75 4.9 3.1 7.25 8 8-4.9.75-7.25 3.1-8 8-.75-4.9-3.1-7.25-8-8 4.9-.75 7.25-3.1 8-8z"),
	bold: `${hy(18.75, 5.25, .3)}${g(19.5, 19)}`
}), Ey = /* @__PURE__ */ c("brain", {
	body: `${u(by)}${Cy(u(by))}`,
	split: `${u("M12 5.5v13")}${Sy}${Cy(Sy)}`,
	pieces: `${u(xy)}${Cy(u(xy))}`
}), e2 = /* @__PURE__ */ c("chat-sparkle", {
	body: u(_y),
	pieces: u(`${_y}A7 7 0 0 0 12.71 4z`),
	bold: gy
}), t2 = /* @__PURE__ */ c("image-sparkle", {
	body: u("M4.5 12.84V18a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3H13"),
	split: u("M4.5 16.75l4.25-4.25 8.5 8.5"),
	pieces: `${u("m10.47 11.39 9.14 9.14A3 3 0 0 0 21.5 18V9a3 3 0 0 0-3-3H13a7 7 0 0 1-2.53 5.39z")}${u("m14.42 21-5.67-5.67-3.96 3.96A3 3 0 0 0 7.5 21z")}`,
	cut: g(16.5, 11, 1.75),
	bold: gy
}), n2 = /* @__PURE__ */ c("pencil-sparkle", {
	body: wy(ae),
	split: wy(oe),
	pieces: wy(se),
	bold: gy
}), r2 = /* @__PURE__ */ c("search-sparkle", {
	body: u(vy),
	pieces: u(`${vy}A7 7 0 0 0 12.94 5.06z`),
	bold: `${u("m21.75 21.75-4.8-4.8")}${gy}`
}), i2 = /* @__PURE__ */ c("file-sparkle", {
	body: u("M17.5 8.25 12 2.75H6.5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h1.97"),
	split: u("M12 2.75v4a1.5 1.5 0 0 0 1.5 1.5h4"),
	pieces: u("M6.5 2.75h4v7.4a8.75 8.75 0 0 0-2.03 10.6H6.5a3 3 0 0 1-3-3v-12a3 3 0 0 1 3-3zM13.75 4.5l2 2h-2z"),
	bold: hy(16.5, 16.75, .5)
}), a2 = /* @__PURE__ */ c("robot-off", {
	body: u(yy),
	pieces: u(`${yy}A7.4 7.4 0 0 0 11.6 19z`),
	cut: `${g(7, 11.75)}${g(12, 11.75)}`,
	bold: `${u("M9.5 7.25V4.5")}${g(9.5, 3.5, 1.75)}${T(19, 18.75)}`
}), o2 = /* @__PURE__ */ t({
	BeeIcon: () => E2,
	BirdIcon: () => y2,
	BoneIcon: () => h2,
	ButterflyIcon: () => w2,
	CatIcon: () => _2,
	DogIcon: () => g2,
	EggIcon: () => e4,
	FishIcon: () => b2,
	LadybugIcon: () => C2,
	PawIcon: () => m2,
	RabbitIcon: () => v2,
	SnailIcon: () => S2,
	SpiderIcon: () => T2,
	TurtleIcon: () => x2
}), H = (e) => `<g transform="matrix(-1 0 0 1 24 0)">${e}</g>`, s2 = (e, t) => `<ellipse fill="currentColor" cx="${e}" cy="${t}" rx="1" ry="1.5"/>`, c2 = u("M12 10.75C13.25 7 16 4.5 18.75 4.5C20.25 4.5 21 5.5 21 7.25C21 10.25 19.5 12.25 17 12.75C18.75 13.25 19.75 14.5 19.75 16.25C19.75 18.25 18.25 19.5 16.5 19.5C14.25 19.5 12.75 17.75 12 15.25z"), l2 = u("M15.4 11C15.8 7.6 17.45 5 19.35 5C20.7 5 21.25 5.9 21.25 7.4C21.25 10 20.15 12 18.35 12.75C19.75 13.25 20.5 14.35 20.5 16C20.5 17.8 19.4 19 18.15 19C16.65 19 15.65 17.4 15.4 15z"), u2 = u("M16.75 11.5c1.5-1.75 3.25-2.25 4.25-1.25 1.25 1.35.25 4-1.5 4.75-1 .4-2 .3-2.75-.25z"), d2 = u("M18.9 11.4c1-.9 1.9-1 2.3-.6.7.8 0 2.7-1.3 3.4-.5.25-.9.2-1.3 0z"), f2 = u("M3 7.25c0-1.6.7-2.6 2-2.9L4.6 13a.8.8 0 0 1-1.6 0z"), p2 = u("M10 9.5 6.75 7.75V3.75M8.75 12.25 3.25 10.5M8.75 14.5 3.5 17M9.75 17l-2.5 1.75v2.5"), m2 = /* @__PURE__ */ c("paw", {
	body: u("M12 11.75c2.6 0 5.25 2.75 5.25 5.6A2.65 2.65 0 0 1 14.6 20c-1 0-1.6-.5-2.6-.5s-1.6.5-2.6.5a2.65 2.65 0 0 1-2.65-2.65c0-2.85 2.65-5.6 5.25-5.6z"),
	bold: `${s2(4, 11)}${s2(9, 5.5)}${s2(15, 5.5)}${s2(20, 11)}`
}), h2 = /* @__PURE__ */ c("bone", { body: O(u("M7.35 9.75h9.3a2.75 2.75 0 1 1 3.4 2.25 2.75 2.75 0 1 1-3.4 2.25h-9.3A2.75 2.75 0 1 1 3.95 12a2.75 2.75 0 1 1 3.4-2.25z")) }), g2 = /* @__PURE__ */ c("dog", {
	body: u("M8 4.5h8c1 0 1.5-.25 2.25-.25A2.75 2.75 0 0 1 21 7v6a1.75 1.75 0 0 1-3.5 0v2a5.5 5.5 0 0 1-11 0v-2A1.75 1.75 0 0 1 3 13V7a2.75 2.75 0 0 1 2.75-2.75C6.5 4.25 7 4.5 8 4.5z"),
	split: u("M6.5 13V9M17.5 13V9"),
	pieces: `${f2}${H(f2)}${u("M8 8.25a4 3.75 0 0 1 8 0l.4 6.25a4.4 5.25 0 0 1-8.8 0z")}`,
	cut: `${g(9.9, 9.75)}${g(14.1, 9.75)}${g(12, 15, 1.75)}`
}), _2 = /* @__PURE__ */ c("cat", {
	body: u("M4.5 3.5 9.1 7.2a10 10 0 0 1 5.8 0l4.6-3.7V13a7.5 7.5 0 0 1-15 0z"),
	cut: `${g(9, 12, 1.75)}${g(15, 12, 1.75)}${g(12, 16.25)}`
}), v2 = /* @__PURE__ */ c("rabbit", {
	body: u("M6.75 9.9V4.4a1.75 1.75 0 0 1 3.5 0v4.1h3.5V4.4a1.75 1.75 0 0 1 3.5 0v5.5c1.5 1.2 2.25 2.9 2.25 4.6 0 3.6-3.3 6.25-7.5 6.25s-7.5-2.65-7.5-6.25c0-1.7.75-3.4 2.25-4.6z"),
	cut: `${g(9.1, 13, 1.75)}${g(14.9, 13, 1.75)}${g(12, 16.9)}`
}), y2 = /* @__PURE__ */ c("bird", {
	body: u("M11.5 7.75a4 4 0 0 1 7.85-1.1L21.75 8l-2.25 1.4v1.35a7.5 7.5 0 0 1-7.5 7.5H2.5l9-8.75z"),
	cut: `${g(15.5, 7.75)}${u("M11.25 14.5h1a3 3 0 0 0 3-2.5")}`,
	bold: u("M10.5 18.25v2.25M14 18v2.5")
}), b2 = /* @__PURE__ */ c("fish", {
	body: u("M21.25 12c-2 3.6-5.25 5.75-8.75 5.75-3 0-5.4-1.4-7.25-3.75l-2.5 2.75v-9.5L5.25 10C7.1 7.65 9.5 6.25 12.5 6.25c3.5 0 6.75 2.15 8.75 5.75z"),
	cut: g(15.75, 11.6, 1.75)
}), x2 = /* @__PURE__ */ c("turtle", {
	body: u("M2.5 13.75a6.75 6.75 0 0 1 13.5 0z"),
	cut: u("M8.4 10.5h1.7"),
	bold: `${u("M5.5 13.75V17.5M13 13.75V17.5M16 13.75h1.75a2.5 2.5 0 0 0 2.5-2.5V8.5")}${g(20.25, 7.75, 1.75)}`
}), S2 = /* @__PURE__ */ c("snail", {
	body: d(8.75, 10, 5.75),
	cut: u("M11.25 10a2.5 2.5 0 1 0-2.5 2.5"),
	bold: u("M3 19.75h12.75a4 4 0 0 0 4-4V10.5M19.75 10.5l2-3M19.75 10.5l-2-3")
}), C2 = /* @__PURE__ */ c("ladybug", {
	body: `${d(12, 13.5, 7.5)}${u("M8.75 6.75V6a3.25 3.25 0 0 1 6.5 0v.75")}`,
	split: u("M12 6v15"),
	cut: `${u("M12 10.5v6")}${g(8.5, 11.55)}${g(8.5, 15.45)}${g(15.5, 11.55)}${g(15.5, 15.45)}`,
	bold: u("M9.6 3.75 8.2 2.5M14.4 3.75l1.4-1.25")
}), w2 = /* @__PURE__ */ c("butterfly", {
	body: `${c2}${H(c2)}`,
	pieces: `${l2}${H(l2)}`,
	bold: u("M12 8v9.5M12 8l-2.05-3.25M12 8l2.05-3.25")
}), T2 = /* @__PURE__ */ c("spider", { bold: `<circle fill="currentColor" cx="12" cy="14" r="3.25"/><circle fill="currentColor" cx="12" cy="8.25" r="1.5"/>${p2}${H(p2)}` }), E2 = /* @__PURE__ */ c("bee", {
	body: `${u("M12 7a4.75 4.75 0 0 1 4.75 4.75v3.5c0 2.6-2.1 4.5-4.75 5.75-2.65-1.25-4.75-3.15-4.75-5.75v-3.5A4.75 4.75 0 0 1 12 7z")}${u2}${H(u2)}`,
	split: u("M7.25 12h9.5M7.4 16.25h9.2"),
	pieces: `${u("M7.75 10a4.6 4.6 0 0 1 8.5 0z")}${f(8.5, 13.1, 7, 1.1, .5)}${u("M8 17.3h8c-.9 1.6-2.3 2.8-4 3.7-1.7-.9-3.1-2.1-4-3.7z")}${d2}${H(d2)}`,
	bold: u("M10 7.25 8.25 3.5M14 7.25l1.75-3.75")
}), e4 = /* @__PURE__ */ c("egg", {
	body: u("M12 2.75c3.75 0 7 5.25 7 10.5a7 7 0 0 1-14 0c0-5.25 3.25-10.5 7-10.5z"),
	cut: u("M8.75 12c.2-1.75.75-3.25 1.75-4.75")
}), t4 = /* @__PURE__ */ t({
	AnthropicIcon: () => r4,
	ClaudeIcon: () => i4,
	CursorLogoIcon: () => b4,
	ElevenLabsIcon: () => p4,
	GeminiIcon: () => a4,
	GithubCopilotIcon: () => f4,
	GoogleDeepmindIcon: () => o4,
	HuggingFaceIcon: () => u4,
	LangchainIcon: () => g4,
	MetaIcon: () => s4,
	MistralIcon: () => c4,
	ModelContextProtocolIcon: () => v4,
	OllamaIcon: () => d4,
	OpenRouterIcon: () => _4,
	OpenaiIcon: () => n4,
	PerplexityIcon: () => l4,
	ReplicateIcon: () => h4,
	SunoIcon: () => m4,
	V0Icon: () => x4,
	WindsurfIcon: () => y4
}), n4 = /* @__PURE__ */ l("openai", h(1.25, "M9.46 13.46v-6a.75 .75 0 0 1 .37-.65l3.46-2.15a4.58 4.58 0 0 1 6.68 5.31M9.47 10.53l5.19-3a.75 .75 0 0 1 .75 0l3.6 1.92a4.58 4.58 0 0 1-1.26 8.43M12.01 9.07l5.2 3a.75 .75 0 0 1 .37 .65l.13 4.07a4.58 4.58 0 0 1-7.93 3.13M14.54 10.54v6a.75 .75 0 0 1-.37 .65l-3.46 2.15a4.58 4.58 0 0 1-6.68-5.31M14.53 13.47l-5.19 3a.75 .75 0 0 1-.75 0l-3.6-1.92a4.58 4.58 0 0 1 1.26-8.43M11.99 14.93l-5.2-3a.75 .75 0 0 1-.37-.65l-.13-4.07a4.58 4.58 0 0 1 7.93-3.13", "flat")), r4 = /* @__PURE__ */ l("anthropic", m("M7.54 4.96h3.25l5.59 14.08h-3.09l-1.16-2.96H6.29l-1.16 2.96H2zM9.19 8.5l1.94 5h-3.9zM13.38 4.96h3.08L22 19.04h-3.08z")), i4 = /* @__PURE__ */ l("claude", m("M11.77 12.4l-4.9-8.79a.29 .29 0 0 1-.04-.16l.06-.88a.29 .29 0 0 1 .16-.24l.57-.3a.29 .29 0 0 1 .28 .01l.76 .46a.29 .29 0 0 1 .11 .12l4.4 9.05z") + m("M11.69 11.92l1.12-8.79a.29 .29 0 0 1 .07-.15l.47-.57a.29 .29 0 0 1 .27-.1l.51 .07a.29 .29 0 0 1 .23 .18l.29 .68a.29 .29 0 0 1 .02 .16l-1.42 8.75z") + m("M11.87 11.53l5.66-6.93a.29 .29 0 0 1 .13-.09l.71-.23a.29 .29 0 0 1 .28 .05l.39 .34a.29 .29 0 0 1 .1 .26l-.11 .74a.29 .29 0 0 1-.07 .15l-5.89 6.73z") + m("M12.33 11.26l8.65-1.5a.29 .29 0 0 1 .16 .02l.52 .2a.29 .29 0 0 1 .18 .22l.06 .36a.29 .29 0 0 1-.09 .27l-.42 .36a.29 .29 0 0 1-.14 .07l-8.65 1.55z") + m("M12.64 11.27l8.6 1.85a.29 .29 0 0 1 .14 .08l.5 .48a.29 .29 0 0 1 .08 .28l-.1 .46a.29 .29 0 0 1-.19 .22l-.66 .22a.29 .29 0 0 1-.16 0l-8.56-2.06z") + m("M13 11.46l6.7 6.31a.29 .29 0 0 1 .08 .13l.12 .4a.29 .29 0 0 1-.06 .28l-.16 .17a.29 .29 0 0 1-.27 .09l-.41-.08a.29 .29 0 0 1-.14-.06l-6.92-6.08z") + m("M13.16 11.66l4.16 7.62a.29 .29 0 0 1 .04 .16l-.03 .55a.29 .29 0 0 1-.15 .24l-.31 .18a.29 .29 0 0 1-.29-.01l-.48-.27a.29 .29 0 0 1-.11-.11l-4.21-7.6z") + m("M13.25 12.12l-.85 9.1a.29 .29 0 0 1-.05 .15l-.4 .52a.29 .29 0 0 1-.26 .11l-.43-.05a.29 .29 0 0 1-.24-.16l-.28-.58a.29 .29 0 0 1-.03-.16l.97-9.09z") + m("M13.11 12.49l-5.44 7.65a.29 .29 0 0 1-.12 .1l-.47 .2a.29 .29 0 0 1-.28-.03l-.26-.18a.29 .29 0 0 1-.12-.26l.03-.51a.29 .29 0 0 1 .05-.14l5.32-7.73z") + m("M12.89 12.7l-7.57 4.79a.29 .29 0 0 1-.15 .04l-.56 .01a.29 .29 0 0 1-.25-.13l-.19-.31a.29 .29 0 0 1-.01-.28l.24-.5a.29 .29 0 0 1 .11-.12l7.54-4.83z") + m("M12.46 12.82l-9.72-.22a.29 .29 0 0 1-.14-.05l-.44-.27a.29 .29 0 0 1-.13-.25v-.32a.29 .29 0 0 1 .15-.24l.44-.26a.29 .29 0 0 1 .15-.04l9.71 .08z") + m("M12.02 12.69 4.08 7.4a.29 .29 0 0 1-.1-.13l-.29-.63a.29 .29 0 0 1 .03-.29l.27-.39a.29 .29 0 0 1 .25-.13l.7 .04a.29 .29 0 0 1 .15 .05l7.82 5.47z") + m("M12.55 9.47a2.56 2.56 0 1 0 0 5.14 2.56 2.56 0 1 0 0-5.14z")), a4 = /* @__PURE__ */ l("gemini", m("M12 2c.79 5.29 4.71 9.21 10 10-5.29 .79-9.21 4.71-10 10-.79-5.29-4.71-9.21-10-10 5.29-.79 9.21-4.71 10-10z")), o4 = /* @__PURE__ */ l("google-deepmind", m("M9.25 14.25c-.96-.76-1.93-1.53-2.58-2.58-.6-.98-1.07-2.02-1.12-3.17-.05-1.21 .32-2.38 .95-3.41 .58-.94 1.38-1.71 2.34-2.25 .96-.54 2.05-.78 3.16-.83 1.32-.07 2.61 .26 3.83 .76 1.21 .5 2.32 1.23 3.25 2.15 .93 .93 1.66 2.03 2.16 3.25 .5 1.21 .75 2.52 .75 3.83 0 1.75-.46 3.47-1.33 5-.86 1.5-2.23 2.59-3.58 3.66 .71-1.04 1.43-2.1 1.75-3.33 .31-1.21 .4-2.46 .08-3.66-.28-1.07-.87-2-1.58-2.84-.68-.78-1.48-1.46-2.42-1.91-.87-.42-1.78-.75-2.74-.67-.86 .08-1.67 .37-2.33 .92-.71 .58-1.24 1.34-1.38 2.25-.08 .56-.01 1.12 .17 1.66 .14 .42 .38 .8 .62 1.17zM14.75 9.75c.96 .76 1.93 1.53 2.58 2.58 .6 .98 1.07 2.02 1.12 3.17 .05 1.21-.32 2.38-.95 3.41-.58 .94-1.38 1.71-2.34 2.25-.96 .54-2.05 .78-3.16 .83-1.32 .07-2.61-.26-3.83-.76-1.21-.5-2.32-1.23-3.25-2.15-.93-.93-1.66-2.03-2.16-3.25-.5-1.21-.75-2.52-.75-3.83 0-1.75 .46-3.47 1.33-5 .86-1.5 2.23-2.59 3.58-3.66-.71 1.04-1.43 2.1-1.75 3.33-.31 1.21-.4 2.46-.08 3.66 .28 1.07 .87 2 1.58 2.84 .68 .78 1.48 1.46 2.42 1.91 .87 .42 1.78 .75 2.74 .67 .86-.08 1.67-.37 2.33-.92 .71-.58 1.24-1.34 1.38-2.25 .08-.56 .01-1.12-.17-1.66-.14-.42-.38-.8-.62-1.17z")), s4 = /* @__PURE__ */ l("meta", h(2.05, "M12.08 9.97c-.59-.86-.96-1.85-1.81-2.46-.71-.51-1.49-.92-2.37-.9-1.22 .04-2.05 .91-2.87 1.8-1.06 1.15-1.48 2.65-1.72 4.18-.19 1.22-.57 2.4 .08 3.45 .53 .85 1.29 1.52 2.29 1.55 1 .03 1.64-.73 2.38-1.39 .9-.8 1.31-1.94 1.97-2.95 .7-1.08 1.31-2.22 2.05-3.28 .57-.83 1.02-1.74 1.8-2.38 .7-.57 1.38-1.17 2.29-1.18 1.18-.02 1.9 .9 2.71 1.76 1.13 1.2 1.61 2.79 1.84 4.42 .18 1.22 .53 2.4-.12 3.45-.52 .83-1.23 1.51-2.21 1.55-1.02 .04-1.63-.78-2.38-1.47-.85-.79-1.26-1.89-1.89-2.87-.69-1.09-1.32-2.22-2.04-3.28z")), c4 = /* @__PURE__ */ l("mistral", m("M4.86 4.86h2.85v2.85h2.86v2.86h2.86V7.71h2.86V4.86h2.85v11.43H22v2.85h-8.57v-2.85h2.86v-2.86h-2.86v2.86h-2.86v-2.86H7.71v2.86h2.86v2.85H2v-2.85h2.86z")), l4 = /* @__PURE__ */ l("perplexity", h(1.09, "M12 2.04v19.92M6.31 16.18H3.84V8.36h16.32v7.82h-2.47M6.31 8.36V3.22L12 8.44l5.69-5.22v5.14M12 8.4l-5.69 5.69v6.69L12 15.51l5.69 5.27v-6.69L12 8.4", "flat")), u4 = /* @__PURE__ */ l("hugging-face", m("M12 2.62a8.84 8.84 0 1 0 0 17.7 8.84 8.84 0 1 0 0-17.7z"), m("M8.89 7.38a1.36 1.36 0 1 0 0 2.73 1.36 1.36 0 1 0 0-2.73zM15.11 7.38a1.36 1.36 0 1 0 0 2.73 1.36 1.36 0 1 0 0-2.73zM6.13 8.79a.8 .8 0 1 0 0 1.62 .8 .8 0 1 0 0-1.62zM17.87 8.79a.8 .8 0 1 0 0 1.62 .8 .8 0 1 0 0-1.62z") + m("M8.77 11.47c2.12 1.19 4.34 1.19 6.46 0 .43-.09 .51 .26 .34 .85-.51 1.79-1.87 2.72-3.57 2.72-1.7 0-3.06-.93-3.57-2.72-.17-.59-.09-.94 .34-.85z") + h(2.89, "M7.15 19.3l-4.51-3.23M7.15 19.55l-4.6-.51M7.4 18.36l-2.97-3.74M8.85 18.87l-1.53-3.74M7.15 20.07 4 20.58M16.85 19.3l4.51-3.23M16.85 19.55l4.6-.51M16.6 18.36l2.97-3.74M15.15 18.87l1.53-3.74M16.85 20.07l3.15 .51") + h(1.7, "M5.19 18.19c.59-.67 1.49-.66 2.38-.76 .78-.09 1.48-.45 2.05 .08 .41 .4 .47 .97 .42 1.53-.05 .59-.33 1.13-.76 1.54-.55 .52-1.3 .6-2.05 .68-.9 .09-1.78 .35-2.38-.34-.72-.83-.38-1.9 .34-2.73zM18.81 18.19c-.59-.67-1.49-.66-2.38-.76-.78-.09-1.48-.45-2.05 .08-.41 .4-.47 .97-.42 1.53 .05 .59 .33 1.13 .76 1.54 .55 .52 1.3 .6 2.05 .68 .9 .09 1.78 .35 2.38-.34 .72-.83 .38-1.9-.34-2.73z"), h(1.11, "M7.15 19.3l-4.51-3.23M7.15 19.55l-4.6-.51M7.4 18.36l-2.97-3.74M8.85 18.87l-1.53-3.74M7.15 20.07 4 20.58M16.85 19.3l4.51-3.23M16.85 19.55l4.6-.51M16.6 18.36l2.97-3.74M15.15 18.87l1.53-3.74M16.85 20.07l3.15 .51") + m("M5.19 18.19c.59-.67 1.49-.66 2.38-.76 .78-.09 1.48-.45 2.05 .08 .41 .4 .47 .97 .42 1.53-.05 .59-.33 1.13-.76 1.54-.55 .52-1.3 .6-2.05 .68-.9 .09-1.78 .35-2.38-.34-.72-.83-.38-1.9 .34-2.73zM18.81 18.19c-.59-.67-1.49-.66-2.38-.76-.78-.09-1.48-.45-2.05 .08-.41 .4-.47 .97-.42 1.53 .05 .59 .33 1.13 .76 1.54 .55 .52 1.3 .6 2.05 .68 .9 .09 1.78 .35 2.38-.34 .72-.83 .38-1.9-.34-2.73z")), d4 = /* @__PURE__ */ l("ollama", h(1.08, "M12 5.04c1.33 0 2.33 .75 2.83 2 2.84-.5 4.17 1.59 4.17 3.59 0 1.08-.33 1.83-.83 2.5 1.08 1.66 1 3.5-.09 5.08 .59 1.08 .75 2.08 .67 3.25M14.5 6.04c0-2.08 .58-3.5 1.58-3.5 1.17 0 1.67 2.09 1.25 4.75M12 5.04c-1.33 0-2.33 .75-2.83 2C6.33 6.54 5 8.63 5 10.63c0 1.08 .33 1.83 .83 2.5-1.08 1.66-1 3.5 .09 5.08-.59 1.08-.75 2.08-.67 3.25M9.5 6.04c0-2.08-.58-3.5-1.58-3.5-1.17 0-1.67 2.09-1.25 4.75") + m("M8.08 10.42a.78 .78 0 1 0 0 1.58 .78 .78 0 1 0 0-1.58zM15.92 10.42a.78 .78 0 1 0 0 1.58 .78 .78 0 1 0 0-1.58zM12 12.08a.79 .67 0 1 0 0 1.34 .79 .67 0 1 0 0-1.34z") + h(1, "M12 10.79a2.63 2 0 1 0 0 4 2.63 2 0 1 0 0-4z")), f4 = /* @__PURE__ */ l("github-copilot", m("M12 3.67c2 0 3.83 .58 5.17 1.66 1.41 .5 2.08 1.67 2.08 3.34 0 .58-.08 1.08-.25 1.5l.75 1.16c1.42 .92 2.25 2.25 2.25 3.59v.58c0 .67-.33 1.17-.92 1.67-2.66 2.16-5.83 3.16-9.08 3.16-3.25 0-6.42-1-9.08-3.16-.59-.5-.92-1-.92-1.67v-.58c0-1.34 .83-2.67 2.25-3.59L5 10.17c-.17-.42-.25-.92-.25-1.5 0-1.67 .67-2.84 2.08-3.34C8.17 4.25 10 3.67 12 3.67zM14.17 6.17c-1.17 .08-1.59 .66-1.59 1.66 .09 2.67 .75 3.67 2.84 3.67 2 0 2.75-.75 2.66-2.92C18 6.67 16.75 6 14.17 6.17zM9.83 6.17c1.17 .08 1.59 .66 1.59 1.66-.09 2.67-.75 3.67-2.84 3.67-2 0-2.75-.75-2.66-2.92C6 6.67 7.25 6 9.83 6.17zM12 11.08c.5 1.17 1.67 1.75 3.25 1.75 1.42 0 2.58-.5 3.42-1.58v6c-2 1.25-4.34 1.83-6.67 1.83-2.33 0-4.67-.58-6.67-1.83v-6c.84 1.08 2 1.58 3.42 1.58 1.58 0 2.75-.58 3.25-1.75zM13.25 14.67a.83 .83 0 0 1 .83-.84 .83 .83 0 0 1 .84 .84v1.66a.83 .83 0 0 1-.84 .84 .83 .83 0 0 1-.83-.84zM10.75 14.67a.83 .83 0 0 0-.83-.84 .83 .83 0 0 0-.84 .84v1.66a.83 .83 0 0 0 .84 .84 .83 .83 0 0 0 .83-.84z")), p4 = /* @__PURE__ */ l("eleven-labs", m("M5.88 2h4.08v20H5.88zM14.04 2h4.09v20h-4.09z")), m4 = /* @__PURE__ */ l("suno", m("M9.5 12A6.25 10 0 0 1 22 12zM2 12a6.25 10 0 0 0 12.5 0z")), h4 = /* @__PURE__ */ l("replicate", m("M2 2h20v2.25H4.5V22H2zM6.79 6.29H22v2.25H9.29V22h-2.5zM11.54 10.58H22v2.25h-7.96V22h-2.5z")), g4 = /* @__PURE__ */ l("langchain", m("M2 11.99a5.08 5.08 0 0 1 5.08-5.07h9.85A5.08 5.08 0 0 1 22 11.99v.02a5.08 5.08 0 0 1-5.07 5.07H7.08A5.08 5.08 0 0 1 2 12.01z"), m("M5.67 10.42c-.04-.37-.07-.75 .08-1.09 .22-.48 .64-.85 1.17-.91 .47-.06 .87 .2 1.25 .5 .44 .35 .5 .95 .83 1.41 .45 .63 1.14 1.04 1.58 1.67 .37 .52 .61 1.11 .92 1.67 .22 .39 .44 .78 .67 1.16-.44 .13-.9 .26-1.34 .09-.49-.2-.34-.98-.83-.75-.59 .27-.15 .84 .25 1.16H7.5c.33-.16 .67-.33 .83-.66 .13-.26 .13-.55 .09-.84-.1-.58-.82-.71-1.09-1.25-.27-.55-.01-1.22-.33-1.75-.17-.28-.27-.59-.58-.66-.28-.07-.53 .09-.75 .25z") + h(1.04, "M13.77 14.3a1.2 1.2 0 0 1 0-1.7l1.25-1.25a1.2 1.2 0 0 1 1.7 0l.01 .02a1.2 1.2 0 0 1 0 1.69l-1.25 1.25a1.2 1.2 0 0 1-1.7 0zM15.6 12.47a1.2 1.2 0 0 1 0-1.7l1.25-1.25a1.2 1.2 0 0 1 1.7 0l.01 .01a1.2 1.2 0 0 1 0 1.7l-1.25 1.25a1.2 1.2 0 0 1-1.69 0z")), _4 = /* @__PURE__ */ l("open-router", m("M2 10.25c2.83-.5 4.33-1.5 6.67-3.17 2.16-1.5 3.83-1.95 7.33-1.91V3.5L22 7l-6 3.5V8.67c-2.67-.09-3.75 .25-5.5 1.41L7.58 12l2.92 1.92c1.75 1.16 2.83 1.5 5.5 1.41V13.5l6 3.5-6 3.5v-1.67c-3.5 .05-5.17-.41-7.33-1.91C6.33 15.25 4.83 14.25 2 13.75z")), v4 = /* @__PURE__ */ l("model-context-protocol", h(1.37, "M3.65 11.48l8.08-8a2.71 2.71 0 0 1 3.84 3.83L9.48 13.4M13.57 5.52l-5.88 5.75a2.82 2.82 0 0 0 4 4l5.84-5.83M15.53 7.36a2.83 2.83 0 0 1 3.95 4.08l-7.25 7.21a.75 .75 0 0 0 .05 1.08l1.58 1.58")), y4 = /* @__PURE__ */ l("windsurf", m("M2 6.19c.25 0 .33 .08 .46 .29l4.29 6.21c.42 .58 .92 .91 1.5 .91 .83 0 1.42-.66 1.42-1.5v-4c0-1.08 .83-1.87 1.87-1.87 .71 0 1.29 .37 1.71 .96l3.71 5.41c.37 .63 .87 1 1.5 1 .83 0 1.37-.66 1.37-1.5V8.19c0-1.17 .84-1.96 1.84-1.96H22v4.21h-.33c-.92 0-1.46 .66-1.46 1.5v3.91c0 1.17-.79 1.96-1.79 1.96-.75 0-1.34-.37-1.75-.96l-3.75-5.5c-.42-.58-.84-.91-1.42-.91-.83 0-1.46 .66-1.46 1.5v3.91c0 1.17-.79 1.96-1.79 1.96-.75 0-1.33-.37-1.75-.96L2 10.35z")), b4 = /* @__PURE__ */ l("cursor-logo", m("M11.58 2.11a.83 .83 0 0 1 .84 0l7.96 4.61a.83 .83 0 0 1 .42 .72v9.12a.83 .83 0 0 1-.42 .72l-7.96 4.61a.83 .83 0 0 1-.84 0l-7.96-4.61a.83 .83 0 0 1-.42-.72V7.44a.83 .83 0 0 1 .42-.72zM3.91 7.44a.09 .09 0 0 1 .05-.19h15.65a.42 .42 0 0 1 .37 .62L12.2 21.32a.08 .08 0 0 1-.16-.04V12.2a.33 .33 0 0 0-.17-.3z")), x4 = /* @__PURE__ */ l("v0", m("M2 8.88h2.75l4.08 4.5v-4.5h2.09v6.79c0 .83-.5 1.29-1.21 1.29-.46 0-.79-.17-1.08-.46zM13.71 7.04h4.87c1.92 0 3.42 1.5 3.42 3.38v4.66h-1.92v-4.7l-4.79 4.7h4.79v1.84h-4.66c-2.09 0-3.63-1.5-3.63-3.42V8.88h1.92v4.79l4.92-4.79h-4.92z")), S4 = /* @__PURE__ */ t({
	AbletonIcon: () => _3,
	AdobeIcon: () => T4,
	AffinityIcon: () => a3,
	AfterEffectsIcon: () => t3,
	AirtableIcon: () => i6,
	AsanaIcon: () => w3,
	AtlassianIcon: () => e6,
	Auth0Icon: () => hb,
	AutodeskIcon: () => v3,
	BasecampIcon: () => a6,
	BitwardenIcon: () => ob,
	BoxLogoIcon: () => g6,
	CalendlyIcon: () => o6,
	CanvaIcon: () => o3,
	ClerkIcon: () => gb,
	ClickupIcon: () => n6,
	ConfluenceIcon: () => E3,
	DashlaneIcon: () => cb,
	DavinciResolveIcon: () => g3,
	DropboxIcon: () => m6,
	EvernoteIcon: () => x3,
	FigmaIcon: () => C4,
	FramerIcon: () => s3,
	GimpIcon: () => m3,
	GmailIcon: () => c6,
	GoogleAnalyticsIcon: () => p6,
	GoogleCalendarIcon: () => l6,
	GoogleDocsIcon: () => u6,
	GoogleDriveIcon: () => s6,
	GoogleSheetsIcon: () => d6,
	GoogleSlidesIcon: () => f6,
	HubspotIcon: () => w6,
	IllustratorIcon: () => e3,
	IndesignIcon: () => i3,
	InkscapeIcon: () => p3,
	IntercomIcon: () => eb,
	JiraIcon: () => T3,
	KritaIcon: () => h3,
	LastpassIcon: () => sb,
	LightroomIcon: () => r3,
	LinearIcon: () => t6,
	LoomIcon: () => rb,
	MailchimpIcon: () => tb,
	MakeLogoIcon: () => S6,
	MicrosoftExcelIcon: () => b6,
	MicrosoftIcon: () => v6,
	MicrosoftPowerPointIcon: () => x6,
	MicrosoftWordIcon: () => y6,
	MiroIcon: () => d3,
	MondayIcon: () => r6,
	MullvadIcon: () => pb,
	N8nIcon: () => C6,
	NordVpnIcon: () => fb,
	NotionIcon: () => y3,
	ObsidianIcon: () => b3,
	OktaIcon: () => mb,
	OneDriveIcon: () => h6,
	OnePasswordIcon: () => ab,
	OutlookIcon: () => _6,
	PenpotIcon: () => f3,
	PhotoshopIcon: () => E4,
	PremiereProIcon: () => n3,
	ProtonIcon: () => lb,
	ProtonMailIcon: () => ub,
	ProtonVpnIcon: () => db,
	RaycastIcon: () => ib,
	SalesforceIcon: () => T6,
	SketchIcon: () => w4,
	SquarespaceIcon: () => u3,
	TodoistIcon: () => S3,
	TrelloIcon: () => C3,
	TwilioIcon: () => nb,
	WebflowIcon: () => c3,
	WixIcon: () => l3,
	ZendeskIcon: () => E6
}), C4 = /* @__PURE__ */ l("figma", h(1.23, "M12 2.62H8.8a3.12 3.12 0 0 0 0 6.26H12zM12 2.62h3.2a3.12 3.12 0 0 1 0 6.26H12zM12 8.88H8.8a3.12 3.12 0 0 0 0 6.27H12zM12 15.15H8.8a3.12 3.12 0 1 0 3.2 3.12zM15.2 8.88a3.12 3.12 0 1 0 0 6.27a3.12 3.12 0 1 0 0-6.27z")), w4 = /* @__PURE__ */ l("sketch", m("M2 9.5L6.38 3.67L12 3.08L17.63 3.67L22 9.5L12 20.92z"), m("M2 9.5L5.58 8.83L6.38 3.67L6.54 8.42L12 3.08L17.46 8.42L17.63 3.67L18.42 8.83L22 9.5L18.33 9.63L12 20.92L17.25 9.63H6.75L12 20.92L5.67 9.63zM12 3.5L7.25 8.79h9.5z")), T4 = /* @__PURE__ */ l("adobe", m("M2 3.17h7.38L2 20.83zM14.63 3.17H22v17.66zM12 9.67l4.71 11.16H13.58l-1.33-3.5H8.79z")), E4 = /* @__PURE__ */ l("photoshop", m("M6.14 2.5h11.72a3.64 3.64 0 0 1 3.64 3.64v11.72a3.64 3.64 0 0 1-3.64 3.64h-11.72a3.64 3.64 0 0 1-3.64-3.64v-11.72a3.64 3.64 0 0 1 3.64-3.64z"), m("M6.78 7.45h2.96a3.04 2.88 0 0 1 0 5.78H8.52v2.65H6.78zM8.52 8.99v2.73h1.26a1.27 1.36 0 0 0 0-2.73z") + h(1.62, "M17.62 10.61C17.07 10.34 16.51 10.22 15.96 10.22c-1.03 0-1.55 .32-1.55 1.03c0 1.38 3.05 1.26 3.05 2.81c0 .79-.71 1.15-1.74 1.15c-.67 0-1.34-.16-1.98-.48", "flat")), e3 = /* @__PURE__ */ l("illustrator", m("M6.14 2.5h11.72a3.64 3.64 0 0 1 3.64 3.64v11.72a3.64 3.64 0 0 1-3.64 3.64h-11.72a3.64 3.64 0 0 1-3.64-3.64v-11.72a3.64 3.64 0 0 1 3.64-3.64z"), m("M9.11 7.45h2.22l2.93 8.39h-1.86l-.68-1.98h-2.93l-.63 1.98h-1.74l2.69-7.6zM10.22 8.91l-.99 3.33h2.02zM15.96 6.78a1.01 1.01 0 1 0 0 2.05a1.01 1.01 0 1 0 0-2.05zM15.09 9.51h1.74v6.33h-1.74z")), t3 = /* @__PURE__ */ l("after-effects", m("M6.14 2.5h11.72a3.64 3.64 0 0 1 3.64 3.64v11.72a3.64 3.64 0 0 1-3.64 3.64h-11.72a3.64 3.64 0 0 1-3.64-3.64v-11.72a3.64 3.64 0 0 1 3.64-3.64z"), m("M7.53 7.45h2.21l2.93 8.39h-1.86l-.67-1.98h-2.93l-.63 1.98h-1.74l2.69-7.6zM8.64 8.91l-.99 3.33h2.01zM18.73 13.07h-3.92c.16 1.03 .87 1.38 1.9 1.38c.63 0 1.11-.07 1.62-.27v1.42c-.63 .28-1.38 .4-2.29 .4c-2.3 0-3.01-1.51-3.01-3.25c0-1.82 1.11-3.4 3.09-3.4c2.05 0 2.73 1.42 2.73 2.93c0 .31-.04 .55-.12 .79zM14.81 11.92h2.34c0-.79-.32-1.31-1.07-1.31s-1.19 .56-1.27 1.31z")), n3 = /* @__PURE__ */ l("premiere-pro", m("M6.14 2.5h11.72a3.64 3.64 0 0 1 3.64 3.64v11.72a3.64 3.64 0 0 1-3.64 3.64h-11.72a3.64 3.64 0 0 1-3.64-3.64v-11.72a3.64 3.64 0 0 1 3.64-3.64z"), m("M7.01 7.45h2.97a3.04 2.88 0 0 1 0 5.78H8.75v2.65H7.01zM8.75 8.99v2.73h1.27a1.27 1.36 0 0 0 0-2.73zM14.06 9.47h1.46l.28 .95c.47-.72 1.19-1.11 2.14-1.07v1.74c-1.11-.04-1.74 .08-2.06 .51v4.24h-1.82z")), r3 = /* @__PURE__ */ l("lightroom", m("M6.14 2.5h11.72a3.64 3.64 0 0 1 3.64 3.64v11.72a3.64 3.64 0 0 1-3.64 3.64h-11.72a3.64 3.64 0 0 1-3.64-3.64v-11.72a3.64 3.64 0 0 1 3.64-3.64z"), m("M7.33 7.45h1.74v6.81h3.76l-.28 1.58H7.33zM13.7 9.47h1.47l.27 .95c.48-.72 1.19-1.11 2.14-1.07v1.74c-1.11-.04-1.74 .08-2.06 .51v4.24h-1.82z")), i3 = /* @__PURE__ */ l("indesign", m("M6.14 2.5h11.72a3.64 3.64 0 0 1 3.64 3.64v11.72a3.64 3.64 0 0 1-3.64 3.64h-11.72a3.64 3.64 0 0 1-3.64-3.64v-11.72a3.64 3.64 0 0 1 3.64-3.64z"), m("M7.65 7.45h1.78v8.39h-1.78zM14.69 6.78h1.82v8.58c-.79 .36-1.74 .56-2.69 .56c-1.98 0-3.21-1.19-3.21-3.17c0-2.14 1.51-3.56 3.49-3.44c.2 0 .39 .04 .59 .08zM14.69 10.93c-1.26-.32-2.25 .32-2.25 1.74c0 1.35 .95 1.9 2.25 1.67z")), a3 = /* @__PURE__ */ l("affinity", m("M9.83 3.52h4.07L22 17.6l-1.67 2.88H4L2 16.98l2.08-3.5l1.8-1l3.08-5.33l-.63-1.09zM11.67 8.23L6.25 17.6h5.21l-.63-1.04h5.67z")), o3 = /* @__PURE__ */ l("canva", m("M12 2a9.99 9.99 0 1 0 0 20a9.99 9.99 0 1 0 0-20z"), h(1.58, "M14.17 10.25c1.25-.58 1.66-3.67-.59-3.67C10.58 6.58 8.42 10.5 8.42 13.67c0 2.25 1.25 3.66 3.16 3.66c1.84 0 3.25-1.25 4-2.75")), s3 = /* @__PURE__ */ l("framer", m("M5.33 2h13.34v6.67h-6.67zM5.33 8.67h6.67l6.67 6.66h-6.67v6.67l-6.67-6.67z")), c3 = /* @__PURE__ */ l("webflow", m("M22 5.75L15.63 18.25H9.67l2.62-5.08C10 16.17 6.58 18 2 18.25v-5.08c2.33-.17 3.83-.92 4.83-2.04H2V5.75h5.33v4.42L9.67 5.75H13.67v4.42l2.41-4.42z")), l3 = /* @__PURE__ */ l("wix", m("M2 8.17h.38c.58 0 1 .33 1.12 .91l1.13 4.67L5.58 9.42c.17-.84 .67-1.25 1.42-1.25s1.21 .41 1.38 1.25l.95 4.33L10.38 9.08c.12-.58 .58-.91 1.12-.91h.42L10.21 15.88H9.5c-.58-.01-1-.34-1.17-.92L6.98 9.67l-1.33 5.29c-.17 .58-.58 .91-1.17 .91h-.75zM12.88 8.17h1.33v6.79c0 .58-.42 .92-.92 .92h-.41zM15.17 8.17h.87c.5 0 .84 .16 1.09 .58l1.45 2.13L20.04 8.75c.25-.42 .59-.58 1.09-.58H22L19.33 12L22 15.88h-.87c-.5-.01-.84-.17-1.09-.59L18.58 13.21l-1.45 2.08c-.25 .42-.59 .59-1.09 .59H15.17L17.83 12z")), u3 = /* @__PURE__ */ l("squarespace", h(1.92, "M5.88 12L12.04 5.88a2.89 2.89 0 0 1 4.09 0M7.58 6.17L3.79 9.96a2.89 2.89 0 0 0 4.09 4.08L14 7.92") + m("M8.08 7L6.92 5.67L7.67 4.79C8.67 3.79 9.83 3.92 10.54 4.63z") + h(1.92, "M18.13 12L11.96 18.13a2.89 2.89 0 0 1-4.09 0M16.42 17.83L20.21 14.04a2.89 2.89 0 0 0-4.08-4.08L10 16.08") + m("M15.92 17L17.08 18.33L16.33 19.21C15.33 20.21 14.17 20.08 13.46 19.38z")), d3 = /* @__PURE__ */ l("miro", m("M2 2h2.96l5.46 5.17L4.92 22H2L4.54 8.75zM7.83 2h2.92l5.46 4.08L10.75 22H7.83l2.59-14.83zM13.67 2h2.91L22 5.08L16.58 22H13.67l2.54-15.92z")), f3 = /* @__PURE__ */ l("penpot", h(1, "M5 8L12 11.29l7-3.29v10.17L12 21.42l-7-3.25zM12 11.25v10.17", "flat") + m("M4.5 7.58L6.33 6.71V8L5.08 8.67zM19.5 7.58l-1.83-.87V8l1.25 .67z") + h(1, "M6.79 8.92V5.33L8.46 2.75L10.13 5.33v4.92M6.79 5.33h3.34M10.13 6.25L12 3.58l1.88 2.67zM12 6.25v5M17.21 8.92V5.33L15.54 2.75L13.88 5.33v4.92M13.88 5.33h3.33", "flat")), p3 = /* @__PURE__ */ l("inkscape", m("M12 2.13c.75 0 1.25 .25 1.75 .75L21.08 10.33c1.34 1.5 1.09 2.5-1.16 3.25c-2.5 .75-4.09 1.25-4 2.17c.08 .75 1.75 .42 1.75 1.58c0 1.34-3.75 1.5-3.75 2.59c0 .41 .91 .33 .83 .83c-.08 .58-1.75 1.08-2.75 1.13c-1.67 .04-1.08-1.05-1.67-1.55c-.58-.5-2.08-.33-2.12-1.08c-.04-.75 .96-.92 .87-1.5c-.16-1-4.75-1.17-4.75-2.25c0-.83 2-.67 2-1.33c0-.59-3-.34-4-1.42C1.75 12 2.17 11.17 2.83 10.33L10.25 2.88C10.75 2.38 11.25 2.13 12 2.13zM20 16.42a1.35 .66 0 1 0 0 1.33a1.35 .66 0 1 0 0-1.33zM18.63 18.08a.65 .65 0 1 0 0 1.34a.65 .65 0 1 0 0-1.34zM7 18.17a1.11 .7 0 1 0 0 1.41a1.11 .7 0 1 0 0-1.41z"), m("M7.75 7.67c-.42-.17-.5-.63-.17-1L10.75 3.42c.58-.5 1.92-.5 2.5 0L16.17 6.42c.16 .33 .08 .58 0 .87L14.75 6.25l-.33 1.54l-1.34-.62l-1.83 1.25l-.62-2.42L9.5 7.67z") + h(.92, "M8.92 14.83c.75 .34 1.75 .59 2.91 .67")), m3 = /* @__PURE__ */ l("gimp", m("M7.17 5.83C8.5 7.67 10.33 8.5 12.67 8.42c3.91-.17 6.66-2.09 8.33-4.92c.33-.33 .5-.08 .5 .17c.75 3.75 .75 9.58-2.75 12.91c-1.75 1.34-3.83 1.92-6.33 1.92c-3.75 0-6.84-1.67-8.34-4.33c1.5-.34 2.34-1.42 2.34-3.34c0-2.08 .58-3.41 .75-5zM18.83 17.17l.75 .58c1.25-.5 2.42 .42 2.42 1.67c0 .5-.17 .91-.25 1.25c-1-.5-2.33-.42-2.58-2c-.5-.17-.75-.75-.67-1.25z"), m("M9.33 8.54a2.32 2.53 0 1 0 0 5.09a2.32 2.53 0 1 0 0-5.09zM14.21 8.17a2.9 2.9 0 1 0 0 5.83a2.9 2.9 0 1 0 0-5.83z") + h(.96, "M11.08 17.25c2.84 .42 5-.33 6.25-2.25M16.67 14.58l1.16 .84"), m("M3.92 8.92a1.91 2.41 0 1 0 0 4.83a1.91 2.41 0 1 0 0-4.83zM3.67 9.04a1.03 1.03 0 1 0 0 2.09a1.03 1.03 0 1 0 0-2.09zM9.79 9.5a1.37 1.66 0 1 0 0 3.33a1.37 1.66 0 1 0 0-3.33zM9.79 9.69a.59 .59 0 1 0 0 1.2a.59 .59 0 1 0 0-1.2zM14.83 9.08a1.82 1.99 0 1 0 0 4a1.82 1.99 0 1 0 0-4zM14.88 9.33a.78 .78 0 1 0-.01 1.59a.78 .78 0 1 0 .01-1.59z")), h3 = /* @__PURE__ */ l("krita", m("M12.81 2.9a9.17 9.17 0 1 0 0 18.37a9.17 9.17 0 1 0 0-18.37zM2.17 3.63C1.58 2.75 2.67 2.33 3.25 2.79L6.83 5.25L5.33 6.92z"), m("M6.83 5.25c3.09 1.75 5.92 3 7.25 6l-1.16 1.5C10.33 12.83 8.25 10.75 5.25 6.92zM15.25 14.33l1-1c1.33-.25 2.13 .75 2.13 2.09s-.84 2.41-2 2.91c.33-1.5-1.09-2.16-1.13-4zM4.46 12.83c1.25 2.34 3.25 3.75 5.92 3.75c1.66 0 3.08-.58 4.16-1.41c0 1.41 1.34 2 1.34 3.33c-.09 .92-2.92 1.42-4.17 1.33c-4.5-.16-7.25-3.66-7.25-7z")), g3 = /* @__PURE__ */ l("davinci-resolve", h(1, "M7.42 2.5h9.16a4.92 4.92 0 0 1 4.92 4.92v9.16a4.92 4.92 0 0 1-4.92 4.92h-9.16a4.92 4.92 0 0 1-4.92-4.92v-9.16a4.92 4.92 0 0 1 4.92-4.92z") + m("M12 12.29c-.92-1.21-2.75-2.29-2.75-3.91a2.74 2.74 0 0 1 5.5-.01c0 1.63-1.83 2.71-2.75 3.92zM12.47 13.11c1.51-.19 3.36-1.24 4.76-.43a2.74 2.74 0 0 1-2.75 4.76c-1.4-.81-1.42-2.94-2.01-4.34zM11.53 13.11c-.59 1.39-.61 3.52-2.01 4.33a2.74 2.74 0 0 1-2.75-4.76c1.41-.81 3.26 .24 4.76 .42z")), _3 = /* @__PURE__ */ l("ableton", m("M2 7.33h1.33v9.34h-1.33zM12.67 7.33h9.33v1.34h-9.33zM4.67 7.33h1.33v9.34h-1.33zM12.67 10h9.33v1.33h-9.33zM7.33 7.33h1.34v9.34h-1.34zM12.67 12.67h9.33v1.33h-9.33zM10 7.33h1.33v9.34h-1.33zM12.67 15.33h9.33v1.34h-9.33z")), v3 = /* @__PURE__ */ l("autodesk", m("M2 12.71L14.17 5.17h7.33c.33 0 .5 .16 .5 .5v13.12h-7.62V16.67c-.01-.75 .33-1.09 .83-1.42l5.58-3.33c.38-.25 .21-.71-.21-.71h-6.25L2 18.79z")), y3 = /* @__PURE__ */ l("notion", m("M3.58 2.96L15.75 2c.75 0 1.17 .08 1.67 .42l3.41 2.41c.59 .42 .75 .67 .75 1.34v13.83c0 .83-.33 1.33-1.33 1.42L7.58 22c-.83 0-1.25-.17-1.66-.67l-2.92-3.91C2.58 16.83 2.42 16.5 2.42 15.92V4.33c0-.75 .33-1.29 1.16-1.37z"), m("M4.17 4.04C4.5 3.75 4.75 3.75 5.25 3.71L15.33 3c.67 0 .84 0 1.25 .33l2.25 1.67q.17 .17-.16 .21L6.67 5.96c-.42 0-.67-.08-1-.33zM7.17 7.29L19.67 6.54q.66 0 .66 .67V19.17q0 .75-.75 .79L7.25 20.58q-.83 0-.83-.75V8.08q0-.75 .75-.79z"), m("M8.58 10.17c-.08-.5 .25-.75 .84-.84l2.66-.25l4 6.17V9.79l-1-.12c0-.5 .25-.67 .75-.75l2.5-.17c0 .5-.25 .75-.95 .92v8.5c-.71 .41-1.55 .5-2.05-.17l-4.37-6.33v6.08l1.17 .21c-.05 .46-.38 .54-.8 .58l-2.79 .17c.04-.46 .21-.63 1-.84V10.25z")), b3 = /* @__PURE__ */ l("obsidian", m("M13.5 3.33C13.33 2.33 12.5 1.83 11.67 2.42L7.75 5.92c-.42 .33-.58 .66-.62 1.08l-.34 2.17c1.46 1.16 2.46 2.58 3.04 4.5c.75-.34 1.42-.42 2.21-.5c-1.04-2.42-.71-4.59 .54-7.09c.59-1.08 1.09-1.83 .92-2.75zM14.46 3.58L17 6.67c.42 .5 .38 .91 .38 1.41c.04 2.25 .45 3.5 2.2 5.84c.34 .41 .25 .83 0 1.25l-1.41 2.25c-1-2.09-2.42-3.92-5.17-4.17c-1-2.33-.92-4.33 .17-6.58c.66-1.34 1.16-2.09 1.29-3.09zM6.58 10.33L4.42 15.17c-.34 .75-.21 1.25 .25 1.75L8.08 20.33c1.92-2.91 2-7.33-1.5-10zM10.08 14.5c3.42-1 6.09 .33 7.5 3.92c-.41 .83-.5 1.66-.66 2.41c-.34 .92-1.09 1.42-2 1.09c-2.09-.67-3.75-1.09-6.09-1.17c1.5-1.92 1.67-4.08 1.25-6.25z")), x3 = /* @__PURE__ */ l("evernote", m("M9.46 3.25C9.46 2.58 10.17 2 11 2c1.33 0 2.25 .42 2.54 1.42l3.96 .71c1.5 .29 2.25 1.2 2.5 2.7c.67 3.92 .67 8.5-.17 11.84c-.66 2.41-2.41 3.33-4.58 3.33c-1.92 0-3.08-1.17-3.08-2.67s1-2.5 2.33-2.5c1.33 .09 1.17 1.42 0 1.42c-.92 .08-.83 1.92 .83 1.92c1.25 0 2-.92 2-2c0-1.5-1.16-2.42-2.41-2.63c-1.75-.29-2.75-1.04-2.75-2.04c-.42 1.42-.92 2.67-1.84 3.04c-1.66 .21-4.16-.79-5.08-2.04c-.92-1.42-1.42-3.08-1.67-5c-.16-.92 .34-1.42 1.09-1.46h3.58c.75 0 1.21-.46 1.21-1.29zM8.5 3.17L4 7.58c.33-.37 .67-.5 1.17-.5h2.41c.67 0 .92-.2 .92-.83z"), m("M15.88 11.58c.04-.66 .45-1.04 1.12-1.04c.75 .04 1.08 .54 1.13 1.17c-.71 0-1.55-.29-2.25-.13z")), S3 = /* @__PURE__ */ l("todoist", m("M4.88 2.5h14.25a2.38 2.38 0 0 1 2.37 2.38v14.25a2.38 2.38 0 0 1-2.37 2.37h-14.25a2.38 2.38 0 0 1-2.38-2.37v-14.25a2.38 2.38 0 0 1 2.38-2.38z"), h(1.35, "M.92 8.08L6.14 10.77L13.58 6.66") + h(1.35, "M.92 11.29L6.14 13.98L13.58 9.86") + h(1.35, "M.92 14.49L6.14 17.19L13.58 13.07")), C3 = /* @__PURE__ */ l("trello", m("M4.88 2.5h14.25a2.38 2.38 0 0 1 2.37 2.38v14.25a2.38 2.38 0 0 1-2.37 2.37h-14.25a2.38 2.38 0 0 1-2.38-2.37v-14.25a2.38 2.38 0 0 1 2.38-2.38zM6.7 5.98h3.28a.71 .71 0 0 1 .71 .72v9.5a.71 .71 0 0 1-.71 .71h-3.28a.71 .71 0 0 1-.72-.71v-9.5a.71 .71 0 0 1 .72-.72zM14.02 5.98h3.28a.71 .71 0 0 1 .72 .72v5.14a.71 .71 0 0 1-.72 .71h-3.28a.71 .71 0 0 1-.71-.71v-5.14a.71 .71 0 0 1 .71-.72z")), w3 = /* @__PURE__ */ l("asana", m("M12 2.75a4.32 4.32 0 1 0 0 8.67a4.32 4.32 0 1 0 0-8.67zM6.33 12.58a4.32 4.32 0 1 0 0 8.67a4.32 4.32 0 1 0 0-8.67zM17.67 12.58a4.32 4.32 0 1 0 0 8.67a4.32 4.32 0 1 0 0-8.67z")), T3 = /* @__PURE__ */ l("jira", m("M2 11.58h9.5c.58 0 .96 .42 .96 1V22A4.08 4.17 0 0 1 8.63 17.83v-2.45H6.17A4.17 3.79 0 0 1 2 11.58zM6.78 6.79h9.5c.58 0 .95 .42 .95 1V17.21A4.08 4.17 0 0 1 13.4 13.04v-2.46H10.94A4.17 3.79 0 0 1 6.78 6.79zM11.54 2h9.5c.59 0 .96 .42 .96 1V12.42A4.08 4.17 0 0 1 18.17 8.25v-2.46H15.71A4.17 3.79 0 0 1 11.54 2z")), E3 = /* @__PURE__ */ l("confluence", m("M4.83 2.75c.25-.25 .5-.25 .84-.08L11.17 5.17c2.66 1 3.91 .5 4.91-1.42L16.67 2.67c.25-.42 .5-.5 .83-.34l4.17 2.5c.33 .25 .41 .5 .25 .92c-2.84 5.08-5.42 6.13-8.67 6.13c-2.58-.01-5.83-1.88-10.08-3.8c-.34-.16-.42-.41-.25-.83zM19.17 21.25c-.25 .25-.5 .25-.84 .08L12.83 18.83c-2.66-1-3.91-.5-4.91 1.42L7.33 21.33c-.25 .42-.5 .5-.83 .34l-4.17-2.5c-.33-.25-.41-.5-.25-.92c2.84-5.08 5.42-6.13 8.67-6.13c2.58 0 5.83 1.88 10.08 3.8c.34 .16 .42 .41 .25 .83z")), e6 = /* @__PURE__ */ l("atlassian", m("M6.92 11.33c.25-.41 .75-.5 1.08-.04c2.75 3.21 3.33 6.96 2 10.21c-.12 .33-.33 .5-.67 .5H2.58c-.5 0-.75-.42-.5-.83zM11.58 2.25c.21-.33 .67-.33 .84 0L21.92 21.17c.25 .41 0 .83-.5 .83h-6.75c-.34 0-.59-.17-.71-.42L10.5 14.67C8.92 11.17 8.83 6.58 11.58 2.25z")), t6 = /* @__PURE__ */ l("linear", m("M12 2a9.99 9.99 0 1 0 0 20a9.99 9.99 0 1 0 0-20z"), h(1.48, "M-.5 1.63l23.33 23.33M-.5 5.79l23.33 23.34M-.5 10l23.33 23.33", "flat")), n6 = /* @__PURE__ */ l("clickup", m("M4.04 8.92L12 2l7.96 6.92l-2.54 2.91L12 7.13L6.58 11.83zM3.71 17.33l3.04-2.29c1.5 2 3.25 3.09 5.25 3.09s3.75-1.09 5.25-3.09l3.04 2.29C18.08 20.33 15.33 22 12 22s-6.08-1.67-8.29-4.67z")), r6 = /* @__PURE__ */ l("monday", h(4.9, "M4.5 15.23L8.35 8.67M12.1 15.23L15.95 8.67") + m("M19.45 12.68a2.53 2.53 0 1 0 0 5.1a2.53 2.53 0 1 0 0-5.1z")), i6 = /* @__PURE__ */ l("airtable", m("M11 3.96c.67-.29 1.33-.29 2 0L20.42 7c.5 .25 .5 .75 0 1l-7.42 2.92c-.67 .25-1.33 .25-2 0L3.58 8c-.5-.25-.5-.75 0-1zM2 9.5c0-.58 .5-.83 .92-.67l7.75 3.09c.5 .25 .5 .75 .08 1L2.83 16.67c-.41 .16-.83-.09-.83-.5zM12.67 12.83c0-.41 .16-.66 .5-.79l8.08-3.25c.42-.16 .75 .09 .75 .5v7.13c0 .33-.17 .58-.5 .7l-8.08 3.17c-.42 .17-.75-.08-.75-.5z")), a6 = /* @__PURE__ */ l("basecamp", h(1.83, "M2.92 12.92C5.17 6.58 8.67 4.21 12.58 4.21c4.42 0 7.75 4.46 8.42 12.04c-1.58 2.42-4.83 3.54-8.42 3.54c-3.25 0-6-.96-7.87-3.46c1.04-2.66 2.29-4.58 3.29-4.58c1.33 0 1.92 2.08 3.17 2.08c1 0 2.16-2.75 2.83-4.16")), o6 = /* @__PURE__ */ l("calendly", m("M11.17 5.04h2.16c2.17 0 3.34 1.04 4.34 2.71l1.33 2.25c-1.33 .17-2.33-.08-3.33-.92S14.17 7.75 12.83 7.75h-1.25C9.5 7.75 8.17 9.17 8.17 11.17v1.66c0 2 1.33 3.42 3.41 3.42H12.83c1.34 0 1.84-.5 2.84-1.33s2-1.09 3.33-.92l-1.33 2.25c-1 1.67-2.17 2.71-4.34 2.71H11.17c-2.17 0-3.34-1.04-4.34-2.71l-1.58-2.67c-.5-1-.5-2.16 0-3.16l1.58-2.67C7.83 6.08 9 5.04 11.17 5.04zM11.58 8.88H12.83c1.09-.01 1.5 .45 2.42 1.2c1.17 1 2.58 1.34 4 1.09c.17 .58 .17 1.08 0 1.66c-1.42-.25-2.83 .09-4 1.09c-.92 .75-1.33 1.21-2.42 1.21h-1.25c-1.41-.01-2.29-.96-2.29-2.3v-1.66c0-1.34 .88-2.29 2.29-2.29z") + h(1.08, "M19.42 10.54c.75-.21 1.33-.54 1.83-.96a9.46 9.46 0 1 0 0 4.84c-.5-.42-1.08-.75-1.83-.96")), s6 = /* @__PURE__ */ l("google-drive", m("M8.04 4.75L11.17 10.21L5.13 20.75L2 15.33zM8.92 3.25h6.25l6.21 11H15.17zM9.96 15.25H22l-3.17 5.5H6.79z")), c6 = /* @__PURE__ */ l("gmail", m("M2 6.5C2 4.75 4 3.83 5.42 4.92L12 10l6.58-5.08C20 3.83 22 4.75 22 6.5v11.63A1.38 1.38 0 0 1 20.63 19.5h-3.17v-7.71L12 15.88l-5.46-4.09V19.5h-3.16A1.38 1.38 0 0 1 2 18.13z")), l6 = /* @__PURE__ */ l("google-calendar", m("M3.58 2h16.84A1.58 1.58 0 0 1 22 3.58v13.67h-4.75V22H3.58A1.58 1.58 0 0 1 2 20.42V3.58A1.58 1.58 0 0 1 3.58 2zM6.75 6.75v10.5h10.5V6.75zM18.17 18.17h3.5l-3.5 3.5z"), h(1, "M17.75 1.17v5.08H22.83M1.17 17.75h5.08V22.83", "flat"), h(1.33, "M8.63 10.5c.24-.75 .83-1.04 1.54-1.04c.91 0 1.46 .5 1.46 1.21c0 .79-.63 1.2-1.96 1.2c1.41 0 2.12 .55 2.12 1.46S11.04 14.83 10.17 14.83s-1.42-.46-1.67-1.25", "flat") + m("M14.67 9.08h.91v6.13h-1.16v-4.67l-.96 .67l-.67-.96z")), u6 = /* @__PURE__ */ l("google-docs", m("M6.04 2H13.5v5.83h5.75v12.84a1.33 1.33 0 0 1-1.33 1.33H6.04a1.33 1.33 0 0 1-1.33-1.33V3.33A1.33 1.33 0 0 1 6.04 2zM14.5 2.08l4.75 4.75H14.5zM7.88 9.75h8.2v1.13h-8.2zM7.88 12.46h8.2v1.12h-8.2zM7.88 15.17h5.91v1.12h-5.91z")), d6 = /* @__PURE__ */ l("google-sheets", m("M6.04 2H13.5v5.83h5.75v12.84a1.33 1.33 0 0 1-1.33 1.33H6.04a1.33 1.33 0 0 1-1.33-1.33V3.33A1.33 1.33 0 0 1 6.04 2zM14.5 2.08l4.75 4.75H14.5zM7.46 9.75h9.08v6.58h-9.08zM8.63 10.88h2.79v1.62h-2.79zM8.63 13.63h2.79v1.62h-2.79zM12.63 10.88h2.79v1.62h-2.79zM12.63 13.63h2.79v1.62h-2.79z")), f6 = /* @__PURE__ */ l("google-slides", m("M6.04 2H13.5v5.83h5.75v12.84a1.33 1.33 0 0 1-1.33 1.33H6.04a1.33 1.33 0 0 1-1.33-1.33V3.33A1.33 1.33 0 0 1 6.04 2zM14.5 2.08l4.75 4.75H14.5zM7.46 9.75h9.08v6.17h-9.08zM8.63 10.92h6.75v3.83h-6.76z")), p6 = /* @__PURE__ */ l("google-analytics", m("M5.46 17.08a2.44 2.44 0 1 0 0 4.92a2.44 2.44 0 1 0 0-4.92zM12 9.5h0a2.46 2.46 0 0 1 2.46 2.46v7.58a2.46 2.46 0 0 1-2.46 2.46h0a2.46 2.46 0 0 1-2.46-2.46v-7.58a2.46 2.46 0 0 1 2.46-2.46zM18.54 2h0a2.46 2.46 0 0 1 2.46 2.46v15.08a2.46 2.46 0 0 1-2.46 2.46h0a2.46 2.46 0 0 1-2.46-2.46v-15.08a2.46 2.46 0 0 1 2.46-2.46z")), m6 = /* @__PURE__ */ l("dropbox", m("M7 3.5L12 6.67L7 9.88L2 6.67zM17 3.5l5 3.17l-5 3.21l-5-3.21zM7 9.88l5 3.2l-5 3.17l-5-3.17zM17 9.88l5 3.2l-5 3.17l-5-3.17zM12 14.13l5 3.16l-5 3.21l-5-3.21z")), h6 = /* @__PURE__ */ l("one-drive", h(1.25, "M9.29 9.63a4.42 4.42 0 1 0-2.33 8.16h10.83a3.5 3.5 0 1 0-1.37-6.75L4.08 16.46M9.29 9.63l10.84 6.83M7.42 9a5.5 5.5 0 0 1 10.08 1.83")), g6 = /* @__PURE__ */ l("box-logo", h(1.5, "M2.75 7.29v6.25M5.83 10.46a3.07 3.07 0 1 0 0 6.16a3.07 3.07 0 1 0 0-6.16zM12.75 10.46a3.07 3.07 0 1 0 0 6.16a3.07 3.07 0 1 0 0-6.16zM16.5 10.5l4.75 6.17M21.25 10.5l-4.75 6.17")), _6 = /* @__PURE__ */ l("outlook", m("M2.83 7h8.34a.83 .83 0 0 1 .83 .83v8.34a.83 .83 0 0 1-.83 .83h-8.34a.83 .83 0 0 1-.83-.83v-8.34a.83 .83 0 0 1 .83-.83z") + m("M8.25 7.42V4c0-.42 .33-.75 .75-.75h11c.42 0 .75 .33 .75 .75v1.13H9.5V7.42z") + h(1.25, "M12 4.5v10.42M16.38 4.5v10.83M20.13 4.5v7L21.38 12.17v7.96H7.63V17M12 8.25h8.13M12 12h8.33", "flat") + h(1.13, "M12 14.75l8.83 5.25M14.83 16.08l6.5-3.83", "flat"), m("M6.98 8.67a3.12 3.32 0 1 0 0 6.66a3.12 3.32 0 1 0 0-6.66zM6.98 10a1.53 1.99 0 1 0 0 4a1.53 1.99 0 1 0 0-4z")), v6 = /* @__PURE__ */ l("microsoft", m("M2 2h9.46v9.46h-9.46zM12.54 2h9.46v9.46h-9.46zM2 12.54h9.46v9.46h-9.46zM12.54 12.54h9.46v9.46h-9.46z")), y6 = /* @__PURE__ */ l("microsoft-word", m("M2.83 7h8.34a.83 .83 0 0 1 .83 .83v8.34a.83 .83 0 0 1-.83 .83h-8.34a.83 .83 0 0 1-.83-.83v-8.34a.83 .83 0 0 1 .83-.83z") + h(1.25, "M7.88 3.88h13.25a.25 .25 0 0 1 .25 .25v15.75a.25 .25 0 0 1-.25 .25h-13.25a.25 .25 0 0 1-.26-.25v-15.75a.25 .25 0 0 1 .25-.25z") + h(1.25, "M11.58 7.63h9.8M11.58 12h9.8M11.58 16.38h9.8", "flat"), m("M3.08 8.75h1.46L5.33 12.58l1-3.83h1.38L8.75 12.58l.75-3.83h1.42L9.63 15.29H8.25L7.04 11.33l-1.25 3.96h-1.41z")), b6 = /* @__PURE__ */ l("microsoft-excel", m("M2.83 7h8.34a.83 .83 0 0 1 .83 .83v8.34a.83 .83 0 0 1-.83 .83h-8.34a.83 .83 0 0 1-.83-.83v-8.34a.83 .83 0 0 1 .83-.83z") + h(1.25, "M7.88 3.88h13.25a.25 .25 0 0 1 .25 .25v15.75a.25 .25 0 0 1-.25 .25h-13.25a.25 .25 0 0 1-.26-.25v-15.75a.25 .25 0 0 1 .25-.25z") + h(1.25, "M11.58 7.63h9.8M11.58 12h9.8M11.58 16.38h9.8M14.5 3.88V20.13", "flat"), m("M4.13 8.88h1.83l1.08 2.12l1.17-2.12H9.92L7.96 12.04L9.96 15.25h-1.84L7 13.08l-1.21 2.17H4l2.04-3.21z")), x6 = /* @__PURE__ */ l("microsoft-power-point", m("M2.83 7h8.34a.83 .83 0 0 1 .83 .83v8.34a.83 .83 0 0 1-.83 .83h-8.34a.83 .83 0 0 1-.83-.83v-8.34a.83 .83 0 0 1 .83-.83z") + h(1.25, "M13.21 3.88a8.11 8.11 0 1 0 0 16.25a8.11 8.11 0 1 0 0-16.25zM13.25 3.92V12H21.25", "flat"), m("M4.33 8.71h2.75c1.59 0 2.46 .79 2.46 2.12c0 1.42-1 2.25-2.5 2.25H5.92v2.17H4.33zM5.92 10v1.75h.83c.79 0 1.17-.33 1.17-.87s-.38-.88-1.17-.88z")), S6 = /* @__PURE__ */ l("make-logo", m("M8.57 5.16l2.91 1.46a.5 .5 0 0 1 .21 .67l-5.66 11.33a.5 .5 0 0 1-.68 .22l-2.91-1.46a.5 .5 0 0 1-.21-.67l5.66-11.33a.5 .5 0 0 1 .68-.22zM13.29 4.97l3.28 .64a.5 .5 0 0 1 .39 .59l-2.42 12.43a.5 .5 0 0 1-.58 .4l-3.28-.64a.5 .5 0 0 1-.39-.59l2.42-12.43a.5 .5 0 0 1 .58-.4zM18.08 5.08h3.42a.5 .5 0 0 1 .5 .5v12.84a.5 .5 0 0 1-.5 .5h-3.42a.5 .5 0 0 1-.5-.5v-12.84a.5 .5 0 0 1 .5-.5z")), C6 = /* @__PURE__ */ l("n8n", h(1.13, "M4.13 10.46a1.53 1.53 0 1 0 0 3.08a1.53 1.53 0 1 0 0-3.08zM9.38 10.46a1.53 1.53 0 1 0-.01 3.08a1.53 1.53 0 1 0 .01-3.08zM19.88 7.29a1.53 1.53 0 1 0 0 3.09a1.53 1.53 0 1 0 0-3.09zM17.79 13.63a1.53 1.53 0 1 0 0 3.08a1.53 1.53 0 1 0 0-3.08zM5.67 12H7.83M10.92 12h1.33c.83 0 1.42-.5 1.54-1.33l.13-.59c.16-.83 .83-1.25 1.62-1.25h2.79M12.25 12c.83 0 1.42 .5 1.54 1.33l.13 .59c.16 .83 .83 1.25 1.62 1.25h.71", "flat")), w6 = /* @__PURE__ */ l("hubspot", h(2.54, "M16.33 9.77a3.93 3.93 0 1 0 0 7.88a3.93 3.93 0 1 0 0-7.88z") + h(1.58, "M4.54 4.08l8.5 6.46M16.33 4.58v5.42M9.63 20.33l3.66-3.58", "flat") + m("M4.54 2a2.07 2.07 0 1 0 0 4.17a2.07 2.07 0 1 0 0-4.17zM16.33 2.71a1.86 1.86 0 1 0 0 3.75a1.86 1.86 0 1 0 0-3.75zM9.63 18.58a1.69 1.69 0 1 0-.01 3.42a1.69 1.69 0 1 0 .01-3.42z")), T6 = /* @__PURE__ */ l("salesforce", m("M7.21 4.96a3.82 3.82 0 1 0 0 7.67a3.82 3.82 0 1 0 0-7.67z") + m("M12.83 5.42a3.49 3.49 0 1 0 0 7a3.49 3.49 0 1 0 0-7z") + m("M17.67 6.88a4.32 4.32 0 1 0 0 8.66a4.32 4.32 0 1 0 0-8.66z") + m("M5.42 9.92a3.4 3.4 0 1 0 0 6.83a3.4 3.4 0 1 0 0-6.83z") + m("M9.38 11.63a3.65 3.65 0 1 0-.01 7.33a3.65 3.65 0 1 0 .01-7.33z") + m("M14.08 10.75a3.15 3.15 0 1 0 0 6.33a3.15 3.15 0 1 0 0-6.33z") + m("M7 8.67h6.67v5.83H7z")), E6 = /* @__PURE__ */ l("zendesk", m("M2 4.42h9.25a4.61 4.61 0 0 1-9.25 0zM12.75 4.42H22L12.75 15.58zM11.25 8.42V19.5H2zM12.75 19.5a4.61 4.61 0 0 1 9.25 0z")), eb = /* @__PURE__ */ l("intercom", m("M5.19 2.5h13.62a2.69 2.69 0 0 1 2.69 2.69v13.62a2.69 2.69 0 0 1-2.69 2.69h-13.62a2.69 2.69 0 0 1-2.69-2.69v-13.62a2.69 2.69 0 0 1 2.69-2.69z"), h(1.31, "M5.67 7.25v5.7M8.83 5.98V14.38M12 5.67v9.1M15.17 5.98V14.38M18.33 7.25v5.7M5.67 16.43c3.56 2.77 9.1 2.77 12.66 0")), tb = /* @__PURE__ */ l("mailchimp", m("M5.83 11.75C7 7.83 9.5 4.5 13.67 3.08c2.5-.75 4.83-.33 5.25 1.42c.25 1.33-.67 2.67-1.42 3.58c.75 1 .67 2.25 .83 3.09c1.59 .5 2.34 1.25 2.25 2.5c-.08 .5-.25 1-.25 1.16c1.09 .5 1.09 1.34 .84 2.59c-.84 2.91-3.75 4.58-7.5 4.58c-3.34 0-5.84-1.67-6.92-3.67c-2-.08-3.08-1.75-3.08-3.41c0-1.84 .83-3.09 2.16-3.17z") + h(.92, "M4.25 12.83C2.67 11.58 2.75 9.5 4.17 7.33C6.17 4.5 9.5 2.58 11.17 2.5c.83 0 1.5 .67 2.16 1.58"), m("M16.17 8.25c1.08-.42 1.5 .92 1.5 3.25c1.41 .25 2.25 .75 2.25 1.83c-.09 1-.25 1.67 .33 2.17c.58 .5 .42 1.42 .08 2.17c-1 2.08-3.08 3.16-5 3.16c-2.66 0-4.16-2.16-4.16-4.5c0-1.41 .5-2.25 1.08-2.75c-.83-.75-1.25-1.75-1.25-2.58c0-1.5 1.08-2.08 2.33-2.08c1.42 .08 1.67-.42 2.67-.67zM6.25 12.58a1.82 1.99 0 1 0 0 4a1.82 1.99 0 1 0 0-4zM9.92 7.5c1.66-1.83 3.33-2.33 5.83-1.25c-2.25-.08-4 .08-5.83 1.25z"), h(.83, "M20.25 13.83c-1.58 1.34-4.08 1.75-6.08 1.42c-1.34-.17-1.42 .92-.75 1.67c1.41 1.16 4.83 .58 6.33-1.09") + h(.83, "M12.83 11.83c.59-.5 1.25-.5 1.84 0M16.83 10.25v1M5.58 14.5c.17-.83 1.25-.83 1.25 0c0 .67 .09 1 .5 1.08")), nb = /* @__PURE__ */ l("twilio", h(2.67, "M12 3.33a8.65 8.65 0 1 0 0 17.34a8.65 8.65 0 1 0 0-17.34z") + m("M9.54 7.46a2.07 2.07 0 1 0 0 4.17a2.07 2.07 0 1 0 0-4.17zM9.54 12.38a2.07 2.07 0 1 0 0 4.16a2.07 2.07 0 1 0 0-4.16zM14.46 7.46a2.07 2.07 0 1 0 0 4.17a2.07 2.07 0 1 0 0-4.17zM14.46 12.38a2.07 2.07 0 1 0 0 4.16a2.07 2.07 0 1 0 0-4.16z")), rb = /* @__PURE__ */ l("loom", h(2.21, "M12 2V22M17 3.34L7 20.66M20.66 7L3.34 17M22 12L2 12M20.66 17L3.34 7M17 20.66L7 3.34", "flat"), m("M12 8.96a3.03 3.03 0 1 0 0 6.08a3.03 3.03 0 1 0 0-6.08z")), ib = /* @__PURE__ */ l("raycast", m("M12 2l10 10l-1.08 1.08L10.92 3.08zM3.08 10.92L7 14.83V17L2 12zM7 17h2.17l3.91 3.92L12 22z") + m("M9.25 7H17v7.75H9.25z") + m("M9.83 4.25l2.75 2.75h-2.16L8.75 5.33zM17 11.42l2.75 2.75l-1.08 1.08l-1.67-1.67zM5.33 8.75l1.67 1.67v2.16L4.25 9.83zM11.42 17h2.16l1.67 1.67l-1.08 1.08z") + m("M7.58 6.5L8.67 7.58L7.58 8.67L6.5 7.58zM16.42 15.33l1.08 1.09l-1.08 1.08l-1.09-1.08z")), ab = /* @__PURE__ */ l("one-password", m("M12 2a9.99 9.99 0 1 0 0 20a9.99 9.99 0 1 0 0-20zM10.83 6.04h2.34c.41 0 .75 .34 .75 .75v5.59c0 .08 0 .16-.09 .24l-.87 .59c-.09 .08-.09 .25 0 .33l.87 .59c.09 .08 .09 .16 .09 .24v2.84c0 .41-.34 .75-.75 .75h-2.34c-.41 0-.75-.34-.75-.75v-5.58c0-.09 0-.17 .09-.26l.87-.58c.08-.08 .08-.25 0-.33l-.87-.59c-.09-.08-.09-.16-.09-.24v-2.84c0-.41 .34-.75 .75-.75z")), ob = /* @__PURE__ */ l("bitwarden", m("M4.5 2h15a.83 .83 0 0 1 .83 .83v10.17c0 4-3.75 6.92-8.33 9c-4.58-2.08-8.33-5-8.33-9V2.83a.83 .83 0 0 1 .83-.83zM12 4.13v15.54c3.67-1.84 6.17-4 6.17-6.67V4.13z")), sb = /* @__PURE__ */ l("lastpass", m("M3.71 10.29a1.69 1.69 0 1 0 0 3.42a1.69 1.69 0 1 0 0-3.42zM10 10.29a1.69 1.69 0 1 0 0 3.42a1.69 1.69 0 1 0 0-3.42zM16.25 10.29a1.69 1.69 0 1 0 0 3.42a1.69 1.69 0 1 0 0-3.42zM21.42 7.13h0a.58 .58 0 0 1 .58 .58v8.58a.58 .58 0 0 1-.58 .59h0a.58 .58 0 0 1-.59-.59v-8.58a.58 .58 0 0 1 .59-.58z")), cb = /* @__PURE__ */ l("dashlane", m("M4.92 2.5l2.33 .92V21.5l-2.33-.92z") + h(.67, "M4.92 2.5l2.33 .92V21.5l-2.33-.92z") + m("M8.92 2.38l2.25 .91V8.88l-2.25-.92z") + h(.67, "M8.92 2.38l2.25 .91V8.88l-2.25-.92z") + m("M8.92 15.21l2.25 .91V21.63l-2.25-.92z") + h(.67, "M8.92 15.21l2.25 .91V21.63l-2.25-.92z") + m("M12.83 4.58l2.25 .92V10.67l-2.25-.92z") + h(.67, "M12.83 4.58l2.25 .92V10.67l-2.25-.92z") + m("M12.83 14.17l2.25 .91V20.25l-2.25-.92z") + h(.67, "M12.83 14.17l2.25 .91V20.25l-2.25-.92z") + m("M16.75 7.63l2.33 .91V17.21l-2.33-.92z") + h(.67, "M16.75 7.63l2.33 .91V17.21l-2.33-.92z")), lb = /* @__PURE__ */ l("proton", m("M4.08 2h9.17a6.61 6.61 0 0 1 0 13.21H9.5A1.79 1.79 0 0 0 7.71 17v5H4.08v-5.25a5.08 5.08 0 0 1 5.09-5.08h4.08a3.11 3.11 0 0 0 0-6.25H7.71v3.08H4.08z")), ub = /* @__PURE__ */ l("proton-mail", m("M2 6.58V4.5c0-.58 .58-.83 1-.5L10.33 10.5c.5 .42 .92 .58 1.42 .58L10.25 12.33c-.42 .42-1 .42-1.42 .09zM2 7.92l6.33 5.25c.75 .58 1.59 .58 2.34 0L17.58 7.08v13.05H4.08A2.08 2.08 0 0 1 2 18.04zM18.67 6.21l2.41-2.13c.42-.33 .92 0 .92 .5v13.46a2.08 2.08 0 0 1-2.08 2.09H18.67z")), db = /* @__PURE__ */ l("proton-vpn", m("M2 5.17C2.08 3.83 3.08 2.75 4.5 2.96L20.17 4.75c1.75 .25 2.41 2.08 1.41 3.58l-7.66 11.67c-1.09 1.67-3.34 1.33-3.92-.17c.67 0 1.08-.33 1.42-.83l5.91-8.92c1-1.5 .09-3.08-1.33-3.25zM2.33 6.21l13.17 1.5c1.08 .17 1.67 1.25 1 2.25L10.58 18.67c-.33 .5-1.08 .41-1.33-.09z")), fb = /* @__PURE__ */ l("nord-vpn", m("M3.92 19.92A10 10 0 1 1 20.08 19.92L15.29 12.08l-.46 .84l.5 2.21L12 9.42L9.96 12.92l.46 2.21L8.67 12.08z")), pb = /* @__PURE__ */ l("mullvad", m("M12 2a9.99 9.99 0 1 0 0 20a9.99 9.99 0 1 0 0-20z"), m("M7.83 7.33h2.17c.33-1.08 2-2.58 3.92-2.5c2.25 .25 3.75 2.17 3.58 4.5c-.17 1.42-1 1.67-1 2.67l-3.08-1.12l-3-2.51zM3.25 9.17c0-.75 .75-1 1.42-.75c1.25-.17 2.58-.09 3.5 0L9.5 9.33l3.25 2.75l3.33 1.17c.25 1.58 .25 3.25 1.59 4.5c-1.5 1.5-3.5 2.25-5.5 2.25c-2.25 0-4.09-1-5.17-2.25c1.25-1.33 1.5-1.58 1.25-2.25c-.42-.5-.42-.83-.17-1.08c-1.66-1.17-3.08-2.92-3.75-4.59c-.58 .09-1.08-.16-1.08-.66z"), m("M11.08 5.63a.83 1.12 0 1 0 0 2.25a.83 1.12 0 1 0 0-2.25z") + h(.92, "M8.5 14.46c1.5 .33 3.08-.09 4.25-1")), mb = /* @__PURE__ */ l("okta", h(5, "M12 4.5a7.49 7.49 0 1 0 0 15a7.49 7.49 0 1 0 0-15z")), hb = /* @__PURE__ */ l("auth0", m("M5.58 2h12.84L20.33 8.21c1.17 3.79 0 7.54-3.2 9.96L12 22L6.88 18.17C3.67 15.75 2.5 12 3.67 8.21zM12 2L10.04 8.21H3.67l5.12 3.79l-1.91 6.17L12 14.38l5.13 3.79l-1.92-6.17L20.33 8.21h-6.37z")), gb = /* @__PURE__ */ l("clerk", m("M13.96 9.15a2.84 2.84 0 1 0 0 5.7a2.84 2.84 0 1 0 0-5.7zM19.83 3.92c.25 .16 .25 .5 .09 .71L17.5 7c-.17 .21-.5 .25-.71 .13A5.75 5.75 0 0 0 9.08 14.83c.13 .25 .09 .5-.08 .71L6.63 17.92c-.21 .16-.55 .16-.71-.09A10 10 0 0 1 19.83 3.92zM10.83 16.88c-.25-.09-.5-.05-.66 .12L8.04 19.17c-.21 .21-.21 .54 0 .71a10 10 0 0 0 11.84 0c.2-.17 .2-.5 0-.71L17.75 17c-.17-.17-.42-.21-.67-.12a5.75 5.75 0 0 1-6.25 0z")), _b = /* @__PURE__ */ t({
	AnsibleIcon: () => v8,
	ApacheIcon: () => T8,
	AppwriteIcon: () => vx,
	AwsIcon: () => tx,
	AzureIcon: () => rx,
	BitbucketIcon: () => xb,
	CaddyIcon: () => E8,
	CassandraIcon: () => r5,
	CircleciIcon: () => d8,
	ClickhouseIcon: () => c5,
	CloudflareIcon: () => ix,
	CodebergIcon: () => Cb,
	CodepenIcon: () => Tb,
	CodesandboxIcon: () => Eb,
	DatabricksIcon: () => s5,
	DatadogIcon: () => S8,
	DependabotIcon: () => l8,
	DigitaloceanIcon: () => dx,
	DockerIcon: () => m8,
	DuckdbIcon: () => l5,
	ElasticIcon: () => e5,
	FirebaseIcon: () => _x,
	FlyIoIcon: () => ux,
	GitIcon: () => yb,
	GiteaIcon: () => Sb,
	GithubActionsIcon: () => u8,
	GithubIcon: () => vb,
	GitlabIcon: () => bb,
	GoogleCloudIcon: () => nx,
	GrafanaIcon: () => x8,
	HelmIcon: () => g8,
	HerokuIcon: () => sx,
	HetznerIcon: () => fx,
	InfluxdbIcon: () => a5,
	InsomniaIcon: () => r8,
	JenkinsIcon: () => f8,
	KafkaIcon: () => t5,
	KubernetesIcon: () => h8,
	LinodeIcon: () => mx,
	MariadbIcon: () => wx,
	MongodbIcon: () => xx,
	MysqlIcon: () => Cx,
	Neo4jIcon: () => i5,
	NetlifyIcon: () => ox,
	NewRelicIcon: () => C8,
	NginxIcon: () => w8,
	OpenapiIcon: () => a8,
	OvhIcon: () => px,
	PlanetscaleIcon: () => bx,
	PocketbaseIcon: () => yx,
	PostgresqlIcon: () => Sx,
	PostmanIcon: () => n8,
	PrometheusIcon: () => b8,
	RabbitmqIcon: () => n5,
	RailwayLogoIcon: () => lx,
	RedisIcon: () => Ex,
	RenderLogoIcon: () => cx,
	RenovateIcon: () => c8,
	ReplitIcon: () => t8,
	SentryIcon: () => o8,
	SnowflakeLogoIcon: () => o5,
	SonarqubeIcon: () => s8,
	SqliteIcon: () => Tx,
	StackOverflowIcon: () => wb,
	StackblitzIcon: () => e8,
	SupabaseIcon: () => gx,
	SwaggerIcon: () => i8,
	TerraformIcon: () => _8,
	TraefikIcon: () => ex,
	TravisCiIcon: () => p8,
	VagrantIcon: () => y8,
	VercelIcon: () => ax,
	VultrIcon: () => hx
}), vb = /* @__PURE__ */ c("github", { bold: "<path fill=\"currentColor\" stroke=\"none\" fill-rule=\"evenodd\" transform=\"translate(12 12) scale(.8) translate(-12 -12)\" d=\"M12-.5a12.5 12.5 0 1 0 0 25 12.5 12.5 0 1 0 0-25ZM15 23.6v-5.8a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.3-1.3 5.3-5.8a4.5 4.5 0 0 0-1.2-3.1 4.2 4.2 0 0 0-.1-3.1s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.6 3.3 5.6 3.6 5.6 3.6a4.2 4.2 0 0 0-.1 3.1 4.5 4.5 0 0 0-1.2 3.1c0 4.5 2.6 5.5 5.3 5.8a2.8 2.8 0 0 0-.8 2.2v5.8Z\"/>" }), yb = /* @__PURE__ */ l("git", m("M11.07 2.38a1.31 1.31 0 0 1 1.86 0l8.69 8.69a1.31 1.31 0 0 1 0 1.86l-8.69 8.69a1.31 1.31 0 0 1-1.86 0l-8.69-8.69a1.31 1.31 0 0 1 0-1.86z"), m("M12 6.37a1.54 1.54 0 1 0 0 3.09 1.54 1.54 0 1 0 0-3.09zM12 14.71a1.53 1.53 0 1 0 0 3.08 1.53 1.53 0 1 0 0-3.08zM16.21 10.54a1.54 1.54 0 1 0 0 3.09 1.54 1.54 0 1 0 0-3.09z") + h(1.29, "M7.83 3.75l8.34 8.33M12 7.83v8.34", "flat")), bb = /* @__PURE__ */ l("gitlab", m("M12 8.5h3.79l1.53-5.37a.98 .98 0 0 1 1.85-.09l2.41 6.29c.3 .84 .42 1.67 .42 2.5 0 1.67-.75 3.17-2.17 4.17l-7.2 5.38a1.08 1.08 0 0 1-.63 .2 1.08 1.08 0 0 1-.62-.2L4.17 16C2.75 15 2 13.5 2 11.83c0-.83 .13-1.66 .42-2.5l2.41-6.29a.98 .98 0 0 1 1.85 .09L8.21 8.5H12z")), xb = /* @__PURE__ */ l("bitbucket", m("M2.01 3.76a.67 .67 0 0 1 .66-.78h18.66a.67 .67 0 0 1 .66 .78l-2.7 16.69a.67 .67 0 0 1-.66 .57H5.37a.67 .67 0 0 1-.66-.57zM8.83 9.08h6.3l-1 5.84H9.87z")), Sb = /* @__PURE__ */ l("gitea", m("M5 5.86c3.25 .21 6.17 .33 9.08 .37 2.34-.04 4.75-.16 7-.37 .75-.04 .92 .54 .92 1.29 0 3.83-2 8.67-4 10.5-.33 .33-.67 .5-1.08 .5H11.5c-.67 0-1.17-.17-1.67-.67-.83-.83-1.58-1.83-2.16-3.08C4.33 14.23 2 11.82 2 8.82c0-1.84 1.17-3.09 3-2.96zM5.92 7.32c-1.59 0-2.42 .75-2.42 1.91 0 2.09 1.5 3.42 3.67 3.67-.67-1.75-1.09-3.58-1.25-5.58z"), m("M11.97 10a1 1 0 0 1 1.34-.47l3.59 1.76a1 1 0 0 1 .46 1.34l-1.75 3.59a1 1 0 0 1-1.34 .46l-3.59-1.75a1 1 0 0 1-.46-1.34z") + h(.92, "M14.21 6.15v4.17", "flat"), h(.88, "M13.92 10.82l-1.59 3.33M13.46 11.82l1.29 .66c.42 .25 .5 .5 .29 1l-.71 1.5") + m("M12.29 13.48a.74 .74 0 1 0 0 1.5 .74 .74 0 1 0 0-1.5zM14.33 14.23a.74 .74 0 1 0 0 1.5 .74 .74 0 1 0 0-1.5z")), Cb = /* @__PURE__ */ l("codeberg", m("M3.52 17.7a10 10 0 1 1 16.96 0L12.21 7.03a.27 .27 0 0 0-.42 0zM13.14 11.2h2.3l.85 1.08h-2.86zM13.76 13.53h3.51l.92 1.17h-4.13zM14.39 15.95h4.78l.92 1.16H14.7zM15.03 18.36h5.01l-.94 1.09h-3.79zM15.62 20.62h2.08l-1.86 1h.04z")), wb = /* @__PURE__ */ l("stack-overflow", h(1.72, "M7.08 17.61h8.77M7.59 13.64l8.44 1.76M8.8 9.66l7.91 3.61M11.18 5.85l6.72 5.54M14.3 2.86l5.2 6.97", "flat") + h(1.72, "M4.5 15.03v6.11h14.02v-6.11", "flat")), Tb = /* @__PURE__ */ l("codepen", m("M12 2a9.99 9.99 0 1 0 0 20 9.99 9.99 0 1 0 0-20z"), h(1.17, "M12 6.38l5.63 3.7v3.84L12 17.63l-5.62-3.71v-3.84z") + h(1.17, "M12 6.42v3.66M12 13.92v3.66M6.42 10.08 12 13.92l5.58-3.84M6.42 13.92 12 10.08l5.58 3.84")), Eb = /* @__PURE__ */ l("codesandbox", m("M2.5 2.5h19v19h-19zM4.44 4.44h15.12v15.12H4.44z")), e8 = /* @__PURE__ */ l("stackblitz", m("M15.77 2l-2.79 8.17h6L8.06 22l2.88-8.17H5.02z")), t8 = /* @__PURE__ */ l("replit", m("M3.67 3.25A1.25 1.25 0 0 1 4.92 2h5.83A1.25 1.25 0 0 1 12 3.25v5.42H4.92a1.25 1.25 0 0 1-1.25-1.25zM12 8.67h7.08a1.25 1.25 0 0 1 1.25 1.25v4.16a1.25 1.25 0 0 1-1.25 1.25H12zM3.67 20.75A1.25 1.25 0 0 0 4.92 22h5.83A1.25 1.25 0 0 0 12 20.75v-5.42H4.92a1.25 1.25 0 0 0-1.25 1.25z")), n8 = /* @__PURE__ */ l("postman", m("M12 2a9.99 9.99 0 1 0 0 20 9.99 9.99 0 1 0 0-20z"), m("M16.96 5.38a1.66 1.66 0 1 0 0 3.33 1.66 1.66 0 1 0 0-3.33zM14.67 7.88c.91-.13 1.5 .54 1.33 1.45-.5 2.34-3.67 5.67-7.75 7.34l.17 1.16-2.59-.08 4.42-4.33-1.33-.67c2.08-2.42 4.25-4.58 5.75-4.87z")), r8 = /* @__PURE__ */ l("insomnia", h(1.04, "M12 2.52a9.47 9.47 0 1 0 0 18.96 9.47 9.47 0 1 0 0-18.96z") + m("M12 4.88a7.12 7.12 0 1 0 0 14.25 7.12 7.12 0 1 0 0-14.25z"), m("M7.63 4.58a2.91 2.91 0 1 0 0 5.84 2.91 2.91 0 1 0 0-5.84z")), i8 = /* @__PURE__ */ l("swagger", h(1.04, "M12 2.52a9.47 9.47 0 1 0 0 18.96 9.47 9.47 0 1 0 0-18.96z") + h(1.21, "M9.33 7.63h-.58C7.83 7.63 7.5 8.17 7.5 9v1.17c0 1.16-.42 1.83-1.58 1.83 1.16 0 1.58 .67 1.58 1.83V15c0 .83 .33 1.38 1.25 1.38h.58M14.67 7.63h.58c.92 0 1.25 .54 1.25 1.37v1.17c0 1.16 .42 1.83 1.58 1.83-1.16 0-1.58 .67-1.58 1.83V15c0 .83-.33 1.38-1.25 1.38h-.58", "flat") + m("M9.5 11.25a.74 .74 0 1 0 0 1.5 .74 .74 0 1 0 0-1.5zM12 11.25a.74 .74 0 1 0 0 1.5 .74 .74 0 1 0 0-1.5zM14.5 11.25a.74 .74 0 1 0 0 1.5 .74 .74 0 1 0 0-1.5z")), a8 = /* @__PURE__ */ l("openapi", m("M10.83 4.33a8.83 8.83 0 1 0 0 17.67 8.83 8.83 0 1 0 0-17.67z"), m("M10.83 9.58a3.58 3.58 0 1 0 0 7.17 3.58 3.58 0 1 0 0-7.17z") + h(1, "M13.33 13.21l7.5 .13M12.57 14.97l5.21 5.39M9.9 15.48l-2.81 6.96M8.84 14.67l-5.99 4.51M8.33 13.17H.83M9.23 11.25 4.41 5.51M10.88 10.67l.13-7.5", "flat") + h(3.42, "M12.6 11.4l5.3-5.3", "flat"), m("M10.83 10.67a2.49 2.49 0 1 0 0 5 2.49 2.49 0 1 0 0-5zM19.54 2a2.45 2.45 0 1 0 0 4.92 2.45 2.45 0 1 0 0-4.92z") + h(1.58, "M10.83 13.17l8.71-8.71")), o8 = /* @__PURE__ */ l("sentry", h(1.62, "M4.14 16.37l-1.21 2.08a1.08 1.08 0 0 0 .92 1.58h5.04a6.87 6.87 0 0 0-3.46-5.93l1.71-2.94a10.24 10.24 0 0 1 5.12 8.87h3.37A13.61 13.61 0 0 0 8.78 8.25l2.1-3.62a1.29 1.29 0 0 1 2.25 0l7.91 13.73a1.11 1.11 0 0 1-.96 1.67h-1.87", "flat")), s8 = /* @__PURE__ */ l("sonarqube", h(1.38, "M12 2.69A9.31 9.31 0 0 1 21.31 12M12 21.31A9.31 9.31 0 0 1 2.69 12M12 5.9a6.1 6.1 0 0 1 6.1 6.1M12 18.1A6.1 6.1 0 0 1 5.9 12M12 9.12A2.88 2.88 0 0 1 14.88 12M12 14.88A2.88 2.88 0 0 1 9.12 12")), c8 = /* @__PURE__ */ l("renovate", m("M6.65 15.06a1.58 1.58 0 0 1 .06-2.23l5.66-5.37a1.58 1.58 0 0 1 2.23 .06l1.14 1.2a1.58 1.58 0 0 1-.06 2.23l-5.66 5.38a1.58 1.58 0 0 1-2.23-.06z") + h(1, "M13.27 7c-1.25-1.36-2.03-3.08-3.65-3.95-.44-.23-.76-.63-1.25-.54-.47 .09-.86 .44-.95 .91-.08 .41 .19 .72 .37 1.08 .45 .92 1.74 1.09 2 2.08 .09 .36 .28 .69 .08 1-.22 .32-.61 .32-1 .29-.69-.06-.7-.99-1.33-1.29-.39-.19-.75-.44-1.16-.29-.41 .15-.64 .53-.7 .95-.06 .4 .18 .73 .37 1.08C6.4 9 7.33 9.17 7.54 9.9c.1 .33 .28 .63 .09 .91-.18 .28-.51 .29-.83 .3-.63 0-.73-.85-1.33-1.04-.38-.12-.74-.27-1.08-.09-.37 .2-.52 .59-.54 1-.02 .37 .21 .66 .37 1 .48 .97 1.43 1.53 2.16 2.32") + h(1, "M15.02 8.16c.43-.15 .79-.46 1.24-.42 .47 .05 .81 .36 1.16 .67 .42 .36 .78 .79 .92 1.33 .16 .61-.05 1.21-.25 1.82-.46 1.38-2.13 1.8-2.82 3.07-.21 .37-.52 .66-.5 1.08 .02 .45 .42 .7 .66 1.08") + m("M16.97 16.38l3.07 2.44a1.25 1.25 0 0 1 .45 .77l.14 .8a1.33 1.33 0 0 1-.9 1.49l-.19 .06a1.33 1.33 0 0 1-1.36-.35l-3.29-3.43z")), l8 = /* @__PURE__ */ l("dependabot", m("M11.04 2.28a1.81 1.81 0 0 1 1.92 0l7.45 4.66a1.81 1.81 0 0 1 .85 1.54v7.04a1.81 1.81 0 0 1-.85 1.54l-7.45 4.66a1.81 1.81 0 0 1-1.92 0l-7.45-4.66a1.81 1.81 0 0 1-.85-1.54V8.48a1.81 1.81 0 0 1 .85-1.54z"), m("M7.06 9.45a.58 .58 0 0 1 .58-.58h8.72a.58 .58 0 0 1 .58 .58v6.33a.58 .58 0 0 1-.58 .58H7.64a.58 .58 0 0 1-.58-.58z") + m("M6.41 12.08a.16 .16 0 0 1 .16-.16h10.86a.16 .16 0 0 1 .16 .16v2.31a.16 .16 0 0 1-.16 .16H6.57a.16 .16 0 0 1-.16-.16z") + m("M11.38 6.45h1.85V9.2h-.98v-.9h-.87z"), h(1.11, "M8.96 12.7l.86 .82 1.23-1.23M15.04 12.7l-.86 .82-1.23-1.23")), u8 = /* @__PURE__ */ l("github-actions", h(1, "M6.17 2.5a3.66 3.66 0 1 0 0 7.33 3.66 3.66 0 1 0 0-7.33zM11.67 10a2.41 2.41 0 1 0 0 4.83 2.41 2.41 0 1 0 0-4.83zM19.08 10a2.41 2.41 0 1 0 0 4.83 2.41 2.41 0 1 0 0-4.83zM11.67 16.67a2.41 2.41 0 1 0 0 4.83 2.41 2.41 0 1 0 0-4.83zM19.08 16.67a2.41 2.41 0 1 0 0 4.83 2.41 2.41 0 1 0 0-4.83z") + h(1, "M5.75 9.92v5.83a3.33 3.33 0 0 0 3.33 3.33M5.83 9.92c.34 1.66 1.5 2.5 3.25 2.5M14.17 12.42h2.33M15.58 19.08h.92") + h(.83, "M10.75 12.5l.67 .67 1.25-1.34M18.17 12.5l.66 .67 1.25-1.34") + m("M4.67 4.72a.58 .58 0 0 1 .89-.5l2.32 1.45a.58 .58 0 0 1 0 .99L5.56 8.11a.58 .58 0 0 1-.89-.5z")), d8 = /* @__PURE__ */ l("circleci", m("M2.13 9.73a10 10 0 1 1 0 4.54 .29 .29 0 0 1 .3-.34h4.2a.5 .5 0 0 1 .46 .3 5.25 5.25 0 1 0 0-4.46 .5 .5 0 0 1-.46 .3h-4.2a.29 .29 0 0 1-.3-.34zM11.88 9.56a2.43 2.43 0 1 0 0 4.88 2.43 2.43 0 1 0 0-4.88z")), f8 = /* @__PURE__ */ l("jenkins", h(1, "M6.46 6.17c.85-.87 1.46-1.94 2.5-2.58 1.3-.8 2.81-1.14 4.33-1.08 1.51 .05 2.98 .4 4.17 1.33 1.16 .91 1.83 2.24 2.25 3.66 .46 1.59 .19 3.21-.09 4.84-.23 1.35-.37 2.71-1.16 3.83-.58 .82-1.22 1.59-2.17 1.91-.99 .34-2.01 .1-3-.25-1.42-.49-2.18-1.85-3.33-2.83") + h(1, "M6.46 6.17c-1.17 .5-1.67 1.67-1.25 3.58-.92 1.25-.42 3.92 1.83 3.92 0 1.33 .42 2.5 1.09 3.5 .5 .83 1.33 1.25 2.33 1.33M7.71 16.92l-4.33 2.5 .75 2.08h15.58l.91-2.67-1.83-2.16M6.46 6.17c1.67-.33 2.17 1 1.33 4.67") + m("M11.29 18c1.17-.17 2.33 .5 3.67 1.67-1.17 .5-1.84 1.66-3 1.83-.83-.83-1-2.33-.67-3.5zM15.96 19.67c.5-1 1.33-1.84 2.41-2 .42 1 .42 2.33-.08 3.33-.83 0-1.5-1-2.33-1.33z") + h(1, "M11.04 7.17c.42-.67 1.08-1 1.75-.92M17.62 6c.42-.16 .84-.08 1.17 .17M12.71 10c.58 .25 1.16 .17 1.5-.16M16.29 8.34l1.92 3.58c-.5 1.08-1.59 1.42-2.84 1.33M13.46 14.75c1.5 .92 3.5 .84 5.16-.33")), p8 = /* @__PURE__ */ l("travis-ci", h(1, "M4.83 8.34C5.74 4.84 8.5 2.5 12 2.5c3.5 0 6.26 2.34 7.17 5.84") + h(1, "M7.91 7.84c-1.83 .17-3.42 .67-4.84 1.33l.46 2.51M16.09 7.84c1.83 .17 3.42 .67 4.84 1.33l-.46 2.51M3.53 11.68c5.13-1.59 11.81-1.59 16.94 0") + h(1, "M5.16 11.51c.08 2.34 .42 4.17 1 6.01M7.83 13.01c0-1.42 1.58-1.42 1.58 0M5.58 14.18l1.33 1 4.17-.58 .67-1.84H12M18.84 11.51c-.08 2.34-.42 4.17-1 6.01M16.17 13.01c0-1.42-1.58-1.42-1.58 0M18.42 14.18l-1.33 1-4.17-.58-.67-1.84H12") + m("M10.08 4.67a.17 .17 0 0 1 .17-.17h3.5a.17 .17 0 0 1 .17 .17v1.05a.17 .17 0 0 1-.2 .16l-.94-.17a.17 .17 0 0 0-.2 .16v1.97a.17 .17 0 0 0 .17 .17h.33a.17 .17 0 0 1 .17 .16v.5a.17 .17 0 0 1-.17 .17h-2.16a.17 .17 0 0 1-.17-.17v-.5a.17 .17 0 0 1 .17-.16h.33a.17 .17 0 0 0 .17-.17V5.87a.17 .17 0 0 0-.2-.16l-.94 .17a.17 .17 0 0 1-.2-.16z") + m("M12 16.85c-.92 .25-1.5-.67-2.34-.67-1 0-1.33 1.42-2.75 1.42-1 0-1.92-1.25-2.75-1.08-.34 .33 .25 1.16 .67 1.83 1 1.67 3 2 5 2.17 1 0 1.67-.67 2.17-1.67 .5 1 1.17 1.67 2.17 1.67 2-.17 4-.5 5-2.17 .42-.67 1.01-1.5 .67-1.83-.83-.17-1.75 1.08-2.75 1.08-1.42 0-1.75-1.42-2.75-1.42-.84 0-1.42 .92-2.34 .67z") + h(1, "M8.66 20.69c2.01 1.08 4.67 1.08 6.68 0")), m8 = /* @__PURE__ */ l("docker", m("M2 12.42a.33 .33 0 0 1 .33-.34h13.34c.75 0 1.41-.16 1.83-.41-1.08-1.25-.83-2.75 .17-3.75 1 .58 1.58 1.5 1.66 2.5 1-.25 2-.09 2.67 .41-.5 1.42-1.75 2-3.08 1.92-1.75 4.5-5.42 6.83-9.84 6.83-4.66 0-7-2.5-7.08-7.16zM3.71 9.58a.17 .17 0 0 1 .17-.16h1.5a.17 .17 0 0 1 .16 .16v1.5a.17 .17 0 0 1-.16 .17h-1.5a.17 .17 0 0 1-.17-.17zM6.21 9.58a.17 .17 0 0 1 .17-.16h1.5a.17 .17 0 0 1 .16 .16v1.5a.17 .17 0 0 1-.16 .17h-1.5a.17 .17 0 0 1-.17-.17zM8.71 9.58a.17 .17 0 0 1 .17-.16h1.5a.17 .17 0 0 1 .16 .16v1.5a.17 .17 0 0 1-.16 .17h-1.5a.17 .17 0 0 1-.17-.17zM11.21 9.58a.17 .17 0 0 1 .17-.16h1.5a.17 .17 0 0 1 .16 .16v1.5a.17 .17 0 0 1-.16 .17h-1.5a.17 .17 0 0 1-.17-.17zM13.71 9.58a.17 .17 0 0 1 .17-.16h1.5a.17 .17 0 0 1 .16 .16v1.5a.17 .17 0 0 1-.16 .17h-1.5a.17 .17 0 0 1-.17-.17zM6.21 7.08a.17 .17 0 0 1 .17-.16h1.5a.17 .17 0 0 1 .16 .16v1.5a.17 .17 0 0 1-.16 .17h-1.5a.17 .17 0 0 1-.17-.17zM8.71 7.08a.17 .17 0 0 1 .17-.16h1.5a.17 .17 0 0 1 .16 .16v1.5a.17 .17 0 0 1-.16 .17h-1.5a.17 .17 0 0 1-.17-.17zM11.21 7.08a.17 .17 0 0 1 .17-.16h1.5a.17 .17 0 0 1 .16 .16v1.5a.17 .17 0 0 1-.16 .17h-1.5a.17 .17 0 0 1-.17-.17zM11.21 4.58a.17 .17 0 0 1 .17-.16h1.5a.17 .17 0 0 1 .16 .16v1.5a.17 .17 0 0 1-.16 .17h-1.5a.17 .17 0 0 1-.17-.17z")), h8 = /* @__PURE__ */ l("kubernetes", m("M11.27 2.37a1.68 1.68 0 0 1 1.46 0l6.67 3.22a1.68 1.68 0 0 1 .91 1.14l1.65 7.22a1.68 1.68 0 0 1-.33 1.42l-4.61 5.79a1.68 1.68 0 0 1-1.32 .63H8.3a1.68 1.68 0 0 1-1.32-.63l-4.61-5.79a1.68 1.68 0 0 1-.33-1.42l1.65-7.22a1.68 1.68 0 0 1 .91-1.14z"), h(1.22, "M12 7.6a4.81 4.81 0 1 0 0 9.64 4.81 4.81 0 1 0 0-9.64z") + h(1.09, "M12 12.42V5.29M12 12.42l5.57-4.44M12 12.42l6.95 1.59M12 12.42l3.09 6.42M12 12.42l-3.09 6.42M12 12.42l-6.95 1.59M12 12.42 6.43 7.98") + m("M12 11a1.42 1.42 0 1 0 0 2.85A1.42 1.42 0 1 0 12 11z")), g8 = /* @__PURE__ */ l("helm", m("M6.13 8.17a7 7 0 0 1 11.75 0h-1.46a5.83 5.83 0 0 0-8.84 0zM6.13 15.83a7 7 0 0 0 11.75 0h-1.46a5.83 5.83 0 0 1-8.84 0z") + m("M12 2a.79 1.92 0 1 0 0 3.83A.79 1.92 0 1 0 12 2zM5.98 4.01a.79 1.92-37 1 0 2.31 3.07 .79 1.92-37 1 0-2.31-3.07zM18.02 4.01a.79 1.92 37 1 0-2.31 3.07 .79 1.92 37 1 0 2.31-3.07zM12 22a.79 1.92 180 1 0 0-3.83A.79 1.92 180 1 0 12 22zM18.02 19.99a.79 1.92 143 1 0-2.31-3.07 .79 1.92 143 1 0 2.31 3.07zM5.98 19.99a.79 1.92-143 1 0 2.31-3.07 .79 1.92-143 1 0-2.31 3.07z") + m("M3.17 9.83H4.5v1.5h1.17v-1.5H7v4.34H5.67v-1.59H4.5v1.59H3.17zM8.25 9.83h3v1.09H9.58v.58h1.5v1h-1.5v.58h1.67v1.09h-3zM12.33 9.83h1.34V13h1.5v1.17h-2.84zM16.17 9.83h1.08l1.25 1.5 1.25-1.5h1.08v4.34h-1.25v-2.25l-1.08 1.16-1.08-1.16v2.25h-1.25z")), _8 = /* @__PURE__ */ l("terraform", m("M3.03 2l5.31 3.06v6.15L3.03 8.15zM9.34 5.64l5.32 3.06v6.15l-5.32-3.06zM9.34 12.79l5.32 3.06V22l-5.32-3.06zM15.66 8.71l5.31-3.07v6.15l-5.31 3.06z")), v8 = /* @__PURE__ */ l("ansible", m("M12 2a9.99 9.99 0 1 0 0 20 9.99 9.99 0 1 0 0-20z"), m("M7.17 17.04l4.38-10.53a.67 .67 0 0 1 1.23 0l4.08 9.73a.71 .71 0 0 1-1.1 .82l-5.38-4.35-1.75 4.33zM12.17 8.25l2.58 6.33-3.92-3.04z")), y8 = /* @__PURE__ */ l("vagrant", m("M12 12.42l2.65-6.13V4.58L19.04 2l2.63 1.54v1.92l-5.92 14.37L12 22l-3.75-2.17L2.33 5.46V3.54L4.96 2l4.39 2.58v1.71L12 12.42z")), b8 = /* @__PURE__ */ l("prometheus", m("M12 2a9.99 9.99 0 1 0 0 20 9.99 9.99 0 1 0 0-20z"), m("M8.88 13.08c-.44-.79-.87-1.59-.96-2.5C7.83 9.7 8.17 8.87 8.33 8c.17-.87 .38-1.73 .59-2.58 .27 .31 .55 .62 .75 1 .3 .59 .36 1.26 .41 1.91 .31-.53 .61-1.07 .75-1.66 .15-.61-.1-1.24 .09-1.84 .2-.64 .64-1.16 1.08-1.66-.02 .41-.05 .83 0 1.25 .09 .85 .64 1.57 .83 2.41 .2 .82 .27 1.66 .34 2.5 .14-.78 .27-1.57 .5-2.33 .22-.77 .53-1.51 .83-2.25 .09 .53 .19 1.06 .33 1.58 .21 .75 .69 1.4 .84 2.17 .16 .83 .15 1.67 0 2.5-.14 .73-.45 1.41-.75 2.08l3.25-.66c-.14 .42-.28 .85-.5 1.25-.27 .48-.64 .88-1 1.29H7.33c-.36-.41-.73-.81-1-1.29-.22-.4-.36-.83-.5-1.25l3.05 .66zM7.33 15.96h9.34v1.62H7.33zM9.17 18.58h5.66c-.16 1.34-1.33 2.17-2.83 2.17-1.5 0-2.67-.83-2.83-2.17z")), x8 = /* @__PURE__ */ l("grafana", m("M21.17 11.67c-.23-1.08-.46-2.16-.92-3.17-.38-.83-.9-1.58-1.42-2.33 .09-.3 .18-.61 .17-.92-.01-.38-.17-.74-.33-1.08-.36-.04-.73-.07-1.09 0-.35 .07-.68 .24-1 .41-.32-.13-.65-.26-1-.33-.33-.07-.66-.07-1-.08-.13-.47-.27-.95-.58-1.34-.31-.37-.74-.6-1.17-.83-.42 .23-.85 .46-1.16 .83-.35 .41-.51 .92-.67 1.42-.39 .15-.79 .31-1.17 .5-.37 .2-.73 .43-1.08 .67-.63-.18-1.26-.35-1.92-.34-.72 .02-1.4 .26-2.08 .5-.04 .67-.08 1.35 .08 2 .17 .67 .55 1.26 .92 1.84-.13 .33-.25 .65-.33 1-.1 .38-.13 .77-.17 1.16-.51 .29-1.02 .57-1.42 1-.49 .54-.75 1.24-1 1.92 .5 .54 1.01 1.08 1.67 1.42 .6 .3 1.26 .4 1.92 .5 .12 .31 .24 .63 .41 .91 .19 .31 .43 .57 .67 .84-.13 .49-.26 .99-.25 1.5 .01 .51 .17 1.01 .33 1.5 .62 .01 1.25 .03 1.84-.17 .52-.18 .97-.51 1.41-.83 .44 .13 .88 .27 1.34 .33 .49 .06 1 .03 1.5 0 .32 .37 .66 .74 1.08 1 .41 .25 .87 .38 1.33 .5 .36-.32 .72-.64 .92-1.08 .21-.47 .19-.99 .17-1.5 .34-.29 .69-.59 1-.92 .31-.34 .57-.71 .83-1.08 .37-.03 .73-.05 1.08-.17 .33-.11 .63-.31 .92-.5-.06-.43-.12-.87-.33-1.25-.19-.33-.47-.58-.75-.83-.01-.97-.02-1.95-.42-2.84-.4-.88-1.01-1.65-1.83-2.16-.85-.54-1.84-.79-2.84-.71-.95 .07-1.86 .41-2.58 1.04-.69 .61-1.19 1.42-1.33 2.33-.11 .69-.06 1.38 .25 2 .26 .52 .66 .96 1.16 1.25 .46 .26 .98 .41 1.5 .38 .66-.04 1.26 .19 1.34-.46 .02-.16-.01-.32-.09-.46-.28-.49-.69 .16-1.25 .04-.47-.1-.92-.31-1.25-.66-.36-.39-.55-.89-.58-1.42-.03-.54 .1-1.07 .42-1.5 .3-.42 .75-.68 1.25-.83 .54-.18 1.12-.16 1.66 0 .63 .18 1.17 .57 1.59 1.08 .45 .54 .71 1.21 .79 1.92 .08 .81-.14 1.62-.54 2.33-.41 .72-1.02 1.29-1.75 1.67-.8 .4-1.7 .5-2.59 .41-.9-.08-1.75-.41-2.5-.91-.78-.53-1.41-1.24-1.83-2.09-.45-.9-.57-1.91-.54-2.91 .03-1.18 .32-2.34 .96-3.34 .56-.87 1.32-1.61 2.25-2.08 .87-.44 1.85-.6 2.83-.58 .92 .01 1.83 .2 2.67 .58 .93 .42 1.7 1.1 2.41 1.83 .88 .9 1.49 2 2.09 3.09z")), S8 = /* @__PURE__ */ l("datadog", m("M2.6 3.93 19.05 2l1.18 9.99-9.74 1.93 .59 4.79-4.45 1.42-2.02 .34z"), m("M4.53 6.37c.14-.82 .85-1.24 1.59-1.6 .6-.29 1.22-.53 1.85-.34 .5 .16 .66 .82 1.18 .93 .64 .13 1.04-.53 1.67-.67 .73-.17 1.49 .19 2.19-.09 .59-.23 .79-1 1.42-1.09 .64-.09 1.21 .24 1.68 .67 .85 .77 1.68 1.41 .84 2.19-.23 .21-.63 .08-.84 .33-.19 .24-.15 .54-.16 .84-.04 .81 .66 1.39 .84 2.18 .16 .75 .44 1.47 .16 2.19-.18 .47-.55 .83-.92 1.17l-5.54 .84 .59 4.87-.26 2.02-4.19-.68c-.52-.33-1.07-.71-1.18-1.34-.08-.47 .15-.9 .34-1.34 .43-.99 1.81-1.17 2.18-2.19 .22-.59 .29-1.22 .17-1.84-.15-.72-.81-1.17-1.09-1.85-.32-.74-.13-1.6-.59-2.27-.32-.46-.93-.63-1.26-1.09-.41-.57-.79-1.15-.67-1.84z"), m("M10.49 13.92l9.99-2.01 .92 7.89-9.99 1.85zM11.58 14.76l7.98-1.59 .75 5.79-7.97 1.47zM12.34 19.59l1.51-2.56 1.42 .42 1.43-2.35 1.68 1.17 1.18-2.68 .67 4.61z") + m("M11.24 8.04a.92 .92 0 1 0 0 1.85 .92 .92 0 1 0 0-1.85zM14.94 7.37a.75 .75 0 1 0 0 1.51 .75 .75 0 1 0 0-1.51zM14.27 11.15c-.02-.57 .52-.51 1.09-.59 .4-.05 .78-.16 1.01 .17 .29 .44-.05 .83-.51 1.09-.31 .18-.68 .16-1.01 0-.3-.14-.58-.33-.58-.67z") + h(.84, "M7.89 4.94c1 1.93 .92 3.94-.93 4.11M7.55 16.86c1.43 .08 2.44 1.09 2.44 2.6 0 1.35-.93 2.27-2.27 2.1M10.66 12.58c1 .92 2.35 1.09 3.52 .67")), C8 = /* @__PURE__ */ l("new-relic", m("M4.42 6.38 12 2l8.67 5v10l-7.59 4.38v-3.84l4.25-2.46V8.92L12 5.83 7.71 8.29zM3.33 7.08l8.67 5V22l-3.33-1.92V14l-5.34-3.08z")), w8 = /* @__PURE__ */ l("nginx", m("M12 2l8.67 5v10L12 22l-8.67-5V7zM7.04 8.25c0-.71 .59-1.17 1.29-1.17 .67 0 1.13 .25 1.55 .75l4.87 5.84V8.25a1.12 1.12 0 0 1 2.25 0v7.5c0 .71-.58 1.17-1.33 1.17-.67 0-1.13-.25-1.54-.75l-4.88-5.84v5.42a1.1 1.1 0 0 1-2.21 0z")), T8 = /* @__PURE__ */ l("apache", m("M16.23 1.79c.47 .15 .6 .63 .77 1.11 .23 .67 .01 1.35-.18 2.05-.18 .7-.52 1.36-.93 1.96-.46 .67-1.47 .52-.77 .94 .1 .06 .22 .07 .34 .08l-.77 2.05-.43 1.54c-.45 .9-.91 1.82-1.62 2.56-1.09 1.14-3.33 .82-1.88 1.45 .58 .25 1.14-.1 1.63-.43-.32 .63-.64 1.27-1.2 1.71-.59 .46-1.32 .62-2.05 .77l-.85-1.11c-.02-1.14-.03-2.29 .17-3.42 .25-1.37 .78-2.66 1.37-3.92 .74-1.6 1.69-3.08 2.81-4.44 .69-.84 1.29-1.75 2.22-2.3 .49-.3 .83-.78 1.37-.6z") + m("M7.52 14.76l1.2 1.2 .68 1.96-.77-.6-1.62 .17 1.11-.85z") + h(.81, "M9.02 16.81l-1.71 5.03"), h(.68, "M15.12 4.43c-2.22 3.16-4.36 6.92-5.81 11.01")), E8 = /* @__PURE__ */ l("caddy", h(1.01, "M6.87 20.12A9.71 9.71 0 0 0 20.51 8.84M19.11 5.78A9.71 9.71 0 0 0 3.37 16.62") + h(1.14, "M20.12 5.95a1.3 1.3 0 1 0 0 2.62 1.3 1.3 0 1 0 0-2.62zM5.82 15.79a2.26 2.26 0 1 0 0 4.54 2.26 2.26 0 1 0 0-4.54z") + h(1.27, "M8.71 10.58V7.83a2.61 2.61 0 0 1 5.24 0v2.75", "flat") + h(1.27, "M6.57 14.52v-3.41a.52 .52 0 0 1 .52-.53h8.44a.52 .52 0 0 1 .52 .53v5.68a.52 .52 0 0 1-.52 .53h-5.6", "flat") + h(1.14, "M7.48 15.92 10.89 14M18.94 8.14l-2.01 1.57", "flat")), ex = /* @__PURE__ */ l("traefik", h(1.8, "M12 4.57 2.9 9.73l9.1 5.11 9.1-5.11-4.49-2.52-4.36 2.47M6.88 12.66 2.9 15.05l9.1 5.16 9.1-5.16-3.98-2.39") + m("M12 2.89a1.67 1.67 0 1 0 0 3.36 1.67 1.67 0 1 0 0-3.36zM12.25 8.01a1.67 1.67 0 1 0 0 3.35 1.67 1.67 0 1 0 0-3.35z")), tx = /* @__PURE__ */ l("aws", h(1.26, "M3.71 7.06c.67-.33 1.26-.46 1.76-.46 1.09 0 1.5 .63 1.5 1.72v2.09c0 .5 .09 .75 .34 1.17M6.97 9.41C6.39 9.28 5.8 9.2 5.3 9.2c-1.25 0-1.92 .54-1.92 1.21 0 .75 .5 1.17 1.33 1.17 1.09 0 2.26-.67 2.26-1.67") + h(1.26, "M8.86 6.73l1.59 4.77h.25l1.59-4.77 1.59 4.77h.25l1.59-4.77M20.32 6.98c-.54-.25-.96-.38-1.55-.38-.92 0-1.38 .46-1.38 1.13 0 1.59 3.31 1.01 3.31 2.6 0 .83-.76 1.29-1.84 1.29-.67 0-1.17-.08-1.68-.37") + m("M2.37 13.92c2.85 1.68 6.28 2.6 9.71 2.6 2.68 0 5.35-.59 7.61-1.51 .51-.21 .84 .34 .42 .67-2.17 1.51-5.19 2.34-7.95 2.34-3.85 0-7.36-1.42-10.04-3.72-.25-.21-.08-.54 .25-.38zM18.44 13.84c1.25-.67 2.76-.67 3.35-.33 .5 .58 .08 2.26-.84 3.43-.25 .33-.59 .16-.42-.25 .25-.76 .5-1.59 .34-1.93-.26-.33-1.34-.42-2.18-.33-.5 0-.59-.42-.25-.59z")), nx = /* @__PURE__ */ l("google-cloud", m("M4.44 9.67a7.87 7.87 0 0 1 15.12 0 5.68 5.68 0 0 1-3.16 10.34H7.65A5.68 5.68 0 0 1 4.44 9.67zM8.78 8.83a4.39 4.39 0 0 1 7.57 2.94v.41a2.18 2.18 0 0 1 .05 4.36H7.65a2.18 2.18 0 1 1 1.96-3.14l2.47-2.47a5.68 5.68 0 0 0-3.3-2.1z")), rx = /* @__PURE__ */ l("azure", m("M7.56 3.49a1.43 1.43 0 0 1 1.35-.97h6.45a1.26 1.26 0 0 1 1.2 .87l5.38 16.44a1.26 1.26 0 0 1-1.2 1.65h-6.51a.67 .67 0 0 1-.4-.13l-4.39-3.19-.85 2.57a1.09 1.09 0 0 1-1.03 .75H3.34a1.34 1.34 0 0 1-1.27-1.78zM10.28 3.57h4.6a.42 .42 0 0 1 .4 .29l5.45 16.17a.34 .34 0 0 1-.31 .44h-4.65zM11.79 11.2l2.78 8.79a.34 .34 0 0 1-.25 .43l-.12 .03a.25 .25 0 0 1-.2-.05l-7.71-5.67h4.11z")), ix = /* @__PURE__ */ l("cloudflare", m("M2 16.55c0-2 1.17-3.33 2.88-3.41C4.83 11.39 5.67 10.3 7 10.3c.5 0 1 .17 1.33 .5a4.67 4.67 0 0 1 9.05 .34l-.13 .83c-.42 1.33-1.25 1.92-2.58 1.92H7.58a.45 .45 0 0 0 0 .91h7.09c1 0 1.33 .59 1.08 1.42-.06 .22-.19 .33-.42 .33zM17.83 11.47c2.34 0 4.17 2.08 4.17 4.75 0 .22-.11 .33-.33 .33h-5c.25-1.08 .91-1.75 2-1.75H20a.45 .45 0 0 0 0-.91h-.83c-1.34 0-1.75-.59-1.59-1.5z")), ax = /* @__PURE__ */ l("vercel", m("M12 3.33l10 17.34H2z")), ox = /* @__PURE__ */ l("netlify", m("M2 11.42a.21 .21 0 0 1 .21-.21H7.5a.21 .21 0 0 1 .21 .21v1.16a.21 .21 0 0 1-.21 .21H2.21a.21 .21 0 0 1-.21-.21zM16.29 11.42a.21 .21 0 0 1 .21-.21h5.29a.21 .21 0 0 1 .21 .21v1.16a.21 .21 0 0 1-.21 .21H16.5a.21 .21 0 0 1-.21-.21zM11.21 3.46a.21 .21 0 0 1 .21-.21h1.16a.21 .21 0 0 1 .21 .21v3.92a.21 .21 0 0 1-.21 .2h-1.16a.21 .21 0 0 1-.21-.2zM11.21 16.63a.21 .21 0 0 1 .21-.21h1.16a.21 .21 0 0 1 .21 .21v3.91a.21 .21 0 0 1-.21 .21h-1.16a.21 .21 0 0 1-.21-.21zM8.83 8.46a.23 .23 0 0 1-.25 .25h-.75a.5 .5 0 0 1-.33-.13l-1.17-1.2a.33 .33 0 0 1 0-.46l.71-.67a.33 .33 0 0 1 .46 0l1.17 1.17a.5 .5 0 0 1 .16 .33zM8.83 15.54a.23 .23 0 0 0-.25-.25h-.75a.5 .5 0 0 0-.33 .13l-1.17 1.21a.33 .33 0 0 0 0 .45l.71 .67a.33 .33 0 0 0 .46 0l1.17-1.17a.5 .5 0 0 0 .16-.33zM9.33 9.38a.21 .21 0 0 1 .21-.21h2.79c1.5 0 2.34 .83 2.34 2.33v3.08a.21 .21 0 0 1-.21 .21h-1.17a.21 .21 0 0 1-.21-.21v-2.83c0-.83-.33-1.08-1-1.08h-1.16v3.91a.21 .21 0 0 1-.21 .21H9.54a.21 .21 0 0 1-.21-.21z")), sx = /* @__PURE__ */ l("heroku", h(1.13, "M3.6 3.98a1.42 1.42 0 0 1 1.42-1.42h13.96a1.42 1.42 0 0 1 1.42 1.42v16.04a1.42 1.42 0 0 1-1.42 1.42H5.02a1.42 1.42 0 0 1-1.42-1.42z") + m("M7.48 5h2v5.58c1.42-.41 2.67-.58 3.75-.58 2.25 0 3.21 1.17 3.21 2.75V19h-2v-6.08c0-.67-.38-1-1.29-1-2 0-4.17 .91-5.67 1.66zM14.48 5h2c-.17 1.17-.75 2.33-1.5 3.25h-2c.83-1 1.33-2.08 1.5-3.25zM7.48 15l2.29 2-2.29 2z")), cx = /* @__PURE__ */ l("render-logo", m("M2 11.33a.22 .22 0 0 1 .33-.21c1 .55 2.09 .88 3.25 .88 3.59 0 6.17-2.33 6.46-5.58A5 5 0 1 1 17 12h-2.5a2.5 2.5 0 0 0-2.5 2.5V22H2z")), lx = /* @__PURE__ */ l("railway-logo", m("M12 2a9.99 9.99 0 1 0 0 20 9.99 9.99 0 1 0 0-20z"), h(1.04, "M1.17 7.58h10c2.91 0 4.33 1.17 6.33 3.84C18.67 13 17.67 14 16.42 14H1.17M1.17 9.83h8.91M1.17 11.96h16.58M1.17 15.92h21.66", "flat")), ux = /* @__PURE__ */ l("fly-io", m("M11.13 17.58c-3.55-3.41-5.8-6.16-5.8-9.25C5.33 4.67 8.17 2 12 2c3.83 0 6.67 2.67 6.67 6.33 0 3.09-2.25 5.84-5.79 9.25 .87 .42 1.37 1.25 1.37 2.17a2.24 2.24 0 1 1-4.5 0c0-.92 .5-1.75 1.38-2.17zM11.83 3.33C10 3.5 9.08 5.5 9.08 8.08c0 2.67 1.09 5.5 2.75 8.09zM13.33 3.33C16 4 17.5 6 17.5 8.33c0 2.67-1.83 5.09-4.71 7.84 1.71-3.34 2.54-5.84 2.54-8 0-2.17-.75-4-2-4.84zM12 18.83c.58 .5 .83 .84 .83 1.25a.83 .67 0 0 1-1.66 0c0-.41 .25-.75 .83-1.25z")), dx = /* @__PURE__ */ l("digitalocean", m("M2 12a10 10 0 1 1 10 10v-3.87A6.13 6.13 0 1 0 5.88 12zM8.17 14.29H12v3.84H8.17zM5.21 18.13h2.96v2.95H5.21zM2.71 15.63h2.5v2.5h-2.5z")), fx = /* @__PURE__ */ l("hetzner", m("M2.5 2.5h19v19h-19z"), m("M5.59 6.18a.48 .48 0 0 1 .47-.47H8a.48 .48 0 0 1 .48 .47v11.68a.48 .48 0 0 1-.48 .47H6.06a.48 .48 0 0 1-.47-.47zM15.52 6.18a.48 .48 0 0 1 .48-.47h1.94a.48 .48 0 0 1 .47 .47v11.68a.48 .48 0 0 1-.47 .47H16a.48 .48 0 0 1-.48-.47z") + m("M8.04 10.75h7.92v2.5H8.04z")), px = /* @__PURE__ */ l("ovh", m("M3.29 6.73l3.59 6.17 3.91-6.84h5.79L9.79 17.94h-5.5C2.83 16.4 2 14.31 2 11.98c0-1.92 .42-3.67 1.29-5.25zM20.71 6.73c.87 1.58 1.29 3.33 1.29 5.25 0 2.33-.83 4.42-2.29 5.96h-5.46l1.67-2.96h-2.21l2.62-4.58h2.3z")), mx = /* @__PURE__ */ l("linode", m("M3.72 3.76 8.65 2l3.52 1.84L7.15 5.93zM5.22 10.7l1.01-.58 1.75 1 3.27-1.34 1.25 1.09-4.18 2.51zM6.31 16.23l.84-.59 1.67 1.51 3.01-1.76 .92 .92-3.76 2.68zM12.59 12.21l1.5-.92 2.76 2.09-2.84 2.01-1.42-1.01zM15.18 10.79l2.34-1.51 2.76 1.59-2.34 1.84z") + h(.84, "M4.13 3.92l.92 4.94 2.93 2.26L12 9.03l-.17-4.94M7.31 5.85l.84 5.27M5.64 10.87l.75 3.85 2.43 2.43 3.51-2.35-.16-3.59M8.4 13.38l.59 3.77M6.73 16.39l.58 2.93 2.18 2.26 2.93-2.26v-2.68M9.07 18.99l.42 2.59M14.09 15.39v2.59l2.26-1.92 .17-2.34M14.09 17.98l-1.25-.92M17.94 12.63l-.17 2.42 1.85-1.42 .25-2.42M17.77 15.05l-1-.58")), hx = /* @__PURE__ */ l("vultr", m("M2.15 4.85a.95 .95 0 0 1 .8-1.47h5.48a.99 .99 0 0 1 .84 .47l6.85 10.95a.99 .99 0 0 1 0 1.05l-2.67 4.3a.99 .99 0 0 1-1.69 0zM13.63 4.78a.91 .91 0 0 1 .77-1.4h5.19a.99 .99 0 0 1 .83 .45L21.86 6a.83 .83 0 0 1 .01 .91l-2.64 4.14a.99 .99 0 0 1-1.68-.01z")), gx = /* @__PURE__ */ l("supabase", m("M10.31 2.34a.92 .92 0 0 1 1.63 .58v6.2H20a1.8 1.8 0 0 1 1.41 2.92l-7.72 9.62a.92 .92 0 0 1-1.63-.58v-6.2H4a1.8 1.8 0 0 1-1.41-2.92z")), _x = /* @__PURE__ */ l("firebase", h(1.32, "M10.47 20.75c3.23-2.55 3.74-6.12 1.19-9.17-1.36-1.53-3.74-2.3-6.11-1.62-.68 1.19-1.02 2.55-1.02 3.91a7.46 7.46 0 0 0 14.94 0c0-1.7-.42-3.14-1.36-4.42-1.69-2.12-3.56-4.24-5.81-6.79-3.44 3.23-4.55 7.9-2.85 11.97 .94 2.3 2.72 4.16 5.35 5.61", "flat")), vx = /* @__PURE__ */ l("appwrite", m("M19.29 9.61a8.81 8.81 0 1 0-8.49 11.2H22v-4.33H10.8a4.43 4.43 0 1 1 3.7-6.87zM15.07 10.86a4.43 4.43 0 0 1-1.23 4.37H22v-4.37z")), yx = /* @__PURE__ */ l("pocketbase", h(1.08, "M3.17 2.54H14.5a.63 .63 0 0 1 .63 .63v5.66h5.7a.63 .63 0 0 1 .63 .63v11.37a.63 .63 0 0 1-.63 .63H9.46a.63 .63 0 0 1-.63-.63v-5.7H3.17a.63 .63 0 0 1-.63-.63V3.17a.63 .63 0 0 1 .63-.63z") + h(1.5, "M7 11.17V5.96h2c1.17 0 1.67 .62 1.67 1.42 0 .83-.59 1.45-1.67 1.45H7M13.33 12.83v5.25h1.92c1.25 0 1.79-.58 1.79-1.41 0-.84-.62-1.38-1.71-1.38 .92 0 1.38-.54 1.38-1.25 0-.79-.54-1.21-1.46-1.21zM13.33 15.29h2")), bx = /* @__PURE__ */ l("planetscale", m("M21.1 7.94 7.93 21.1a9.97 9.97 0 0 1-1.58-.91l8.17-8.16h-2.5l-7.05 7.04A9.97 9.97 0 1 1 21.1 7.94zM22 12.03A9.97 9.97 0 0 1 12.02 22z")), xx = /* @__PURE__ */ l("mongodb", m("M12.03 2c.23 .51 .47 1.02 .75 1.5 .61 1.05 1.64 1.78 2.25 2.83 .69 1.2 1.23 2.47 1.41 3.84 .17 1.22 .08 2.47-.25 3.66-.3 1.12-.89 2.11-1.5 3.09-.55 .89-1.23 1.69-1.91 2.5L12.36 22h-.58l-.25-2.5c-.84-.81-1.68-1.62-2.34-2.58-.64-.96-1.22-1.97-1.5-3.09-.3-1.2-.25-2.44-.08-3.66 .19-1.35 .6-2.65 1.25-3.84 .6-1.1 1.65-1.86 2.33-2.91 .3-.46 .57-.94 .84-1.42zM12.11 9.83 11.57 16c0 1.25 .29 2.17 .83 2.83 .17-.58 .21-1.41 .21-2.83z")), Sx = /* @__PURE__ */ l("postgresql", h(1, "M9.41 3.27c-1.11-.23-2.13-.8-3.26-.67-.96 .1-1.91 .32-2.59 1-.73 .73-.86 1.74-1 2.76-.19 1.3 .19 2.57 .5 3.85 .32 1.34 .66 2.68 1.42 3.84 .51 .79 .65 1.75 1.59 1.84 .52 .06 .96-.24 1.42-.5 .74-.41 1.16-1.16 1.75-1.75M9.24 13.64c-.36-.49-.83-.87-1.08-1.43-.26-.57-.29-1.21-.34-1.84-.09-1.12 .11-2.23 .34-3.34 .23-1.14 .21-2.32 1-3.18 .54-.58 1.25-.95 2.01-1.17 .82-.23 1.67-.18 2.51 0 .92 .21 1.75 .67 2.51 1.26 .8 .62 1.53 1.32 1.92 2.25 .3 .74 .34 1.54 .33 2.34-.01 .63-.2 1.22-.25 1.84-.08 1.06 .06 2.12 .09 3.18M14.85 2.93c.9-.14 1.76-.5 2.67-.42 .95 .09 1.87 .32 2.6 .92 .59 .51 1.02 1.18 1.25 1.93 .32 1.06-.04 2.1-.34 3.17-.25 .95-.72 1.81-1.17 2.68-.47 .93-1.05 1.78-1.58 2.68M8.16 7.87c.65-.24 1.15-.78 1.84-.67 .58 .08 1.09 .43 1.42 .92 .41 .62 .24 1.34 .17 2.09-.08 .76-.43 1.45-.67 2.17-.24 .69-.34 1.41-.76 2.01-.72 1.03-2.36 .35-1.83 1.5 .29 .64 .97 .6 1.67 .59 .74-.01 1.25-.6 1.92-.92M9.24 13.64c.55 .08 1.1 0 1.59 .25 .51 .25 .9 .67 1.17 1.17 .5 .87-.05 1.84 .09 2.84 .13 .97 .02 1.95 .67 2.68 .43 .48 .94 .88 1.59 .92 .73 .04 1.34-.38 1.84-.92 .56-.61 .55-1.46 .75-2.26 .27-1.1-.13-2.27 .42-3.26 .26-.48 .4-1.01 .92-1.17 .51-.17 .88 .38 1.42 .41 .64 .05 1.05-.71 1.5-.25 .77 .8-.23 .85-1.17 1.42-.78 .48-1.67 .11-2.59 .17M18.53 7.28c-.67 .06-1.31-.24-1.84 .17-.44 .34-.61 .87-.67 1.42-.09 .73 .37 1.33 .67 2.01 .39 .89 1 1.66 1.5 2.5")), Cx = /* @__PURE__ */ l("mysql", h(1.17, "M5.83 9.68c-.41-1.82-3.24-4.25-3.24-6.27 0-1.01 1.41-.81 3.24 .61 5.26-.41 7.69 4.25 9.31 8.3 .81 2.22 4.05 3.23 6.07 5.26l-3.24 .71 3.44 2.93M5.83 9.68c-.81 2.64-.61 5.07 .6 6.08 1.02-.21 .61-1.82 1.02-3.04 .4 1.82 1.61 3.64 3.23 5.06") + h(1.26, "M6.64 6.14v.51")), wx = /* @__PURE__ */ l("mariadb", m("M21.94 5.54c.05 .36 .11 .73 0 1.08-.12 .37-.4 .64-.67 .92-.34 .35-.86 .45-1.17 .83-.31 .39-.42 .87-.58 1.34-.25 .7-.29 1.45-.5 2.16-.25 .81-.49 1.62-.92 2.34-.43 .72-1.01 1.32-1.59 1.92l-.33-.92c-.33 .65-.66 1.31-1.17 1.84-.66 .68-1.55 1.05-2.42 1.41 .38-.55 .76-1.12 1-1.75 .23-.59 .33-1.21 .42-1.83l-.92 1.42c-.77-.04-1.55-.07-2.33-.09-.93-.02-1.85-.24-2.75 0-.81 .22-1.43 .79-2.17 1.17-.62 .32-1.17 .74-1.84 .92-.46 .12-.94 .14-1.42 .16l.75-1.25-1.33-1c.55-.14 1.1-.29 1.67-.33 .64-.05 1.24 .32 1.83 .08 .59-.24 .78-.91 1.25-1.33 .59-.52 1.23-.98 1.92-1.34 1.04-.54 2.24-.59 3.34-1 .93-.34 1.9-.54 2.67-1.17 .69-.55 1.05-1.37 1.58-2.08 .52-.68 .82-1.49 1.5-2 .57-.43 1.26-.59 1.92-.84 .74-.27 1.5-.47 2.26-.66z")), Tx = /* @__PURE__ */ l("sqlite", m("M4.71 2.92h11.66c-2.33 2.42-4 5.67-4.41 8.75-.34 2.5 .41 5.17 .41 8.16H4.71a1.67 1.67 0 0 1-1.67-1.66V4.59a1.67 1.67 0 0 1 1.67-1.67z") + m("M19.21 2.01c.52 .05 .98 .34 1.33 .75 .49 .57 .4 1.32 .41 2.08 .03 1.18-.48 2.24-.91 3.33-.47 1.18-1.16 2.26-1.83 3.33L15.54 13l2.25-.75-1.83 2.59-2 2.25c-.21 .68-.42 1.37-.5 2.08-.11 .94 .03 1.89 .16 2.83h-.66c-.13-1.66-.26-3.33-.17-5 .06-1.01 .34-1.99 .33-3 0-.84-.31-1.66-.25-2.5 .09-1.11 .58-2.12 1-3.16 .5-1.23 1.08-2.42 1.84-3.5 .55-.79 1.01-1.65 1.83-2.17 .53-.34 1.03-.73 1.67-.66z"), h(.75, "M19.46 4.01c-2.75 3.33-4.75 7.16-5.42 11.83")), Ex = /* @__PURE__ */ l("redis", m("M4.25 5.91c2.75-2.08 6.5-3.08 9.91-3.08 3.92 0 6.42 2.25 6.42 5.67 0 3.75-2.75 6.16-5.92 6.16-1.83 0-2.91-.83-3.33-2.16 0 2.83 1.25 4.25 3.42 4.25 2.58 0 4.58-1.42 5.91-3.59 .5-.66 1.42-.25 1.34 .5-.67 3.59-3.67 7.33-7.84 7.33-3.08 0-4.83-2-5-5.66l-4.33 5.33c-.41 .5-.91 .67-1.33 .33-.75-1-1.25-2.08-1.5-3.49l9.25-10.59c-1.75 .42-4 1.75-5.67 3.25-.75-.66-1.33-2.41-1.33-4.25zM12.41 10.75c.42 .33 1 .5 1.75 .5 1.84 0 3.17-1 3.17-2.59 0-1.08-.75-1.83-2.33-2.08z")), e5 = /* @__PURE__ */ l("elastic", h(1.02, "M9.48 5a5.13 5.13 0 0 1 9.31 4.07M9.48 5l-.73 3.91-3.58-.86A2.6 2.6 0 1 1 9.48 5M8.75 8.91l.89 2.07-4.56 4.03a3.62 3.62 0 0 1 .09-6.96M9.64 10.98 12 12M14.52 19a5.13 5.13 0 0 1-9.31-4.07M14.52 19l.73-3.91 3.58 .86A2.6 2.6 0 1 1 14.52 19M15.25 15.09l-.89-2.07 4.56-4.03a3.62 3.62 0 0 1-.09 6.96M14.36 13.02 12 12")), t5 = /* @__PURE__ */ l("kafka", h(1.62, "M9.24 9.46a2.53 2.53 0 1 0 0 5.08 2.53 2.53 0 1 0 0-5.08z") + h(1.42, "M9.24 2.71a1.91 1.91 0 1 0 0 3.83 1.91 1.91 0 1 0 0-3.83zM9.24 17.46a1.91 1.91 0 1 0 0 3.83 1.91 1.91 0 1 0 0-3.83zM15.49 6.46a1.91 1.91 0 1 0 0 3.83 1.91 1.91 0 1 0 0-3.83zM15.49 13.71a1.91 1.91 0 1 0 0 3.83 1.91 1.91 0 1 0 0-3.83z") + h(1.21, "M9.24 6.83v2.34M9.24 14.83v2.34M11.66 10.58l2-1.12M11.66 13.42l2 1.12", "flat")), n5 = /* @__PURE__ */ l("rabbitmq", m("M2 2.83A.83 .83 0 0 1 2.83 2h2.34A.83 .83 0 0 1 6 2.83v6.34a.83 .83 0 0 0 .83 .83h2.34a.83 .83 0 0 0 .83-.83V2.83a.83 .83 0 0 1 .83-.83h2.34a.83 .83 0 0 1 .83 .83v6.34a.83 .83 0 0 0 .83 .83h6.34a.83 .83 0 0 1 .83 .83v10.34a.83 .83 0 0 1-.83 .83H2.83a.83 .83 0 0 1-.83-.83zM14 15.25A1.25 1.25 0 0 1 15.25 14h1.5A1.25 1.25 0 0 1 18 15.25v1.5A1.25 1.25 0 0 1 16.75 18h-1.5A1.25 1.25 0 0 1 14 16.75z")), r5 = /* @__PURE__ */ l("cassandra", m("M5.31 11.67c.94-.71 1.9-1.43 3.01-1.85 1.17-.44 2.43-.55 3.68-.58 1.3-.04 2.61 .03 3.85 .42 1.15 .36 2.17 1.02 3.18 1.67-.43 .75-.86 1.51-1.51 2.09-.84 .76-1.91 1.14-3.01 1.43-1.2 .31-2.45 .32-3.68 .16-1.18-.15-2.35-.36-3.35-1-.91-.59-1.55-1.47-2.17-2.34z") + h(.92, "M2.46 12.75c3.35-2.84 6.36-4.6 9.87-4.77 3.52-.08 6.03 1.84 9.21 .67") + m("M6.56 13.67l-.42 2.18 1.93-2.34zM8.74 14.51l.67 2.85 .83-3.02zM11.25 14.76l1.25 2.93 .25-3.1zM13.76 14.51l2.09 2.51-.59-2.68zM16.1 13.51l2.59 1.84-1.08-2.01zM15.1 8.49l2.26-2.18-.76 2.01zM17.44 9.15l2.76-2.34-1.25 2.18z"), m("M7.23 9.82c-.17 3.02 1.59 4.52 4.27 4.52 2.68 0 4.27-1.5 4.01-4.52-2.67-.75-5.69-.75-8.28 0z"), m("M8.15 9.91c-.17 2.26 1.17 3.51 3.35 3.51 2.17 0 3.35-1.25 3.09-3.51-2.09-.59-4.43-.59-6.44 0zM13.51 11.41l-1.11 .31 .57 1-1-.57-.3 1.11-.31-1.11-1 .57 .57-1-1.11-.31 1.11-.3-.57-1 1 .57 .31-1.11 .3 1.11 1-.57-.57 1z")), i5 = /* @__PURE__ */ l("neo4j", h(2.54, "M10.18 12.87V9.19c0-3.33 2.08-5.29 5.25-5.29 3.25 0 5.3 2.04 5.3 5.29v7.1", "flat"), m("M10.01 12.2a2.99 2.99 0 1 0 0 6 2.99 2.99 0 1 0 0-6z"), m("M4.17 9.03a2.16 2.16 0 1 0 0 4.34 2.16 2.16 0 1 0 0-4.34zM10.01 13.03a2.16 2.16 0 1 0 0 4.34 2.16 2.16 0 1 0 0-4.34zM4.17 17.04a2.16 2.16 0 1 0 0 4.33 2.16 2.16 0 1 0 0-4.33z") + h(1.33, "M4.17 11.2l5.84 4-5.84 4.01")), a5 = /* @__PURE__ */ l("influxdb", h(1.59, "M9.78 2.84l9.33 2.72 2.1 9.2-6.99 6.4-9.33-2.72-2.1-9.2z") + h(1, "M13.34 7.06 9.78 2.84M13.34 7.06l5.77-1.5M13.34 7.06l1.92 8.71M13.34 7.06 6.73 13M15.26 15.77l5.95-1.01M15.26 15.77l-1.04 5.39M15.26 15.77 6.73 13M6.73 13l-1.84 5.44M6.73 13 2.79 9.24")), o5 = /* @__PURE__ */ l("snowflake-logo", h(2.46, "M9.68 3.23v4.82L5.46 5.64M9.68 20.77v-4.82l-4.22 2.41M3.23 9.59 7.44 12l-4.21 2.41M14.32 3.23v4.82l4.22-2.41M14.32 20.77v-4.82l4.22 2.41M20.77 9.59 16.56 12l4.21 2.41") + m("M11.57 9.8a.61 .61 0 0 1 .86 0l1.77 1.77a.61 .61 0 0 1 0 .86l-1.77 1.77a.61 .61 0 0 1-.86 0L9.8 12.43a.61 .61 0 0 1 0-.86zM11.88 11.25a.18 .18 0 0 1 .24 0l.63 .63a.18 .18 0 0 1 0 .24l-.63 .63a.18 .18 0 0 1-.24 0l-.63-.63a.18 .18 0 0 1 0-.24z")), s5 = /* @__PURE__ */ l("databricks", h(1.05, "M19.3 6.42l-7.05-3.9L3.61 7.47l8.64 4.91 8.72-4.95v3.02l-8.72 4.95-8.72-4.99v3.06l8.72 4.99 8.72-4.99v3.02l-8.72 4.99-9.22-5.25", "flat")), c5 = /* @__PURE__ */ l("clickhouse", m("M2 3.13h2.22v17.75H2zM6.46 3.13h2.22v17.75H6.46zM10.92 3.13h2.22v17.75h-2.22zM15.33 3.13h2.23v17.75h-2.23zM19.77 10.33H22v3.34h-2.23z")), l5 = /* @__PURE__ */ l("duckdb", m("M12 2a9.99 9.99 0 1 0 0 20 9.99 9.99 0 1 0 0-20zM9.92 7.85a4.14 4.14 0 1 0 0 8.3 4.14 4.14 0 1 0 0-8.3zM15.38 10.5h1.95a1.49 1.49 0 0 1 0 3h-1.95z")), u5 = /* @__PURE__ */ t({
	AlpineJsIcon: () => l9,
	AngularIcon: () => T7,
	ApolloIcon: () => _9,
	AstroIcon: () => n9,
	BabelIcon: () => uS,
	BiomeIcon: () => pS,
	BootstrapIcon: () => S7,
	BunIcon: () => eS,
	CLangIcon: () => y5,
	CPlusPlusIcon: () => b5,
	CSharpIcon: () => x5,
	ClojureIcon: () => u7,
	CrystalLangIcon: () => m7,
	CssIcon: () => y7,
	CypressIcon: () => hS,
	D3Icon: () => m9,
	DartIcon: () => E5,
	DenoIcon: () => E9,
	DjangoIcon: () => bS,
	DotnetIcon: () => yS,
	DrizzleIcon: () => vS,
	ElectronIcon: () => b9,
	ElixirIcon: () => e7,
	ErlangIcon: () => t7,
	EsbuildIcon: () => cS,
	EslintIcon: () => dS,
	ExpoIcon: () => w9,
	ExpressIcon: () => ES,
	FastapiIcon: () => SS,
	FastifyIcon: () => tC,
	FlaskLogoIcon: () => xS,
	FlutterIcon: () => S9,
	FsharpIcon: () => d7,
	GatsbyIcon: () => s9,
	GleamIcon: () => p7,
	GnuBashIcon: () => g7,
	GolangIcon: () => h5,
	GraphqlIcon: () => g9,
	GtkIcon: () => dC,
	HaskellIcon: () => n7,
	HonoIcon: () => nC,
	HtmlIcon: () => v7,
	HtmxIcon: () => u9,
	IonicIcon: () => C9,
	JavaIcon: () => g5,
	JavascriptIcon: () => d5,
	JestIcon: () => mS,
	JqueryIcon: () => f9,
	JuliaIcon: () => i7,
	JupyterIcon: () => iC,
	KotlinIcon: () => _5,
	LaravelIcon: () => CS,
	LitIcon: () => d9,
	LuaIcon: () => w5,
	LuauIcon: () => T5,
	NestJsIcon: () => eC,
	NextJsIcon: () => r9,
	NimIcon: () => s7,
	NodeJsIcon: () => T9,
	NpmIcon: () => tS,
	NumpyIcon: () => aC,
	NuxtIcon: () => i9,
	OcamlIcon: () => l7,
	OpencvIcon: () => lC,
	PandasIcon: () => oC,
	PerlIcon: () => c7,
	PhpIcon: () => C5,
	PnpmIcon: () => nS,
	PowershellIcon: () => _7,
	PreactIcon: () => t9,
	PrettierIcon: () => fS,
	PrismaIcon: () => _S,
	PythonIcon: () => p5,
	PytorchIcon: () => sC,
	QtIcon: () => uC,
	QwikIcon: () => c9,
	RLangIcon: () => a7,
	ReactIcon: () => C7,
	ReactRouterIcon: () => o9,
	ReduxIcon: () => h9,
	RemixIcon: () => a9,
	RollupIcon: () => sS,
	RubyIcon: () => S5,
	RubyOnRailsIcon: () => wS,
	RustIcon: () => m5,
	SassIcon: () => b7,
	ScalaIcon: () => r7,
	SocketIoIcon: () => v9,
	SolidJsIcon: () => e9,
	SolidityIcon: () => h7,
	SpringLogoIcon: () => TS,
	StorybookIcon: () => y9,
	SvelteIcon: () => E7,
	SwcIcon: () => gS,
	SwiftIcon: () => v5,
	SymfonyIcon: () => rC,
	TailwindCssIcon: () => x7,
	TauriIcon: () => x9,
	TensorflowIcon: () => cC,
	ThreeJsIcon: () => p9,
	TurborepoIcon: () => lS,
	TypescriptIcon: () => f5,
	ViteIcon: () => iS,
	VitestIcon: () => aS,
	VueIcon: () => w7,
	WebassemblyIcon: () => f7,
	WebpackIcon: () => oS,
	YarnIcon: () => rS,
	ZigIcon: () => o7
}), d5 = /* @__PURE__ */ l("javascript", m("M4 2.5L20 2.5A1.5 1.5 0 0 1 21.5 4L21.5 20A1.5 1.5 0 0 1 20 21.5L4 21.5A1.5 1.5 0 0 1 2.5 20L2.5 4A1.5 1.5 0 0 1 4 2.5z"), m("M11.05 11.21L12.85 11.21L12.85 17.62C12.85 19.28 11.86 20.02 10.23 20.02C8.85 20.02 7.98 19.35 7.51 18.39L8.94 17.54C9.21 18.03 9.49 18.41 10.12 18.41C10.72 18.41 11.05 18.18 11.05 17.3z") + h(1.82, "M18.77 12.95C18.37 12.32 17.86 12.04 17.03 12.04C15.92 12.04 15.25 12.67 15.25 13.58C15.25 14.69 15.96 15.05 16.99 15.48C18.33 16.04 19.09 16.51 19.09 17.62C19.09 18.61 18.25 19.13 16.99 19.13C15.72 19.13 14.93 18.57 14.45 17.74", "flat")), f5 = /* @__PURE__ */ l("typescript", m("M4 2.5L20 2.5A1.5 1.5 0 0 1 21.5 4L21.5 20A1.5 1.5 0 0 1 20 21.5L4 21.5A1.5 1.5 0 0 1 2.5 20L2.5 4A1.5 1.5 0 0 1 4 2.5z"), m("M5.19 10.36L12.74 10.36L12.74 12.1L10.04 12.1L10.04 19.76L7.88 19.76L7.88 12.1L5.19 12.1zM19.44 10.65C18.81 10.34 17.94 10.2 17.07 10.2C14.93 10.2 13.48 11.21 13.48 13.03C13.48 14.61 14.38 15.44 15.96 16.12C17.07 16.59 17.64 16.83 17.64 17.54C17.64 18.02 17.15 18.33 16.2 18.33C15.17 18.33 14.22 17.94 13.53 17.26L13.53 19.36C14.22 19.72 15.17 19.86 16.2 19.86C18.41 19.86 19.86 18.89 19.86 17.07C19.86 15.56 19.05 14.77 17.46 14.06C16.2 13.5 15.7 13.27 15.7 12.67C15.7 12.08 16.2 11.76 17.15 11.76C18.02 11.76 18.81 12 19.44 12.48z")), p5 = /* @__PURE__ */ l("python", m("M7.25 6.38L7.25 4.42C7.25 2.83 9.08 2 12 2S16.75 2.92 16.75 4.5L16.75 8.83C16.75 10.5 15.67 11.46 14 11.46L9.5 11.46C7.5 11.46 6.17 12.92 6.17 14.67L6.17 16.94L4.83 16.94C3 16.94 2 14.92 2 12C2 9 3 7.42 4.92 7.42L12 7.42L12 6.38zM9.29 3.33A.95 .95 0 1 0 9.29 5.25A.95 .95 0 1 0 9.29 3.33z") + m("M16.75 17.63L16.75 19.58C16.75 21.17 14.92 22 12 22S7.25 21.08 7.25 19.5L7.25 15.17C7.25 13.5 8.33 12.54 10 12.54L14.5 12.54C16.5 12.54 17.83 11.08 17.83 9.33L17.83 7.06L19.17 7.06C21 7.06 22 9.08 22 12C22 15 21 16.58 19.08 16.58L12 16.58L12 17.63zM14.71 20.67A.95 .95 0 1 0 14.71 18.75A.95 .95 0 1 0 14.71 20.67z")), m5 = /* @__PURE__ */ l("rust", m("M11.65 2.06A.25 .25 0 0 1 11.88 1.92L12.13 1.92A.25 .25 0 0 1 12.35 2.06L12.88 3.08L13.59 2.17A.25 .25 0 0 1 13.84 2.09L14.09 2.14A.25 .25 0 0 1 14.28 2.32L14.6 3.43L15.48 2.68A.25 .25 0 0 1 15.74 2.64L15.98 2.73A.25 .25 0 0 1 16.13 2.95L16.23 4.1L17.23 3.53A.25 .25 0 0 1 17.49 3.55L17.71 3.69A.25 .25 0 0 1 17.82 3.93L17.68 5.08L18.78 4.72A.25 .25 0 0 1 19.03 4.78L19.22 4.97A.25 .25 0 0 1 19.28 5.22L18.93 6.32L20.08 6.18A.25 .25 0 0 1 20.31 6.29L20.45 6.51A.25 .25 0 0 1 20.47 6.77L19.9 7.78L21.05 7.87A.25 .25 0 0 1 21.27 8.03L21.36 8.26A.25 .25 0 0 1 21.33 8.52L20.58 9.4L21.68 9.72A.25 .25 0 0 1 21.86 9.91L21.91 10.16A.25 .25 0 0 1 21.83 10.41L20.92 11.13L21.94 11.65A.25 .25 0 0 1 22.08 11.88L22.08 12.13A.25 .25 0 0 1 21.94 12.35L20.92 12.88L21.83 13.59A.25 .25 0 0 1 21.91 13.84L21.86 14.09A.25 .25 0 0 1 21.68 14.28L20.58 14.6L21.33 15.48A.25 .25 0 0 1 21.36 15.74L21.27 15.98A.25 .25 0 0 1 21.05 16.13L19.9 16.23L20.47 17.23A.25 .25 0 0 1 20.45 17.49L20.31 17.71A.25 .25 0 0 1 20.08 17.82L18.93 17.68L19.28 18.78A.25 .25 0 0 1 19.22 19.03L19.03 19.22A.25 .25 0 0 1 18.78 19.28L17.68 18.93L17.82 20.08A.25 .25 0 0 1 17.71 20.31L17.49 20.45A.25 .25 0 0 1 17.23 20.47L16.23 19.9L16.13 21.05A.25 .25 0 0 1 15.98 21.27L15.74 21.36A.25 .25 0 0 1 15.48 21.33L14.6 20.58L14.28 21.68A.25 .25 0 0 1 14.09 21.86L13.84 21.91A.25 .25 0 0 1 13.59 21.83L12.88 20.92L12.35 21.94A.25 .25 0 0 1 12.13 22.08L11.88 22.08A.25 .25 0 0 1 11.65 21.94L11.13 20.92L10.41 21.83A.25 .25 0 0 1 10.16 21.91L9.91 21.86A.25 .25 0 0 1 9.72 21.68L9.4 20.58L8.52 21.33A.25 .25 0 0 1 8.26 21.36L8.03 21.27A.25 .25 0 0 1 7.87 21.05L7.78 19.9L6.77 20.47A.25 .25 0 0 1 6.51 20.45L6.29 20.31A.25 .25 0 0 1 6.18 20.08L6.32 18.93L5.22 19.28A.25 .25 0 0 1 4.97 19.22L4.78 19.03A.25 .25 0 0 1 4.72 18.78L5.08 17.68L3.93 17.82A.25 .25 0 0 1 3.69 17.71L3.55 17.49A.25 .25 0 0 1 3.53 17.23L4.1 16.23L2.95 16.13A.25 .25 0 0 1 2.73 15.98L2.64 15.74A.25 .25 0 0 1 2.68 15.48L3.43 14.6L2.32 14.28A.25 .25 0 0 1 2.14 14.09L2.09 13.84A.25 .25 0 0 1 2.17 13.59L3.08 12.88L2.06 12.35A.25 .25 0 0 1 1.92 12.13L1.92 11.88A.25 .25 0 0 1 2.06 11.65L3.08 11.13L2.17 10.41A.25 .25 0 0 1 2.09 10.16L2.14 9.91A.25 .25 0 0 1 2.32 9.72L3.43 9.4L2.68 8.52A.25 .25 0 0 1 2.64 8.26L2.73 8.03A.25 .25 0 0 1 2.95 7.87L4.1 7.78L3.53 6.77A.25 .25 0 0 1 3.55 6.51L3.69 6.29A.25 .25 0 0 1 3.93 6.18L5.08 6.32L4.72 5.22A.25 .25 0 0 1 4.78 4.97L4.97 4.78A.25 .25 0 0 1 5.22 4.72L6.32 5.08L6.18 3.93A.25 .25 0 0 1 6.29 3.69L6.51 3.55A.25 .25 0 0 1 6.77 3.53L7.78 4.1L7.87 2.95A.25 .25 0 0 1 8.03 2.73L8.26 2.64A.25 .25 0 0 1 8.52 2.68L9.4 3.43L9.72 2.32A.25 .25 0 0 1 9.91 2.14L10.16 2.09A.25 .25 0 0 1 10.41 2.17L11.13 3.08z"), m("M12 4.78A7.19 7.19 0 1 0 12 19.23A7.19 7.19 0 1 0 12 4.78zM12 3.71A.62 .62 0 1 0 12 4.96A.62 .62 0 1 0 12 3.71zM19.88 9.44A.62 .62 0 1 0 18.7 9.83A.62 .62 0 1 0 19.88 9.44zM16.88 18.71A.62 .62 0 1 0 16.14 17.7A.62 .62 0 1 0 16.88 18.71zM7.13 18.71A.62 .62 0 1 0 7.86 17.7A.62 .62 0 1 0 7.13 18.71zM4.12 9.44A.62 .62 0 1 0 5.3 9.83A.62 .62 0 1 0 4.12 9.44z"), m("M9.75 3.67L14.25 3.67L13.58 5.08L12.48 6.01A.75 .75 0 0 1 11.52 6.01L10.42 5.08zM12 3.71A.62 .62 0 1 0 12 4.96A.62 .62 0 1 0 12 3.71zM19.23 7.28L20.62 11.57L19.07 11.37L17.85 10.61A.75 .75 0 0 1 17.55 9.69L18.09 8.36zM19.88 9.44A.62 .62 0 1 0 18.7 9.83A.62 .62 0 1 0 19.88 9.44zM18.72 17.42L15.08 20.07L14.78 18.52L15.13 17.13A.75 .75 0 0 1 15.92 16.57L17.35 16.67zM16.88 18.71A.62 .62 0 1 0 16.14 17.7A.62 .62 0 1 0 16.88 18.71zM8.93 20.07L5.28 17.42L6.65 16.67L8.08 16.57A.75 .75 0 0 1 8.87 17.13L9.22 18.52zM7.13 18.71A.62 .62 0 1 0 7.86 17.7A.62 .62 0 1 0 7.13 18.71zM3.38 11.57L4.77 7.28L5.91 8.36L6.45 9.69A.75 .75 0 0 1 6.15 10.61L4.93 11.37zM4.12 9.44A.62 .62 0 1 0 5.3 9.83A.62 .62 0 1 0 4.12 9.44z") + m("M6.42 7L14.75 7C16.33 7 17 8.08 17 9.42C17 10.58 16.33 11.25 15.58 11.58C16.17 11.92 16.42 12.42 16.46 13.08C16.5 13.67 16.75 14 17.42 14C18.08 14 18.38 13.58 18.38 13L18.38 12.46L19.5 12.46L18.92 14.92L18 16.27L15.08 16.27C14.08 16.27 13.67 15.75 13.5 14.92C13.33 14 13.33 12.67 12.17 12.67L10.28 12.67L10.28 14L12.23 14L12.23 16.27L6.08 16.27L4.83 13.94L7.06 13.94L7.06 9.28L5 9.28zM10.28 9.33L10.28 10.67L13.08 10.67C14.08 10.67 14.08 9.33 13.08 9.33z")), h5 = /* @__PURE__ */ l("golang", m("M14.67 10.33C14.25 9 13.17 8.28 11.67 8.28C9.17 8.28 7.28 10.25 7.28 12.58C7.28 14.5 8.67 15.73 10.67 15.73C12.83 15.73 14.5 14.33 14.83 12.33L14.83 11.28L11.17 11.28L10.5 12.83L12.61 12.83C12.25 13.5 11.58 13.83 10.83 13.83C10 13.83 9.39 13.25 9.39 12.42C9.39 11.17 10.33 10.06 11.58 10.06C12.17 10.06 12.58 10.29 12.78 10.73z") + m("M15.69 9.55A4.05 3.47 -45 1 0 20.64 14.5A4.05 3.47 -45 1 0 15.69 9.55zM16.96 10.82A1.88 1.69 -45 1 0 19.38 13.23A1.88 1.69 -45 1 0 16.96 10.82z") + h(.79, "M4 10.08L6.75 10.08M2.42 11.71L6.08 11.71M4.67 13.33L6.08 13.33")), g5 = /* @__PURE__ */ l("java", h(1, "M12 2.58C9 5.75 5.92 12.83 5.92 18.67C5.92 20.58 6.5 21.5 7.42 21.5C8.67 21.5 9.33 20.58 12 20.58M12 2.58C15 5.75 18.08 12.83 18.08 18.67C18.08 20.58 17.5 21.5 16.58 21.5C15.33 21.5 14.67 20.58 12 20.58M7.17 11.17L4.5 13.75L5.92 16.33L4.83 17.75M16.83 11.17L19.5 13.75L18.08 16.33L19.17 17.75M12 7.17A2.49 2.49 0 1 0 12 12.17A2.49 2.49 0 1 0 12 7.17z") + m("M12 2.42C10.17 4.42 8.67 6.83 7.67 9.17L9.75 8.67L12 6.75L14.25 8.67L16.33 9.17C15.33 6.83 13.83 4.42 12 2.42z")), _5 = /* @__PURE__ */ l("kotlin", m("M2 2L22 2L12 12L22 22L2 22z")), v5 = /* @__PURE__ */ l("swift", m("M7.25 2.5L16.75 2.5A4.75 4.75 0 0 1 21.5 7.25L21.5 16.75A4.75 4.75 0 0 1 16.75 21.5L7.25 21.5A4.75 4.75 0 0 1 2.5 16.75L2.5 7.25A4.75 4.75 0 0 1 7.25 2.5z"), m("M13.21 5.25C16.43 7.41 18.25 10.73 17.54 14.22C18.65 15.56 18.97 17.23 18.59 18.02C17.78 16.43 16.43 16.51 15.33 17.15C11.21 19.28 6.46 17.23 4.4 13.43C6.85 15.25 10.1 15.8 12.53 14.43C9.63 12.24 7.49 9.86 5.77 7.09C7.57 8.75 9.55 10.26 11.58 11.47C10.02 9.86 8.68 8.12 7.51 6.4C9.63 8.44 12 10.42 14.53 12.06C15.33 9.78 14.69 7.33 13.21 5.25z")), y5 = /* @__PURE__ */ l("c-lang", m("M21.11 9.73C20.58 5 17.17 2 12.5 2C6.58 2 2.83 6.33 2.83 12C2.83 17.83 6.58 22 12.5 22C17.5 22 21.08 19.08 20.94 14.73L15.83 14.39C15.58 16.17 14.58 17.44 12.83 17.44C10.08 17.44 8.67 15.5 8.67 12C8.67 8.67 10.08 6.83 12.75 6.83C14.5 6.83 15.58 8 15.83 9.61z")), b5 = /* @__PURE__ */ l("c-plus-plus", m("M10.75 2.33A2.5 2.5 0 0 1 13.25 2.33L19.64 6.02A2.5 2.5 0 0 1 20.89 8.18L20.89 15.82A2.5 2.5 0 0 1 19.64 17.98L13.25 21.67A2.5 2.5 0 0 1 10.75 21.67L4.36 17.98A2.5 2.5 0 0 1 3.11 15.82L3.11 8.18A2.5 2.5 0 0 1 4.36 6.02z"), h(3, "M15.85 9.78A4.44 4.44 0 1 0 15.85 14.23", "flat") + h(1, "M15.5 12L17.58 12M16.54 10.96L16.54 13.04M18 12L20.08 12M19.04 10.96L19.04 13.04", "flat")), x5 = /* @__PURE__ */ l("c-sharp", m("M10.13 2.5A3.75 3.75 0 0 1 13.88 2.5L19.13 5.53A3.75 3.75 0 0 1 21 8.78L21 15.23A3.75 3.75 0 0 1 19.13 18.47L13.88 21.5A3.75 3.75 0 0 1 10.13 21.5L4.88 18.47A3.75 3.75 0 0 1 3 15.23L3 8.78A3.75 3.75 0 0 1 4.88 5.53z"), h(1.28, "M9.42 10.69A1.27 1.27 0 0 0 6.86 10.69L6.86 13.3A1.27 1.27 0 0 0 9.42 13.3M13.28 9.42L13.28 14.58M15.89 9.42L15.89 14.58M12 10.73L17.11 10.73M12 13.28L17.11 13.28")), S5 = /* @__PURE__ */ l("ruby", m("M6.48 6.25A7.98 3.38 -45 1 0 11.31 11.08A7.98 3.38 -45 1 0 6.48 6.25z") + m("M15.73 3.78L18.75 2.06C20.83 2.5 22 3.83 22 6.17L21.5 8.5z") + m("M14.23 8.94L21.5 8.5L20.89 20.94L6.17 21.89L8.5 14.28L16.17 16.73z") + m("M3.39 15.44L2 17.94C2.08 20.33 3.5 21.92 6.17 21.89z")), C5 = /* @__PURE__ */ l("php", m("M12 6.73A9.95 5.25 0 1 0 12 17.27A9.95 5.25 0 1 0 12 6.72z"), h(1.21, "M5.67 14.94L6.63 10.28L8.58 10.28C9.58 10.28 9.58 10.83 9.42 11.5C9.17 12.58 8.67 12.96 7.83 12.96L6.08 12.96M14.67 14.94L15.63 10.28L17.58 10.28C18.58 10.28 18.58 10.83 18.42 11.5C18.17 12.58 17.67 12.96 16.83 12.96L15.08 12.96M11.5 8.28L10.42 13.56M11.08 10.28L12.83 10.28C13.83 10.28 13.75 10.75 13.63 11.33L13.17 13.56", "flat")), w5 = /* @__PURE__ */ l("lua", m("M12 4.36A7.6 7.6 0 1 0 12 19.64A7.6 7.6 0 1 0 12 4.36z"), m("M15.17 6.58A2.24 2.24 0 1 0 15.17 11.08A2.24 2.24 0 1 0 15.17 6.58z") + h(.88, "M7.25 10.75L7.25 15.42L10 15.42M10.67 12L10.67 14.25C10.67 15.17 11.08 15.5 11.75 15.5C12.54 15.5 13.04 14.92 13.04 13.92L13.04 12L13.04 15.92M14.33 12.92C14.58 12.33 15.08 12.08 15.75 12.08C16.58 12.08 17.08 12.46 17.08 13.21L17.08 15.88M17.08 13.75C15.17 13.83 14.08 14 14.08 14.96C14.08 15.58 14.58 15.88 15.21 15.88C16.29 15.88 17.04 15.25 17.04 14.21", "flat"), m("M19.67 2.08A2.24 2.24 0 1 0 19.67 6.58A2.24 2.24 0 1 0 19.67 2.08z") + h(.92, "M20.98 8.91A9.5 9.5 0 0 1 21.33 10.18M21.48 11.33A9.5 9.5 0 0 1 21.48 12.67M21.33 13.82A9.5 9.5 0 0 1 20.98 15.09M20.54 16.17A9.5 9.5 0 0 1 19.88 17.31M19.17 18.23A9.5 9.5 0 0 1 18.23 19.17M17.31 19.88A9.5 9.5 0 0 1 16.17 20.54M15.09 20.98A9.5 9.5 0 0 1 13.82 21.33M12.67 21.48A9.5 9.5 0 0 1 11.33 21.48M10.18 21.33A9.5 9.5 0 0 1 8.91 20.98M7.83 20.54A9.5 9.5 0 0 1 6.69 19.88M5.77 19.17A9.5 9.5 0 0 1 4.83 18.23M4.13 17.31A9.5 9.5 0 0 1 3.46 16.17M3.02 15.09A9.5 9.5 0 0 1 2.68 13.82M2.53 12.67A9.5 9.5 0 0 1 2.53 11.33M2.68 10.18A9.5 9.5 0 0 1 3.02 8.91M3.46 7.83A9.5 9.5 0 0 1 4.13 6.69M4.83 5.77A9.5 9.5 0 0 1 5.77 4.83M6.69 4.13A9.5 9.5 0 0 1 7.83 3.46M8.91 3.02A9.5 9.5 0 0 1 10.18 2.68M11.33 2.53A9.5 9.5 0 0 1 12.67 2.53M13.82 2.68A9.5 9.5 0 0 1 15.09 3.02", "flat")), T5 = /* @__PURE__ */ l("luau", m("M6.23 2L22 6.23L17.77 22L2 17.77z"), m("M16.38 6.79L19.51 7.63L18.68 10.77L15.53 9.93z") + h(.92, "M5.65 12.2L4.67 15.86L6.76 16.42M8.43 14.06L7.98 15.75C7.78 16.48 8.07 16.86 8.68 17.02C9.36 17.2 9.96 16.89 10.16 16.13L10.56 14.63L9.73 17.73M11.53 15.68C11.85 15.28 12.27 15.18 12.75 15.31C13.43 15.49 13.72 15.91 13.56 16.48L12.99 18.61M13.46 16.88C11.94 16.56 11.11 16.46 10.94 17.07C10.83 17.51 11.09 17.8 11.58 17.93C12.43 18.15 13.19 17.84 13.41 17.03M14.71 15.74L14.25 17.43C14.06 18.16 14.35 18.54 14.95 18.7C15.63 18.88 16.23 18.57 16.44 17.81L16.84 16.32L16.01 19.42", "flat")), E5 = /* @__PURE__ */ l("dart", m("M11.85 2.23A1.83 1.83 0 0 1 13.93 2.55L22 10.28L22 18.44L18.44 18.44L18.44 22L10.17 22L2.58 14.41A1.83 1.83 0 0 1 2.21 12.33L5.44 5.39zM8 5.39L12.23 3.27A.83 .83 0 0 1 13.18 3.41L15.25 5.39zM6.25 6.33L6.25 16.21A1.5 1.5 0 0 0 6.69 17.27L10.38 20.96L17.42 20.96L17.42 17.5z")), e7 = /* @__PURE__ */ l("elixir", m("M12.08 2.08C8.25 4.83 5.5 10.75 5.5 15.25C5.5 19.33 8.08 22 12 22C15.83 22 18.5 19.33 18.5 15.83C18.5 13.58 17.67 12.17 16.5 10.58C14.67 8.17 12.75 6.33 12.63 3.58L12.67 2.42C12.67 2 12.33 1.92 12.08 2.08z")), t7 = /* @__PURE__ */ l("erlang", m("M2 5.67L4.72 5.67C3.33 7.17 2.67 9.17 2.67 11.67C2.67 14.5 3.58 16.83 5.11 18.33L2 18.33zM19.44 5.67C20.42 7.17 20.88 9.08 20.83 11.5L9.17 11.5C9.17 15.33 10.5 17.61 13.5 17.61C15.5 17.61 17 16.33 18.28 14.33L21.28 15.78C20.75 16.67 20.17 17.58 19.5 18.33L22 18.33L22 5.67zM9.39 8.56C9.5 7 10.5 6 12.08 6S14.63 7 14.67 8.56z")), n7 = /* @__PURE__ */ l("haskell", m("M2 4.94L5.54 4.94L10.25 12L5.54 19.06L2 19.06L6.71 12zM6.71 4.94L10.25 4.94L19.67 19.06L16.13 19.06L13.18 14.65L10.25 19.06L6.71 19.06L11.42 12zM14.17 9.06L22 9.06L22 11.39L15.73 11.39zM16.56 12.61L22 12.61L22 14.94L18.12 14.94z")), r7 = /* @__PURE__ */ l("scala", m("M5.83 4.44C10.33 4.25 17.17 3.17 18.17 2L18.17 6.73C17.17 8 10.33 9.08 5.83 9.28zM5.83 10.8C10.33 10.61 17.17 9.52 18.17 8.36L18.17 13.08C17.17 14.36 10.33 15.44 5.83 15.63zM5.83 17.17C10.33 16.98 17.17 15.89 18.17 14.73L18.17 19.45C17.17 20.73 10.33 21.81 5.83 22z")), i7 = /* @__PURE__ */ l("julia", m("M12 2.91A4.5 4.5 0 1 0 12 11.96A4.5 4.5 0 1 0 12 2.91zM6.74 11.98A4.5 4.5 0 1 0 6.74 21.03A4.5 4.5 0 1 0 6.74 11.98zM17.26 11.98A4.5 4.5 0 1 0 17.26 21.03A4.5 4.5 0 1 0 17.26 11.98z")), a7 = /* @__PURE__ */ l("r-lang", m("M12 4.28A9.95 6.62 0 1 0 12 17.58A9.95 6.62 0 1 0 12 4.28z"), m("M13.39 6.92A7.4 4.56 0 1 0 13.39 16.08A7.4 4.56 0 1 0 13.39 6.92z") + m("M10.23 8.44L16.58 8.44C18.92 8.44 20.23 9.67 20.23 11.42C20.23 13.33 18.92 14.5 17.27 14.73C18.17 14.92 18.83 15.25 19.33 16L21.28 19.67L17.44 19.67L15.5 16.08C15.17 15.5 14.83 15.33 14.33 15.33L13.67 15.33L13.67 19.67L10.23 19.67z") + h(1.92, "M10.23 8.44L16.58 8.44C18.92 8.44 20.23 9.67 20.23 11.42C20.23 13.33 18.92 14.5 17.27 14.73C18.17 14.92 18.83 15.25 19.33 16L21.28 19.67L17.44 19.67L15.5 16.08C15.17 15.5 14.83 15.33 14.33 15.33L13.67 15.33L13.67 19.67L10.23 19.67z") + m("M13.67 15.25L15.33 15.25L17.67 19.92L13.67 19.92z"), m("M10.23 8.44L16.58 8.44C18.92 8.44 20.23 9.67 20.23 11.42C20.23 13.33 18.92 14.5 17.27 14.73C18.17 14.92 18.83 15.25 19.33 16L21.28 19.67L17.44 19.67L15.5 16.08C15.17 15.5 14.83 15.33 14.33 15.33L13.67 15.33L13.67 19.67L10.23 19.67zM13.67 10.83L13.67 12.73L15.67 12.73C16.92 12.73 16.92 10.83 15.67 10.83z")), o7 = /* @__PURE__ */ l("zig", m("M2 5.67L8 5.67L5.67 8.61L4.89 8.61L4.89 15.23L6 15.23L3.61 18.11L2 18.11zM22 18.17L16 18.17L18.33 15.23L19.11 15.23L19.11 8.61L18 8.61L20.39 5.73L22 5.73zM9.28 5.67L15.23 5.67L21.56 2.75L11.23 15.23L17.17 15.23L14.73 18.17L14.73 18.17L8.78 18.17L2.44 21.08L12.78 8.61L6.83 8.61L9.28 5.67z")), s7 = /* @__PURE__ */ l("nim", m("M2 7.73L3.28 8.17L4.89 7.06L5.89 5.33L7.28 6.44L10.56 5.89L12 4.67L13.44 5.89L16.73 6.44L18.11 5.33L19.11 7.06L20.73 8.17L22 7.73C21.33 9.42 20.58 10.92 19.39 11.89C18.08 10 15.08 9.23 12 9.23S5.92 10 4.61 11.89C3.42 10.92 2.67 9.42 2 7.73zM2.83 11.11C4.75 13.5 6.17 14.33 8.08 14.61L12 12.5L15.92 14.61C17.83 14.33 19.25 13.5 21.17 11.11L19.42 15.89C17.67 18.17 15 19.33 12 19.33S6.33 18.17 4.58 15.89z")), c7 = /* @__PURE__ */ l("perl", h(1.04, "M12 2.52A9.44 9.44 0 1 0 12 21.48A9.44 9.44 0 1 0 12 2.52z") + m("M5.33 8.33C5.42 7.58 6.08 7.25 6.83 7.17C7.5 6.92 8.33 6.58 9.17 6.75L9.79 6.58L9.71 7.17C10.42 8 10.67 9.25 11.17 10.08C11.75 11 12.5 11.44 13.39 11.44C14.5 11.44 15.33 10.75 16.33 9.67C17.33 8.58 18.5 7.5 19.83 7.33C21.5 9.5 21.67 13.67 19.92 16.42C18.92 16.25 17.83 16.13 16.58 16.17L14.67 20.92L13.58 21.08C13.75 19.92 13.83 19.17 14 18.5C14.58 17.33 14.83 16.17 14 14.67C12 14.83 10.25 13.33 9.5 11.83C8.92 10.58 9.08 9.33 8.33 9.17C7.5 9.17 7 8.75 6.42 8.83C5.92 9.08 5.33 9 5.33 8.33z") + m("M16.92 16.08L18.17 16.08L18.67 18.58L17.75 19.58L17.25 17.83z")), l7 = /* @__PURE__ */ l("ocaml", m("M4.5 3.28L19.5 3.28A2.5 2.5 0 0 1 22 5.78L22 20.67C20.33 20.92 18.67 20.25 17 20.33C14.5 20.42 12 20.83 9.5 20.67C7.83 20.5 6.17 20.83 4.5 20.67C3.67 20.58 2.83 20.33 2 20.25L2 5.78A2.5 2.5 0 0 1 4.5 3.28z"), m("M1.17 11.83L2 11.28C3.25 10.5 3.08 8.17 4.61 8.17C6.08 8.17 5.83 10.39 6.73 10.39C7.58 10.39 7.08 8.11 8.67 8.11C10.5 8.11 10.25 12.44 13.11 12.44C14.17 12.44 13.92 11.5 14 10.67C14.08 9.83 14.83 9.44 16 9.44C16.5 9.44 16.58 9.83 17.17 9.88C18.5 9.96 19 10.42 19.04 11.17C19 11.67 18 11.42 17.27 11.5C16.17 11.67 16.5 12.83 16.08 13.58C15.5 14.67 14.08 15 11.79 14.92C11.67 16.5 12.25 17.5 12.58 18.42L13.33 21.17L12.17 21.17C11.83 19.83 11.17 18.67 10.83 17.58C10.58 16.67 10.08 15.42 9.33 15.29C8.33 15.83 8.25 17.33 7.08 18.92L6.67 21.17L5.5 21.17C5.83 20 5.75 18.92 6 18C6.42 17.17 7 16.5 7.42 15.61C6 15.83 4.5 15.33 3.56 14.39C2.92 14.83 2.83 15.92 2 16.67L1.17 16.67z")), u7 = /* @__PURE__ */ l("clojure", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2z"), m("M1.17 6.17L1.17 11.33L2 11.33C2.67 8.67 4.5 6.92 6.42 6.92C7 6.92 7.5 7 8.17 7.33L9.5 6.17C8.33 5.5 7.42 5.33 6.42 5.33C5.33 5.33 4.5 5.67 3.89 6.17zM22.83 17.83L22.83 12.67L22 12.67C21.33 15.33 19.5 17.08 17.58 17.08C17 17.08 16.5 17 15.83 16.67L14.5 17.83C15.67 18.5 16.58 18.67 17.58 18.67C18.67 18.67 19.5 18.33 20.11 17.83z") + h(1.06, "M12 6.19A5.78 5.78 0 1 0 12 17.81A5.78 5.78 0 1 0 12 6.19z") + m("M8.94 7.78C10.17 8.5 10.67 9.92 11.23 11.23L8.94 16.23L10.17 17C10.17 15.33 10.83 13.92 11.5 12.17C12 13.92 12.5 16 13.67 17L15.06 16.23C13.58 15.75 12.92 13.33 12.42 11.67C12 10.17 11.67 8 10.39 7z")), d7 = /* @__PURE__ */ l("fsharp", m("M11.33 2.33L11.33 7.38L6.75 12L11.33 16.63L11.33 21.67L1.83 12zM12.33 2.33L12.33 7.38L16.96 12L12.33 16.63L12.33 21.67L22.17 12zM11.33 8.75L11.33 15.25L8.08 12z")), f7 = /* @__PURE__ */ l("webassembly", m("M4 2.5L20 2.5A1.5 1.5 0 0 1 21.5 4L21.5 20A1.5 1.5 0 0 1 20 21.5L4 21.5A1.5 1.5 0 0 1 2.5 20L2.5 4A1.5 1.5 0 0 1 4 2.5z"), m("M12 .32A2.17 2.17 0 1 0 12 4.68A2.17 2.17 0 1 0 12 .32z") + m("M6.93 12.74L8.41 12.74L9.05 17.33L10.04 12.74L11.26 12.74L12.32 17.33L13.19 12.74L14.45 12.74L12.79 19.5L11.58 19.5L10.58 14.91L9.63 19.5L8.36 19.5zM15.74 12.74L17.86 12.74L19.76 19.5L18.39 19.5L18.07 17.96L15.8 17.96L15.48 19.5L14.22 19.5zM16.59 14.43L17.17 14.43L17.76 16.85L16.06 16.85z")), p7 = /* @__PURE__ */ l("gleam", m("M9.07 3.4A1.58 1.58 0 0 1 11.85 2.91L14.43 6.32A1.17 1.17 0 0 0 15.38 6.78L19.65 6.71A1.58 1.58 0 0 1 20.98 9.2L18.53 12.71A1.17 1.17 0 0 0 18.38 13.75L19.77 17.8A1.58 1.58 0 0 1 17.81 19.83L13.73 18.58A1.17 1.17 0 0 0 12.68 18.77L9.27 21.33A1.58 1.58 0 0 1 6.73 20.09L6.65 15.83A1.17 1.17 0 0 0 6.15 14.89L2.65 12.43A1.58 1.58 0 0 1 3.05 9.64L7.08 8.24A1.17 1.17 0 0 0 7.83 7.48z"), m("M9.5 11.75A.87 .87 0 1 0 9.5 13.5A.87 .87 0 1 0 9.5 11.75zM15.88 10.63A.87 .87 0 1 0 15.88 12.38A.87 .87 0 1 0 15.88 10.63z") + h(.96, "M12.33 13.58C12.54 14.33 13.54 14.13 13.58 13.38")), m7 = /* @__PURE__ */ l("crystal-lang", m("M9.33 2L19.33 4.67L22 14.67L14.67 22L4.67 19.31L2 9.31zM2.79 9.44L12.28 6.88L9.71 16.42z")), h7 = /* @__PURE__ */ l("solidity", m("M8.38 2.53L11.13 7.29L5.62 7.29zM9.25 2.03L14.75 2.03L12 6.79zM15.62 2.53L18.38 7.29L12.87 7.29zM5.62 8.31L11.13 8.31L8.38 13.07zM15.62 21.47L12.87 16.71L18.38 16.71zM14.75 21.97L9.25 21.97L12 17.21zM8.38 21.47L5.62 16.71L11.13 16.71zM18.38 15.69L12.87 15.69L15.62 10.93z")), g7 = /* @__PURE__ */ l("gnu-bash", h(1, "M10.94 2.76A2.17 2.17 0 0 1 13.06 2.76L19.12 6.13A2.17 2.17 0 0 1 20.23 8.03L20.23 15.98A2.17 2.17 0 0 1 19.12 17.87L13.06 21.24A2.17 2.17 0 0 1 10.94 21.24L4.88 17.87A2.17 2.17 0 0 1 3.78 15.98L3.78 8.03A2.17 2.17 0 0 1 4.88 6.13z") + m("M11.83 12.92A1.67 1.67 0 0 1 12.67 11.48L19.42 7.56A.83 .83 0 0 1 20.67 8.28L20.67 16.12A1.67 1.67 0 0 1 19.83 17.57L13.08 21.45A.83 .83 0 0 1 11.83 20.73z"), h(.92, "M15.17 14.83C14.75 14.25 13.42 14.5 13.42 15.5C13.42 16.33 15.17 15.67 15.17 16.75C15.17 17.75 13.67 18.17 13.25 17.58M14.38 13.08L14.38 14.42M14.21 17.83L14.21 19M16.75 17.79L18.42 16.83", "flat")), _7 = /* @__PURE__ */ l("powershell", m("M5.13 5.21A.92 .92 0 0 1 6.02 4.5L21.06 4.5A.92 .92 0 0 1 21.95 5.63L18.92 18.79A.92 .92 0 0 1 18.02 19.5L2.95 19.5A.92 .92 0 0 1 2.05 18.38z"), h(1.78, "M9 6.89L13.56 11.73L6.61 16.89") + h(1.56, "M12.08 16.67L15.67 16.67")), v7 = /* @__PURE__ */ l("html", m("M3.28 2L20.73 2L19.17 19.94L12 22L4.83 19.94zM6.5 5.67L17.5 5.67L17.27 7.83L8.94 7.83L9.11 10.11L17.11 10.11L16.5 16.89L12 18.11L7.44 16.89L7.23 13.44L9.39 13.44L9.56 15.23L12 15.88L14.39 15.23L14.67 12.33L7.11 12.33z")), y7 = /* @__PURE__ */ l("css", m("M2.5 2.5L18.33 2.5A3.17 3.17 0 0 1 21.5 5.67L21.5 18.33A3.17 3.17 0 0 1 18.33 21.5L5.67 21.5A3.17 3.17 0 0 1 2.5 18.33z"), h(1.48, "M10.58 14.93L10.58 14.53C10.58 13.9 10.1 13.53 9.31 13.53S8.04 13.9 8.04 14.53L8.04 18.22C8.04 18.89 8.52 19.23 9.31 19.23S10.58 18.89 10.58 18.22L10.58 17.7M14.97 14.93L14.97 14.61C14.97 13.9 14.45 13.53 13.74 13.53S12.48 13.98 12.48 14.61C12.48 15.56 13.03 15.88 13.74 16.27S15.01 17.15 15.01 18.1C15.01 18.81 14.45 19.23 13.74 19.23S12.48 18.81 12.48 18.1L12.48 17.78M19.24 14.93L19.24 14.61C19.24 13.9 18.73 13.53 18.02 13.53S16.75 13.98 16.75 14.61C16.75 15.56 17.3 15.88 18.02 16.27S19.28 17.15 19.28 18.1C19.28 18.81 18.73 19.23 18.02 19.23S16.75 18.81 16.75 18.1L16.75 17.78", "flat")), b7 = /* @__PURE__ */ l("sass", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2z"), h(1.42, "M17.63 8.08C18.33 5.58 15.75 4.5 12.42 5.58C8.67 6.83 6.42 9.17 6.42 10.75C6.42 13.25 10.42 13.83 10.42 16.33C10.42 18.33 8.67 19.08 7.25 18.92") + h(1.13, "M10.5 10.42C12 12.17 16.67 11.17 17.63 8.08M7.25 18.92C6.17 17.67 8.08 15.67 10.33 15C12.83 14.25 14.33 15.5 14.13 16.67C14.08 17.25 13.92 17.67 13.67 17.92")), x7 = /* @__PURE__ */ l("tailwind-css", m("M7 10C7.75 7.33 9.42 6 12 6C15.92 6 16.5 8.92 18.5 9.5C19.75 9.83 20.92 9.42 22 8C21.25 10.67 19.58 12 17 12C13.08 12 12.5 9.08 10.5 8.5C9.25 8.17 8.08 8.58 7 10zM2 16C2.75 13.33 4.42 12 7 12C10.92 12 11.5 14.92 13.5 15.5C14.75 15.83 15.92 15.42 17 14C16.25 16.67 14.58 18 12 18C8.08 18 7.5 15.08 5.5 14.5C4.25 14.17 3.08 14.58 2 16z")), S7 = /* @__PURE__ */ l("bootstrap", m("M6.42 4L17.58 4C18.92 4 19.83 5.08 19.79 6.33C19.75 8.67 20.33 11.17 22 11.42L22 12.58C20.33 12.83 19.75 15.33 19.79 17.67C19.83 18.92 18.92 20 17.58 20L6.42 20C5.08 20 4.17 18.92 4.21 17.67C4.25 15.33 3.67 12.83 2 12.58L2 11.42C3.67 11.17 4.25 8.67 4.21 6.33C4.17 5.08 5.08 4 6.42 4zM8.94 7.78L8.94 16.23L12.58 16.23C14.25 16.23 15.39 15.33 15.39 13.79C15.39 12.67 14.67 11.83 13.5 11.71C14.42 11.5 15 10.75 15 9.83C15 8.58 14.17 7.78 12.58 7.78zM10.29 8.92L12.17 8.92C13.08 8.92 13.58 9.33 13.58 10.13S13.08 11.33 12 11.33L10.29 11.33zM10.29 12.42L12.17 12.42C13.33 12.42 14 12.83 14 13.75S13.33 15.13 12.25 15.13L10.29 15.13z")), C7 = /* @__PURE__ */ l("react", m("M12 10.13A1.87 1.87 0 1 0 12 13.88A1.87 1.87 0 1 0 12 10.13z") + h(1.04, "M12 8.4A9.39 3.57 0 1 0 12 15.6A9.39 3.57 0 1 0 12 8.4zM15.12 13.8A9.39 3.57 120 1 0 8.88 10.2A9.39 3.57 120 1 0 15.12 13.8zM8.88 13.8A9.39 3.57 240 1 0 15.12 10.2A9.39 3.57 240 1 0 8.88 13.8z")), w7 = /* @__PURE__ */ l("vue", m("M2 3.33L10.33 3.33L12 6.22L13.67 3.33L22 3.33L12 20.67zM6.63 4.33L12 13.67L17.38 4.33L14.24 4.33L12 8.22L9.76 4.33z")), T7 = /* @__PURE__ */ l("angular", m("M9.73 2L2.56 5.28L3.23 16.06zM14.28 2L21.44 5.28L20.78 16.06zM12 7.33L14.56 13.61L9.44 13.61zM8.06 16.77L15.94 16.77L16.92 19.17L12 22L7.08 19.17z")), E7 = /* @__PURE__ */ l("svelte", h(12, "M9.88 10.68L14.29 7.88M9.71 16.13L14.13 13.32"), h(2.46, "M16.51 8.35A2.27 2.27 0 0 0 13.08 5.97L8.66 8.78A2.26 2.26 0 0 0 11.09 12.6L12.91 11.4A2.26 2.26 0 0 1 15.34 15.23L10.93 18.03A2.27 2.27 0 0 1 7.49 15.65", "flat")), e9 = /* @__PURE__ */ l("solid-js", m("M6.17 7.33L7.73 4.42C8.5 3 10 2.61 12 2.61C15.33 2.61 19.08 4.33 22 6.56L19.77 10.28L17.33 11.17C18.5 12.17 19 13.33 18.89 14.33C18.83 15.17 18.5 15.75 18.17 16.25L16.42 19.17C15.75 20.67 14.17 21.33 12 21.33C8.67 21.33 4.92 19.67 2 17.42L4.44 13L6.89 12.17C5.58 11.17 5.25 10 5.33 9.08C5.33 8.33 5.75 7.83 6.17 7.33z"), h(1, "M5 8C6.33 6.67 7.83 6.33 9.5 6.33C12.83 6.33 16.58 7.83 20.25 10.67M3.5 13.29L11.58 10.71C13.92 9.92 16 10.25 18.33 11.58M1.33 17L9.5 14.42C13.33 13.33 17.17 16.17 16.67 19.67", "flat")), t9 = /* @__PURE__ */ l("preact", m("M12 2L20.67 7L20.67 17L12 22L3.33 17L3.33 7z"), m("M12 10.67A1.33 1.33 0 1 0 12 13.33A1.33 1.33 0 1 0 12 10.67z") + h(1, "M10.36 9.68A7.46 2.82 -38 0 1 15.4 12.78M13.64 14.32A7.46 2.82 -38 0 1 8.6 11.22M13.85 9.85A7.46 2.82 38 0 1 12.06 15.48M10.15 14.15A7.46 2.82 38 0 1 11.94 8.52", "flat")), n9 = /* @__PURE__ */ l("astro", m("M9.5 2L14.5 2A.83 .83 0 0 1 15.29 2.56L20 15.06C18.33 14.29 16.42 13.88 14.61 13.78L12.54 7.38A.57 .57 0 0 0 11.46 7.38L9.39 13.78C7.58 13.88 5.67 14.29 4 15.06L8.71 2.56A.83 .83 0 0 1 9.5 2zM8.11 14.75C9.08 15.67 10.58 16.06 12.25 16.06S15.08 15.75 15.96 15.04C16.42 16.67 15.83 17.75 14.5 18.58C13.25 19.42 12.33 20.25 12.79 22C11.5 21.5 11.08 20.33 11.17 19C11.25 18.08 10.75 17.73 10.17 17.73C9.42 17.73 8.92 18.17 8.96 18.79C8 17.83 7.58 16.25 8.11 14.75z")), r9 = /* @__PURE__ */ l("next-js", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2z"), m("M8 8L9.67 8L19.17 20.22L18.14 21.03L9.33 9.75L9.33 16L8 16zM14.78 8L16.11 8L16.11 14.92L14.78 13.21z")), i9 = /* @__PURE__ */ l("nuxt", m("M13.23 18.5L14.44 16.5L17 16.5L17 18.5z") + h(2, "M16.17 17.5L21 17.5L15.61 8.33L11.83 14.83C10.75 16.67 9.75 17.5 7.92 17.5L2.98 17.5L9.5 6.28L12.83 11.96")), a9 = /* @__PURE__ */ l("remix", m("M3.29 2L13.17 2C17.83 2 20.67 4.5 20.67 8.33C20.67 11.17 18.92 13.17 16.44 13.5C18.83 14.08 19.83 15.5 19.96 17.83C20.07 19.5 20.11 20.58 20.11 22L14.78 22C14.78 20.33 14.79 19.17 14.67 17.75C14.5 16.08 13.67 15.39 12 15.39L3.29 15.39L3.29 11.17L12.17 11.17C14.33 11.17 15.39 10.33 15.39 8.67S14.33 6.11 12.17 6.11L3.29 6.11zM3.29 18.89L9 18.89A1.11 1.11 0 0 1 10.11 20L10.11 22L3.29 22z")), o9 = /* @__PURE__ */ l("react-router", m("M3.78 13.8A1.8 1.8 0 1 0 3.78 17.42A1.8 1.8 0 1 0 3.78 13.8zM8.11 10.19A1.8 1.8 0 1 0 8.11 13.81A1.8 1.8 0 1 0 8.11 10.19zM20.23 13.8A1.8 1.8 0 1 0 20.23 17.42A1.8 1.8 0 1 0 20.23 13.8zM12.08 6.58C13.25 6.58 13.83 7.5 14 8.42C14.17 9.67 14.42 9.92 15.33 10.08C16.67 10.25 18.04 10.5 18.04 12S16.67 13.75 15.33 13.92C14.42 14.08 14.17 14.33 14 15.58C13.83 16.5 13.25 17.42 12.08 17.42C11 17.42 10.25 16.58 10.25 15.61C10.25 14.58 11 14 12 13.83C13.58 13.67 14.17 13.5 14.17 12S13.58 10.33 12 10.17C11 10 10.25 9.42 10.25 8.39C10.25 7.42 11 6.58 12.08 6.58z")), s9 = /* @__PURE__ */ l("gatsby", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2z"), m("M18.39 7.33A7.83 7.83 0 0 0 4.39 10.23L13.73 19.61A7.83 7.83 0 0 0 19.83 12L14.83 12L14.83 13.44L18.28 13.44A6.42 6.42 0 0 1 14.11 18.06L5.94 9.83A6.42 6.42 0 0 1 17.33 8.25zM4.17 12.11A7.83 7.83 0 0 0 11.89 19.83z")), c9 = /* @__PURE__ */ l("qwik", m("M6.25 3.08A2.17 2.17 0 0 1 8.13 2L15.8 2A2.17 2.17 0 0 1 17.67 3.08L21.61 9.8A2.17 2.17 0 0 1 21.61 11.98L17.67 18.71A2.17 2.17 0 0 1 15.8 19.77L8.13 19.77A2.17 2.17 0 0 1 6.25 18.7L2.34 11.98A2.17 2.17 0 0 1 2.34 9.8z") + m("M12 19.77L18.96 21.9A.38 .38 0 0 0 19.39 21.36L17.79 18.42L14.5 17.83z"), m("M8.28 2.61L9.23 8.89L7.23 10.89L15.67 18.73L15.17 12.5L16.77 10.89z")), l9 = /* @__PURE__ */ l("alpine-js", m("M6.67 7.33L16.11 16.77L6.78 16.77L2 12zM17.38 7.38L22 12L17.38 16.63L12.75 12z")), u9 = /* @__PURE__ */ l("htmx", m("M7.89 8.73L8.39 10.28L4.17 12L8.44 13.73L7.89 15.28L2 12.89L2 11.11zM16.11 8.73L15.61 10.28L19.83 12L15.56 13.73L16.11 15.28L22 12.89L22 11.11zM13.28 5.39L15.33 5.39L10.78 18.61L8.73 18.61z")), d9 = /* @__PURE__ */ l("lit", m("M12 2L12 10L16 6L16 14L20 10L20 18L16 22L16 14L12 18L12 10L8 14L8 22L4 18L4 10L8 14L8 6z")), f9 = /* @__PURE__ */ l("jquery", m("M4.61 5.11C2.83 7 2 9 2 11.33C2 17 7 21.61 12.83 21.61C17 21.61 20.25 19.5 21.5 16.27C20.08 18.17 17.75 19.17 14.83 19.17C8.83 19.17 3.83 14.33 3.83 8.83C3.83 7.42 4.08 6.17 4.61 5.11zM9.78 3.28C8.42 4.75 7.79 6.17 7.79 7.83C7.79 12 11.42 15.39 15.67 15.39C18.67 15.39 21.08 13.83 22 11.28C20.92 12.83 19.17 13.67 17 13.67C12.75 13.67 9.04 10.25 9.04 6.17C9.04 5.17 9.33 4.17 9.78 3.28zM13.89 2.33C13.08 3.25 12.75 4.17 12.75 5.25C12.75 7.83 15.25 9.94 17.83 9.94C19.5 9.94 20.83 9.08 21.44 7.61C20.75 8.5 19.92 8.89 18.75 8.89C15.92 8.89 13.5 6.58 13.5 4C13.5 3.42 13.67 2.83 13.89 2.33z")), p9 = /* @__PURE__ */ l("three-js", h(.96, "M2.46 2.29L21.58 7.79M21.58 7.79L7.17 21.58M7.17 21.58L2.46 2.29M3.63 7.12L17.98 11.24M16.8 6.42L5.99 16.76M10.78 18.13L7.24 3.67M4.82 11.94L14.38 14.69M12.03 5.04L4.82 11.94M14.38 14.69L12.03 5.04M5.99 16.76L10.77 18.13M7.24 3.67L3.63 7.12M17.98 11.24L16.8 6.42")), m9 = /* @__PURE__ */ l("d3", m("M2 2.56L3.78 2.56A9.39 9.39 0 0 1 3.78 21.44L2 21.44L2 17.33L3.78 17.33A5.31 5.31 0 0 0 3.78 6.67L2 6.67zM9.56 2.56L16.27 2.56A5.75 5.75 0 0 1 20.67 12A5.75 5.75 0 0 1 16.27 21.44L9.56 21.44A11.08 11.08 0 0 0 13.44 17.33L16.25 17.33A1.6 1.6 0 0 0 16.25 14.11L14.61 14.11A11.08 11.08 0 0 0 14.61 9.89L16.25 9.89A1.6 1.6 0 0 0 16.25 6.67L13.44 6.67A11.08 11.08 0 0 0 9.56 2.56z")), h9 = /* @__PURE__ */ l("redux", m("M10.67 8.27A1.45 1.45 0 1 0 10.67 11.18A1.45 1.45 0 1 0 10.67 8.27zM15.73 12.88A1.45 1.45 0 1 0 15.73 15.79A1.45 1.45 0 1 0 15.73 12.88zM8.83 14.65A1.45 1.45 0 1 0 8.83 17.57A1.45 1.45 0 1 0 8.83 14.65z") + h(1.25, "M10.67 9.73C16.17 9.17 21.38 12.5 21.38 16.92C21.38 20.33 17.42 21.75 13.92 20.23M15.73 14.33C14.17 18.33 10.58 20.71 7.42 20.71C4.5 20.71 2.63 19 2.63 16.5C2.63 14.67 3.67 13 5.19 11.98M8.83 16.11C7.33 13.83 6.63 11.75 6.63 9.58C6.63 5.58 8.92 3.17 12 3.17C14.42 3.17 16.08 5.17 16.5 8.58", "flat")), g9 = /* @__PURE__ */ l("graphql", m("M12 2A1.77 1.77 0 1 0 12 5.55A1.77 1.77 0 1 0 12 2zM19.13 6.12A1.77 1.77 0 1 0 19.13 9.67A1.77 1.77 0 1 0 19.13 6.12zM19.13 14.34A1.77 1.77 0 1 0 19.13 17.89A1.77 1.77 0 1 0 19.13 14.34zM12 18.45A1.77 1.77 0 1 0 12 22A1.77 1.77 0 1 0 12 18.45zM4.88 14.34A1.77 1.77 0 1 0 4.88 17.89A1.77 1.77 0 1 0 4.88 14.34zM4.88 6.11A1.77 1.77 0 1 0 4.88 9.66A1.77 1.77 0 1 0 4.88 6.11z") + h(1, "M12 3.78L19.13 7.89L19.13 16.11L12 20.23L4.88 16.11L4.88 7.89zM12 3.78L19.13 16.11L4.88 16.11z")), _9 = /* @__PURE__ */ l("apollo", h(1.08, "M21.07 9.3A9.46 9.46 0 1 1 18.92 5.55") + m("M18.94 4.31A1.24 1.24 0 1 0 18.94 6.81A1.24 1.24 0 1 0 18.94 4.31zM7.33 16L10.78 6.89L13.28 6.89L16.73 16L14.56 16L12 8.83L10.63 12.73L12.73 12.73L13.33 14.44L10.06 14.44L9.5 16z")), v9 = /* @__PURE__ */ l("socket-io", h(1.46, "M12 2.73A9.22 9.22 0 1 0 12 21.27A9.22 9.22 0 1 0 12 2.73z") + m("M16.11 6.17L12.56 11.5L9.56 11.5zM11.39 12.5L14.44 12.5L7.89 17.83z")), y9 = /* @__PURE__ */ l("storybook", m("M3.99 3.81A.88 .88 0 0 1 4.81 2.91L19.07 2A.88 .88 0 0 1 20 2.88L20 21.14A.88 .88 0 0 1 19.08 22.02L5.47 21.38A.88 .88 0 0 1 4.63 20.53z"), m("M15.93 2L17.83 2L17.83 4.63L16.89 3.92L15.83 4.67zM16.33 9.67C16.5 7.17 15 5.61 12.33 5.61C9.75 5.61 8.23 7 8.23 9.17C8.23 11.33 9.83 12.25 11.33 13.17C12.58 13.92 13.23 14.33 13.23 15.08C13.23 15.58 12.92 15.89 12.33 15.89C11.5 15.89 11.25 15.25 11.25 14.17C10.33 13.67 9 13.75 8.13 14.17C7.83 16.83 9.42 18.39 12.25 18.39C14.92 18.39 16.5 17.08 16.5 14.83C16.5 12.75 15.17 11.83 13.5 10.92C12.17 10.17 11.42 9.83 11.42 9.08C11.42 8.5 11.75 8.17 12.33 8.17C13.17 8.17 13.42 8.83 13.39 9.79C14.33 10.04 15.42 10 16.33 9.67z")), b9 = /* @__PURE__ */ l("electron", m("M12 11.38A1.12 1.12 0 1 0 12 13.63A1.12 1.12 0 1 0 12 11.38zM12 1.79A1.44 1.44 0 1 0 12 4.71A1.44 1.44 0 1 0 12 1.79zM12 2.67A.58 .58 0 1 0 12 3.83A.58 .58 0 1 0 12 2.67zM21.28 17.85A1.44 1.44 0 1 0 18.75 16.39A1.44 1.44 0 1 0 21.28 17.85zM20.52 17.42A.58 .58 0 1 0 19.51 16.83A.58 .58 0 1 0 20.52 17.42zM2.73 17.86A1.44 1.44 0 1 0 5.25 16.4A1.44 1.44 0 1 0 2.73 17.86zM3.48 17.42A.58 .58 0 1 0 4.49 16.83A.58 .58 0 1 0 3.48 17.42z") + h(1, "M13.17 3.67C15.83 5 17.5 11.58 15.92 17.42M16.67 6.42C20.33 6.5 21.5 8.83 18.54 13.08M19.07 17.93C16.58 19.57 10.04 17.73 5.78 13.43M14.93 19.58C13.03 22.72 10.43 22.56 8.23 17.88M3.77 15.91C3.59 12.93 8.46 8.19 14.3 6.65M4.4 11.5C2.63 8.28 4.08 6.11 9.23 6.54")), x9 = /* @__PURE__ */ l("tauri", m("M6.73 7.11A7.28 7.28 0 1 1 15.11 16.39A5 5 0 0 0 15.33 14.08A5.11 5.11 0 1 0 9.5 6.28A8.46 8.46 0 0 0 6.73 7.11zM13.61 7.38A1.88 1.88 0 1 0 13.61 11.17A1.88 1.88 0 1 0 13.61 7.38zM17.27 16.89A7.28 7.28 0 1 1 8.89 7.61A5 5 0 0 0 8.67 9.92A5.11 5.11 0 1 0 14.5 17.73A8.46 8.46 0 0 0 17.27 16.89zM10.39 16.62A1.87 1.87 0 1 0 10.39 12.83A1.87 1.87 0 1 0 10.39 16.62z")), S9 = /* @__PURE__ */ l("flutter", m("M13.94 2L20.06 2L7 15.06L3.94 12zM13.94 11.23L20.06 11.23L14.67 16.61L20.06 22L13.94 22L8.56 16.61z")), C9 = /* @__PURE__ */ l("ionic", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2zM12 3.83A8.13 8.13 0 1 0 12 20.17A8.13 8.13 0 1 0 12 3.83z"), m("M18.5 2.69A3.07 3.07 0 1 0 18.5 8.86A3.07 3.07 0 1 0 18.5 2.69z"), m("M12 7.44A4.54 4.54 0 1 0 12 16.56A4.54 4.54 0 1 0 12 7.44zM18.5 3.72A2.05 2.05 0 1 0 18.5 7.83A2.05 2.05 0 1 0 18.5 3.72z")), w9 = /* @__PURE__ */ l("expo", m("M12 3C10.83 3 10.33 3.17 9.75 4.17L2.29 17.83C1.92 18.5 2 18.83 2.33 19.67C2.75 20.5 3.33 21 3.92 21C4.5 21 4.75 20.67 5.17 20C7.42 16.17 9.5 12.75 11.25 10C11.58 9.42 12.42 9.42 12.75 10C14.5 12.75 16.58 16.17 18.83 20C19.25 20.67 19.5 21 20.08 21C20.67 21 21.25 20.5 21.67 19.67C22 18.83 22.08 18.5 21.71 17.83L14.25 4.17C13.67 3.17 13.17 3 12 3z")), T9 = /* @__PURE__ */ l("node-js", h(1.33, "M9 8.92L9 16.67C9 18.17 7.75 18.96 6.33 18.14L3.78 16.67L3.78 7.33L12 2.63L20.23 7.33L20.23 16.67L12 21.38L9.29 19.83") + h(1.29, "M16.96 10.75C16.83 9.25 15.92 8.71 14.08 8.71C12.25 8.71 11.29 9.25 11.29 10.33C11.29 11.5 12.25 11.75 14.17 12C16.33 12.29 17.25 12.58 17.25 13.83C17.25 15.08 16.08 15.54 14.25 15.54C12.08 15.54 11.08 14.67 11.04 13.25", "flat")), E9 = /* @__PURE__ */ l("deno", m("M4.75 19.58A10 10 0 1 1 19.67 19.25C18.5 20.5 17.17 21.17 15.75 21.17C13.42 21.17 12.08 19.42 12.08 17.67C12.08 16.75 12.42 16 12.92 15.42C12.42 15.17 12.08 14.92 11.83 14.58C13.08 14.92 14.17 15.06 15.33 15.06C17.92 15.06 19.33 13.58 19.33 11.58C19.33 10.25 18.58 9.5 17.42 8.92C15.33 8 13.83 6.17 11.83 6.17C7.83 6.17 4.58 11.08 4.58 16.17C4.58 17.33 4.67 18.33 4.88 19.42zM11.61 7.11A1.1 1.33 0 1 0 11.61 9.78A1.1 1.33 0 1 0 11.61 7.11z")), eS = /* @__PURE__ */ l("bun", m("M12 3.17C13.17 3.17 14.17 4 15.5 4.92C16.67 5.75 17.58 6.17 18.67 6.83C20.75 8.17 22 10.33 22 12.75C22 17.33 17.5 20.83 12 20.83S2 17.33 2 12.75C2 10.33 3.25 8.17 5.33 6.83C6.42 6.17 7.33 5.75 8.5 4.92C9.83 4 10.83 3.17 12 3.17z"), m("M8.5 10.48A1.58 1.58 0 1 0 8.5 13.64A1.58 1.58 0 1 0 8.5 10.48zM15.56 10.48A1.58 1.58 0 1 0 15.56 13.64A1.58 1.58 0 1 0 15.56 10.48zM10.17 15L13.92 15C13.67 16.25 12.83 17 12.04 17S10.42 16.25 10.17 15z") + h(.96, "M10.42 4.75C9.92 5.67 9.25 6.25 8.25 6.67M11.96 4.5C12.08 5.67 11.92 6.67 11.33 7.67M13.5 4.58C14.33 5.25 14.83 6.08 14.92 7.25")), tS = /* @__PURE__ */ l("npm", m("M3.93 2.5L20.08 2.5A1.43 1.43 0 0 1 21.5 3.93L21.5 20.08A1.43 1.43 0 0 1 20.08 21.5L3.93 21.5A1.43 1.43 0 0 1 2.5 20.08L2.5 3.93A1.43 1.43 0 0 1 3.93 2.5z"), m("M6.56 6.72L17.49 6.72L17.49 17.7L14.75 17.7L14.75 9.47L12 9.47L12 17.7L6.56 17.7z")), nS = /* @__PURE__ */ l("pnpm", m("M2 2L8 2L8 8L2 8zM9 2L15 2L15 8L9 8zM16 2L22 2L22 8L16 8zM9 9L15 9L15 15L9 15zM16 9L22 9L22 15L16 15zM2 16L8 16L8 22L2 22zM9 16L15 16L15 22L9 22zM16 16L22 16L22 22L16 22z")), rS = /* @__PURE__ */ l("yarn", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2z"), h(1.04, "M11.92 7.08C12 6.42 12.33 5.75 12.75 5.75C13.08 5.75 13.33 6.33 13.5 6.92C14.17 6.58 14.58 7 14.67 7.83C14.83 9.5 14.58 10.83 13.58 12C14.33 13.17 14.75 14.33 14.67 15.75C16.08 15.58 16.83 14.58 17.83 14.5C18.67 14.5 18.75 15.42 18.08 15.75C16.42 16.5 15.17 17.75 13.5 18C12.25 18.25 10.92 18.33 9.83 18.25L8 18.08C7.17 18 7.17 17.25 7.33 16.92C6.5 15.83 6.75 14.67 7.5 13.92C7.42 12.5 8 11.42 9.08 10.67C8.33 9.67 8.58 8.33 9.33 7.92C10 7.33 11 7 11.92 7.08z")), iS = /* @__PURE__ */ l("vite", m("M2.1 4.93A.5 .5 0 0 1 2.63 4.19L12 5.88L21.38 4.18A.5 .5 0 0 1 21.91 4.93L12.48 21.97A.5 .5 0 0 1 11.6 21.97z"), m("M9.41 3.54A.21 .21 0 0 1 9.57 3.34L16.49 2.06A.21 .21 0 0 1 16.73 2.3L15.98 6.37A.21 .21 0 0 0 16.22 6.62L16.95 6.48A.21 .21 0 0 1 17.18 6.78L12.77 16.95A.21 .21 0 0 1 12.37 16.84L12.79 13.7A.21 .21 0 0 0 12.55 13.47L11.38 13.69A.21 .21 0 0 1 11.14 13.45L11.69 10.63A.21 .21 0 0 0 11.46 10.38L9.33 10.71A.21 .21 0 0 1 9.09 10.49z") + h(2, "M9.41 3.54A.21 .21 0 0 1 9.57 3.34L16.49 2.06A.21 .21 0 0 1 16.73 2.3L15.98 6.37A.21 .21 0 0 0 16.22 6.62L16.95 6.48A.21 .21 0 0 1 17.18 6.78L12.77 16.95A.21 .21 0 0 1 12.37 16.84L12.79 13.7A.21 .21 0 0 0 12.55 13.47L11.38 13.69A.21 .21 0 0 1 11.14 13.45L11.69 10.63A.21 .21 0 0 0 11.46 10.38L9.33 10.71A.21 .21 0 0 1 9.09 10.49z"), m("M9.41 3.54A.21 .21 0 0 1 9.57 3.34L16.49 2.06A.21 .21 0 0 1 16.73 2.3L15.98 6.37A.21 .21 0 0 0 16.22 6.62L16.95 6.48A.21 .21 0 0 1 17.18 6.78L12.77 16.95A.21 .21 0 0 1 12.37 16.84L12.79 13.7A.21 .21 0 0 0 12.55 13.47L11.38 13.69A.21 .21 0 0 1 11.14 13.45L11.69 10.63A.21 .21 0 0 0 11.46 10.38L9.33 10.71A.21 .21 0 0 1 9.09 10.49z")), aS = /* @__PURE__ */ l("vitest", h(2, "M3 11.11L12 20.11L21 11.11") + m("M13.16 3.21A.42 .42 0 0 1 13.91 3.48L13.69 6.76A.42 .42 0 0 0 14.03 7.2L16.95 7.79A.42 .42 0 0 1 17.21 8.44L12.34 15.22A.42 .42 0 0 1 11.58 14.96L11.7 11.64A.42 .42 0 0 0 11.37 11.22L8.38 10.56A.42 .42 0 0 1 8.14 9.9z")), oS = /* @__PURE__ */ l("webpack", m("M12 1.58L21.03 6.79L21.03 17.21L12 22.42L2.98 17.21L2.98 6.79z"), h(1.08, "M12 5.39L17.73 8.7L17.73 15.31L12 18.61L6.28 15.31L6.28 8.7zM12 5.39L12 .33M17.73 8.7L22.1 6.17M17.73 15.31L22.1 17.83M12 18.61L12 23.67M6.28 15.31L1.9 17.83M6.28 8.7L1.9 6.17M12 12L17.73 8.7M12 12L12 18.61M12 12L6.28 8.7", "flat")), sS = /* @__PURE__ */ l("rollup", m("M4.56 2L12.83 2C15.58 2 17.58 3.42 18.67 5.42C17.5 4.17 16.08 3.33 14.67 3.33C12.92 3.33 12.17 4.33 11.17 5.92C8.92 9.42 6.17 14.67 4.56 18.56zM6.25 22C8.67 18.5 10.33 14.75 13.25 11.92C14.33 10.83 15.25 10.25 16 9.58C16.67 9.08 16.67 8.58 16.33 7.83L15.33 6.17C15.58 7.17 15.75 8.08 15.67 8.58C15.58 9.17 15.25 9.25 14.83 9.08C13.83 8.67 13 7.42 13 6.25C13 4.92 14.08 4.29 15.33 4.29C16.67 4.29 17.83 4.75 18.67 5.5C19.17 6.42 19.46 7.58 19.46 8.67C19.46 11.25 18 13.33 16.08 14.42C15.92 14.5 15.92 14.75 16 14.92L19.42 21.67C19.5 21.83 19.42 22 19.17 22z")), cS = /* @__PURE__ */ l("esbuild", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2z"), h(2.4, "M6.78 7.28L11.5 12L6.78 16.73M12.78 7.28L17.5 12L12.78 16.73", "flat")), lS = /* @__PURE__ */ l("turborepo", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2zM12 4.42A7.55 7.55 0 1 0 12 19.58A7.55 7.55 0 1 0 12 4.42z"), m("M1.17 1.17L12.56 1.17L12.56 12.56L1.17 12.56z") + h(1.11, "M12 17.83L12 23.67M7.88 16.13L3.75 20.25", "flat"), m("M12 5.5A6.47 6.47 0 1 0 12 18.5A6.47 6.47 0 1 0 12 5.5zM12 8.64A3.34 3.34 0 1 0 12 15.36A3.34 3.34 0 1 0 12 8.64z")), uS = /* @__PURE__ */ l("babel", m("M5.83 7.08C6.5 5.17 8.67 3.75 11.08 2.92C13.25 2.25 14.67 2 16 2C18.5 2 20.25 3.33 20.25 5.17C20.25 7.17 18.92 8.42 17 9.5C17.83 10.25 18.25 10.83 18.17 11.67C17.92 13.58 16.08 15.25 13.58 16.67C11.08 18.08 8.67 19.08 5.83 19.92L4.33 22L3.75 20.08C5.75 16.58 7.83 12.42 9.25 9.42C10 7.75 10.5 6.33 10.92 4.92C9.17 5.33 7.33 6 5.83 7.08zM13.25 4.25C14.5 4 15.58 3.92 16.42 4.17C17.58 4.5 17.75 5.42 17.08 6.5C15.92 8.25 13.58 9.25 11.25 9.92C12 8.67 12.75 6.17 13.25 4.25zM9.75 12.25C11.33 11.92 12.75 11.17 14.08 11.17C15.42 11.17 15.75 11.92 15.25 12.83C14.08 14.92 10.67 16.42 6.83 17.75C7.92 16.08 9 14.08 9.75 12.25z")), dS = /* @__PURE__ */ l("eslint", m("M21.91 11.63A.75 .75 0 0 1 21.91 12.38L17.27 20.39A.75 .75 0 0 1 16.63 20.77L7.37 20.77A.75 .75 0 0 1 6.73 20.39L2.09 12.38A.75 .75 0 0 1 2.09 11.63L6.73 3.61A.75 .75 0 0 1 7.37 3.23L16.63 3.23A.75 .75 0 0 1 17.27 3.61zM11.92 4.99A.17 .17 0 0 1 12.08 4.99L18.03 8.43A.17 .17 0 0 1 18.12 8.57L18.12 15.43A.17 .17 0 0 1 18.03 15.58L12.08 19.01A.17 .17 0 0 1 11.92 19.01L5.97 15.58A.17 .17 0 0 1 5.88 15.43L5.88 8.57A.17 .17 0 0 1 5.97 8.43zM11.83 7.35A.33 .33 0 0 1 12.17 7.35L15.95 9.52A.33 .33 0 0 1 16.12 9.82L16.12 14.18A.33 .33 0 0 1 15.95 14.48L12.17 16.65A.33 .33 0 0 1 11.83 16.65L8.05 14.48A.33 .33 0 0 1 7.88 14.18L7.88 9.82A.33 .33 0 0 1 8.05 9.52z")), fS = /* @__PURE__ */ l("prettier", h(1.18, "M4.03 2.59L15.18 2.59M4.03 4.94L6.49 4.94M8.93 4.94L18.08 4.94M4.03 7.3L10.07 7.3M12.51 7.3L19.02 7.3M4.03 9.65L5.08 9.65M7.51 9.65L8.57 9.65M15.48 9.65L19.97 9.65M4.03 12L8.57 12M15.48 12L19.97 12M4.03 14.35L7.24 14.35M9.68 14.35L19.02 14.35M4.03 16.71L5.08 16.71M7.51 16.71L15.18 16.71M4.03 19.06L8.57 19.06M4.03 21.41L8.57 21.41")), pS = /* @__PURE__ */ l("biome", m("M12 3.33L22 20.67L2 20.67C2 16 5.75 12.17 10.42 12.17C11.08 12.17 11.75 12.25 12.44 12.39L11.73 15.39C11.25 15.29 10.83 15.23 10.42 15.23C8.33 15.23 6.5 16.42 5.67 18.23L7.11 18.94C7.75 17.67 9 16.79 10.42 16.79C10.75 16.79 11.08 16.83 11.42 16.92L12.94 17.23L14.33 11.23L12.83 10.83C12 10.67 11.25 10.58 10.42 10.58C9.42 10.58 8.5 10.75 7.56 11.06z")), mS = /* @__PURE__ */ l("jest", h(1.17, "M5.94 9.82A2.01 2.01 0 1 0 5.94 13.85A2.01 2.01 0 1 0 5.94 9.82zM11.94 9.82A2.01 2.01 0 1 0 11.94 13.85A2.01 2.01 0 1 0 11.94 9.82zM17.94 9.82A2.01 2.01 0 1 0 17.94 13.85A2.01 2.01 0 1 0 17.94 9.82zM14 11.89L15.92 11.89M12 9.75L9.63 2.58L20.25 2.58L18 9.75M13.08 10.08L14.89 6.17L16.75 10.08M4.83 13.83C3 17 3 21.42 7 21.42C9.5 21.42 12 19.25 14.5 18.58C17 18 19.92 17.92 19.92 15C19.92 14.33 19.75 13.83 19.5 13.5M6.13 14C6.08 15.5 6.5 16.33 7.5 17.08C9.08 16.42 10.33 15.33 11.17 13.83", "flat")), hS = /* @__PURE__ */ l("cypress", h(1.38, "M14.88 20.85A9.31 9.31 0 1 0 12 21.31C13 21.31 13.25 21 13.67 19.83M15.25 15.33", "flat") + h(1.42, "M11.55 10.97A2.75 2.75 0 1 0 11.55 13.03", "flat") + m("M12.08 8.73L13.63 8.73L15.61 13.58L17.5 8.73L19 8.73L14.21 20.33L12.88 19.83L14.83 15.42z")), gS = /* @__PURE__ */ l("swc", h(1.43, "M2.91 14.69L3.58 14.69A1.2 1.2 0 0 0 4.42 12.66L3.09 11.33A1.19 1.19 0 1 1 4.78 9.64L9.52 14.34A1.19 1.19 0 0 0 11.2 12.66M7.83 9.29L12.94 14.34A1.19 1.19 0 0 0 14.63 12.66L13.36 11.33A1.2 1.2 0 0 1 14.21 9.29L17.62 9.29M17.09 9.29A1.2 1.2 0 0 0 16.25 11.33L19.26 14.34A1.2 1.2 0 0 0 21.3 13.5")), _S = /* @__PURE__ */ l("prisma", m("M11.22 2.79A1.17 1.17 0 0 1 13.25 2.9L20.48 17.59A1.17 1.17 0 0 1 19.75 19.23L8.63 22.49A1.17 1.17 0 0 1 7.29 21.96L3.67 15.73A1.08 1.08 0 0 1 3.69 14.61zM12.42 4.56A.33 .33 0 0 1 13.05 4.48L19.13 17.48A.5 .5 0 0 1 18.82 18.17L9.63 20.85A.42 .42 0 0 1 9.1 20.36z")), vS = /* @__PURE__ */ l("drizzle", h(1.75, "M5.73 11.44L2.89 16.39M11.78 7.67L8.94 12.56M15.06 11.44L12.23 16.39M21.11 7.67L18.28 12.56")), yS = /* @__PURE__ */ l("dotnet", m("M2.73 14.31A.75 .75 0 1 0 2.73 15.81A.75 .75 0 1 0 2.73 14.31zM4.61 15.61L4.61 8.28L6 8.28L9.56 13.83L9.56 8.28L10.71 8.28L10.71 15.61L9.29 15.61L5.75 10.04L5.75 15.61zM12.33 8.28L16.23 8.28L16.23 9.33L13.48 9.33L13.48 11.33L15.92 11.33L15.92 12.42L13.48 12.42L13.48 14.54L16.33 14.54L16.33 15.61L12.33 15.61zM16.61 8.28L22 8.28L22 9.33L19.92 9.33L19.92 15.61L18.77 15.61L18.77 9.33L16.61 9.33z")), bS = /* @__PURE__ */ l("django", m("M11.28 2L14.56 2L14.56 17.11C13.17 17.42 11.75 17.61 10.25 17.61C6.25 17.61 4.22 15.5 4.22 12.25C4.22 8.92 6.42 6.83 9.83 6.83C10.33 6.83 10.83 6.88 11.28 7zM11.28 9.67C10.92 9.5 10.58 9.42 10.17 9.42C8.5 9.42 7.56 10.42 7.56 12.17C7.56 14 8.5 15 10.17 15C10.58 15 10.92 14.96 11.28 14.88zM16.5 2L19.77 2L19.77 5.39L16.5 5.39zM16.5 7.06L19.77 7.06L19.77 14.75C19.77 18.5 19.25 20.5 16.33 22L13.28 20.56C16.08 19.25 16.5 17.67 16.5 14.67z")), xS = /* @__PURE__ */ l("flask-logo", m("M2.03 8.15A.25 .25 0 0 1 2.16 7.81L10.54 4.13A.29 .29 0 0 1 10.95 4.37L11.33 9.08L4.22 12.25L3.25 9.58L2.91 9.58A.25 .25 0 0 1 2.68 9.44zM11.56 10.29L12.23 12.42L6.17 15.58L4.71 13.33zM12.67 13.58C14.17 16.33 16.42 17.67 19.54 17.5L19.5 17.08L20.42 16.79L21.25 16.67L22.04 17.83L20.92 18.5L20.96 18.83L20 19.08L19.75 18.71C17.83 19.5 16.17 19.92 14.5 19.92C11.58 19.92 8.92 18.67 6.89 16.58z")), SS = /* @__PURE__ */ l("fastapi", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2z"), m("M11.33 6.56L17.61 6.56L11.33 11L15.61 11L6.44 17.44z")), CS = /* @__PURE__ */ l("laravel", h(1, "M6.33 6.61L2.61 4.46L6.33 2.33L10.11 4.46L6.33 6.61L6.33 15.17L10.11 17.33L10.11 21.67L2.61 17.33L2.61 4.46M10.11 4.46L10.11 13.08M6.33 15.17L13.89 10.89L17.61 13.06L10.11 17.33M10.11 21.67L17.61 17.33L17.61 8.78L13.89 6.61L17.61 4.46L21.39 6.61L17.61 8.78M13.89 6.61L13.89 10.89M21.39 6.61L21.39 10.89L17.61 13.06")), wS = /* @__PURE__ */ l("ruby-on-rails", m("M2.85 18.58C4.15 12.75 8.05 7.25 13.28 7.25C16.77 7.25 19.84 9.1 22.16 11.26L21.83 11.67C20.17 10.26 18.26 9.29 16.1 9.29C11.29 9.29 9.13 13.75 9.77 18.58z") + h(1.16, "M3.16 14.84L2.32 14.49M5.4 10.88L4.67 10.33M8.23 8.08L7.7 7.35M12.08 6.51L11.94 5.6M17.74 7.35L18.1 6.5M10.49 17.13L11.4 17.11M11.1 13.54L11.95 13.88M12.97 11.06L13.5 11.79M15.84 10.13L15.88 11.03", "flat")), TS = /* @__PURE__ */ l("spring-logo", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2z") + m("M18.5 5.5C19.25 4.83 19.83 4.08 20.23 3.17C20.67 4.67 21.67 8.25 21.92 10.33L18.67 8.67z"), m("M19.92 4.83C19.08 6.67 17.75 7.58 16.33 8.17C14.92 8.67 13.33 8.75 12 8.79C7.83 8.92 5 11.08 5 14.17C5 15.75 5.67 16.83 6.75 17.46C10.33 16.67 13 16 15.08 14.33C17.33 12.75 18.67 11.08 19.23 9.42C19.08 12.42 16.42 16.17 12.42 17.58C10.83 18.17 9.33 18.42 7.88 18.88C9.5 18.67 11.17 18.79 12.42 18.79C16.58 18.79 18.33 18.25 19.75 16.5C20.83 15.08 21 13 20.96 11.17C20.92 9.17 20.42 6.92 19.92 4.83z") + m("M6 17.96A.87 .87 0 1 0 6 19.71A.87 .87 0 1 0 6 17.96z")), ES = /* @__PURE__ */ l("express", h(1.04, "M2.75 11.79L11.33 11.79C11.33 8.58 9.75 6.75 7.08 6.75C4.42 6.75 2.54 8.67 2.54 12S4.33 17.29 7.08 17.29C9.5 17.29 11 16.17 11.5 13.92M12.75 6.83C13.67 6.83 14 7.5 14.5 8.17L20.17 15.67C20.75 16.5 21.08 17.17 22 17.17M21.5 6.83C20.67 6.83 20.25 7.5 19.75 8.17L14.25 15.67C13.67 16.5 13.33 17.17 12.42 17.17", "flat")), eC = /* @__PURE__ */ l("nest-js", m("M2 8.75C2 7.83 2.83 7.33 3.83 7C5.17 6.5 5.67 5.5 7 4.92C8.92 4.08 11.58 4.17 13.75 5C14 4 14.08 3 13.42 2.08C14.42 2 15 2.42 15.17 3L15.33 2.33C17 3.08 17.92 4.5 17.89 6.08C17.83 7.67 16.67 8.92 14.56 9.23C17.25 9.67 19.17 8.33 19.17 5.92C21 7.83 22 10.5 22 13.08C22 14.92 21.42 16.67 20.33 18C20.5 17.17 20.42 16.33 20.17 15.58C19.58 17.83 18.42 19.67 16.58 21.08C17.42 20 17.83 18.92 18 17.75C16.42 20.08 14.33 21.5 11.42 22C12.83 21.42 13.83 20.58 14.5 19.42C13.75 19.83 12.92 20.08 12 20.08C14.08 18.83 14.58 16.92 14.25 14.67C13.67 17.33 12 18.92 9.5 18.92C8.5 18.92 7.67 18.67 6.89 18.17L7.5 18C6.83 17.42 6.58 16.67 6.58 16C6.58 15.25 7.17 14.75 7.83 14.75C8.42 14.75 8.67 15.17 8.42 15.67C8.25 16.25 8.83 16.75 9.5 16.75C10.17 16.75 10.5 16.17 10.33 15.42L10.75 16.17L11.17 15.25C11.75 15.33 12.08 15.67 12.33 16.17C11.83 13 10 10.75 6.58 10.75C6 10.75 5.42 10.83 4.92 10.96L4.5 11.92L4.17 11C3.67 10.75 3 10.33 2.83 9.67C2.25 9.5 2 9.17 2 8.75z")), tC = /* @__PURE__ */ l("fastify", m("M15.42 8.89L15.42 10.56L20.67 9.23L20.08 10.92L15.42 12.17L15.42 13.67L19.25 12.67L18.67 14.42L13.67 15.75C11.58 16.58 10.5 18.08 8.92 18.42C7.83 18.33 7.17 18 6.92 17.33L6.58 16.75C8.33 17.58 9.75 16.67 9.71 15.08C9.67 13.83 8.67 13.17 7.67 13.25C7.58 12.33 7.83 11.67 8.5 11.25C9.75 10.75 10.17 9.75 10.5 8.67L7.33 10.92L6.67 13.92L6.08 14L5.5 15.42C4.25 15.33 3.17 14.92 2.28 14.08L3.92 12.17L2 12.67L4.75 10.58C5.92 8 7.5 6.58 10.58 6.58C12.83 7 14.42 6.67 16.23 5.61C16.25 6.25 16.08 6.83 15.92 7.33L22 5.67L21.33 7.33zM12.17 10.75L14.33 11.5L13.5 12.83L11.33 13z")), nC = /* @__PURE__ */ l("hono", m("M12.44 2C15.33 5.83 17.75 9.5 19.17 12.67C21 17 17.5 22 12 22C7.42 22 4.25 18.67 4.25 14.67C4.25 12.25 5 9 6.56 7.06L7.94 8.78C8.92 6.83 10.75 4.08 12.44 2zM12.06 5.23C10 7.83 8.33 10.08 7.42 12C5.67 15.33 8.17 18.79 11.92 18.79C15.67 18.79 18.33 15.5 16.75 12.17C15.67 10.08 14.08 7.83 12.06 5.23z")), rC = /* @__PURE__ */ l("symfony", m("M12 2A9.95 9.95 0 1 0 12 22A9.95 9.95 0 1 0 12 2z"), h(1.25, "M6.25 13.33C6.5 14.17 7.25 14.42 8.08 14.33C9.42 14.17 9.83 12.92 9.17 11.83C8.5 10.83 7.75 10.42 7.83 9.67C7.92 8.83 8.83 8.67 9.67 8.83C11.17 9.17 12 10.58 13.67 10.75C15 10.92 16.17 10.58 16.42 9.83M17.17 6.75C16.92 6.08 16.33 6 15.92 6.21C13.25 7 13.33 10.75 12.42 13.92C11.67 16.83 10.5 18.92 8.83 18.75C8.17 18.58 7.92 18.33 7.83 18.08") + m("M6.04 12.17A.79 .79 0 1 0 6.04 13.75A.79 .79 0 1 0 6.04 12.17zM16.38 8.79A.79 .79 0 1 0 16.38 10.38A.79 .79 0 1 0 16.38 8.79zM17.29 6.04A.87 .87 0 1 0 17.29 7.79A.87 .87 0 1 0 17.29 6.04zM7.92 16.96A.95 .95 0 1 0 7.92 18.88A.95 .95 0 1 0 7.92 16.96z")), iC = /* @__PURE__ */ l("jupyter", m("M5 8.83A7.71 7.71 0 0 1 19.56 8.83A10.75 10.75 0 0 0 5 8.83zM5 14.29A7.71 7.71 0 0 0 19.56 14.29A10.75 10.75 0 0 1 5 14.29zM5.28 3.86A.91 .91 0 1 0 5.28 5.69A.91 .91 0 1 0 5.28 3.86zM17.94 2A1.16 1.16 0 1 0 17.94 4.33A1.16 1.16 0 1 0 17.94 2zM6.44 19A1.49 1.49 0 1 0 6.44 22A1.49 1.49 0 1 0 6.44 19z")), aC = /* @__PURE__ */ l("numpy", m("M12 2L15.23 3.61L12 5.22L8.77 3.61zM7.04 4.42L10.5 6.13L7.04 7.83L3.58 6.13zM17 4.42L20.38 6.13L17 7.83L13.63 6.13zM12.04 6.88L15.54 8.63L12.04 10.38L8.54 8.63zM12.73 11.61L16.67 9.73L16.67 14.06L12.73 16.06zM12.73 17.58L16.67 15.61L16.67 20.06L12.73 22zM18 8.94L21.33 7.33L21.33 11.73L18 13.39zM18 14.96L21.33 13.29L21.33 17.73L18 19.33zM2.67 7.23L5.11 8.5L8.67 16.06L8.67 10.28L11.33 11.63L11.33 22L9 20.83C8.58 20.42 8.42 20.08 8.17 19.58L5 13.25L5 18.56L2.67 17.33z")), oC = /* @__PURE__ */ l("pandas", m("M5.73 6.94L7.89 6.94L7.89 22L5.73 22zM9.23 3.17L11.39 3.17L11.39 7.73L9.23 7.73zM9.23 9L11.39 9L11.39 11.17L9.23 11.17zM9.23 12.5L11.39 12.5L11.39 17.06L9.23 17.06zM12.67 6.94L14.83 6.94L14.83 11.5L12.67 11.5zM12.67 12.83L14.83 12.83L14.83 15L12.67 15zM12.67 16.27L14.83 16.27L14.83 20.83L12.67 20.83zM16.11 2L18.28 2L18.28 17.06L16.11 17.06z")), sC = /* @__PURE__ */ l("pytorch", m("M12 2L12 4.92L7.64 9.33A6.18 6.18 0 1 0 16.42 9.29L17.89 7.83A8.29 8.29 0 1 1 6.11 7.89zM14.94 5.21A1.12 1.12 0 1 0 14.94 7.46A1.12 1.12 0 1 0 14.94 5.21z")), cC = /* @__PURE__ */ l("tensorflow", m("M11.5 2.06L11.5 21.96L8.23 19.94L8.23 8.39L3.06 11.28L3.06 6.89zM12.5 2.06L20.94 6.89L20.94 11.28L15.78 8.39L15.78 10.5L18.39 12L18.39 15.83L15.78 14.39L15.78 19.94L12.5 21.96z")), lC = /* @__PURE__ */ l("opencv", h(2.83, "M10.23 10.38A3.36 3.36 0 1 1 13.69 10.38M10.13 16.5A3.36 3.36 0 1 1 8.4 13.57M18.91 13.59A3.36 3.36 0 1 1 15.55 13.59", "flat")), uC = /* @__PURE__ */ l("qt", m("M4.78 4.67L22 4.67L22 16.56L19.23 19.33L2 19.33L2 7.33z"), h(1.38, "M9.5 7.81C11.67 7.81 12.33 8.92 12.33 11.67S11.67 15.54 9.5 15.54S6.67 14.42 6.67 11.67S7.33 7.81 9.5 7.81zM10.75 15.5L12 17.67M15.42 7.73L15.42 13.67C15.42 15 16 15.42 17.83 15.21M13.73 10.13L17.83 10.13", "flat")), dC = /* @__PURE__ */ l("gtk", m("M13.39 2L21.06 6.5L20.33 17.61L9.78 22L3.11 15.78L2.83 4.94z"), h(1.17, "M1.17 3.67L9.78 10.06L22.83 5.98M9.78 10.06L9.78 23.67", "flat") + h(.92, "M13.39 1.17L13.39 12.78L1.17 16.29M13.39 12.78L22 18.75", "flat")), fC = /* @__PURE__ */ t({
	BattleNetIcon: () => bC,
	BlenderIcon: () => sw,
	ChessComIcon: () => gw,
	ConstructIcon: () => ow,
	CounterStrikeIcon: () => cw,
	CurseforgeIcon: () => _w,
	DotaTwoIcon: () => lw,
	EaIcon: () => vC,
	EpicGamesIcon: () => mC,
	FortniteIcon: () => fw,
	GameMakerIcon: () => aw,
	GodotIcon: () => iw,
	GogIcon: () => hC,
	HumbleBundleIcon: () => _C,
	ItchIoIcon: () => gC,
	LeagueOfLegendsIcon: () => uw,
	LichessIcon: () => hw,
	ModrinthIcon: () => vw,
	NexusModsIcon: () => yw,
	NintendoSwitchIcon: () => EC,
	OsuIcon: () => mw,
	PlaystationIcon: () => wC,
	PubgIcon: () => pw,
	RiotGamesIcon: () => xC,
	RobloxIcon: () => ew,
	RobloxStudioIcon: () => tw,
	RockstarGamesIcon: () => SC,
	SquareEnixIcon: () => CC,
	SteamIcon: () => pC,
	UbisoftIcon: () => yC,
	UnityIcon: () => nw,
	UnrealEngineIcon: () => rw,
	ValorantIcon: () => dw,
	XboxIcon: () => TC
}), pC = /* @__PURE__ */ l("steam", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), m("M15.25 5.6a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 1 0 0-7.5z") + m("M8.95 12.9a2.85 2.85 0 1 0 0 5.7 2.85 2.85 0 1 0 0-5.7z") + m("M11.5 9.35L15.3 13.1L11.7 15.7L8.9 12.9z") + m("M0 10.35L7.5 13.45L8.95 15.75L6.2 16.35L0 13.75z"), h(.75, "M15.25 7.2a2.15 2.15 0 1 0 0 4.3 2.15 2.15 0 1 0 0-4.3z") + h(.75, "M8.35 14.05a1.8 1.8 0 1 1-1.1 2.3", "flat")), mC = /* @__PURE__ */ l("epic-games", m("M3.4 3.3A1.3 1.3 0 0 1 4.7 2L19.3 2A1.3 1.3 0 0 1 20.6 3.3L20.6 17.65A1.2 1.2 0 0 1 19.86 18.76L12 22L4.14 18.76A1.2 1.2 0 0 1 3.4 17.65z"), m("M5.95 4.65L8.6 4.65L8.6 5.8L7.15 5.8L7.15 7.9L8.5 7.9L8.5 9.05L7.15 9.05L7.15 11.25L8.6 11.25L8.6 12.4L5.95 12.4zM9.25 4.65H10.9C11.95 4.65 12.5 5.25 12.5 6.25V7.95C12.5 8.95 11.95 9.55 10.9 9.55H10.45V12.4H9.25zM10.45 5.8V8.4H10.75C11.15 8.4 11.3 8.2 11.3 7.85V6.35C11.3 6 11.15 5.8 10.75 5.8zM13.05 4.65L14.25 4.65L14.25 12.4L13.05 12.4zM8.7 19.3L15.3 19.3L12 20.5z") + h(1.2, "M17.45 7.7V6.4C17.45 5.6 17.1 5.2 16.45 5.2S15.45 5.6 15.45 6.4V10.65C15.45 11.45 15.8 11.85 16.45 11.85S17.45 11.45 17.45 10.65V9.3", "flat") + h(.65, "M7.9 14.75C7.1 14.15 6 14.5 6 15.4 6 16.4 7.2 16.65 7.95 16.05V15.45H7.1M8.5 16.65 9.55 14.2 10.6 16.65M8.95 15.95H10.15M11.35 16.65V14.5L12.3 15.7 13.25 14.5V16.65M15.75 14.5H14.45V16.3H15.75M14.45 15.4H15.6M17.9 14.7C17.2 14.35 16.45 14.45 16.45 14.9 16.45 15.5 17.9 15.2 17.9 15.85 17.9 16.45 16.9 16.45 16.2 16.05")), hC = /* @__PURE__ */ l("gog", h(1, "M2.5 4.4A1.4 1.4 0 0 1 3.9 3L20.1 3A1.4 1.4 0 0 1 21.5 4.4L21.5 19.6A1.4 1.4 0 0 1 20.1 21L3.9 21A1.4 1.4 0 0 1 2.5 19.6z") + h(1.15, "M7 9.9H5.4a.55.55 0 0 1-.55-.55V7a.55.55 0 0 1 .55-.55H7.69a.55.55 0 0 1 .55.55V11.4a.55.55 0 0 1-.55.55H4.3M10.35 7A.55 .55 0 0 1 10.9 6.45L13.25 6.45A.55 .55 0 0 1 13.8 7L13.8 9.35A.55 .55 0 0 1 13.25 9.9L10.9 9.9A.55 .55 0 0 1 10.35 9.35zM17.95 9.9H16.35a.55.55 0 0 1-.55-.55V7a.55.55 0 0 1 .55-.55H18.65a.55.55 0 0 1 .55.55V11.4a.55.55 0 0 1-.55.55H15.25M8 14.25H5.4a.55.55 0 0 0-.55.55V17.05a.55.55 0 0 0 .55.55H8M9.5 14.8A.55 .55 0 0 1 10.05 14.25L12.3 14.25A.55 .55 0 0 1 12.85 14.8L12.85 17.05A.55 .55 0 0 1 12.3 17.6L10.05 17.6A.55 .55 0 0 1 9.5 17.05zM14.85 18.2V14.25H18.7a.55.55 0 0 1 .55.55V18.2M17.05 14.25V18.2", "flat")), gC = /* @__PURE__ */ l("itch-io", m("M3.6 8H20.4C20.7 12.5 20.5 17.5 19.7 20.3 15 21.2 9 21.2 4.3 20.3 3.5 17.5 3.3 12.5 3.6 8z"), m("M12 11.35C12.63 11.35 13.27 11.38 13.9 11.45C14.37 10.9 15.08 10.61 15.8 10.7C16.39 10.77 16.87 11.18 17.3 11.6C17.98 12.27 18.07 13.3 18.4 14.2C18.79 15.26 19.47 16.28 19.35 17.4C19.29 17.94 19.33 18.57 18.9 18.9C18.48 19.22 17.91 19.11 17.4 19C16.82 18.87 16.31 18.54 15.9 18.1C15.49 17.67 15.22 17.13 15.1 16.55C14.07 16.68 13.04 16.75 12 16.75C10.96 16.75 9.93 16.68 8.9 16.55C8.78 17.13 8.51 17.67 8.1 18.1C7.69 18.54 7.18 18.87 6.6 19C6.09 19.11 5.52 19.22 5.1 18.9C4.67 18.57 4.71 17.94 4.65 17.4C4.53 16.28 5.21 15.26 5.6 14.2C5.93 13.3 6.02 12.27 6.7 11.6C7.13 11.18 7.61 10.77 8.2 10.7C8.92 10.61 9.63 10.9 10.1 11.45C10.73 11.38 11.37 11.35 12 11.35z") + h(1.6, "M22 7.05a2 2 0 0 1-4 0a2 2 0 0 1-4 0a2 2 0 0 1-4 0a2 2 0 0 1-4 0a2 2 0 0 1-4 0"), m("M4.7 3.1C9 2.95 15 2.95 19.3 3.1 20.3 3.7 22 5.6 22 6.2V7.05a2 2 0 0 1-4 0a2 2 0 0 1-4 0a2 2 0 0 1-4 0a2 2 0 0 1-4 0a2 2 0 0 1-4 0V6.2C2 5.6 3.7 3.7 4.7 3.1zM12 12.6L14.2 14.85L13.05 14.85L13.05 15.9L10.95 15.9L10.95 14.85L9.8 14.85z")), _C = /* @__PURE__ */ l("humble-bundle", m("M2 10L3.3 10C3.37 8.91 3.83 7.88 4.6 7.1C5.21 6.49 5.86 5.69 6.7 5.9C7.37 6.07 7.7 6.78 8 7.4C8.54 8.5 8.02 9.78 7.9 11C7.75 12.59 7.32 14.14 7 15.7C6.57 17.78 6.11 19.84 5.6 21.9L8.5 21.9C9.03 20.29 9.5 18.65 9.9 17C10.23 15.64 10.51 14.28 10.75 12.9L13.15 12.9C12.9 14.25 12.83 15.63 12.95 17C13.05 18.14 12.94 19.37 13.6 20.3C14.12 21.04 14.81 21.69 15.7 21.85C16.72 22.03 17.64 21.37 18.5 20.8C19.56 20.09 20.3 19.02 20.9 17.9C21.54 16.69 21.92 15.36 22 14L20.65 14C20.5 15.05 20.03 16.03 19.3 16.8C18.68 17.45 18.06 18.4 17.2 18.15C16.57 17.97 16.3 17.28 16 16.7C15.35 15.43 16.01 13.92 16.15 12.5C16.31 10.82 16.65 9.15 17 7.5C17.38 5.7 17.85 3.91 18.4 2.15L15.55 2.15C15.13 3.56 14.75 4.97 14.4 6.4C14.11 7.61 13.84 8.83 13.6 10.05L11.1 10.05C11.21 9.04 11.21 8.01 11.1 7C10.97 5.82 11.04 4.53 10.3 3.6C9.76 2.92 9.06 2.35 8.2 2.2C6.98 1.99 5.95 2.91 5 3.7C3.97 4.56 3.33 5.77 2.8 7C2.39 7.96 2.12 8.97 2 10z")), vC = /* @__PURE__ */ l("ea", m("M6.35 7.15L14.25 7.15L13 9.15L5.1 9.15zM3.9 11.05L11.45 11.05L10.2 13L6.75 13L5.5 14.95L10.95 14.95L15.9 7.15L22 16.85L19.75 16.85L18.5 14.95L14.85 14.95L16.1 13L17.35 13L15.95 10.8L12.05 16.85L2 16.85L4.5 13L2.65 13z")), yC = /* @__PURE__ */ l("ubisoft", m("M2.55 7.45C3.05 6.38 3.74 5.41 4.6 4.6C5.52 3.72 6.61 3.05 7.8 2.6C8.98 2.16 10.24 1.98 11.5 2C13.06 2.03 14.6 2.4 16 3.1C17.52 3.87 18.83 5 19.8 6.4C20.87 7.94 21.49 9.73 21.6 11.6C21.71 13.48 21.29 15.34 20.4 17C19.53 18.61 18.3 20.02 16.7 20.9C15.27 21.69 13.64 22.01 12 22C10.25 21.99 8.5 21.61 7 20.7C5.48 19.78 4.31 18.39 3.5 16.8C2.81 15.43 2.42 13.93 2.4 12.4C2.38 10.88 2.7 9.37 3.35 8L2.55 7.45z"), m("M4.9 7C5.54 5.96 6.43 5.1 7.5 4.5C8.71 3.82 10.11 3.58 11.5 3.6C13.09 3.62 14.64 4.08 16 4.9C17.4 5.75 18.59 6.93 19.3 8.4C19.96 9.76 20.16 11.29 20.05 12.8C19.92 14.46 19.43 16.09 18.4 17.4C17.56 18.47 16.46 19.3 15.2 19.8C14.06 20.26 12.82 20.47 11.6 20.3C10.3 20.12 9.06 19.6 8.1 18.7C7.21 17.87 6.56 16.8 6.35 15.6C6.18 14.66 6.22 13.68 6.6 12.8C6.95 11.98 7.55 11.28 8.3 10.8L8.6 11.15C8.11 11.67 7.77 12.31 7.6 13C7.39 13.86 7.47 14.77 7.8 15.6C8.12 16.41 8.68 17.11 9.4 17.6C10.14 18.1 11.01 18.36 11.9 18.35C12.87 18.34 13.79 17.93 14.6 17.4C15.51 16.81 16.24 15.98 16.7 15C17.13 14.07 17.28 13.03 17.2 12C17.11 10.85 16.63 9.77 16 8.8C15.33 7.78 14.48 6.88 13.4 6.3C12.36 5.74 11.18 5.51 10 5.5C9.04 5.49 8.09 5.65 7.2 6C6.44 6.3 5.73 6.72 5.1 7.25L4.9 7zM4.4 15.3C4.07 14.44 3.94 13.52 4 12.6C4.06 11.65 4.31 10.72 4.8 9.9C5.33 9.01 6.09 8.29 7 7.8C7.92 7.3 8.96 7.08 10 7.1C11.22 7.13 12.4 7.5 13.4 8.2C14.42 8.92 15.18 9.93 15.6 11.1L15.3 11.35C14.74 10.53 13.98 9.86 13.1 9.4C12.26 8.96 11.34 8.69 10.4 8.7C9.44 8.72 8.52 9 7.7 9.5C6.8 10.05 6.11 10.88 5.6 11.8C5.02 12.84 4.73 14.01 4.75 15.2L4.4 15.3zM13.25 14.95L13.9 15.4C13.49 16.08 12.79 16.52 12 16.6C11.22 16.68 10.46 16.36 9.9 15.8C9.4 15.29 9.1 14.61 9.1 13.9C9.1 13.18 9.39 12.5 9.9 12C10.41 11.5 11.09 11.19 11.8 11.25C12.48 11.3 13.13 11.63 13.5 12.2C13.79 12.64 13.87 13.18 13.8 13.7C13.74 14.16 13.55 14.6 13.25 14.95z")), bC = /* @__PURE__ */ l("battle-net", m("M14.4 7C13.97 5.65 13.13 4.46 12 3.6C11.12 2.93 10.19 2.1 9.1 2.3C8.08 2.49 7.45 3.43 6.9 4.3C6.04 5.67 6.22 7.38 6.3 9C6.38 10.73 6.84 12.41 7.5 14C8.22 15.73 9.17 17.38 10.5 18.7C11.8 19.99 13.37 20.98 15.1 21.6C13.8 20.66 12.66 19.53 11.7 18.25C10.68 16.87 9.97 15.3 9.35 13.7C8.78 12.24 8.17 10.77 8.1 9.2C8.06 8.32 7.96 7.41 8.3 6.6C8.55 6 8.79 5.31 9.4 5.1C9.93 4.91 10.49 5.16 11 5.4C11.59 5.68 12.08 6.13 12.4 6.7L14.4 7z") + m("M15.13 16.58C16.52 16.88 17.96 16.75 19.27 16.2C20.3 15.77 21.48 15.38 21.85 14.34C22.2 13.36 21.7 12.35 21.22 11.43C20.47 10 18.88 9.31 17.45 8.56C15.91 7.77 14.23 7.32 12.52 7.1C10.66 6.86 8.76 6.86 6.95 7.35C5.18 7.84 3.54 8.7 2.14 9.88C3.6 9.23 5.15 8.8 6.74 8.62C8.44 8.42 10.16 8.59 11.85 8.86C13.4 9.1 14.98 9.3 16.37 10.02C17.16 10.43 18 10.79 18.53 11.5C18.92 12.01 19.4 12.56 19.28 13.2C19.17 13.75 18.68 14.11 18.22 14.43C17.68 14.8 17.04 15 16.39 15L15.13 16.58z") + m("M6.47 12.42C5.52 13.47 4.91 14.79 4.73 16.2C4.58 17.3 4.33 18.52 5.05 19.36C5.72 20.15 6.85 20.22 7.88 20.27C9.5 20.33 10.89 19.31 12.25 18.44C13.71 17.5 14.93 16.27 15.98 14.9C17.12 13.41 18.08 11.76 18.55 9.95C19.02 8.17 19.09 6.32 18.76 4.52C18.6 6.11 18.2 7.67 17.56 9.13C16.88 10.71 15.87 12.11 14.8 13.44C13.81 14.67 12.84 15.93 11.53 16.78C10.78 17.25 10.05 17.8 9.17 17.9C8.53 17.98 7.81 18.13 7.32 17.7C6.9 17.33 6.83 16.73 6.78 16.17C6.73 15.52 6.88 14.87 7.21 14.3L6.47 12.42z")), xC = /* @__PURE__ */ l("riot-games", m("M2 7.95L13.25 2.75L22 4.9L22 16.4L18.45 16.85L17.1 8.65L16.2 9L16.95 17.05L13.35 17.5L12.05 9.9L11.15 10.25L11.85 17.65L8.35 18.1L7.2 11.3L6.3 11.65L6.9 18.3L4.75 18.55zM13.5 18.9L22 17.85L22 21.3L13.7 19.95z")), SC = /* @__PURE__ */ l("rockstar-games", m("M5.1 2.55L11.5 2.55C12.39 2.39 13.3 2.62 14 3.2C14.66 3.74 15.01 4.55 15.1 5.4C15.19 6.29 14.96 7.2 14.4 7.9C13.9 8.53 13.19 8.95 12.4 9.1C12.77 9.28 13.08 9.55 13.3 9.9C13.57 10.34 13.52 10.89 13.6 11.4C13.74 12.33 13.54 13.29 13.75 14.2C13.88 14.75 14.06 15.29 14.3 15.8L11.7 15.8C11.11 15.46 10.65 14.93 10.4 14.3C10.09 13.52 10.62 12.64 10.55 11.8C10.51 11.35 10.66 10.83 10.35 10.5C10.13 10.27 9.82 10.14 9.5 10.15L6.8 10.15L5.8 14.6L2.5 14.6L5.1 2.55zM7.9 5.1L10.8 5.1C11.33 5.1 11.8 5.41 12 5.9C12.21 6.42 11.97 6.98 11.6 7.4C11.29 7.75 10.86 7.97 10.4 8L7.25 8L7.9 5.1z") + h(1.5, "M16.34 12.89L16.86 15.5L19.32 15.5L17.27 17.13L17.74 19.78L15.37 18.2L12.62 19.78L13.65 17.08L12.25 15.5L14.72 15.5z", "flat"), m("M16.34 12.89L16.86 15.5L19.32 15.5L17.27 17.13L17.74 19.78L15.37 18.2L12.62 19.78L13.65 17.08L12.25 15.5L14.72 15.5z")), CC = /* @__PURE__ */ l("square-enix", m("M3.45 2L20.5 2L20.5 5.4L7.9 5.4L7.9 18.25L20.55 18.25L20.55 22L3.45 22zM11.6 9.9L18.75 9.9L18.75 13.65L11.6 13.65z")), wC = /* @__PURE__ */ l("playstation", m("M9.5 4.15C10.79 4.34 12.07 4.66 13.3 5.1C14.31 5.46 15.41 5.68 16.2 6.4C16.85 7 17.35 7.75 17.6 8.6C17.87 9.52 17.91 10.51 17.55 11.4C17.27 12.1 16.89 12.8 16.2 13.1C15.48 13.41 14.65 13.34 14 12.9L14 7.5C14.13 7.09 13.83 6.67 13.4 6.65C12.95 6.63 12.61 7.07 12.75 7.5L12.75 19.85L9.5 18.8L9.5 4.15zM8.75 13.05C7.93 13.3 7.11 13.57 6.3 13.85C5.43 14.15 4.51 14.35 3.7 14.8C3.06 15.16 2.03 15.27 2.05 16C2.06 16.56 2.65 16.87 3.1 17.2C3.86 17.76 4.86 17.77 5.8 17.9C6.78 18.04 7.77 18.05 8.75 17.95L8.75 16.25C8.08 16.76 7.24 17.01 6.4 16.95C5.88 16.91 5.08 17.12 5.1 16.6C5.12 16.24 5.6 16.15 5.9 15.95C6.75 15.38 7.73 15.03 8.75 14.95L8.75 13.05zM13.5 14.2C14.45 13.97 15.42 13.86 16.4 13.85C17.52 13.84 18.64 13.89 19.7 14.25C20.57 14.55 21.85 14.53 21.95 15.45C22.03 16.21 21.19 16.65 20.6 17.15C19.62 17.98 18.21 18.02 17 18.45C15.84 18.86 14.67 19.26 13.5 19.65L13.5 17.75C15.33 17.83 17.12 17.2 18.5 16C18.76 15.78 19.17 15.64 19.2 15.3C19.25 14.69 18.31 15.04 17.7 15.05C16.96 15.07 16.3 15.47 15.6 15.7C14.89 15.93 14.19 16.18 13.5 16.45L13.5 14.2z")), TC = /* @__PURE__ */ l("xbox", m("M6.65 3.55A10 10 0 0 1 17.35 3.55C16.55 3.34 15.71 3.3 14.9 3.45C13.81 3.65 12.8 4.17 12 4.95C11.2 4.17 10.19 3.65 9.1 3.45C8.29 3.3 7.45 3.34 6.65 3.55zM4.1 18.15A10 10 0 0 1 4.93 4.93C5.39 4.9 5.85 4.94 6.3 5.05C7.64 5.38 8.75 6.33 9.3 7.6C8.41 8.49 7.61 9.46 6.9 10.5C6.15 11.6 5.47 12.75 5 14C4.5 15.33 4.2 16.73 4.1 18.15zM19.9 18.15A10 10 0 0 0 19.07 4.93C18.61 4.9 18.15 4.94 17.7 5.05C16.36 5.38 15.25 6.33 14.7 7.6C15.59 8.49 16.39 9.46 17.1 10.5C17.85 11.6 18.53 12.75 19 14C19.5 15.33 19.8 16.73 19.9 18.15zM18.5 19.6A10 10 0 0 1 5.5 19.6C5.26 19.07 5.16 18.48 5.2 17.9C5.27 16.99 5.91 16.27 6.4 15.5C7.11 14.38 8.04 13.42 9 12.5C9.93 11.61 10.93 10.81 12 10.1C13.07 10.81 14.07 11.61 15 12.5C15.96 13.42 16.89 14.38 17.6 15.5C18.09 16.27 18.73 16.99 18.8 17.9C18.84 18.48 18.74 19.07 18.5 19.6z")), EC = /* @__PURE__ */ l("nintendo-switch", m("M7 2H11.6V22H7A5 5 0 0 1 2 17V7A5 5 0 0 1 7 2zM7.15 3.6A3.55 3.55 0 0 0 3.6 7.15V16.85A3.55 3.55 0 0 0 7.15 20.4H10V3.6zM7 6.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8zM13.65 2H17A5 5 0 0 1 22 7V17A5 5 0 0 1 17 22H13.65zM17.65 11a2 2 0 1 0 0 4 2 2 0 1 0 0-4z")), ew = /* @__PURE__ */ l("roblox", m("M6.5 2.55L21.45 6.5L17.5 21.45L2.55 17.5zM10.45 9.35L14.65 10.45L13.55 14.65L9.35 13.55z")), tw = /* @__PURE__ */ l("roblox-studio", m("M6.5 2.55L21.45 6.55L20.05 11.85L10.4 9.3L9.7 11.85L4.4 10.4zM17.5 21.45L2.55 17.45L3.95 12.15L13.6 14.7L14.3 12.15L19.6 13.6z")), nw = /* @__PURE__ */ l("unity", m("M12.75 2L20.85 6.65L20.85 16L17.75 14.2L17.75 10.3L13.55 12.75L13.55 17.45L17 15.5L20.1 17.3L12 22L3.9 17.3L7 15.5L10.45 17.45L10.45 12.75L6.25 10.3L6.25 14.2L3.15 16L3.15 6.65L11.25 2L11.25 5.5L7.95 7.5L12 9.85L16.05 7.5L12.75 5.5z")), rw = /* @__PURE__ */ l("unreal-engine", h(.95, "M12 2.48a9.52 9.52 0 1 0 0 19.04 9.52 9.52 0 1 0 0-19.04z") + m("M11.04 5.93C10.51 6.16 10.11 6.6 9.93 7.14C9.79 7.56 9.64 8.04 9.93 8.36C10.09 8.54 10.33 8.64 10.57 8.64L10.57 14.43C10.74 14.85 11.12 15.15 11.57 15.21C12.12 15.29 12.66 15 12.89 14.5C13.58 12.93 13.58 11.14 12.89 9.57C12.71 9.16 12.49 8.76 12.21 8.39L13.43 8.57C13.84 7.99 14.38 7.5 15 7.14C15.66 6.76 16.39 6.55 17.14 6.5C16.57 6.84 16.1 7.34 15.79 7.93C15.5 8.47 15.46 9.11 15.36 9.71C15.09 11.27 15.09 12.87 15.36 14.43C15.69 14.66 16.1 14.76 16.5 14.71C17.18 14.64 17.74 14.16 17.93 13.5C17.8 14.45 17.41 15.34 16.79 16.07C16.2 16.76 15.44 17.29 14.57 17.57L13.57 16.43L11.93 18.07C11.01 18.09 10.11 17.89 9.29 17.5C8.4 17.08 7.64 16.44 7.07 15.64C7.29 15.84 7.61 15.86 7.86 15.71C8.09 15.58 8.09 15.25 8.18 15C8.71 13.59 8.95 12.01 8.18 10.71C7.98 10.39 7.88 9.9 7.5 9.86C7.11 9.81 6.9 10.27 6.64 10.57C6.29 10.99 6.05 11.47 5.93 12C5.89 10.99 6.11 9.98 6.57 9.07C7.01 8.21 7.64 7.48 8.43 6.93C9.2 6.39 10.1 6.04 11.04 5.93z")), iw = /* @__PURE__ */ l("godot", m("M12 4.45C12.4 4.45 12.7 4.47 13.05 4.5L14.05 2.65C15 2.8 15.9 3.1 16.75 3.5L16.6 5.7C17.2 6.05 17.8 6.45 18.35 6.95L20.25 6.05C20.95 6.75 21.5 7.5 22 8.35L20.85 10.15V18.5C20 20.5 16.5 21.45 12 21.45zM12 4.45C11.6 4.45 11.3 4.47 10.95 4.5L9.95 2.65C9 2.8 8.1 3.1 7.25 3.5L7.4 5.7C6.8 6.05 6.2 6.45 5.65 6.95L3.75 6.05C3.05 6.75 2.5 7.5 2 8.35L3.15 10.15L3.15 18.5C4 20.5 7.5 21.45 12 21.45z"), m("M7.4 10.15a2.05 2.05 0 1 0 0 4.1 2.05 2.05 0 1 0 0-4.1zM16.6 10.15a2.05 2.05 0 1 0 0 4.1 2.05 2.05 0 1 0 0-4.1z") + h(1.3, "M12 12.1V13.8") + h(.95, "M2 15.65 6.45 16.05 6.75 17.9 10 18.1 10.3 16.45H13.7L14 18.1 17.25 17.9 17.55 16.05 22 15.65", "flat"), m("M7.55 11.15a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 1 0 0-2.5zM16.45 11.15a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 1 0 0-2.5z")), aw = /* @__PURE__ */ l("game-maker", m("M12 2L22 12L16.3 12L12 7.7L7.7 12L12 16.3L12 12L16.3 12L16.3 17.7L12 22L2 12z")), ow = /* @__PURE__ */ l("construct", m("M3.69 7A10 10 0 0 1 21.01 7L18.33 8.55A6.9 6.9 0 0 0 6.37 8.55zM18.15 15.35A6.7 6.7 0 0 1 6.55 15.35L9.15 13.85A3.7 3.7 0 0 0 15.55 13.85z") + h(1, "M20.5 7.3A9.5 9.5 0 1 0 20.5 16.7L16 14.1A4.2 4.2 0 1 1 16 9.9z") + h(1.1, "M17.95 12 21.15 10.1V13.9z") + m("M17.95 12L21.15 10.1L21.15 13.9z")), sw = /* @__PURE__ */ l("blender", m("M16 7C16.96 7.25 17.87 7.66 18.7 8.2C19.68 8.84 20.62 9.58 21.2 10.6C21.69 11.46 21.98 12.41 22 13.4C22.03 14.65 21.58 15.85 20.9 16.9C20.19 17.99 19.17 18.83 18 19.4C17.06 19.86 16.04 20.14 15 20.15C13.77 20.16 12.57 19.81 11.5 19.2C10.43 18.59 9.48 17.78 8.9 16.7C8.35 15.69 8.1 14.54 8.2 13.4C8.27 12.52 8.55 11.66 9 10.9C9.45 10.14 10.07 9.49 10.8 9L16 7z") + h(2.05, "M12.6 4.95 19.5 10.2M5.95 8.45H15M3.1 16.25 10.9 10.2") + m("M10.5 9.4L14.4 7.45L16 7L19.8 9.2L15 13z"), m("M15.1 9.35a4.25 3.9 0 1 0 0 7.8 4.25 3.9 0 1 0 0-7.8z"), m("M15.1 10.7a2.7 2.45 0 1 0 0 4.9 2.7 2.45 0 1 0 0-4.9z")), cw = /* @__PURE__ */ l("counter-strike", m("M11.18 3.09C11.26 2.79 11.48 2.55 11.73 2.36C11.99 2.15 12.3 2.03 12.64 2C13.06 1.96 13.47 2.12 13.82 2.36C14.14 2.59 14.37 2.91 14.5 3.27L14.77 3.45L14.55 4.36L14.18 4.36L14.23 4.5L19.73 4.5L20.05 4.14L20.09 4.55L21.36 4.55L21.36 5.18L20.09 5.18L20.09 5.64L16.86 5.64L16.64 6.55L16.82 7.73L15.64 8L15.55 7.36C15.56 7.8 15.35 8.21 15 8.45C14.76 8.62 14.47 8.7 14.18 8.68C13.83 8.66 13.5 8.5 13.27 8.23L12.95 8.55L13.14 8.86L12.18 10.77L11.82 10.82L11.91 11.91L13.55 14.64C13.74 14.91 13.85 15.22 13.86 15.55C13.89 15.89 13.81 16.25 13.64 16.55L12.27 19.73L11.68 20.36L12 20.86C12.35 20.43 13.17 20.72 13.18 21.27C13.18 21.48 13.06 21.67 12.91 21.82C12.66 22.05 12.3 22.09 12 21.95L9.73 21.95L9.91 20.64L10.73 17.36L11.64 15.82L11.18 15.55L9.64 13.36L9.36 13.41L7.82 16.55L4.64 20.55L4.55 22L2.73 22L3.23 20.82L3.18 20.09L4.91 16.55L5.91 15.45L6.05 14.55L6.27 12.55L6.64 12.5L7.18 11.18L7.64 10.82L7.86 9.95L7.32 9.55L8.09 7.36L8.64 7.32C8.8 6.71 9.07 6.14 9.45 5.64C9.76 5.23 10.06 4.78 10.55 4.59C10.81 4.49 11.08 4.45 11.36 4.45L11.59 4.18L11.27 4C11.13 3.72 11.1 3.39 11.18 3.09z")), lw = /* @__PURE__ */ l("dota-two", m("M2.6 3L5.8 3.1L8 2.9L10.9 2.55L13 3L15.3 2.7L17 2.85L19.5 2.6L21.35 3.2L21.2 7L21.4 9.5L21.05 12.5L21.45 16L21.35 21L18.5 20.9L16 21.3L13 21L10.5 21.4L7.5 20.9L5 21.2L2.7 20.9L2.9 17L2.6 13.5L2.9 10L2.55 6.5z"), m("M6.1 5.6L19.7 14.7L18.2 18.4L16.3 18.4L4.6 6.3zM13.9 6.6L17 5.7L18.1 6.5L17.6 9.4zM6 14.1L9.7 17.75L6.8 18.85L4.8 17.2z")), uw = /* @__PURE__ */ l("league-of-legends", m("M3.6 2L8.95 2L8.95 18.1L17 18.1L15.9 22L3.6 22L4.7 19.9L4.7 4.1zM9.9 5.7A7.1 7.1 0 0 1 17.25 17.25H9.9zM9.9 3.38A9.35 9.35 0 0 1 17.4 20.15L18.1 17.75A8.05 8.05 0 0 0 9.9 4.73zM3.75 8.1A9.35 9.35 0 0 0 3.75 16.9z")), dw = /* @__PURE__ */ l("valorant", m("M2 4.07A.25 .25 0 0 1 2.45 3.91L15.19 19.93A.2 .2 0 0 1 15.04 20.25L8.89 20.25A.8 .8 0 0 1 8.26 19.95L2.17 12.32A.8 .8 0 0 1 2 11.82zM21.55 3.91A.25 .25 0 0 1 22 4.07L22 11.82A.8 .8 0 0 1 21.83 12.32L20.19 14.4A.8 .8 0 0 1 19.56 14.7L13.41 14.7A.2 .2 0 0 1 13.26 14.38z")), fw = /* @__PURE__ */ l("fortnite", m("M7.95 2L16.05 2L15.65 6.3L12.3 6.3L12.3 9.65L15.2 9.65L15.1 13.8L12.3 13.8L12.3 21.2L7.95 22z")), pw = /* @__PURE__ */ l("pubg", m("M6.52 7.83C7.13 6.99 7.9 6.28 8.78 5.74C9.51 5.3 10.3 4.96 11.13 4.78C12.08 4.58 13.05 4.62 14 4.78C14.98 4.96 15.93 5.3 16.78 5.83C17.71 6.4 18.46 7.22 19.13 8.09C20.07 9.3 20.75 10.69 21.13 12.17L21.52 12.52L22 14.09L21.61 14.52C21.73 14.9 21.71 15.3 21.57 15.65C21.23 16.45 20.17 16.41 19.3 16.52C18.57 16.62 17.83 16.57 17.13 16.35C16.37 16.1 15.67 15.64 15.13 15.04C14.94 15.57 14.68 16.07 14.35 16.52C13.98 17.03 13.63 17.59 13.04 17.83C12.71 17.96 12.36 17.97 12 18C10.83 18.11 9.7 17.57 8.52 17.48C7.26 17.38 5.96 17 4.78 17.48C4.3 17.68 3.76 17.83 3.48 18.26C3.28 18.57 3.19 18.94 3.22 19.3C3.08 18.85 3.02 18.38 3.04 17.91C3.08 17.37 3.23 16.83 3.48 16.35C2.95 16.09 2.52 15.66 2.26 15.13C2.09 14.77 1.93 14.39 2 14C2.06 13.67 2.41 13.45 2.52 13.13C2.73 12.56 2.35 11.89 2.52 11.3C2.7 10.73 3.02 10.21 3.48 9.83C3.99 9.4 4.63 9.15 5.3 9.13L5.13 8.78L7.65 7.83L6.52 7.83z"), m("M3.04 12.96C2.88 12.37 2.95 11.76 3.22 11.22C3.48 10.71 3.94 10.36 4.43 10.09C5.09 9.73 5.87 9.78 6.61 9.74C7.37 9.7 8.12 9.72 8.87 9.83L9.26 10.26L8.87 12.26C8.17 12.23 7.48 12.23 6.78 12.26C5.99 12.3 5.2 12.3 4.43 12.48C3.96 12.59 3.5 12.76 3.04 12.96zM4.43 9.3C5.43 8.76 6.52 8.46 7.65 8.43C8.54 8.42 9.41 8.62 10.26 8.87C11.35 9.19 12.37 9.7 13.3 10.35C12.3 10 11.3 9.7 10.26 9.48C9.4 9.29 8.53 9.1 7.65 9.04C6.57 8.98 5.49 9.07 4.43 9.3zM2.35 14.78C2.74 14.24 3.24 13.8 3.83 13.48C4.71 12.98 5.77 12.98 6.78 12.96C7.66 12.93 8.53 13.03 9.39 13.22C10.49 13.45 11.54 13.85 12.52 14.39C11.5 14.14 10.44 13.97 9.39 13.91C8.37 13.85 7.35 13.79 6.35 14C5.57 14.17 4.71 14.21 4.17 14.78C3.77 15.21 3.52 15.77 3.48 16.35L2.35 14.78z") + h(.8, "M15.65 9.7L16.61 9.57C17.57 9.83 17.83 10.52 17.74 11.39L17.48 12.96C17.22 13.65 16.61 13.57 15.91 13.04L15.7 12L14.87 15.91M19.65 13.22L19.91 14L22.26 14.61") + m("M16.43 10.43A.43 .43 0 0 0 16 10.87A.43 .43 0 0 0 16.43 11.3A.43 .43 0 0 0 16.87 10.87A.43 .43 0 0 0 16.43 10.43z")), mw = /* @__PURE__ */ l("osu", h(1, "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 1 0 0-19z") + h(1.15, "M7 10.55a1.35 1.5 0 1 0 0 3 1.35 1.5 0 1 0 0-3zM11.95 10.85C11.3 10.55 10 10.45 10 11.25 10 12.15 11.9 11.85 11.9 12.9 11.9 13.75 10.5 13.75 9.5 13.25M13.65 10.05V12.5C13.65 13.3 14 13.55 14.6 13.55 15.3 13.55 15.9 13.25 15.9 12.7V10.05M15.9 12V14.05", "flat") + m("M17.4 8.6L18.7 8.6L18.5 12.2L17.6 12.2zM18.05 12.8a.65 .65 0 1 0 0 1.3 .65 .65 0 1 0 0-1.3z")), hw = /* @__PURE__ */ l("lichess", h(1.2, "M18.2 18.9C17.41 19.72 16.46 20.37 15.4 20.8C14.32 21.24 13.16 21.41 12 21.4C10.3 21.38 8.65 20.87 7.2 20C5.74 19.12 4.51 17.9 3.7 16.4C2.97 15.05 2.59 13.54 2.6 12C2.61 10.57 2.91 9.15 3.6 7.9C4.25 6.72 5.17 5.72 6.3 5C7.41 4.3 8.7 3.98 10 3.8C11.27 3.63 12.55 3.68 13.8 3.95C14.21 3.55 14.68 3.23 15.2 3C15.8 2.74 16.45 2.6 17.1 2.6L16.5 5L21.3 13.9C21.37 14.56 21.15 15.22 20.7 15.7C20.18 16.26 19.41 16.53 18.65 16.4C18.19 15.6 17.63 14.87 17 14.2C16.26 13.43 15.33 12.87 14.5 12.2C13.63 11.5 12.62 10.96 11.9 10.1C11.41 9.52 10.89 8.93 10.7 8.2C10.6 7.81 10.57 7.4 10.6 7")), gw = /* @__PURE__ */ l("chess-com", m("M12 2C12.87 2 13.69 2.38 14.3 3C14.88 3.59 15.23 4.37 15.25 5.2C15.27 6.22 14.81 7.18 14 7.8L16.25 9.3L16.15 10.7L13.9 10.7C13.83 11.44 13.9 12.19 14.1 12.9C14.3 13.62 14.66 14.29 15.1 14.9C15.61 15.61 16.45 16.02 17 16.7C17.47 17.29 17.91 17.9 18.2 18.6C18.49 19.3 18.66 20.04 18.7 20.8C18.09 21.13 17.46 21.39 16.8 21.6C15.26 22.08 13.61 22 12 22C10.39 22 8.74 22.08 7.2 21.6C6.54 21.39 5.91 21.13 5.3 20.8C5.34 20.04 5.51 19.3 5.8 18.6C6.09 17.9 6.53 17.29 7 16.7C7.55 16.02 8.39 15.61 8.9 14.9C9.34 14.29 9.7 13.62 9.9 12.9C10.1 12.19 10.17 11.44 10.1 10.7L7.85 10.7L7.75 9.3L10 7.8C9.19 7.18 8.73 6.22 8.75 5.2C8.77 4.37 9.12 3.59 9.7 3C10.31 2.38 11.13 2 12 2z")), _w = /* @__PURE__ */ l("curseforge", m("M2 5.7L15.75 5.7L15.75 7.15L22 7.15C21.69 7.73 21.24 8.23 20.7 8.6C20.17 8.97 19.52 9.11 18.9 9.3C18.28 9.49 17.64 9.64 17 9.75C16.29 9.79 15.63 10.14 15.2 10.7C14.91 11.08 14.7 11.52 14.7 12C14.7 12.52 15.03 12.96 15.3 13.4C15.92 14.41 16.85 15.18 17.95 15.6L18.8 18.3L9.7 18.3C10.31 17.73 10.98 17.23 11.7 16.8C12.58 16.28 13.52 15.88 14.5 15.6C12.91 15.46 11.31 15.67 9.8 16.2C8.48 16.67 7.26 17.38 6.2 18.3L7.1 15.65C8.08 15.25 8.91 14.57 9.5 13.7C9.85 13.17 10.28 12.63 10.25 12C10.22 11.42 9.9 10.91 9.5 10.5C8.85 9.84 7.81 9.9 6.9 9.75C5.83 9.57 4.73 9.54 3.65 9.65L3.65 7.65L2 5.7z")), vw = /* @__PURE__ */ l("modrinth", m("M13.05 21.95A10 10 0 1 1 12.26 2L12.19 4.6A7.4 7.4 0 1 0 12.77 19.36zM15.26 2.54A10 10 0 0 1 16.07 21.14L15.01 18.76A7.4 7.4 0 0 0 14.41 5z") + m("M13.25 6.9L14.4 8L12.5 9.8L11.6 10.1L10.4 11.3L10.7 12.4L11.7 13.65L13.4 13.6L14.2 12.75L16.65 12.05L17.05 13.45L14.5 16L11.15 16.7L9.6 15.05L6 17.1L4.7 14.75L8 12.9L7.6 10.5L10.1 7.85z")), yw = /* @__PURE__ */ l("nexus-mods", m("M2.96 10.09C2.32 9.43 1.97 8.56 2 7.65C2.03 6.74 2.6 5.96 3.13 5.22C3.65 4.49 4.22 3.75 5.04 3.39C5.49 3.2 5.96 3.11 6.43 3.09C7.12 3.05 7.81 3.19 8.43 3.48C9.02 3.2 9.63 2.99 10.26 2.87C10.83 2.76 11.42 2.73 12 2.74C12.64 2.75 13.29 2.82 13.91 2.96C14.57 2.32 15.44 1.97 16.35 2C17.26 2.03 18.04 2.6 18.78 3.13C19.51 3.65 20.25 4.22 20.61 5.04C20.8 5.49 20.89 5.96 20.91 6.43C20.95 7.12 20.81 7.81 20.52 8.43C20.8 9.02 21.01 9.63 21.13 10.26C21.24 10.83 21.27 11.42 21.26 12C21.25 12.64 21.18 13.29 21.04 13.91C21.68 14.57 22.03 15.44 22 16.35C21.97 17.26 21.4 18.04 20.87 18.78C20.35 19.51 19.78 20.25 18.96 20.61C18.51 20.8 18.04 20.89 17.57 20.91C16.88 20.95 16.19 20.81 15.57 20.52C14.98 20.8 14.37 21.01 13.74 21.13C13.17 21.24 12.58 21.27 12 21.26C11.36 21.25 10.71 21.18 10.09 21.04C9.43 21.68 8.56 22.03 7.65 22C6.74 21.97 5.96 21.4 5.22 20.87C4.49 20.35 3.75 19.78 3.39 18.96C3.2 18.51 3.11 18.04 3.09 17.57C3.05 16.88 3.19 16.19 3.48 15.57C3.2 14.98 2.99 14.37 2.87 13.74C2.76 13.17 2.73 12.58 2.74 12C2.75 11.36 2.82 10.71 2.96 10.09z"), m("M5.65 4.96C5.05 5.43 4.55 6.03 4.17 6.7C4 7 3.78 7.3 3.74 7.65C3.66 8.32 4.2 8.86 4.61 9.39C5.01 9.91 5.54 10.32 6.09 10.7C6.68 11.1 7.32 11.42 8 11.65L7.57 12.52L11.04 11.57L9.83 8.35L9.3 9.35C8.64 9.01 8.03 8.58 7.48 8.09C6.98 7.64 6.5 7.19 6.17 6.61C5.9 6.1 5.71 5.54 5.65 4.96zM19.04 5.65C18.57 5.05 17.97 4.55 17.3 4.17C17 4 16.7 3.78 16.35 3.74C15.68 3.66 15.14 4.2 14.61 4.61C14.09 5.01 13.68 5.54 13.3 6.09C12.9 6.68 12.58 7.32 12.35 8L11.48 7.57L12.43 11.04L15.65 9.83L14.65 9.3C14.99 8.64 15.42 8.03 15.91 7.48C16.36 6.98 16.81 6.5 17.39 6.17C17.9 5.9 18.46 5.71 19.04 5.65zM18.35 19.04C18.95 18.57 19.45 17.97 19.83 17.3C20 17 20.22 16.7 20.26 16.35C20.34 15.68 19.8 15.14 19.39 14.61C18.99 14.09 18.46 13.68 17.91 13.3C17.32 12.9 16.68 12.58 16 12.35L16.43 11.48L12.96 12.43L14.17 15.65L14.7 14.65C15.36 14.99 15.97 15.42 16.52 15.91C17.02 16.36 17.5 16.81 17.83 17.39C18.1 17.9 18.29 18.46 18.35 19.04zM4.96 18.35C5.43 18.95 6.03 19.45 6.7 19.83C7 20 7.3 20.22 7.65 20.26C8.32 20.34 8.86 19.8 9.39 19.39C9.91 18.99 10.32 18.46 10.7 17.91C11.1 17.32 11.42 16.68 11.65 16L12.52 16.43L11.57 12.96L8.35 14.17L9.35 14.7C9.01 15.36 8.58 15.97 8.09 16.52C7.64 17.02 7.19 17.5 6.61 17.83C6.1 18.1 5.54 18.29 4.96 18.35z") + h(.65, "M6.96 6.87C8.7 5.22 11.13 4.61 13.74 4.96M17.13 6.96C18.78 8.7 19.39 11.13 19.04 13.74M17.04 17.13C15.3 18.78 12.87 19.39 10.26 19.04M6.87 17.04C5.22 15.3 4.61 12.87 4.96 10.26", "flat")), bw = /* @__PURE__ */ t({
	AdidasIcon: () => eE,
	AmazonIcon: () => gT,
	AmericanExpressIcon: () => Tw,
	ApplePayIcon: () => Ew,
	BinanceIcon: () => mT,
	BitcoinIcon: () => sT,
	BurgerKingIcon: () => aE,
	CardanoIcon: () => fT,
	CashAppIcon: () => aT,
	CoinbaseIcon: () => hT,
	DogecoinIcon: () => uT,
	EbayIcon: () => _T,
	EthereumIcon: () => cT,
	EtsyIcon: () => vT,
	GooglePayIcon: () => eT,
	GumroadIcon: () => wT,
	IkeaIcon: () => CT,
	KfcIcon: () => oE,
	KlarnaIcon: () => tT,
	LegoIcon: () => nE,
	LemonSqueezyIcon: () => TT,
	LitecoinIcon: () => dT,
	MastercardIcon: () => ww,
	McdonaldsIcon: () => iE,
	NikeIcon: () => ET,
	PaypalIcon: () => Sw,
	PumaIcon: () => tE,
	RevolutIcon: () => iT,
	ShopifyIcon: () => yT,
	SolanaIcon: () => lT,
	SquareLogoIcon: () => nT,
	StarbucksIcon: () => rE,
	StripeIcon: () => xw,
	TargetLogoIcon: () => ST,
	TetherIcon: () => pT,
	VenmoIcon: () => oT,
	VisaIcon: () => Cw,
	WalmartIcon: () => xT,
	WiseIcon: () => rT,
	WoocommerceIcon: () => bT
}), xw = /* @__PURE__ */ l("stripe", m("M12.88 6.58c1.62 0 3.37 .5 4.66 1.3l.71-4.59C16.42 2.42 14.5 2 12.5 2C8.08 2 5.17 4.42 5.17 8.08c0 2.75 2.08 4.59 5.58 5.92c2 .75 2.63 1.33 2.63 2.17s-.63 1.29-1.88 1.29c-2 0-4.08-.71-5.87-1.75L4.88 20.33c1.79 1.09 4.29 1.67 6.79 1.67c4.66 0 7.46-2.17 7.46-6.25c0-2.92-1.71-4.58-5.46-6c-2.09-.79-2.84-1.33-2.84-2.08c0-.75 .75-1.09 2.05-1.09z")), Sw = /* @__PURE__ */ l("paypal", m("M6.04 2H12.83c3.34 0 5.25 1.67 5.21 4.33c-.83-.37-1.54-.5-2.71-.5H9.46L7.5 18H3.54zM10.33 6.83h4.92c.75 0 1.42 .09 2.08 .38c-.5 2.46-2.41 4.29-4.91 4.29H9.58zM18.25 6.83c1.58 .84 2.42 2.25 2.17 4.17c-.34 2.92-2.75 5.17-5.75 5.17h-2.04L11.67 22H7.67l1.5-9.5h3.5c2.91 0 5.08-2.42 5.58-5.67z")), Cw = /* @__PURE__ */ l("visa", m("M2 8.88h2.75c.42-.01 .75 .24 .83 .66L6.33 13.08L7.92 8.88h1.66L7 15.13H5.29L4 10.17c-.08-.34-.17-.46-.42-.59C3.17 9.33 2.67 9.21 2 9.04zM10.46 8.88h1.46l-1.38 6.24H9zM16.58 9L16.29 10.33c-.54-.25-1.04-.29-1.46-.29c-.66 0-.91 .25-.91 .46c0 .54 2.33 .71 2.33 2.5c0 1.5-1.33 2.25-2.92 2.25c-.75 0-1.33-.12-1.66-.29L12 13.54c.58 .25 1 .38 1.58 .38s1-.25 1-.59c0-.66-2.25-.83-2.25-2.37c0-1.29 1.09-2.21 2.67-2.21c.67 0 1.17 .08 1.58 .25zM16.25 15.13L18.79 9.5c.17-.42 .5-.62 .92-.62h.96L22 15.13h-1.5l-.21-.96h-2l-.37 .96zM18.75 12.96h1.38L19.67 10.67z")), ww = /* @__PURE__ */ l("mastercard", m("M8.21 5.79a6.19 6.19 0 1 0 0 12.42a6.19 6.19 0 1 0 0-12.42z") + m("M15.79 5.79a6.19 6.19 0 1 0 0 12.42a6.19 6.19 0 1 0 0-12.42z"), h(2.08, "M12 7.13a6.21 6.21 0 0 1 0 9.75a6.21 6.21 0 0 1 0-9.75z", "flat"), m("M12 7.13a6.21 6.21 0 0 1 0 9.75a6.21 6.21 0 0 1 0-9.75z")), Tw = /* @__PURE__ */ l("american-express", m("M3.29 2.5h17.42a.79 .79 0 0 1 .79 .79v17.42a.79 .79 0 0 1-.79 .79h-17.42a.79 .79 0 0 1-.79-.79v-17.42a.79 .79 0 0 1 .79-.79z"), m("M4 11.21L6.62 5.27h2.37L11.6 11.21H9.39l-.4-.99h-2.37L6.22 11.21zM7.21 8.75h1.19L7.8 7.25zM12.4 11.21V5.27h2.49l1.35 2.93l1.34-2.93h2.5V11.21h-1.87V7.8l-1.34 2.85h-1.27l-1.34-2.85V11.21zM4.4 12.79H11.21v1.47H6.3v.79h4.67v1.42H6.3v.79H11.21v1.47H4.4zM12 12.79h2.53l1.67 1.82l1.66-1.82h2.37l-2.77 2.97l2.77 2.97h-2.53l-1.58-1.82l-1.67 1.82H12l2.77-2.97z")), Ew = /* @__PURE__ */ l("apple-pay", m("M7.41 10.23c-.9 .56-1.02 2.19 .17 2.76c-.4 1.01-.96 1.52-1.52 1.46c-.45-.06-.68-.34-1.24-.34s-.79 .28-1.24 .34c-.79 .06-1.58-1.69-1.58-3.04s.79-2.09 1.69-2.09c.56 0 .79 .4 1.18 .4s.74-.4 1.41-.4c.45 .06 .9 .4 1.13 .91zM4.65 9.04c-.06-.9 .62-1.52 1.52-1.63c.06 .84-.56 1.58-1.52 1.63z") + h(1.13, "M9.32 14.45V8.59h1.69a1.79 1.79 0 0 1 0 3.61H9.32M13.72 11.01c.22-.5 .67-.73 1.24-.73c.9 0 1.35 .51 1.35 1.3v2.87M16.31 12.03h-1.35c-1.02 0-1.47 .39-1.47 1.01s.45 .96 1.13 .96c1.01 0 1.69-.62 1.69-1.41M17.61 10.06l1.91 4.28M21.49 10.06l-2.19 5.01c-.34 .79-.74 1.07-1.58 1.01", "flat")), eT = /* @__PURE__ */ l("google-pay", h(1.29, "M7.08 9.46A2.65 2.65 0 1 0 7.96 11.42H5.33", "flat") + h(1, "M11.17 14.25V9h1.66a1.36 1.36 0 0 1 0 2.75H11.17M15.08 11.5c.25-.54 .67-.79 1.17-.79c.83 0 1.25 .46 1.25 1.21v2.37M17.5 12.29h-1.25c-.83 0-1.25 .38-1.25 .88s.42 .83 1 .83c.92 0 1.5-.58 1.5-1.29M18.54 10.5l1.59 3.58M21.54 10.5l-2.33 5.33", "flat")), tT = /* @__PURE__ */ l("klarna", m("M2 3.67h3.83v16.66h-3.83zM19.92 16.17a2.07 2.07 0 1 0 0 4.16a2.07 2.07 0 1 0 0-4.16zM11.67 3.67h3.75c0 3.5-1.5 7.08-3.92 9.41l5.25 7.25H12L6.29 12.46L7.83 11.33C10.25 9.5 11.67 6.83 11.67 3.67z")), nT = /* @__PURE__ */ l("square-logo", m("M5.67 2.5h12.66a3.17 3.17 0 0 1 3.17 3.17v12.66a3.17 3.17 0 0 1-3.17 3.17h-12.66a3.17 3.17 0 0 1-3.17-3.17v-12.66a3.17 3.17 0 0 1 3.17-3.17zM6.97 5.94h10.06a1.03 1.03 0 0 1 1.03 1.03v10.06a1.03 1.03 0 0 1-1.03 1.03h-10.06a1.03 1.03 0 0 1-1.03-1.03v-10.06a1.03 1.03 0 0 1 1.03-1.03zM9.9 9.43h4.2a.48 .48 0 0 1 .47 .47v4.2a.48 .48 0 0 1-.47 .47h-4.2a.48 .48 0 0 1-.47-.47v-4.2a.48 .48 0 0 1 .47-.47z")), rT = /* @__PURE__ */ l("wise", m("M4.13 2.54H22L15.08 21.5H11.17l5.75-15.75H9.5l1.67 2.88l-2.54 2.91h4.12L11.71 14.5H2l5.38-6.29z")), iT = /* @__PURE__ */ l("revolut", m("M4 6.96h3.75V22H4zM4 2H13.67a5.78 5.78 0 0 1 .25 11.58L20 22h-4.42L9.5 13.58v-3c0-.12 .08-.2 .21-.2h3.62a2.57 2.57 0 0 0 0-5.17H4z")), aT = /* @__PURE__ */ l("cash-app", m("M7.25 2.5h9.5a4.75 4.75 0 0 1 4.75 4.75v9.5a4.75 4.75 0 0 1-4.75 4.75h-9.5a4.75 4.75 0 0 1-4.75-4.75v-9.5a4.75 4.75 0 0 1 4.75-4.75z"), h(2.14, "M15.4 8.83c-.79-.63-1.9-.99-3-.99c-1.59 0-2.62 .8-2.62 2.02c0 2.85 4.79 1.74 4.79 4.28c0 1.26-1.3 2.02-2.65 2.02c-1.42 0-2.53-.48-3.36-1.19") + m("M12.63 5.71h1.59c.23 0 .39 .15 .31 .39L14.18 8.04h-2.22l.36-2.06c.04-.16 .15-.27 .31-.27zM11.45 18.29h-1.59c-.23 0-.39-.15-.31-.39L9.9 15.96h2.22l-.36 2.06c-.04 .16-.16 .27-.31 .27z")), oT = /* @__PURE__ */ l("venmo", m("M6.14 2.5h11.72a3.64 3.64 0 0 1 3.64 3.64v11.72a3.64 3.64 0 0 1-3.64 3.64h-11.72a3.64 3.64 0 0 1-3.64-3.64v-11.72a3.64 3.64 0 0 1 3.64-3.64z"), m("M6.38 7.53L10.02 7.17l.79 6.57c1.35-1.98 2.3-3.88 2.3-5.38c0-.63-.12-1.03-.32-1.43l3.37-.67c.43 .71 .63 1.47 .63 2.38c0 2.92-2.45 6.69-4.47 9.18H8.2z")), sT = /* @__PURE__ */ l("bitcoin", m("M12 2a9.99 9.99 0 1 0 0 20a9.99 9.99 0 1 0 0-20z"), m("M8.92 6.75l2.21 .58l.45-1.83l1.09 .25l-.46 1.83l.87 .25l.46-1.83l1.13 .25l-.46 1.83c1.58 .54 2.5 1.42 2.25 2.84c-.17 .91-.67 1.37-1.42 1.5c1.09 .5 1.42 1.25 1.13 2.41c-.42 1.67-2 2-4 1.59l-.46 1.75l-1.08-.3l.41-1.75l-.87-.2l-.46 1.79l-1.09-.29l.42-1.8l-2.21-.54l.59-1.33l.75 .21c.33 .08 .5-.09 .58-.34L9.92 9c.08-.42-.17-.67-.5-.75l-.79-.25zM12 8.83l-.54 2.25c1.04 .25 2.54 .42 2.79-.66S13 9.08 12 8.83zM11.17 12.17l-.59 2.41c1.25 .34 3.09 .5 3.34-.75c.25-1.16-1.5-1.41-2.75-1.66z")), cT = /* @__PURE__ */ l("ethereum", m("M12 2l6.13 10.17L12 15.83L5.88 12.17zM5.88 13.33L12 17l6.13-3.67L12 22z")), lT = /* @__PURE__ */ l("solana", m("M5.5 3.54c.17-.17 .33-.25 .58-.25h15.42c.5 0 .67 .42 .38 .71L18.5 7.33c-.17 .17-.33 .25-.58 .25H2.5c-.5 0-.67-.41-.37-.7zM18.5 10.11c-.17-.17-.33-.25-.58-.25h-15.42c-.5 0-.67 .42-.37 .71L5.5 13.9c.17 .17 .33 .25 .58 .25H21.5c.5 0 .67-.42 .38-.71zM5.5 16.67c.17-.17 .33-.25 .58-.25h15.42c.5 0 .67 .41 .38 .7L18.5 20.46c-.17 .16-.33 .25-.58 .25H2.5c-.5 0-.67-.42-.37-.71z")), uT = /* @__PURE__ */ l("dogecoin", m("M12 2a9.99 9.99 0 1 0 0 20a9.99 9.99 0 1 0 0-20z"), m("M8.79 6.58h3.63c3.16 0 5.08 2.34 5.08 5.42s-1.92 5.42-5.08 5.42H8.79v-4.8H7.5v-1.24h1.29zM10.83 8.63v2.74h2.25v1.26h-2.25v2.79h1.34c2.16 0 3.29-1.42 3.29-3.42s-1.13-3.37-3.29-3.37z")), dT = /* @__PURE__ */ l("litecoin", m("M12 2a9.99 9.99 0 1 0 0 20a9.99 9.99 0 1 0 0-20z"), m("M11.42 5.33c.08-.16 .16-.25 .33-.25h2.08c.25 0 .42 .17 .34 .42L12.54 11.17l1.54-.46l-.33 1.16l-1.58 .46L11.17 15.83h5.33c.33 0 .42 .17 .33 .42l-.41 1.5c-.09 .25-.25 .42-.5 .42H7.63l1.41-4.84l-1.62 .46l.41-1.12l1.63-.5z")), fT = /* @__PURE__ */ l("cardano", m("M15.21 10.63a1.36 1.36 0 1 0 0 2.74a1.36 1.36 0 1 0 0-2.75zM13.6 13.4a1.36 1.36 0 1 0 0 2.75a1.36 1.36 0 1 0 0-2.75zM10.4 13.4a1.36 1.36 0 1 0 0 2.75a1.36 1.36 0 1 0 0-2.75zM8.79 10.63a1.36 1.36 0 1 0 0 2.74a1.36 1.36 0 1 0 0-2.75zM10.4 7.85a1.36 1.36 0 1 0 0 2.75a1.36 1.36 0 1 0 0-2.75zM13.6 7.85a1.36 1.36 0 1 0 0 2.75a1.36 1.36 0 1 0 0-2.75zM16.69 13.88a.82 .82 0 1 0 0 1.66a.82 .82 0 1 0 0-1.66zM12 16.58a.82 .82 0 1 0 0 1.67a.82 .82 0 1 0 0-1.67zM7.31 13.88a.82 .82 0 1 0 0 1.66a.82 .82 0 1 0 0-1.66zM7.31 8.46a.82 .82 0 1 0 0 1.66a.82 .82 0 1 0 0-1.66zM12 5.75a.82 .82 0 1 0 0 1.67a.82 .82 0 1 0 0-1.67zM16.69 8.46a.82 .82 0 1 0 0 1.66a.82 .82 0 1 0 0-1.66zM19.08 11.21a.78 .78 0 1 0 0 1.58a.78 .78 0 1 0 0-1.58zM15.54 17.34a.78 .78 0 1 0 0 1.59a.78 .78 0 1 0 0-1.59zM8.46 17.34a.78 .78 0 1 0 0 1.59a.78 .78 0 1 0 0-1.59zM4.92 11.21a.78 .78 0 1 0 0 1.58a.78 .78 0 1 0 0-1.58zM8.46 5.07a.78 .78 0 1 0 0 1.59a.78 .78 0 1 0 0-1.59zM15.54 5.07a.78 .78 0 1 0 0 1.59a.78 .78 0 1 0 0-1.59zM19.47 15.66a.64 .64 0 1 0 0 1.3a.64 .64 0 1 0 0-1.3zM12 19.98a.64 .64 0 1 0 0 1.29a.64 .64 0 1 0 0-1.29zM4.53 15.66a.64 .64 0 1 0 0 1.3a.64 .64 0 1 0 0-1.3zM4.53 7.04a.64 .64 0 1 0 0 1.3a.64 .64 0 1 0 0-1.3zM12 2.73a.64 .64 0 1 0 0 1.3a.64 .64 0 1 0 0-1.3zM19.47 7.04a.64 .64 0 1 0 0 1.3a.64 .64 0 1 0 0-1.3zM21.4 11.4a.59 .59 0 1 0 0 1.2a.59 .59 0 1 0 0-1.2zM16.7 19.54a.59 .59 0 1 0 0 1.2a.59 .59 0 1 0 0-1.2zM7.3 19.54a.59 .59 0 1 0 0 1.2a.59 .59 0 1 0 0-1.2zM2.6 11.4a.59 .59 0 1 0 0 1.2a.59 .59 0 1 0 0-1.2zM7.3 3.26a.59 .59 0 1 0 0 1.2a.59 .59 0 1 0 0-1.2zM16.7 3.26a.59 .59 0 1 0 0 1.2a.59 .59 0 1 0 0-1.2z")), pT = /* @__PURE__ */ l("tether", m("M5.92 3.29h12.16c.17 0 .25 .08 .34 .25l3.5 7.38c.08 .16 .08 .29-.09 .41L12.17 20.67c-.09 .08-.25 .08-.34 0L2.17 11.33c-.17-.12-.17-.25-.09-.41L5.58 3.54c.09-.17 .17-.25 .34-.25z"), m("M7.25 5.63h9.5V8h-3.5v9.13h-2.5V8H7.25z") + h(.96, "M12 9.75a5.66 1.16 0 1 0 0 2.33a5.66 1.16 0 1 0 0-2.33z")), mT = /* @__PURE__ */ l("binance", m("M12 2l6.13 6.13l-2.25 2.25L12 6.5L8.13 10.38l-2.26-2.26zM12 22l6.13-6.12l-2.25-2.26L12 17.5L8.13 13.63l-2.26 2.24zM4.25 9.75l2.25 2.25l-2.25 2.25L2 12zM12 9.75l2.25 2.25l-2.25 2.25L9.75 12zM19.75 9.75l2.25 2.25l-2.25 2.25L17.5 12z")), hT = /* @__PURE__ */ l("coinbase", m("M12 2a9.99 9.99 0 1 0 0 20a9.99 9.99 0 1 0 0-20z"), h(3.54, "M12 6.71a5.28 5.28 0 1 0 0 10.58a5.28 5.28 0 1 0 0-10.58z"), m("M15 11.38h4.58v1.24h-4.58z")), gT = /* @__PURE__ */ l("amazon", m("M12.75 2.92c2.5 0 4.08 1.25 4.08 3.75v4.16c0 .92 .42 1.42 .88 2.09c.16 .25 .16 .41 0 .58l-1.58 1.54c-.25 .25-.42 .25-.67 0c-.5-.41-.75-.83-1.08-1.37c-1.05 1.08-2.09 1.58-3.55 1.58c-2 0-3.33-1.25-3.33-3.58c0-2.84 2.08-3.92 6.33-4.09V7c0-1.17-.41-1.79-1.5-1.79c-.91 0-1.5 .54-1.7 1.46c-.09 .25-.21 .33-.46 .29L8.25 6.71c-.33-.04-.42-.21-.33-.54c.5-2.17 2.33-3.25 4.83-3.25zM13.83 9.33c-2.08 0-3.2 .75-3.2 2.17c-.01 .92 .54 1.5 1.29 1.5c1.33 0 2-1.33 1.91-3.67zM2.17 17.42c-.34-.34-.09-.67 .33-.42c5.75 3.08 12.42 3.08 17.17 .67c.58-.25 .83 .25 .41 .66C17.83 20.25 14.92 21.17 12 21.17C8.17 21.17 4.75 19.75 2.17 17.42zM18.33 17.42c-.25-.17-.08-.34 .09-.42c1.16-.75 3.16-.67 3.5-.25c.25 .42-.25 2.5-1.34 3.42c-.2 .16-.37 .08-.29-.21c.34-.92 .75-1.96 .5-2.29c-.25-.3-1.41-.34-2.46-.25z")), _T = /* @__PURE__ */ l("ebay", h(1, "M2.58 12.04h3.96c0-1.16-.75-1.79-1.96-1.79c-1.33 0-2.04 .79-2.04 1.88c0 1.16 .79 1.83 2.09 1.83c1 0 1.66-.33 1.87-1M7.54 8V14.42M9.67 10.25c1.29 0 2.04 .75 2.04 1.88s-.75 1.87-2.04 1.87s-2.09-.75-2.09-1.87s.8-1.88 2.09-1.88zM12.96 11.13c.16-.63 .79-.88 1.79-.88c1.17 0 1.67 .5 1.67 1.42v2.79M16.42 11.92c-2.25 0-3.75 .08-3.75 1.08c0 .63 .5 1 1.37 1c1.46 0 2.38-.62 2.38-2.08z", "flat") + m("M16.38 9.92h1.2l1.67 3.41l1.71-3.41H22l-3.08 6.08h-1.13l.92-1.67z")), vT = /* @__PURE__ */ l("etsy", m("M3.29 2.17C6.17 2.33 12 2.42 19.67 2l-.3 5.67h-1.16c-.63-2.75-1.29-4.04-2.88-4.04H9.83c-.5 0-.7 .12-.7 .62v7.08h3.37c1.67 0 2.08-.25 2.58-3H16.17l-.09 7.13h-1.16c-.42-2.21-.84-2.79-2.42-2.79H9.13V18.67c-.01 1.33 .54 1.91 1.87 1.91h4c2.42 0 3.33-1.08 4.58-4.45h1.09L20 22c-5.83-.25-10.83-.25-16.71 0v-1.08l1.21-.25c1.25-.25 1.54-.59 1.54-1.67c.13-4.5 .13-9.5 0-13.83C6.04 4 5.67 3.67 4.5 3.46L3.29 3.25z")), yT = /* @__PURE__ */ l("shopify", m("M5.29 7.42L14.92 4.46L14.08 21.92L3.25 19.83L4.83 7.92c.04-.25 .21-.42 .46-.5zM15.92 4.75l.87 .83l1.54 .13c.25 0 .34 .17 .38 .33l2.04 14.63l-5.67 1.33z") + h(.96, "M7.63 7C8.33 4.25 9.75 2.5 11.21 2.5c1.25 0 1.62 1.17 1.62 2.75M10.08 6.17c.5-2 1.42-3.09 2.5-3.13c.84 0 1.34 .67 1.59 1.67", "flat"), m("M12.5 9.08l-.83 2.34c-.84-.34-1.34-.34-1.75-.29c-.84 .04-1 .54-.84 .95c.5 .84 2.67 1.5 2.67 3.92c0 1.92-1.17 3.08-3 3.08c-1.33 0-2.33-.58-2.83-1.25l.58-1.75c.67 .59 1.42 .92 2 .92s.75-.5 .63-1c-.3-1-2.21-1.67-2.21-3.75c0-2.08 1.58-3.42 3.75-3.42c.75 0 1.41 .09 1.83 .25z")), bT = /* @__PURE__ */ l("woocommerce", m("M4.08 6.42h15.84A2.08 2.08 0 0 1 22 8.5v6.17a2.08 2.08 0 0 1-2.08 2.08H13.92l1.41 2.5l-4.41-2.5H4.08A2.08 2.08 0 0 1 2 14.67V8.5a2.08 2.08 0 0 1 2.08-2.08z"), h(1.46, "M4.17 8.83l1.08 5.42L8.08 9.42l.92 4.75C9.33 11.92 9.92 10.08 10.92 8.67M14.33 9.12a1.45 2.53 14 1 0-1.24 4.93a1.45 2.53 14 1 0 1.23-4.93zM19.08 9.12a1.45 2.53 14 1 0-1.24 4.93a1.45 2.53 14 1 0 1.23-4.93z")), xT = /* @__PURE__ */ l("walmart", m("M10.54 3.46C10.54 2.5 11.17 2 12 2s1.46 .5 1.46 1.46l-.42 4.46c-.04 .5-.46 .75-1.04 .75s-1-.25-1.04-.75zM18.67 6.47C19.5 5.98 20.24 6.28 20.66 7s.3 1.52-.54 1.99l-4.06 1.87c-.46 .22-.88-.02-1.18-.53s-.28-.99 .14-1.27zM20.13 15.01C20.96 15.48 21.08 16.27 20.66 17s-1.16 1.02-1.99 .53l-3.65-2.59c-.42-.28-.43-.76-.14-1.27s.72-.74 1.18-.53zM13.46 20.54C13.46 21.5 12.83 22 12 22s-1.46-.5-1.46-1.46l.42-4.46c.04-.5 .46-.75 1.04-.75s1 .25 1.04 .75zM5.33 17.53C4.5 18.02 3.76 17.73 3.34 17s-.3-1.52 .54-1.99l4.06-1.87c.46-.21 .88 .02 1.18 .53s.28 .99-.14 1.27zM3.88 8.99C3.04 8.52 2.93 7.73 3.34 7s1.16-1.02 1.99-.53l3.65 2.59c.42 .28 .43 .77 .14 1.27s-.72 .75-1.18 .53z")), ST = /* @__PURE__ */ l("target-logo", h(3.46, "M12 3.73a8.25 8.25 0 1 0 0 16.54a8.25 8.25 0 1 0 0-16.54z") + m("M12 8.79a3.19 3.19 0 1 0 0 6.42a3.19 3.19 0 1 0 0-6.42z")), CT = /* @__PURE__ */ l("ikea", m("M2 7.5h20v9h-20z"), m("M12 8.04a9.39 3.95 0 1 0 0 7.92a9.39 3.95 0 1 0 0-7.92z"), m("M3.96 10.13h2v3.74h-2zM6.67 10.13H8.67v1.41l1-1.41h2.25l-1.46 1.83l1.66 1.91H9.75L8.67 12.54v1.34H6.67zM12.5 10.13h3.33v.91h-1.41v.5h1.33v.92h-1.33v.5h1.46v.91H12.5zM17.21 10.13h1.91l1.21 3.74h-1.83l-.17-.66h-.83l-.17 .66h-1.41zM17.71 12.29h.46l-.21-1.04z")), wT = /* @__PURE__ */ l("gumroad", m("M12 2a9.99 9.99 0 1 0 0 20a9.99 9.99 0 1 0 0-20z"), m("M17 10.21C16.92 7.67 14.83 6.29 12 6.29c-3.33 0-5.5 2.13-5.5 5.46S8.58 17 11.08 17c2.25 0 3.59-1.25 3.92-3.5v3.25h2.33v-5.21H12v1.04h2.5c-.08 1.25-.92 2.5-2.5 2.5c-1.75 0-3-1.25-3-3.41c0-2.09 1.25-3.42 3-3.42c1.42 0 2.33 .92 2.38 1.96z")), TT = /* @__PURE__ */ l("lemon-squeezy", m("M4.94 6.04A2.83 2.83 0 1 1 10.17 5.79L8.3 11.02A.54 .54 0 0 1 7.3 11.06zM11.45 5.99A2.79 2.79 0 1 1 15.01 9.79L9.58 12A.54 .54 0 0 1 8.89 11.26zM15.56 10.51A2.75 2.75 0 1 1 15.59 15.67L9.95 13.59A.5 .5 0 0 1 9.95 12.66zM14.89 16.57A2.83 2.83 0 1 1 11.14 20.28L8.88 14.96A.54 .54 0 0 1 9.59 14.25z")), ET = /* @__PURE__ */ l("nike", m("M22 8.54L7.5 14.67c-1.17 .5-2.17 .79-3.08 .79c-1.42 0-2.42-.88-2.42-2.54c0-1.42 1-2.92 2.83-4.42c-.83 1.33-1 2.33-.58 3.17c.58 1.08 1.92 1.08 3.83 .58z")), eE = /* @__PURE__ */ l("adidas", m("M14.75 5.75L22 18.29h-5.17L10.88 8zM10.33 10.04l4.75 8.25H9.92L6.46 12.25zM5.88 14.29l2.29 4H3L2 16.54z")), tE = /* @__PURE__ */ l("puma", m("M3.67 4.75c.08-.25 .16-.42 .29-.42c.17 0 .25 .34 .46 .34s.25-.34 .46-.34s.29 .67 .37 .67c2.58 0 5.08 2 6.75 3.83c1.08 1.09 2.33 1.59 3.5 1.59c1.5 0 2-1.5 2.67-3.17c.83-2.08 2.16-2.83 3-2.96c.75-.04 1 .71 .66 1.38s-1.5 .75-2.33 1.83c-1 1.33-1.33 2.83-2.83 3.83c.83 1.09 .83 2.34 .91 4c.25 .84 1 .84 1.09 1.67c0 .67 .5 1 .5 1.5c-.17 .42-.17 .83-.17 1.17c-.75 .16-1.25-.17-1.29-1c-.13-.84 .12-1.17-.29-1.75c-1.25-.84-2.17-2-2.67-3.25c-.42-1.17-.83-1.92-2.08-2c-2.34 0-3.25-.5-4.09-1.34c-.58-.58-1.08-1-1.41-1c-.59 .59-1.34 .67-2.34 .5c-.66-.08-1.16-.41-1.66-.75c-.09 .42-.09 .67-.5 .67c-.5-.08-.67-.58-.59-1c.17-.5 .75-.67 1.42-.62c.5 .04 1.08 .12 1.13-.3c.04-.41-.3-.5-.8-.5c-.66 0-1.41-.41-1.5-.91c0-.34 .5-.5 .5-.92c.09-.42 .59-.5 .84-.75z")), nE = /* @__PURE__ */ l("lego", m("M3.77 2.5h16.46a1.27 1.27 0 0 1 1.27 1.27v16.46a1.27 1.27 0 0 1-1.27 1.27h-16.46a1.27 1.27 0 0 1-1.27-1.27v-16.46a1.27 1.27 0 0 1 1.27-1.27z"), h(1.74, "M5.9 8.44L4.8 15.33h1.98M10.97 8.6H9.15L8.12 15.33h1.98M8.68 12h1.58M15.33 9.86c-.01-.79-.4-1.26-1.11-1.26c-1.03 0-1.59 .95-1.86 3.16c-.28 2.14-.08 3.57 .95 3.57c.95 0 1.34-.88 1.5-2.62h-.79M18.73 8.6c.95 0 1.19 1.1 .95 3.32c-.24 2.3-.79 3.4-1.82 3.4c-.95 0-1.19-1.18-.95-3.32c.24-2.3 .79-3.4 1.82-3.4z")), rE = /* @__PURE__ */ l("starbucks", m("M12 2a9.99 9.99 0 1 0 0 20a9.99 9.99 0 1 0 0-20z"), m("M12 2.67l-.54 1.25l-1.29 .12l.96 .84l-.42 1.16C10.08 5.33 9.33 5.04 8.42 5c.41 .5 .66 1.08 .83 1.67c-.58-.42-1.17-.67-1.87-.67c.54 .58 .87 1.17 1.16 1.83C9.67 7.25 10.83 7.04 12 7.04zM12 2.67l.54 1.25l1.29 .12l-.95 .84l.41 1.16C13.92 5.33 14.67 5.04 15.58 5c-.41 .5-.66 1.08-.83 1.67c.58-.42 1.17-.67 1.88-.67c-.55 .58-.88 1.17-1.17 1.83C14.33 7.25 13.17 7.04 12 7.04zM12 7.75c-1.42 0-2.08 1.08-2.08 2.5s1.08 2.71 2.08 2.71zM12 7.75c1.42 0 2.08 1.08 2.08 2.5s-1.08 2.71-2.08 2.71zM12 14c-.5 0-.83-.42-1 0c-.25 .92-1.17 1-1.17 1.75c0 1.08 1.3 1.58 1.3 2.92c0 1.25-1 1.83-.92 3.5H12zM12 14c.5 0 .83-.42 1 0c.25 .92 1.17 1 1.17 1.75c0 1.08-1.29 1.58-1.29 2.92c-.01 1.25 .99 1.83 .91 3.5H12zM4.17 6.96C4.83 7.42 5.17 8 5.38 8.67C6.17 8.33 7 8.25 7.75 8.42c-.92 .58-1.58 1.25-2 2c-1.25-.25-2.25 .66-3.5 .58c1.17-1.17 2.08-2.67 1.92-4.04zM19.83 6.96C19.17 7.42 18.83 8 18.63 8.67C17.83 8.33 17 8.25 16.25 8.42c.92 .58 1.58 1.25 2 2c1.25-.25 2.25 .66 3.5 .58c-1.17-1.17-2.08-2.67-1.92-4.04z") + h(1, "M8.92 8.75c-1.09 1.42-.34 3-.5 4.42c-.09 1-.75 1.5-.75 2.5c0 1.16 1.58 1.91 1.41 3.33c-.16 1-.83 1.58-.83 2.67M1.83 12.25c1.25 .08 2.09-.83 3.25-.67M2 13.92c1 .08 1.67-.75 2.67-.59M2.42 15.67l2.25-.84M3.25 17.33c.83-.5 1.42-.83 2.83-1.08M4.75 19.17l1.67-1.25M15.08 8.75c1.09 1.42 .34 3 .5 4.42c.09 1 .75 1.5 .75 2.5c0 1.16-1.58 1.91-1.41 3.33c.16 1 .83 1.58 .83 2.67M22.17 12.25c-1.25 .08-2.09-.83-3.25-.67M22 13.92c-1 .08-1.67-.75-2.67-.59M21.58 15.67l-2.25-.84M20.75 17.33c-.83-.5-1.42-.83-2.83-1.08M19.25 19.17l-1.67-1.25", "flat"), h(.71, "M10.71 9.79c.21-.16 .41-.16 .62-.04M13.29 9.79c-.21-.16-.41-.16-.62-.04M11.67 11.75h.66")), iE = /* @__PURE__ */ l("mcdonalds", m("M2 20.67C2 10.33 4.17 3.29 7.63 3.29c1.87 0 3.45 2.29 4.37 6.04c.92-3.75 2.5-6.04 4.38-6.04C19.83 3.29 22 10.33 22 20.67h-2.5C19.5 11.17 18.33 4.5 16.38 4.5c-1.88 0-3.13 6.67-3.17 14.96h-2.42C10.75 11.17 9.5 4.5 7.63 4.5C5.67 4.5 4.5 11.17 4.5 20.67z")), aE = /* @__PURE__ */ l("burger-king", m("M2.92 6.92C3.08 4.17 7 2 12 2s8.92 2.17 9.08 4.92c0 .41-.25 .66-.66 .66H3.58c-.41 0-.66-.25-.66-.66zM2.92 19.42c0-.42 .25-.67 .66-.67h16.84c.41 0 .66 .25 .66 .67c0 1.5-4.08 2.58-9.08 2.58S2.92 20.92 2.92 19.42z") + h(2.67, "M5.83 10.08v6.17M5.83 10.08H8a1.49 1.49 0 0 1 0 3H5.83M5.83 13.08h2.59a1.57 1.57 0 0 1 0 3.17H5.83M14.33 10.08v6.17M19.33 10.08l-3.83 3.09l3.83 3.08")), oE = /* @__PURE__ */ l("kfc", m("M3.42 8.96H6.33L6.17 9.58c-.34 .17-.42 .34-.5 .67l-.29 1.46L7.5 10c.25-.25 .17-.33-.12-.5l.12-.54h2.75l-.17 .62c-.66 .09-.91 .34-1.25 .59L7.13 11.67l1.62 2.16c.33 .42 .5 .5 .92 .54l-.17 .67H7.83c-.83-.04-1.33-.37-1.66-.96L5.25 12.38l-.33 1.45c0 .25 .08 .34 .41 .54l-.16 .67H2l.17-.66c.5-.13 .66-.3 .79-.8l.71-3.25c.04-.41-.09-.58-.46-.75zM10.79 8.96H16.17l-.42 1.79h-.75c0-.58-.08-.79-.5-.79h-1.33l-.34 1.62h2.05l-.3 1.13h-2l-.25 1.12c0 .34 .09 .42 .38 .54l-.17 .67H10l1.17-4.79c-.04-.42-.17-.58-.54-.67zM22 9.17l-.33 1.71h-.75c0-.63-.34-1.01-1-1.01c-1.34 .01-2.09 1.05-2.09 2.55c0 1.08 .75 1.62 2.09 1.58c.58 0 1.08-.08 1.5-.21l-.17 1.04c-.58 .21-1.25 .29-2 .29c-2.25 .01-3.54-.95-3.54-2.7c0-2.09 1.79-3.54 4.37-3.54c.75-.01 1.34 .08 1.92 .29z")), sE = /* @__PURE__ */ t({
	AppleMusicIcon: () => rk,
	ApplePodcastsIcon: () => lk,
	ArtstationIcon: () => lO,
	AudibleIcon: () => ck,
	BandcampIcon: () => ak,
	BehanceIcon: () => sO,
	BilibiliIcon: () => SO,
	BloggerIcon: () => eO,
	BlueskyIcon: () => xE,
	BuyMeACoffeeIcon: () => pk,
	CrunchyrollIcon: () => EO,
	DailymotionIcon: () => xO,
	DevToIcon: () => nO,
	DeviantartIcon: () => cO,
	DiscordIcon: () => lE,
	DribbbleIcon: () => oO,
	ElementLogoIcon: () => bD,
	FacebookIcon: () => fE,
	FeedlyIcon: () => tO,
	FlickrIcon: () => dO,
	GhostLogoIcon: () => ED,
	GithubSponsorsIcon: () => hk,
	GoodreadsIcon: () => mO,
	GoogleMeetIcon: () => _D,
	GravatarIcon: () => rD,
	HackerNewsIcon: () => iO,
	HashnodeIcon: () => rO,
	ImdbIcon: () => ek,
	InstagramIcon: () => pE,
	JellyfinIcon: () => TO,
	KakaotalkIcon: () => pD,
	KickIcon: () => yO,
	KoFiIcon: () => fk,
	LastFmIcon: () => sk,
	LetterboxdIcon: () => tk,
	LineLogoIcon: () => uD,
	LinkedinIcon: () => yE,
	LinktreeIcon: () => iD,
	MastodonIcon: () => bE,
	MatrixLogoIcon: () => yD,
	MattermostIcon: () => SD,
	MediumIcon: () => CD,
	MeetupIcon: () => tD,
	MessengerIcon: () => sD,
	MicrosoftTeamsIcon: () => hD,
	NetflixIcon: () => CO,
	NextdoorIcon: () => eD,
	OpenCollectiveIcon: () => mk,
	PatreonIcon: () => dk,
	PexelsIcon: () => pO,
	PinterestIcon: () => _E,
	PixivIcon: () => uO,
	PlexIcon: () => wO,
	ProductHuntIcon: () => aO,
	QqIcon: () => fD,
	QuoraIcon: () => TE,
	RedditIcon: () => vE,
	RocketChatIcon: () => xD,
	ShazamIcon: () => uk,
	SignalLogoIcon: () => cD,
	SkypeIcon: () => vD,
	SlackIcon: () => mD,
	SnapchatIcon: () => gE,
	SoundcloudIcon: () => ik,
	SpotifyIcon: () => cE,
	StravaIcon: () => nD,
	SubstackIcon: () => wD,
	TelegramIcon: () => oD,
	ThreadsIcon: () => mE,
	TidalIcon: () => ok,
	TiktokIcon: () => hE,
	TraktIcon: () => nk,
	TumblrIcon: () => SE,
	TwitchIcon: () => vO,
	TwitterIcon: () => dE,
	UnsplashIcon: () => fO,
	ViberIcon: () => lD,
	VimeoIcon: () => bO,
	VkIcon: () => CE,
	WechatIcon: () => dD,
	WeiboIcon: () => wE,
	WhatsappIcon: () => aD,
	WordpressIcon: () => TD,
	XLogoIcon: () => uE,
	XingIcon: () => EE,
	YoutubeIcon: () => hO,
	YoutubeMusicIcon: () => gO,
	YoutubeShortsIcon: () => _O,
	ZoomIcon: () => gD
}), cE = /* @__PURE__ */ l("spotify", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), h(1.9, "M6.3 9.1c4-1.15 8.2-.8 11.7 1.2") + h(1.6, "M6.8 12.35c3.5-1 7-.6 10 1.15") + h(1.3, "M7.2 15.3c3-.75 5.9-.4 8.4 1.05")), lE = /* @__PURE__ */ l("discord", m("M18.95 5.45A16.4 16.4 0 0 0 14.9 4.2l-.55 1.1a15.2 15.2 0 0 0-4.7 0L9.1 4.2a16.4 16.4 0 0 0-4.05 1.25C2.5 9.25 1.8 13 2.1 16.65a16.5 16.5 0 0 0 5 2.55l1.2-2a10.5 10.5 0 0 1-1.7-.8l.4-.3a11.7 11.7 0 0 0 10 0l.4.3a10.5 10.5 0 0 1-1.7.8l1.2 2a16.5 16.5 0 0 0 5-2.55c.4-4.25-.7-7.95-2.95-11.2z"), m("M8.7 10.3a1.9 2 0 1 0 0 4 1.9 2 0 1 0 0-4zM15.3 10.3a1.9 2 0 1 0 0 4 1.9 2 0 1 0 0-4z")), uE = /* @__PURE__ */ l("x-logo", m("M2.2 2H8.1L13.1 9.3L19.4 2H21.1L13.9 10.45L21.8 22H16L10.65 14.25L4 22H2.2L9.85 13.1zM4.6 3.3H7.3L19.45 20.7H16.7z")), dE = /* @__PURE__ */ l("twitter", m("M2 18.35A8.2 8.2 0 0 0 8 16.6A4.1 4.1 0 0 1 4.2 13.75A4 4 0 0 0 6 13.65A4.1 4.1 0 0 1 2.75 9.55A4 4 0 0 0 4.6 10.1A4.1 4.1 0 0 1 3.35 4.6A11.6 11.6 0 0 0 11.8 8.9A4.1 4.1 0 0 1 18.8 5.15A8.2 8.2 0 0 0 21.4 4.15A4.2 4.2 0 0 1 19.6 6.45A8.2 8.2 0 0 0 22 5.8A8.3 8.3 0 0 1 20 7.9C20.2 14 15.5 20.15 8.3 20.15A11.7 11.7 0 0 1 2 18.35z")), fE = /* @__PURE__ */ l("facebook", m("M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2z"), m("M9.55 23V15.1H7.5V12H9.55V9.9C9.55 7 11 5.7 13.95 5.7C14.95 5.7 15.85 5.8 16.65 5.95V8.75H15.1C13.65 8.75 13.2 9.45 13.2 10.7V12H16.5L15.9 15.1H13.2V23z")), pE = /* @__PURE__ */ l("instagram", h(1.75, "M8.28 3.38H15.73A4.9 4.9 0 0 1 20.63 8.28V15.73A4.9 4.9 0 0 1 15.73 20.63H8.28A4.9 4.9 0 0 1 3.38 15.73V8.28A4.9 4.9 0 0 1 8.28 3.38z") + h(1.75, "M12 8A4 4 0 1 0 12 16A4 4 0 1 0 12 8z") + m("M17.05 5.75A1.2 1.2 0 1 0 17.05 8.15A1.2 1.2 0 1 0 17.05 5.75z")), mE = /* @__PURE__ */ l("threads", h(1.75, "M19.85 8.3C18.85 4.75 16.1 2.87 12.15 2.87C6.9 2.87 4.15 6.2 4.15 12C4.15 17.8 6.9 21.13 12.1 21.13C16.15 21.13 19.05 18.98 19.05 15.98C19.05 13.08 16.8 11.38 12.95 11.38C10.6 11.38 9.1 12.38 9.1 14.03C9.1 15.53 10.4 16.43 12.1 16.43C14.45 16.43 15.75 14.88 15.75 11.73C15.75 9.08 14.55 7.53 12.25 7.53C10.9 7.53 9.9 8.03 9.25 9.03", "flat")), hE = /* @__PURE__ */ l("tiktok", m("M12.4 2H15.7C15.9 4.75 17.75 6.8 20.7 7V10.3C18.8 10.3 17.2 9.8 15.75 8.75V15.75A6.18 6.18 0 1 1 10.5 9.55V13.25A2.85 2.85 0 1 0 12.4 15.9z")), gE = /* @__PURE__ */ l("snapchat", m("M12 2.7C8.8 2.7 6.6 5.2 6.6 8.2C6.6 9 6.65 9.7 6.7 10.4C6.2 10.5 5.8 10.4 5.4 10.25C4.7 10 4.05 10.4 4.05 10.95C4.05 12 6.55 11.9 6.55 13C6.55 13.9 4.6 16.3 2.55 16.7C1.9 16.8 1.85 17.4 2.3 17.75C2.9 18.15 3.9 18.3 4.7 18.4C4.85 18.8 4.75 19.65 5.3 19.65C5.9 19.65 6.6 19.5 7.4 19.5C9.2 19.5 9.8 21.35 12 21.35C14.2 21.35 14.8 19.5 16.6 19.5C17.4 19.5 18.1 19.65 18.7 19.65C19.25 19.65 19.15 18.8 19.3 18.4C20.1 18.3 21.1 18.15 21.7 17.75C22.15 17.4 22.1 16.8 21.45 16.7C19.4 16.3 17.45 13.9 17.45 13C17.45 11.9 19.95 12 19.95 10.95C19.95 10.4 19.3 10 18.6 10.25C18.2 10.4 17.8 10.5 17.3 10.4C17.35 9.7 17.4 9 17.4 8.2C17.4 5.2 15.2 2.7 12 2.7z")), _E = /* @__PURE__ */ l("pinterest", m("M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2z"), m("M8.4 22.3C8 19.6 8.7 17 9.55 13.5C9.3 12.9 9.25 12.3 9.25 11.9C9.25 10.4 10.1 9.5 11.15 9.5C12.05 9.5 12.5 10.15 12.5 11C12.5 12 11.8 13.4 11.8 14.35C11.8 15.3 12.5 15.9 13.4 15.9C15.1 15.9 16.1 13.8 16.1 11.4C16.1 9 14.4 7.4 11.95 7.4C9.1 7.4 7.4 9.4 7.4 11.75C7.4 12.65 7.7 13.45 8.1 14C8.25 14.25 8.3 14.4 8.25 14.6L8 15.6C7.95 15.8 7.8 15.8 7.55 15.7C6.2 15 5.55 13.4 5.55 11.65C5.55 8.6 8 5.7 12.3 5.7C15.7 5.7 18.4 8.1 18.4 11.3C18.4 14.9 16.2 17.7 13.2 17.7C12.2 17.7 11.25 17.2 10.9 16.55L10.25 19.05C10 20 9.4 21.2 8.9 22.3z")), vE = /* @__PURE__ */ l("reddit", m("M12 2A10 10 0 0 1 12 22H3.6A.75 .75 0 0 1 3.05 20.7L4.93 19.07A10 10 0 0 1 12 2z"), m("M12 8.7A6.7 5.05 0 1 0 12 18.8A6.7 5.05 0 1 0 12 8.7z") + m("M6.3 9.35A2.3 2.3 0 1 0 6.3 13.95A2.3 2.3 0 1 0 6.3 9.35zM17.7 9.35A2.3 2.3 0 1 1 17.7 13.95A2.3 2.3 0 1 1 17.7 9.35z") + m("M15.65 4.65A1.7 1.7 0 1 0 15.65 8.05A1.7 1.7 0 1 0 15.65 4.65z") + h(1, "M12 9.2C12 7.4 12.9 6.4 14.4 6.3", "flat"), m("M8.9 11.6A1.15 1.35 0 1 0 8.9 14.3A1.15 1.35 0 1 0 8.9 11.6zM15.1 11.6A1.15 1.35 0 1 1 15.1 14.3A1.15 1.35 0 1 1 15.1 11.6z") + m("M9.8 15C11.2 14.9 12.8 14.9 14.2 15C14.45 15 14.55 15.15 14.45 15.4C14 16.4 13.1 17 12 17C10.9 17 10 16.4 9.55 15.4C9.45 15.15 9.55 15 9.8 15z")), yE = /* @__PURE__ */ l("linkedin", m("M3.9 2.5H20.1A1.4 1.4 0 0 1 21.5 3.9V20.1A1.4 1.4 0 0 1 20.1 21.5H3.9A1.4 1.4 0 0 1 2.5 20.1V3.9A1.4 1.4 0 0 1 3.9 2.5z"), m("M6.75 5.05A1.65 1.65 0 1 0 6.75 8.35A1.65 1.65 0 1 0 6.75 5.05zM5.35 9.6H8.15V18.7H5.35zM9.95 9.6H12.65V10.85C13.15 9.95 14.25 9.35 15.55 9.35C18.15 9.35 18.75 11.05 18.75 13.45V18.7H15.9V14C15.9 12.8 15.8 11.8 14.4 11.8C13 11.8 12.75 12.8 12.75 14V18.7H9.95z")), bE = /* @__PURE__ */ l("mastodon", m("M12 2C15 2 16.6 2.15 17.6 2.4C19.7 3 21.1 4.7 21.35 6.8C21.5 8.8 21.45 11 21.3 12.8C21 15.2 19.3 16.8 17.1 17.2C14.3 17.7 11.1 17.7 8.25 17.1C8.25 18.8 9.15 19.8 11.45 19.85C13.15 19.9 14.45 19.65 15.6 19.4V21.1C14.2 21.7 12.6 22 10.8 21.95C7.2 21.95 4.5 20.25 3.6 16.75C2.6 13.8 2.5 11 2.65 7.2C2.75 4.7 4.1 3 6.4 2.4C7.6 2.1 9 2 12 2z"), m("M12.12 7.3C11.5 6 10.8 5.1 9.2 5.1C7.3 5.1 6.05 6.5 6.05 8.6V14.05H8.15V8.9C8.15 7.8 8.65 7.25 9.6 7.25C10.55 7.25 11.05 7.85 11.05 9.05V12H12.12H13.19V9.05C13.19 7.85 13.69 7.25 14.64 7.25C15.59 7.25 16.09 7.8 16.09 8.9V14.05H18.19V8.6C18.19 6.5 16.94 5.1 15.04 5.1C13.44 5.1 12.74 6 12.12 7.3z")), xE = /* @__PURE__ */ l("bluesky", m("M12 11.4C10.9 9.2 7.9 5.1 5.1 3.6C3 2.6 2.1 3.5 2.05 5C2 6.2 2.45 10 2.75 10.9C3.45 13 5.55 14 8.05 13.9C5.4 14.2 3.6 15.6 4.3 17.7C5 19.7 6.8 20.8 8.3 20.8C10.2 20.8 11.2 18.8 12 16.3C12.8 18.8 13.8 20.8 15.7 20.8C17.2 20.8 19 19.7 19.7 17.7C20.4 15.6 18.6 14.2 15.95 13.9C18.45 14 20.55 13 21.25 10.9C21.55 10 22 6.2 21.95 5C21.9 3.5 21 2.6 18.9 3.6C16.1 5.1 13.1 9.2 12 11.4z")), SE = /* @__PURE__ */ l("tumblr", m("M10.2 2H13.25V7.15H17.25V10.1H13.25V16.4C13.25 18 14.05 18.45 15.15 18.45C15.65 18.45 16.25 18.35 16.8 18.1L17.75 20.9C16.85 21.6 15.55 22 14 22C10.4 22 8.35 19.9 8.35 16.5V10.1H6.3V7.5C8.7 6.6 9.95 4.7 10.2 2z")), CE = /* @__PURE__ */ l("vk", m("M12 2.5C19.9 2.5 21.5 4.1 21.5 12C21.5 19.9 19.9 21.5 12 21.5C4.1 21.5 2.5 19.9 2.5 12C2.5 4.1 4.1 2.5 12 2.5z"), m("M5.55 8.17H7.78C7.88 11.66 9.14 13.31 10.79 13.75V8.17H12.87V11.32C14.18 11.18 15.54 9.72 15.98 8.17H18.06C17.72 10.11 16.37 11.56 15.2 12.24C16.37 12.78 17.92 14.13 18.55 16.27H16.22C15.73 14.76 14.52 13.55 12.87 13.41V16.27H12.49C8.12 16.27 5.65 13.26 5.55 8.17z")), wE = /* @__PURE__ */ l("weibo", m("M2 14.6C2 11.6 6.8 6 10.3 6.15C12 6.3 12.2 7.8 11.8 9.2C14 8.3 17.6 8.1 16.7 11.5C18.4 12 19.5 13 19.5 14.6C19.5 17.4 15.6 20.1 10.2 20.1C5.4 20.1 2 17.9 2 14.6zM9.76 11.02A6.05 3.95-5 1 0 10.44 18.88A6.05 3.95-5 1 0 9.76 11.02zM9.03 12.69A3.2 2.7-10 1 0 9.97 18.01A3.2 2.7-10 1 0 9.03 12.69zM8.23 15.06A1.2 .95-20 1 0 8.87 16.84A1.2 .95-20 1 0 8.23 15.06z") + h(1.5, "M15.8 4.65C19.5 4 22.1 7 21.05 10.55") + h(1.3, "M16.3 7.25A2.2 2.2 0 0 1 18.55 9.8")), TE = /* @__PURE__ */ l("quora", m("M12 22A10 10 0 1 1 19.75 18.3L21.7 20.25A1.03 1.03 0 0 1 20.97 22zM12 6A6 6 0 1 0 12 18A6 6 0 1 0 12 6z")), EE = /* @__PURE__ */ l("xing", m("M16.53 2.31A.6 .6 0 0 1 17.05 2H19.98A.45 .45 0 0 1 20.37 2.67L14 13.9L18.08 21.33A.45 .45 0 0 1 17.69 22H14.76A.6 .6 0 0 1 14.23 21.69L10 13.9zM4.79 6.68A.45 .45 0 0 1 5.18 6H8.06A.6 .6 0 0 1 8.57 6.3L10.7 9.95L7.47 15.69A.6 .6 0 0 1 6.95 16H4.07A.45 .45 0 0 1 3.68 15.33L6.7 9.95z")), eD = /* @__PURE__ */ l("nextdoor", m("M2 4.99H5.6A.56 .56 0 0 1 6.16 5.55C6.24 7.23 6.64 8.19 7.52 8.11C8.08 7.95 8.24 7.55 8.56 7.15C9.84 5.31 11.92 4.35 14.48 4.35C18.96 4.35 22 7.39 22 11.71V19.23A.4 .4 0 0 1 21.6 19.63H18.32A.4 .4 0 0 1 17.92 19.23V12.03C17.92 9.63 16.72 8.19 14.56 8.19C12.4 8.19 11.04 9.79 11.04 12.03V19.23A.4 .4 0 0 1 10.64 19.63H7.36A.4 .4 0 0 1 6.96 19.23V11.87C6.96 11.55 6.8 11.47 6.48 11.39C3.44 10.59 2 9.15 2 4.99z")), tD = /* @__PURE__ */ l("meetup", m("M10.7 4.85A3.9 3.9 0 1 0 10.7 12.65A3.9 3.9 0 1 0 10.7 4.85z") + m("M14.35 5.35A3.65 3.65 0 1 0 14.35 12.65A3.65 3.65 0 1 0 14.35 5.35z") + m("M16.95 8.9A2.4 2.4 0 1 0 16.95 13.7A2.4 2.4 0 1 0 16.95 8.9z") + m("M15.75 11.25A3.5 3.5 0 1 0 15.75 18.25A3.5 3.5 0 1 0 15.75 11.25z") + m("M13.4 15.1A2.5 2.5 0 1 0 13.4 20.1A2.5 2.5 0 1 0 13.4 15.1z") + m("M9.6 13.8A3.2 3.2 0 1 0 9.6 20.2A3.2 3.2 0 1 0 9.6 13.8z") + m("M6.9 10.9A3.1 3.1 0 1 0 6.9 17.1A3.1 3.1 0 1 0 6.9 10.9z") + m("M7.1 7.5A2.75 2.75 0 1 0 7.1 13A2.75 2.75 0 1 0 7.1 7.5z") + m("M12 8A5 5 0 1 0 12 18A5 5 0 1 0 12 8z") + m("M13.15 3A.85 .85 0 1 0 13.15 4.7A.85 .85 0 1 0 13.15 3zM19.35 7.55A.7 .7 0 1 0 19.35 8.95A.7 .7 0 1 0 19.35 7.55zM2.85 10.75A.85 .85 0 1 0 2.85 12.45A.85 .85 0 1 0 2.85 10.75zM16.8 18.85A.9 .9 0 1 0 16.8 20.65A.9 .9 0 1 0 16.8 18.85zM6 5.55A.65 .65 0 1 0 6 6.85A.65 .65 0 1 0 6 5.55zM21.35 9.95A.65 .65 0 1 0 21.35 11.25A.65 .65 0 1 0 21.35 9.95zM11.5 20.35A.65 .65 0 1 0 11.5 21.65A.65 .65 0 1 0 11.5 20.35z"), m("M8.2 9.6C8.7 8.4 9.9 8.3 10.9 8.9C11.6 8.9 12.2 8.3 13 8.4C13.5 8.5 13.6 9 14 9C14.6 8.9 15 8.6 15.5 9C16.2 9.5 15.9 10.4 15.5 11.3L14.2 14.3C14 15 14.5 15 15.2 15.1C16 15.2 16.2 15.5 15.9 15.9C15.6 16.3 14.4 16.3 13.7 15.9C12.6 15.3 12.7 14.3 13 13.5L14.3 10.7C14.5 10.2 13.8 10.1 13.5 10.7L11.7 14.1C11.1 15.1 10 15 9.9 14.2C9.9 13.7 10.2 13.3 10.4 12.7L11.2 11C11.3 10.5 10.7 10.4 10.4 11L9 14.2C8.4 15.7 7.5 16 6.7 15.4C6.1 14.9 6.2 14.3 6.5 13.6z")), nD = /* @__PURE__ */ l("strava", m("M10.65 2L16.5 13.6H13.05L10.65 8.9L8.3 13.6H4.85zM10.5 13.6H13.05L14.8 17L16.55 13.6H19.1L14.8 22z")), rD = /* @__PURE__ */ l("gravatar", h(4, "M6.35 6.35A8 8 0 1 0 12 4V11")), iD = /* @__PURE__ */ l("linktree", h(2.85, "M12 2V10.2M12 15.5V22", "flat") + h(2.75, "M3.9 10.15H20.1M6.25 4.45L17.75 15.9M17.75 4.45L6.25 15.9", "flat")), aD = /* @__PURE__ */ l("whatsapp", m("M2 22L3.45 16.9A9.93 9.93 0 1 1 7.35 20.65zM5.15 16.3L4.4 19.6L7.6 18.85A8.2 8.2 0 1 0 5.15 16.3zM8.95 7.15C9.2 7.15 9.4 7.25 9.55 7.6L10.35 9.5C10.45 9.75 10.35 10 10.25 10.2L9.55 11.05C9.45 11.2 9.4 11.35 9.5 11.55C10.4 13.05 11.55 14 13 14.6C13.2 14.7 13.4 14.65 13.55 14.5L14.45 13.4C14.65 13.15 14.85 13.15 15.1 13.25L16.8 14.05C17.05 14.15 17.15 14.25 17.15 14.4C17.15 15.9 15.95 16.8 14.65 16.8C11.65 16.8 7.15 12.9 7.05 9.55C7 8.2 7.75 7.15 8.45 7.15z")), oD = /* @__PURE__ */ l("telegram", m("M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2z"), m("M6 12.1L15.9 8.05C16.4 7.9 16.7 8.2 16.65 8.7L15.6 16.2C15.45 17 14.95 17.2 14.35 16.85L10.8 14.5C10.45 14.25 10.4 13.95 10.7 13.6L13.9 10.7C14.1 10.5 13.95 10.2 13.65 10.4L9.3 13.2C8.7 13.5 8.3 13.5 7.8 13.35L6.2 12.85C5.7 12.7 5.7 12.35 6 12.1z")), sD = /* @__PURE__ */ l("messenger", m("M12 2C17.7 2 22 6.2 22 11.65C22 17.1 17.7 21.35 12 21.35C11 21.35 10 21.2 9.1 20.95L7.1 21.8C6.35 22.15 5.5 21.7 5.5 20.85L5.45 19.1C3.3 17.2 2 14.7 2 11.65C2 6.2 6.3 2 12 2z"), m("M5.85 14.2L8.9 9.4C9.4 8.65 10.05 8.6 10.65 9L13.05 10.8C13.3 11 13.6 11 13.85 10.8L17.05 8.4C17.65 7.9 18.4 8.6 18 9.25L15.05 14C14.6 14.8 13.85 14.9 13.25 14.45L10.9 12.7C10.65 12.5 10.35 12.5 10.1 12.7L6.9 15.1C6.2 15.6 5.45 14.9 5.85 14.2z")), cD = /* @__PURE__ */ l("signal-logo", m("M4.35 19.65L5.2 15.76A7.75 7.75 0 1 1 8.24 18.8z") + h(1.2, "M2.69 13.33A9.4 9.4 0 0 1 2.69 10.67M2.89 9.67A9.4 9.4 0 0 1 3.91 7.21M4.48 6.36A9.4 9.4 0 0 1 6.36 4.48M7.21 3.91A9.4 9.4 0 0 1 9.67 2.89M10.67 2.69A9.4 9.4 0 0 1 13.33 2.69M14.33 2.89A9.4 9.4 0 0 1 16.79 3.91M17.64 4.48A9.4 9.4 0 0 1 19.52 6.36M20.09 7.21A9.4 9.4 0 0 1 21.11 9.67M21.31 10.67A9.4 9.4 0 0 1 21.31 13.33M21.11 14.33A9.4 9.4 0 0 1 20.09 16.79M19.52 17.64A9.4 9.4 0 0 1 17.64 19.52M16.79 20.09A9.4 9.4 0 0 1 14.33 21.11M13.33 21.31A9.4 9.4 0 0 1 10.67 21.31M9.66 21.1A9.4 9.4 0 0 1 8 20.42L6.05 20.86M5 21.1L4.1 21.31A1.15 1.15 0 0 1 2.69 19.9L2.9 19M3.14 17.95L3.58 16A9.4 9.4 0 0 1 2.9 14.34", "flat")), lD = /* @__PURE__ */ l("viber", m("M12 2C18.9 2 21.45 4.4 21.45 10.75C21.45 17.2 18.8 19.7 12 19.6C11.4 19.6 10.8 19.6 10.25 19.55L8.3 21.75C7.8 22.25 7.15 21.95 7.15 21.25V18.85C3.9 17.9 2.5 15.4 2.5 10.75C2.5 4.4 5.1 2 12 2zM12 3.4C18.1 3.4 20.05 5.4 20.05 10.8C20.05 16.2 18 18.3 12 18.2C11.4 18.2 10.9 18.2 10.4 18.15L8.05 20.75V17.75C5.1 17 3.95 15 3.95 10.8C3.95 5.4 5.95 3.4 12 3.4zM8.4 6.25C8.7 6.05 9.1 6.1 9.35 6.45L10.35 8.05C10.6 8.45 10.5 8.85 10.25 9.1L9.65 9.6C9.4 9.8 9.3 10.1 9.4 10.45C10 12.25 11.05 13.35 12.8 13.8C13.1 13.9 13.4 13.8 13.6 13.55L14.1 12.95C14.4 12.6 14.8 12.55 15.15 12.75L16.65 13.75C17 14 17.1 14.35 16.85 14.7C16.4 15.4 15.85 15.9 15.15 16.05C14.85 16.1 14.65 16.05 14.35 15.95C10.45 14.2 7.85 11.55 6.75 7.85C6.55 7.15 7.45 6.65 8.4 6.25z") + h(1, "M12.1 5.95A5 5 0 0 1 16.75 10.95M12.5 8.05A2.75 2.75 0 0 1 14.7 10.5")), uD = /* @__PURE__ */ l("line-logo", m("M12 2.4C17.5 2.4 22 6 22 10.6C22 12.4 21.3 14.1 19.8 15.7C17.6 18.2 12.9 21.1 11.8 21.55C10.8 21.95 10.9 21.3 10.95 21L11.1 20.1C11.15 19.8 11.15 19.4 11.05 19.1C10.9 18.75 10.35 18.6 9.95 18.5C5.3 17.9 2 14.6 2 10.6C2 6 6.5 2.4 12 2.4z"), h(1.1, "M6.05 8.75V12.75H8.15M9.75 8.75V12.75M11.65 12.75V8.75L14.45 12.75V8.75M18.4 8.75H16.3V12.75H18.4M16.3 10.75H18.4")), dD = /* @__PURE__ */ l("wechat", m("M9.2 3.9C13.2 3.9 16.4 6.6 16.4 9.95C16.4 13.3 13.2 16 9.2 16C8.4 16 7.65 15.9 6.9 15.7C6.7 15.65 6.55 15.65 6.35 15.75L4.75 16.65C4.55 16.75 4.35 16.6 4.4 16.35L4.8 14.85C4.85 14.65 4.8 14.5 4.65 14.4C3 13.3 2 11.7 2 9.95C2 6.6 5.2 3.9 9.2 3.9z"), m("M6.75 6.95A1.15 1.15 0 1 0 6.75 9.25A1.15 1.15 0 1 0 6.75 6.95z") + m("M11.6 6.95A1.15 1.15 0 1 0 11.6 9.25A1.15 1.15 0 1 0 11.6 6.95z") + m("M16 8.5A7 6.1 0 1 0 16 20.7A7 6.1 0 1 0 16 8.5z"), m("M16 9.5C19.3 9.5 22 11.75 22 14.5C22 16.1 21.15 17.5 19.8 18.45C19.7 18.55 19.65 18.65 19.7 18.8L20.05 20.05C20.1 20.2 19.95 20.35 19.8 20.25L18.45 19.5C18.3 19.4 18.15 19.4 17.95 19.45C17.35 19.6 16.65 19.7 16 19.7C12.7 19.7 10 17.4 10 14.6C10 11.8 12.7 9.5 16 9.5zM13.95 12.1A1 1 0 1 0 13.95 14.1A1 1 0 1 0 13.95 12.1zM18.05 12.1A1 1 0 1 0 18.05 14.1A1 1 0 1 0 18.05 12.1z")), fD = /* @__PURE__ */ l("qq", m("M12 2C8.4 2 5.85 4.7 5.85 8.6V10.4C5 12.3 3.6 15.7 3.6 17.2C3.6 18 3.75 18.4 3.95 18.4C4.3 18.4 5 17.4 5.6 16.5C5.8 18.2 6.6 19.5 7.7 20.3C6.7 20.5 5.75 20.9 5.75 21.4C5.75 21.8 6.7 22 8.6 22C9.9 22 11 21.95 12 21.85C13 21.95 14.1 22 15.4 22C17.3 22 18.25 21.8 18.25 21.4C18.25 20.9 17.3 20.5 16.3 20.3C17.4 19.5 18.2 18.2 18.4 16.5C19 17.4 19.7 18.4 20.05 18.4C20.25 18.4 20.4 18 20.4 17.2C20.4 15.7 19 12.3 18.15 10.4V8.6C18.15 4.7 15.6 2 12 2z")), pD = /* @__PURE__ */ l("kakaotalk", m("M4 2.5H20A1.5 1.5 0 0 1 21.5 4V20A1.5 1.5 0 0 1 20 21.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5z"), m("M12 5.1C16.4 5.1 19.8 7.8 19.8 11.25C19.8 14.7 16.4 17.4 12 17.4C11.55 17.4 11.1 17.4 10.65 17.3L7.6 19.4C7.4 19.55 7.2 19.4 7.25 19.2L7.9 16.45C5.65 15.4 4.2 13.5 4.2 11.25C4.2 7.8 7.6 5.1 12 5.1z"), h(.95, "M6.6 9.75H9.2M7.9 9.75V12.9M9.65 12.9L10.8 9.75L11.95 12.9M10.2 12.15H11.4M13.05 9.75V12.9H14.45M15.65 9.75V12.9M17.4 9.75L15.75 11.4L17.45 12.9")), mD = /* @__PURE__ */ l("slack", m("M4.07 7.25H9.33A2.08 2.08 0 0 1 9.33 11.41H4.07A2.08 2.08 0 0 1 4.07 7.25zM11.41 6.2H9.33A2.08 2.08 0 1 1 11.41 4.12zM16.75 4.07V9.33A2.08 2.08 0 0 1 12.59 9.33V4.07A2.08 2.08 0 0 1 16.75 4.07zM17.8 11.41V9.33A2.08 2.08 0 1 1 19.88 11.41zM19.93 16.75H14.67A2.08 2.08 0 0 1 14.67 12.59H19.93A2.08 2.08 0 0 1 19.93 16.75zM12.59 17.8H14.67A2.08 2.08 0 1 1 12.59 19.88zM7.25 19.93V14.67A2.08 2.08 0 0 1 11.41 14.67V19.93A2.08 2.08 0 0 1 7.25 19.93zM6.2 12.59V14.67A2.08 2.08 0 1 1 4.12 12.59z")), hD = /* @__PURE__ */ l("microsoft-teams", m("M2.75 7H11.25A.75 .75 0 0 1 12 7.75V16.25A.75 .75 0 0 1 11.25 17H2.75A.75 .75 0 0 1 2 16.25V7.75A.75 .75 0 0 1 2.75 7z") + h(1.25, "M12.6 3.4A2.25 2.25 0 1 0 12.6 7.9A2.25 2.25 0 1 0 12.6 3.4zM12 10.05H17V16A4.4 4.6 0 0 1 8.25 16.9M17 10.05H21.35V14.7A2.7 2.7 0 0 1 17 16.85", "flat") + h(1.25, "M19.1 5.05A1.55 1.55 0 1 0 19.1 8.15A1.55 1.55 0 1 0 19.1 5.05z"), m("M4.4 8.65H9.7V10.2H7.85V15.2H6.25V10.2H4.4z")), gD = /* @__PURE__ */ l("zoom", h(1.1, "M2.05 10.2H5.05L2.05 13.8H5.2M8.2 10.18A1.82 1.82 0 1 0 8.2 13.82A1.82 1.82 0 1 0 8.2 10.18zM13.4 10.18A1.82 1.82 0 1 0 13.4 13.82A1.82 1.82 0 1 0 13.4 10.18zM16.75 13.8V11.48A1.3 1.3 0 0 1 19.35 11.48V13.8M19.35 11.48A1.3 1.3 0 0 1 21.95 11.48V13.8")), _D = /* @__PURE__ */ l("google-meet", m("M6.65 3.8H16.3A1.45 1.45 0 0 1 17.75 5.25V18.75A1.45 1.45 0 0 1 16.3 20.2H3.45A1.45 1.45 0 0 1 2 18.75V8.45zM6.65 8.45H13.25V15.55H6.65z"), m("M13.3 12L20.75 5.85C21.3 5.4 22 5.7 22 6.5V17.5C22 18.3 21.3 18.6 20.75 18.15z") + h(1.8, "M13.3 12L20.75 5.85C21.3 5.4 22 5.7 22 6.5V17.5C22 18.3 21.3 18.6 20.75 18.15z"), m("M13.3 12L20.75 5.85C21.3 5.4 22 5.7 22 6.5V17.5C22 18.3 21.3 18.6 20.75 18.15z")), vD = /* @__PURE__ */ l("skype", m("M11.95 2.55A9.4 9.4 0 1 0 11.95 21.35A9.4 9.4 0 1 0 11.95 2.55z") + m("M7.6 2A5.6 5.6 0 1 0 7.6 13.2A5.6 5.6 0 1 0 7.6 2z") + m("M16.35 10.8A5.6 5.6 0 1 0 16.35 22A5.6 5.6 0 1 0 16.35 10.8z"), h(2.1, "M15.25 8.4C14.2 7.35 13.2 6.85 11.7 6.85C9.6 6.85 8.25 7.9 8.25 9.3C8.25 10.9 9.7 11.35 12 11.85C14.2 12.3 15.65 12.75 15.65 14.4C15.65 15.7 14.2 16.65 12 16.65C10 16.65 9.4 15.7 8.3 14.75")), yD = /* @__PURE__ */ l("matrix-logo", h(1, "M3.95 2.5H2.5V21.5H3.95M20.05 2.5H21.5V21.5H20.05", "flat") + m("M6.6 8.5H8.4V9.5C9 8.7 9.7 8.3 10.7 8.3C11.6 8.3 12.4 8.65 12.7 9.6C13.3 8.7 14 8.3 15 8.3C16.6 8.3 17.4 9.3 17.4 10.9V15.6H15.5V11.5C15.5 10.5 15.1 9.9 14.3 9.9C13.3 9.9 12.95 10.6 12.95 11.6V15.6H11.05V11.5C11.05 10.5 10.75 9.9 9.85 9.9C8.9 9.9 8.5 10.7 8.5 11.7V15.6H6.6z")), bD = /* @__PURE__ */ l("element-logo", m("M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2z"), h(1.5, "M10.9 6.65A4.25 4.25 0 0 1 15.15 10.9M17.35 10.9A4.25 4.25 0 0 1 13.1 15.15M13.1 17.35A4.25 4.25 0 0 1 8.85 13.1M6.65 13.1A4.25 4.25 0 0 1 10.9 8.85")), xD = /* @__PURE__ */ l("rocket-chat", m("M9.35 5.1C10.2 4.9 11.1 4.85 12 4.85C17.6 4.85 22 8 22 12C22 16 17.6 19.15 12 19.15C11.1 19.15 10.2 19.05 9.4 18.9C7.6 20.5 5.5 21 3.9 20.9C3.1 20.9 2.6 20.7 2.2 20.5C1.9 20.3 2 20.1 2.2 19.9C3.5 19 4 17.5 3.8 16C2.6 14.9 2 13.5 2 12C2 10.5 2.6 9.1 3.8 8C4 6.5 3.5 5 2.2 4.05C2 3.9 1.9 3.7 2.2 3.5C2.7 3.2 3.3 3.1 4 3.05C5.6 3 7.6 3.5 9.35 5.1zM12 6.85C16.5 6.85 20 9.1 20 12C20 14.9 16.5 17.2 12 17.2C10.8 17.2 9.7 17.05 8.7 16.8C7.6 17.9 6.3 18.9 5 19C5.8 17.9 6 16.6 5.75 15.4C4.5 14.4 3.85 13.3 3.85 12C3.85 9.1 7.5 6.85 12 6.85zM8 10.8A1.2 1.2 0 1 0 8 13.2A1.2 1.2 0 1 0 8 10.8zM11.9 10.8A1.2 1.2 0 1 0 11.9 13.2A1.2 1.2 0 1 0 11.9 10.8zM15.8 10.8A1.2 1.2 0 1 0 15.8 13.2A1.2 1.2 0 1 0 15.8 10.8z")), SD = /* @__PURE__ */ l("mattermost", m("M12 2A10 10 0 1 0 17.9 3.93L18 6A7.25 7.25 0 1 1 10.9 3.55zM14.6 3.1C14.85 2.8 15.25 2.9 15.25 3.3L15.4 9.9C15.5 11.9 14.2 13.2 12.6 13.2C10.9 13.2 9.7 12 9.7 10.4C9.7 9.4 10.1 8.7 10.6 8z")), CD = /* @__PURE__ */ l("medium", m("M5.7 2.5H18.3A3.2 3.2 0 0 1 21.5 5.7V18.3A3.2 3.2 0 0 1 18.3 21.5H5.7A3.2 3.2 0 0 1 2.5 18.3V5.7A3.2 3.2 0 0 1 5.7 2.5z"), m("M6.02 6.97H9.29L12.14 13.52L14.9 6.97H17.89V7.35C17.51 7.49 17.23 7.63 17.23 8.11V15.99C17.23 16.56 17.51 16.75 17.89 16.85V17.23H14.19V16.85C14.76 16.75 14.99 16.47 14.99 15.9V8.58L11.38 17.23H11L7.58 9.15V15.71C7.58 16.37 7.82 16.75 8.3 16.85V17.23H6.02V16.85C6.49 16.75 6.68 16.37 6.68 15.71V8.2C6.68 7.73 6.49 7.44 6.02 7.35zM22.45 9.34H21.79C19.51 9.44 17.89 10.96 17.89 13.33C17.89 15.71 19.51 17.42 21.98 17.42H22.45V15.71H21.5C20.45 15.42 19.79 14.57 19.7 12.86H22.45V12.19H19.7C19.79 10.67 20.55 9.82 21.5 9.77H22.45z")), wD = /* @__PURE__ */ l("substack", m("M3.25 2H20.75V4.35H3.25zM3.25 6.5H20.75V8.85H3.25zM3.25 11H20.75V22L12 17.15L3.25 22z")), TD = /* @__PURE__ */ l("wordpress", h(1.1, "M12 2.55A9.45 9.45 0 1 0 12 21.45A9.45 9.45 0 1 0 12 2.55z") + h(.8, "M4.5 7.25H7.4M9.45 7.25H14.1") + m("M3.4 8.4L4.6 7.5H6.2L9.7 17.4L11.7 11.6L10.3 7.5H13.3L16.5 17.4L18 12.6C18.4 11.2 17.9 10.3 17.3 9.2C16.7 8.3 16.3 7.6 16.3 6.9C16.3 5.9 17.1 5.3 18.1 5.3L19.9 7.9C20.05 9 20 9.8 19.5 11.3L16.5 19.8L14.9 21L12.1 12.9L9.4 21L8.1 20z")), ED = /* @__PURE__ */ l("ghost-logo", m("M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2zM11.6 4C14.4 3.8 16 4.7 17.2 6.2L19.2 8.8C20.1 10 20.4 11.2 20.35 12.4C20.3 14.3 19.4 15.6 17.5 16.8L14.8 18.6C13.5 19.4 12 20 10.6 20C7.2 20 4.3 17 4.3 13.4C4.3 12.2 4.7 11.4 4.8 10.2C5.2 6.5 7.7 4.2 11.6 4z")), eO = /* @__PURE__ */ l("blogger", m("M4 2.5H20A1.5 1.5 0 0 1 21.5 4V20A1.5 1.5 0 0 1 20 21.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5z"), m("M9.53 5.64H12.33A3.8 3.8 0 0 1 16.13 9.44C16.13 10.1 16.37 10.48 17.04 10.48H17.51A.9 .9 0 0 1 18.41 11.38V14.47A3.89 3.89 0 0 1 14.52 18.36H9.53A3.89 3.89 0 0 1 5.64 14.47V9.53A3.89 3.89 0 0 1 9.53 5.64z"), h(1.5, "M9.6 9.6H12.4M9.6 14.45H14.35")), tO = /* @__PURE__ */ l("feedly", m("M10.16 3.5A2.6 2.6 0 0 1 13.84 3.5L21.26 10.96A2.75 2.75 0 0 1 21.26 14.84L15.98 20.12A3 3 0 0 1 13.86 21H10.14A3 3 0 0 1 8.02 20.12L2.74 14.84A2.75 2.75 0 0 1 2.74 10.96zM11.86 7.04A.2 .2 0 0 1 12.14 7.04L13.46 8.36A.2 .2 0 0 1 13.46 8.64L7.87 14.23A.4 .4 0 0 1 7.58 14.35H6.81A.4 .4 0 0 1 6.48 14.18L5.85 13.29A.2 .2 0 0 1 5.87 13.03zM11.86 11.74A.2 .2 0 0 1 12.14 11.74L13.46 13.06A.2 .2 0 0 1 13.46 13.34L10.22 16.58A.4 .4 0 0 1 9.93 16.7H9.16A.4 .4 0 0 1 8.83 16.53L8.2 15.64A.2 .2 0 0 1 8.22 15.38zM11.86 16.44A.2 .2 0 0 1 12.14 16.44L13.46 17.76A.2 .2 0 0 1 13.46 18.04L12.57 18.93A.4 .4 0 0 1 12.28 19.05H11.72A.4 .4 0 0 1 11.43 18.93L10.54 18.04A.2 .2 0 0 1 10.54 17.76z")), nO = /* @__PURE__ */ l("dev-to", m("M2 6.1H22V17.9H2z"), m("M6 9.05H8.1C9.1 9.05 9.6 9.7 9.6 10.6V13.8C9.6 14.8 9.1 15.4 8.1 15.4H6zM7.15 10.2V14.25H7.8C8.25 14.25 8.45 14.05 8.45 13.6V10.85C8.45 10.4 8.25 10.2 7.8 10.2zM13.4 9.05V10.2H11.45V11.65H12.65V12.8H11.45V14.25H13.4V15.4H11.1C10.6 15.4 10.3 15.1 10.3 14.6V9.85C10.3 9.35 10.6 9.05 11.1 9.05zM13.95 9.05H15.15L16.4 13.2L17.65 9.05H18.85L17.3 14.6C17 15.65 15.8 15.65 15.5 14.6z")), rO = /* @__PURE__ */ l("hashnode", m("M8.25 3.55A5.3 5.3 0 0 1 15.75 3.55L20.45 8.25A5.3 5.3 0 0 1 20.45 15.75L15.75 20.45A5.3 5.3 0 0 1 8.25 20.45L3.55 15.75A5.3 5.3 0 0 1 3.55 8.25zM12 8.7A3.3 3.3 0 1 0 12 15.3A3.3 3.3 0 1 0 12 8.7z")), iO = /* @__PURE__ */ l("hacker-news", m("M2.5 2.5H21.5V21.5H2.5z"), m("M7.9 7.1H9.55L12 12.05L14.45 7.1H16L12.65 13.3V17.3H11.3V13.25z")), aO = /* @__PURE__ */ l("product-hunt", m("M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2z"), m("M8.5 7H13.35A3.5 3.5 0 0 1 13.35 14H10.5V17H8.5zM10.5 9V12H13.3A1.5 1.5 0 0 0 13.3 9z")), oO = /* @__PURE__ */ l("dribbble", h(1.5, "M12 2.75A9.25 9.25 0 1 0 12 21.25A9.25 9.25 0 1 0 12 2.75z") + h(1.45, "M8.6 3.4C12.1 7.7 14.7 12.7 16 20.3M3 11C9.4 11.1 15.1 9.6 18.6 5.75M5.7 18.4C8.5 14 13.6 11.3 21 12.75", "flat")), sO = /* @__PURE__ */ l("behance", m("M2 5.4H7.9C10.4 5.4 11.7 6.5 11.7 8.5C11.7 9.9 11.1 10.8 10.1 11.35C11.5 11.9 12.25 13 12.25 14.5C12.25 16.9 10.5 18.4 7.9 18.4H2zM4.7 7.65V10.65H7.4C8.6 10.65 9.15 10.1 9.15 9.15C9.15 8.2 8.6 7.65 7.4 7.65zM4.7 12.65V16.2H7.5C8.9 16.2 9.6 15.6 9.6 14.4C9.6 13.2 8.9 12.65 7.5 12.65zM15.05 6.3H20.05V7.55H15.05zM22 14.3H15.55C15.6 15.8 16.3 16.7 17.7 16.7C18.7 16.7 19.4 16.3 19.75 15.5H21.85C21.3 17.6 19.9 18.65 17.6 18.65C14.8 18.65 13.1 16.8 13.1 13.7C13.1 10.6 14.9 8.75 17.6 8.75C20.6 8.75 22.1 11 22 14.3zM15.55 12.7H19.55C19.45 11.4 18.8 10.7 17.6 10.7C16.4 10.7 15.7 11.4 15.55 12.7z")), cO = /* @__PURE__ */ l("deviantart", m("M14.4 2H18.2V5.7L14.5 12.6L14.85 13H18.2V18H12.1L11.5 18.4L9.9 21.6L9.6 22H5.8V18.3L9.5 11.4L9.15 11H5.8V6H11.9L12.5 5.6L14.1 2.4z")), lO = /* @__PURE__ */ l("artstation", m("M8.1 6.1L12.7 13.9H3.55zM9.8 3.2H13.26A2 2 0 0 1 14.98 4.19L21.88 15.9A1.6 1.6 0 0 1 21.89 17.51L20 20.8zM2 16.8H14.35L16.65 20.8H5.38A1.8 1.8 0 0 1 3.83 19.91z")), uO = /* @__PURE__ */ l("pixiv", m("M6.3 2.5H17.7A3.8 3.8 0 0 1 21.5 6.3V17.7A3.8 3.8 0 0 1 17.7 21.5H6.3A3.8 3.8 0 0 1 2.5 17.7V6.3A3.8 3.8 0 0 1 6.3 2.5z"), m("M12.38 6.82A4.89 4.89 0 1 0 12.38 16.61A4.89 4.89 0 1 0 12.38 6.82zM12.38 9.15A2.57 2.57 0 1 0 12.38 14.28A2.57 2.57 0 1 0 12.38 9.15z") + m("M7.54 7.06A.28 .28 0 0 1 7.82 6.78H8.61A.28 .28 0 0 1 8.86 6.91L9.91 8.58V17.51A.28 .28 0 0 1 9.63 17.8H7.82A.28 .28 0 0 1 7.54 17.51z")), dO = /* @__PURE__ */ l("flickr", m("M6.45 7.55A4.45 4.45 0 1 0 6.45 16.45A4.45 4.45 0 1 0 6.45 7.55zM17.55 7.55A4.45 4.45 0 1 0 17.55 16.45A4.45 4.45 0 1 0 17.55 7.55z")), fO = /* @__PURE__ */ l("unsplash", m("M8.25 2H15.75V7.65H8.25zM2 10.75H8.25V16.4H15.75V10.75H22V22H2z")), pO = /* @__PURE__ */ l("pexels", m("M3.8 2.5H20.2A1.3 1.3 0 0 1 21.5 3.8V20.2A1.3 1.3 0 0 1 20.2 21.5H3.8A1.3 1.3 0 0 1 2.5 20.2V3.8A1.3 1.3 0 0 1 3.8 2.5z"), m("M9.01 7.82H13.24A3.09 3.09 0 0 1 13.71 13.95V16.18H9.01zM10.24 9.06V14.95H12.48V12.71H13.24A1.85 1.85 0 0 0 13.24 9.06z")), mO = /* @__PURE__ */ l("goodreads", m("M11.3 4.35A5.25 5.15 0 1 0 11.3 14.65A5.25 5.15 0 1 0 11.3 4.35zM12.72 5.84A3.05 4 20 1 0 9.98 13.36A3.05 4 20 1 0 12.72 5.84z") + m("M14 5.4L15.5 2.7A1.25 1.25 0 1 1 17.5 4.15L15 6.4z") + h(1.7, "M8.7 13.7C8.1 14.6 6.95 15.6 6.95 16.5C6.95 17.2 7.4 17.3 8.2 17.25C10.5 17.1 15.35 16.6 15.35 19.3C15.35 21 13.7 21.2 12.2 21.15C10 21.05 8.6 21 6.95 21.1")), hO = /* @__PURE__ */ l("youtube", m("M12 4.95C15.5 4.95 17.8 5.05 19.2 5.25C20.6 5.5 21.4 6.3 21.6 7.7C21.85 9 22 10.4 22 12C22 13.6 21.85 15 21.6 16.3C21.4 17.7 20.6 18.5 19.2 18.75C17.8 18.95 15.5 19.05 12 19.05C8.5 19.05 6.2 18.95 4.8 18.75C3.4 18.5 2.6 17.7 2.4 16.3C2.15 15 2 13.6 2 12C2 10.4 2.15 9 2.4 7.7C2.6 6.3 3.4 5.5 4.8 5.25C6.2 5.05 8.5 4.95 12 4.95zM10 9L15.2 12L10 15z")), gO = /* @__PURE__ */ l("youtube-music", m("M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2zM12 5.85A6.15 6.15 0 1 0 12 18.15A6.15 6.15 0 1 0 12 5.85zM12 6.95A5.05 5.05 0 1 0 12 17.05A5.05 5.05 0 1 0 12 6.95zM10.1 9.05L15.2 12L10.1 14.95z")), _O = /* @__PURE__ */ l("youtube-shorts", m("M7.45 14.2L6.15 13.6C4.7 12.9 4 11.6 4 10.3C4 8.9 4.7 7.6 6 6.9L14.3 2.45C16.1 1.55 18.3 2.1 19.4 4C20.5 6 19.8 8.1 18 9.1L16.55 9.8L17.85 10.4C19.3 11.1 20 12.4 20 13.7C20 15.1 19.3 16.4 18 17.1L9.7 21.55C7.9 22.45 5.7 21.9 4.6 20C3.5 18 4.2 15.9 6 14.9zM10 9.35L15 12L10 14.65z")), vO = /* @__PURE__ */ l("twitch", m("M6.95 2H20.55V12L14.15 18.45H11.3L7.75 22V18.45H3.45V5.55zM7.75 3.45H19.1V11.3L16.25 14.15H13.45L10.95 16.65V14.15H7.75zM11.6 5.95H13.05V10.2H11.6zM15.55 5.95H17V10.2H15.55z")), yO = /* @__PURE__ */ l("kick", m("M3.15 2H9.8V6.45H12.05V4.25H14.25V2H20.85V8.65H18.65V10.9H16.4V13.1H18.65V15.35H20.85V22H14.25V19.75H12.05V17.55H9.8V22H3.15z")), bO = /* @__PURE__ */ l("vimeo", m("M2 8C3.5 6.7 5.3 5 6.4 4.1C8.8 2.4 10.4 4 10.9 7.3C11.4 10.4 12 14.4 13.1 14.4C13.9 14.4 15.9 11.6 16.3 9.6C16.6 7.9 15.4 7.3 13.5 7.95C14.5 4.7 16.5 3.2 19 3.35C21 3.5 22 4.9 22 7.3C22 11.6 14.4 20.65 11 20.65C8.9 20.65 8.3 17.8 7.6 15.4C6.7 12.1 5.9 8.2 4.6 8.2C4.2 8.2 3.6 8.6 2.9 9.1z")), xO = /* @__PURE__ */ l("dailymotion", h(1, "M3.5 2.5H11.05A9.5 9.5 0 0 1 11.05 21.5H8.65L5.1 17.95V14.95H11.05A2.95 2.95 0 0 0 11.05 9.05H7L3.5 5.6zL7 5.85H11.05A6.15 6.15 0 0 1 11.05 18.15H8.65L5.1 14.95M7 5.85V9.05M8.65 18.15V21.5")), SO = /* @__PURE__ */ l("bilibili", h(2.2, "M6.6 7H17.4A3.5 3.5 0 0 1 20.9 10.5V16.3A3.5 3.5 0 0 1 17.4 19.8H6.6A3.5 3.5 0 0 1 3.1 16.3V10.5A3.5 3.5 0 0 1 6.6 7zM6.95 4.2L9.4 6.6M17.05 4.2L14.6 6.6M8.7 12.4V13.3M15.3 12.4V13.3")), CO = /* @__PURE__ */ l("netflix", m("M6.5 2H10.4V21.65C9 21.7 7.8 21.8 6.5 22z") + m("M13.6 2H17.5V22H13.6z"), m("M6.5 2H10.4L17.5 22L13.45 21.65z") + h(1.6, "M6.5 2H10.4L17.5 22L13.45 21.65z", "flat"), m("M6.5 2H10.4L17.5 22L13.45 21.65z")), wO = /* @__PURE__ */ l("plex", m("M2 9.15H3.5V9.65C4 9.25 4.6 9.05 5.3 9.05C7 9.05 8.1 10.3 8.1 12C8.1 13.7 7 14.9 5.3 14.9C4.65 14.9 4.1 14.7 3.65 14.4V15.4C3.65 16.3 3 16.7 2 16.6zM5 10.6A1.4 1.4 0 1 0 5 13.4A1.4 1.4 0 1 0 5 10.6zM8.65 7.3H10.25V12.6C10.25 13.3 10.5 13.8 11 14.3C10.7 14.7 10.3 14.9 9.9 14.9C9.1 14.9 8.65 14.3 8.65 13.4zM16.4 12.45H12.45C12.6 13.2 13.1 13.6 13.9 13.6C14.3 13.6 14.6 13.4 14.85 13.1H16.2C15.9 14.2 15.1 14.9 13.8 14.9C12.1 14.9 10.8 13.7 10.8 12C10.8 10.3 12 9.05 13.7 9.05C15.5 9.05 16.6 10.4 16.4 12.45zM12.5 11.4H14.95C14.8 10.7 14.4 10.4 13.7 10.4C13 10.4 12.6 10.7 12.5 11.4zM16.5 9.15H18.2L20 11.95L18.2 14.75H16.5L18.2 11.95zM20.15 9.15H22L20.45 11.4L19.4 10.1zM20.45 12.5L21.95 14.3C21.4 15 20.5 15.1 19.9 14.3L19.4 13.7z")), TO = /* @__PURE__ */ l("jellyfin", m("M12 2C14.4 2 22.9 17.4 21.75 19.8C20.6 22.1 15 22 12 22C9 22 3.4 22.1 2.25 19.8C1.1 17.4 9.6 2 12 2zM12 6C13.5 6 19.3 16.2 18.55 17.65C17.8 19.1 14 19.1 12 19.1C10 19.1 6.2 19.1 5.45 17.65C4.7 16.2 10.5 6 12 6zM12 9.7C12.8 9.7 15.8 14.9 15.4 15.6C15 16.35 13 16.35 12 16.35C11 16.35 9 16.35 8.6 15.6C8.2 14.9 11.2 9.7 12 9.7z")), EO = /* @__PURE__ */ l("crunchyroll", m("M22 12.4A10 10 0 1 0 12.6 22A8.82 8.82 0 1 1 22 12.4zM16.85 6.75A7.5 7.5 0 1 0 20.7 12.1A3.42 3.42 0 1 1 16.85 6.75z")), ek = /* @__PURE__ */ l("imdb", m("M3.7 6H20.3A1.7 1.7 0 0 1 22 7.7V16.3A1.7 1.7 0 0 1 20.3 18H3.7A1.7 1.7 0 0 1 2 16.3V7.7A1.7 1.7 0 0 1 3.7 6z"), m("M3.65 8.7H5.25V15.3H3.65zM6.15 8.7H8L8.5 11.9L9 8.7H10.85V15.3H9.5V11.2L8.95 15.3H8.05L7.5 11.2V15.3H6.15zM11.75 8.7H13.9C15.1 8.7 15.65 9.3 15.65 10.5V13.5C15.65 14.7 15.1 15.3 13.9 15.3H11.75zM13.2 9.9V14.1H13.5C14 14.1 14.15 13.9 14.15 13.4V10.6C14.15 10.1 14 9.9 13.5 9.9zM16.55 8.7H18V10.65C18.3 10.4 18.6 10.3 19 10.3C19.9 10.3 20.35 10.8 20.35 11.8V13.8C20.35 14.9 19.9 15.4 19 15.4C18.6 15.4 18.2 15.2 17.9 14.85L17.8 15.3H16.55zM18 11.6V14.1H18.4C18.75 14.1 18.9 13.95 18.9 13.6V12.1C18.9 11.75 18.75 11.6 18.4 11.6z")), tk = /* @__PURE__ */ l("letterboxd", m("M5.7 8.3A3.7 3.7 0 1 0 5.7 15.7A3.7 3.7 0 1 0 5.7 8.3zM12 8.3A3.7 3.7 0 1 0 12 15.7A3.7 3.7 0 1 0 12 8.3zM18.3 8.3A3.7 3.7 0 1 0 18.3 15.7A3.7 3.7 0 1 0 18.3 8.3z")), nk = /* @__PURE__ */ l("trakt", m("M8.2 2.5H15.8C19.8 2.5 21.5 4.2 21.5 8.2V15.8C21.5 19.8 19.8 21.5 15.8 21.5H8.2C4.2 21.5 2.5 19.8 2.5 15.8V8.2C2.5 4.2 4.2 2.5 8.2 2.5z"), h(1.05, "M15.75 4.83H8.2A3.37 3.37 0 0 0 4.83 8.2V15.8A3.37 3.37 0 0 0 8.2 19.17H15.8A3.37 3.37 0 0 0 19.17 15.8V14.95", "flat") + h(1.25, "M7.56 10.08L12.74 15.26L24.35 3.64M8.68 8.96L12.38 12.65L22.92 2.12", "flat")), rk = /* @__PURE__ */ l("apple-music", m("M8.2 2.5H15.8C19.8 2.5 21.5 4.2 21.5 8.2V15.8C21.5 19.8 19.8 21.5 15.8 21.5H8.2C4.2 21.5 2.5 19.8 2.5 15.8V8.2C2.5 4.2 4.2 2.5 8.2 2.5z"), m("M10.1 6.45L15.65 5.35C16.15 5.25 16.45 5.5 16.45 6V15.1C16.45 16.4 15.6 17 14.25 17C13 17 12.65 16.2 12.65 15.6C12.65 14.6 13.4 14 14.5 13.8L14.85 13.7C15.2 13.6 15.3 13.45 15.3 13.1V9.05C15.3 8.65 15.1 8.5 14.75 8.6L10.8 9.4C10.4 9.5 10.3 9.65 10.3 10V16.4C10.3 17.7 9.3 18.35 7.95 18.35C6.65 18.35 6.25 17.6 6.25 16.9C6.25 15.9 7 15.3 8.2 15.1L8.7 15C9.05 14.9 9.2 14.75 9.2 14.4V7.5C9.2 6.8 9.5 6.55 10.1 6.45z")), ik = /* @__PURE__ */ l("soundcloud", h(1, "M2.5 12.5V15.2M4.45 11.6V16M6.4 10.4V16M8.35 10V16M10.3 9.3V16") + m("M11.75 8.55C11.75 8.2 11.9 8.05 12.2 7.9C12.9 7.6 13.5 7.5 14.2 7.5C16.6 7.5 18.4 9.1 18.6 11.15C18.8 11.05 19 11 19.25 11A2.75 2.75 0 0 1 19.25 16.5H12.2C11.9 16.5 11.75 16.3 11.75 16z")), ak = /* @__PURE__ */ l("bandcamp", m("M8.2 6.4H22L15.8 17.6H2z")), ok = /* @__PURE__ */ l("tidal", m("M5.33 5.34L8.66 8.67L5.33 12L2 8.67zM12 5.34L15.33 8.67L12 12L8.67 8.67zM18.67 5.34L22 8.67L18.67 12L15.34 8.67zM12 12L15.33 15.33L12 18.66L8.67 15.33z")), sk = /* @__PURE__ */ l("last-fm", h(2.1, "M10.45 15.35C9.5 16.2 8.3 16.5 7.1 16.5C4.4 16.5 3.2 14.8 3.2 12C3.2 9.2 4.5 7.5 7.3 7.5C10.2 7.5 11.1 9.5 11.8 11.9C12.7 14.9 13.6 16.5 17.1 16.5C19.5 16.5 20.85 15.7 20.85 14.2C20.85 12.5 19.4 12.2 17.7 11.8C16 11.4 14.95 10.9 14.95 9.55C14.95 8.2 15.9 7.45 17.7 7.45C19.6 7.45 20.6 8 20.8 9.45", "flat")), ck = /* @__PURE__ */ l("audible", m("M2 10.3L12 16.4L22 10.3V12L12 18.15L2 12zM4.2 9.9C6 7.4 8.8 5.85 12 5.85C15.3 5.85 18.1 7.45 19.85 9.95L18.35 10.95C16.6 8.6 14 7.15 11.2 7.15C8.6 7.15 6.1 8.1 4.2 9.9zM6.7 11.45C7.9 9.8 9.8 8.7 12 8.7C14.2 8.7 16.2 9.85 17.45 11.55L15.95 12.5C14.7 10.8 13 9.95 11.1 9.95C9.5 9.95 8 10.45 6.7 11.45zM9.1 13.05C9.7 12.1 10.8 11.55 12 11.55C13.3 11.55 14.3 12.2 15 13.1L13.45 14.05C12.7 13 11.9 12.6 10.9 12.6C10.2 12.6 9.6 12.75 9.1 13.05z")), lk = /* @__PURE__ */ l("apple-podcasts", m("M8.2 2.5H15.8C19.8 2.5 21.5 4.2 21.5 8.2V15.8C21.5 19.8 19.8 21.5 15.8 21.5H8.2C4.2 21.5 2.5 19.8 2.5 15.8V8.2C2.5 4.2 4.2 2.5 8.2 2.5z"), h(1.05, "M9.86 17.18A6.22 6.22 0 1 1 14.14 17.18M9.67 14.71A4.09 4.09 0 1 1 14.33 14.71", "flat") + m("M12 9.06A1.57 1.57 0 1 0 12 12.19A1.57 1.57 0 1 0 12 9.06zM12 12.86C10.86 12.86 10.24 13.24 10.29 14.28C10.39 15.8 10.76 17.6 10.96 18.36C11.15 19.03 11.53 19.22 12 19.22C12.48 19.22 12.86 19.03 13.05 18.36C13.24 17.6 13.61 15.8 13.71 14.28C13.76 13.24 13.14 12.86 12 12.86z")), uk = /* @__PURE__ */ l("shazam", m("M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2z"), h(2.3, "M10.35 6.2L7.66 8.91A3.45 3.45 0 0 0 12.54 13.79L14.2 12.1M13.65 17.8L16.34 15.09A3.45 3.45 0 0 0 11.46 10.21L9.8 11.9")), dk = /* @__PURE__ */ l("patreon", m("M12.2 2C17 2 21.05 4.3 21.05 8.2C21.05 11.4 18.8 13.3 16.2 14C13.6 14.7 12.6 15.7 11.7 17.8C10.8 20 9.6 22 7.2 22C4.6 22 2.9 18.6 2.9 12C2.9 5.3 6.5 2 12.2 2z")), fk = /* @__PURE__ */ l("ko-fi", m("M12 4.25C15 4.25 16.9 4.3 18 4.5C20.6 5 22 6.9 22 9.5C22 12.1 20.3 14 17.6 14.45C16.7 17.6 14.3 19.8 10.5 19.8C8.3 19.8 6.4 19.6 4.9 18C2.7 15.7 2.05 12.7 2.05 9.3C2.05 6.8 3.2 5 5.7 4.5C7.5 4.2 9 4.25 12 4.25zM12 5.85C9 5.85 7.5 5.85 6.2 6.1C4.5 6.45 3.7 7.6 3.7 9.4C3.7 12.3 4.2 14.8 5.9 16.7C7.1 18 8.6 18.1 10.4 18.1C13.9 18.1 16.1 16 16.3 12.85H17.2C19.2 12.85 20.4 11.5 20.4 9.5C20.4 7.6 19.4 6.5 17.7 6.15C16.6 5.9 15 5.85 12 5.85zM10.15 9C9.6 8.3 8.9 7.9 8.1 7.9C6.6 7.9 5.7 9 5.7 10.6C5.7 12.9 8 14.4 10.15 15.6C12.3 14.4 14.6 12.9 14.6 10.6C14.6 9 13.7 7.9 12.2 7.9C11.4 7.9 10.7 8.3 10.15 9zM16.4 8.3C16.4 8 16.55 7.85 16.85 7.85C18 7.85 18.65 8.4 18.65 9.5C18.65 10.6 18 11.15 16.85 11.15C16.55 11.15 16.4 11 16.4 10.7z")), pk = /* @__PURE__ */ l("buy-me-a-coffee", h(1.1, "M16.95 5.8L16.4 3.9C16.1 2.8 14 2.55 12 2.55C9.5 2.55 7.35 2.9 7.35 3.55C7.35 4.2 9.5 4.55 12 4.55L14.5 4.4M6.6 6.1C8.3 6.4 10 6.5 12 6.5C14 6.5 15.7 6.4 17.4 6.1C18 6 18.4 7 18.4 7.9C18.4 8.6 17.9 8.75 17.3 8.85C13.8 9.3 10.2 9.3 6.7 8.85C6.1 8.75 5.6 8.6 5.6 7.9C5.6 7 6 6 6.6 6.1zM7.3 10.7L8.45 20C8.6 21 9.2 21.45 10.2 21.45H13.8C14.8 21.45 15.4 21 15.55 20L16.8 9.3") + m("M9 11.75C10.5 12.05 11.6 11.7 12.6 11.3C13.5 10.95 14.2 10.85 15.05 10.9L14.15 19C14.05 19.6 13.8 19.85 13.3 19.85H10.7C10.2 19.85 9.95 19.6 9.85 19z")), mk = /* @__PURE__ */ l("open-collective", m("M17.7 3.75A10 10 0 1 0 17.7 20.25L15.1 17.65A6.45 6.45 0 1 1 15.1 6.35zM20.2 6.3A10 10 0 0 1 20.2 17.7L17.65 15.15A6.45 6.45 0 0 0 17.65 8.85z")), hk = /* @__PURE__ */ l("github-sponsors", h(1.85, "M12 7.95C11.5 6 9.6 4.2 7.3 4.2C4.7 4.2 2.93 6.3 2.93 8.9C2.93 13.2 7 17 12 19.7C17 17 21.07 13.2 21.07 8.9C21.07 6.3 19.3 4.2 16.7 4.2C14.4 4.2 12.5 6 12 7.95z")), gk = /* @__PURE__ */ t({
	AcerIcon: () => CA,
	AlpineLinuxIcon: () => nA,
	AmdIcon: () => mA,
	AndroidIcon: () => bk,
	AndroidStudioIcon: () => cM,
	AppleLogoIcon: () => vk,
	ArcLogoIcon: () => hj,
	ArchLinuxIcon: () => wk,
	ArduinoIcon: () => vA,
	ArmIcon: () => gA,
	AsusIcon: () => SA,
	BaiduIcon: () => xj,
	BeatsIcon: () => rj,
	BingIcon: () => yj,
	BraveIcon: () => mj,
	CiscoIcon: () => ij,
	CorsairIcon: () => TA,
	DebianIcon: () => Sk,
	DellIcon: () => bA,
	DuckduckgoIcon: () => vj,
	EclipseIcon: () => lM,
	ElementaryIcon: () => sA,
	EmacsIcon: () => iM,
	FedoraIcon: () => Ck,
	FirefoxIcon: () => uj,
	FreeBsdIcon: () => cA,
	GentooIcon: () => iA,
	GnomeIcon: () => dA,
	GoogleChromeIcon: () => lj,
	GoogleIcon: () => cj,
	HomeAssistantIcon: () => uA,
	HpIcon: () => xA,
	HuaweiIcon: () => EA,
	IbmIcon: () => aj,
	IntelIcon: () => pA,
	IntellijIdeaIcon: () => Tj,
	JetbrainsIcon: () => wj,
	KaliLinuxIcon: () => rA,
	KdeIcon: () => fA,
	LgIcon: () => yA,
	LinuxIcon: () => yk,
	LinuxMintIcon: () => Tk,
	LogitechIcon: () => wA,
	ManjaroIcon: () => Ek,
	MicrosoftEdgeIcon: () => fj,
	MotorolaIcon: () => nj,
	NeovimIcon: () => nM,
	NixOsIcon: () => eA,
	NotepadPlusPlusIcon: () => uM,
	NvidiaIcon: () => hA,
	ObsStudioIcon: () => dM,
	OneplusIcon: () => tj,
	OpenSuseIcon: () => oA,
	OperaIcon: () => pj,
	OracleIcon: () => oj,
	PopOsIcon: () => aA,
	PycharmIcon: () => eM,
	QualcommIcon: () => _A,
	RaspberryPiIcon: () => lA,
	RedHatIcon: () => tA,
	RiderIcon: () => tM,
	SafariIcon: () => dj,
	SapIcon: () => sj,
	SublimeTextIcon: () => aM,
	TorBrowserIcon: () => _j,
	UbuntuIcon: () => xk,
	VimIcon: () => rM,
	VisualStudioIcon: () => Cj,
	VivaldiIcon: () => gj,
	VlcIcon: () => fM,
	VsCodeIcon: () => Sj,
	WebstormIcon: () => Ej,
	WindowsLogoIcon: () => _k,
	XcodeIcon: () => sM,
	XiaomiIcon: () => ej,
	YandexIcon: () => bj,
	ZedIcon: () => oM
}), _k = /* @__PURE__ */ l("windows-logo", m("M2.5 2.8A.3 .3 0 0 1 2.8 2.5L11.15 2.5A.3 .3 0 0 1 11.45 2.8L11.45 11.15A.3 .3 0 0 1 11.15 11.45L2.8 11.45A.3 .3 0 0 1 2.5 11.15zM12.55 2.8A.3 .3 0 0 1 12.85 2.5L21.2 2.5A.3 .3 0 0 1 21.5 2.8L21.5 11.15A.3 .3 0 0 1 21.2 11.45L12.85 11.45A.3 .3 0 0 1 12.55 11.15zM2.5 12.85A.3 .3 0 0 1 2.8 12.55L11.15 12.55A.3 .3 0 0 1 11.45 12.85L11.45 21.2A.3 .3 0 0 1 11.15 21.5L2.8 21.5A.3 .3 0 0 1 2.5 21.2zM12.55 12.85A.3 .3 0 0 1 12.85 12.55L21.2 12.55A.3 .3 0 0 1 21.5 12.85L21.5 21.2A.3 .3 0 0 1 21.2 21.5L12.85 21.5A.3 .3 0 0 1 12.55 21.2z")), vk = /* @__PURE__ */ l("apple-logo", m("M12.2 7.75c1.05 0 2.2-.95 3.95-.9 1.35.05 2.65.65 3.45 1.95-1.35.8-2.1 2.15-2.1 3.75 0 1.9 1.05 3.45 2.65 4.1-.3.9-.85 1.95-1.5 2.9-.85 1.25-1.75 2.45-3.1 2.45s-1.75-.8-3.25-.8-2 .8-3.3.8-2.35-1.35-3.2-2.55C4.4 17.25 3.9 14.8 3.9 12.95c0-3.9 2.5-6.05 5-6.05 1.4 0 2.4.85 3.3.85zM16 2c.1 1.2-.35 2.35-1.05 3.15-.75.9-1.8 1.55-2.95 1.45-.1-1.15.4-2.35 1.05-3.05C13.8 2.7 15 2.05 16 2z")), yk = /* @__PURE__ */ l("linux", m("M12 2C12.96 1.93 13.94 2.2 14.6 2.9C15.22 3.55 15.23 4.52 15.4 5.4C15.59 6.35 15.3 7.38 15.6 8.3C15.93 9.33 16.86 10.06 17.4 11C17.92 11.91 18.54 12.78 18.75 13.8C18.9 14.52 18.59 15.3 18.8 16C18.91 16.39 19.13 16.73 19.3 17.1C19.57 17.68 20.17 18.17 20.1 18.8C20.02 19.58 19.1 19.89 18.5 20.4C17.9 20.91 17.37 21.58 16.6 21.75C15.99 21.89 15.34 21.91 14.8 21.6C14.47 21.41 14.33 20.99 14 20.8C13.41 20.46 12.68 20.7 12 20.7C11.32 20.7 10.6 20.48 10 20.8C9.58 21.02 9.44 21.64 9 21.8C8.41 22.02 7.81 21.55 7.2 21.4C6.15 21.15 4.74 21.53 4.2 20.6C3.99 20.24 3.95 19.81 3.9 19.4C3.8 18.64 3.63 17.81 4.1 17.2C4.45 16.75 5.22 16.82 5.6 16.4C6.15 15.78 5.85 14.79 6.1 14C6.43 12.94 6.96 11.97 7.5 11C8.05 10.02 9.05 9.28 9.35 8.2C9.62 7.24 9.22 6.19 9.35 5.2C9.46 4.4 9.38 3.51 9.9 2.9C10.42 2.3 11.21 2.06 12 2z"), m("M9.9 8.75C10.38 9.42 11.17 9.82 12 9.8C12.86 9.78 13.65 9.33 14.1 8.6C14.49 9.36 14.85 10.12 15.2 10.9C15.56 11.71 16.33 12.43 16.2 13.3C16.13 13.77 15.81 14.17 15.6 14.6C15.28 15.27 14.82 15.89 14.6 16.6C14.42 17.18 14.53 17.84 14.3 18.4C14.15 18.76 13.95 19.1 13.7 19.4C13.17 19.66 12.59 19.79 12 19.8C11.38 19.81 10.76 19.67 10.2 19.4C10.17 18.92 10.07 18.45 9.9 18C9.6 17.22 8.75 16.76 8.4 16C8.14 15.43 7.94 14.83 7.9 14.2C7.84 13.22 8.36 12.32 8.7 11.4C9.03 10.49 9.44 9.6 9.9 8.75zM6.6 16.4C7.09 16.45 7.35 16.95 7.7 17.3C8.32 17.92 9.06 18.53 9.15 19.4C9.2 19.9 9.3 20.49 8.9 20.8C8.48 21.12 7.92 20.7 7.4 20.6C6.45 20.42 5.13 20.71 4.8 19.8C4.64 19.35 4.8 18.87 4.9 18.4C4.99 17.98 5.05 17.54 5.3 17.2C5.62 16.76 6.06 16.35 6.6 16.4zM16.1 16.6C16.51 16.51 16.88 16.89 17.3 16.95C17.6 17 17.92 16.9 18.2 17C18.91 17.26 19.4 17.97 19.2 18.7C19.05 19.24 18.35 19.37 17.9 19.7C17.37 20.09 16.96 20.78 16.3 20.8C15.85 20.82 15.38 20.75 15.1 20.4C14.72 19.92 15.26 19.29 15.4 18.7C15.59 17.92 15.32 16.77 16.1 16.6zM10.55 4.7a.8 1.05 0 1 0 0 2.1 .8 1.05 0 1 0 0-2.1zM12.95 4.7a.95 1.05 0 1 0 0 2.1 .95 1.05 0 1 0 0-2.1zM9.95 7.8C10.04 7.06 11.05 7.1 11.8 7.05C12.69 6.99 13.9 6.82 14 7.7C14.11 8.64 12.84 8.76 11.9 8.75C11.03 8.74 9.84 8.66 9.95 7.8z"), m("M10.7 5.45a.4 .5 0 1 0 0 1 .4 .5 0 1 0 0-1zM12.8 5.45a.45 .5 0 1 0 0 1 .45 .5 0 1 0 0-1z")), bk = /* @__PURE__ */ l("android", m("M2 17.8a10.05 10.05 0 0 1 20 0z") + h(1.85, "M5.95 7 8 10.5M18.05 7 16 10.5"), m("M7.4 13.2a1 1 0 1 0 0 2 1 1 0 1 0 0-2zM16.6 13.2a1 1 0 1 0 0 2 1 1 0 1 0 0-2z")), xk = /* @__PURE__ */ l("ubuntu", h(2.35, "M12.7 3.8a8.1 8.1 0 1 0 0 16.2 8.1 8.1 0 1 0 0-16.2z"), m("M4.9 7.6a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 1 0 0-7.8zM16.8 1.4a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 1 0 0-7.8zM16.25 14.85a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 1 0 0-7.8z"), m("M4.9 8.7a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 1 0 0-5.6zM16.8 2.5a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 1 0 0-5.6zM16.25 15.95a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 1 0 0-5.6z")), Sk = /* @__PURE__ */ l("debian", m("M13.1 21.95C11.5 21.8 9.95 21.27 8.6 20.4C7.17 19.48 5.99 18.21 5.2 16.7C4.44 15.25 4.12 13.63 4.1 12C4.08 10.42 4.33 8.83 5 7.4C5.68 5.94 6.68 4.64 8 3.7C9.24 2.81 10.68 2.2 12.2 2.1C13.66 2.01 15.13 2.31 16.4 3.05C17.53 3.71 18.5 4.63 19.1 5.8C19.6 6.79 19.82 7.89 19.8 9C19.77 10.36 19.36 11.68 18.6 12.8C17.98 13.72 17.23 14.58 16.2 15C15.25 15.39 14.19 15.47 13.2 15.2C12.2 14.93 11.28 14.36 10.7 13.5C10.18 12.74 9.94 11.82 10 10.9C10.06 10.06 10.35 9.24 10.9 8.6C11.45 7.96 12.16 7.43 13 7.35C13.96 7.26 14.9 7.65 15.5 8.4C14.82 8.18 14.1 8.15 13.4 8.3C12.73 8.45 12.05 8.67 11.6 9.2C11.18 9.7 11.01 10.35 11 11C10.99 11.68 11.21 12.34 11.6 12.9C12.02 13.49 12.6 13.95 13.3 14.15C14.06 14.37 14.87 14.21 15.6 13.9C16.4 13.56 17.03 12.93 17.5 12.2C18.06 11.31 18.21 10.25 18.2 9.2C18.19 8.19 18.01 7.17 17.5 6.3C17.04 5.51 16.41 4.83 15.6 4.4C14.69 3.92 13.63 3.9 12.6 3.95C11.33 4.01 10.09 4.35 9 5C7.82 5.7 6.87 6.71 6.2 7.9C5.57 9.03 5.27 10.31 5.2 11.6C5.13 12.82 5.3 14.04 5.7 15.2C6.14 16.47 6.9 17.6 7.8 18.6C9.22 20.19 11.06 21.35 13.1 21.95z")), Ck = /* @__PURE__ */ l("fedora", m("M12 2a10 10 0 0 1 0 20H4.4A2.4 2.4 0 0 1 2 19.6V12A10 10 0 0 1 12 2z"), h(1.65, "M16.4 9.75V9.3a2.33 2.33 0 0 0-4.66 0v6.15a2.9 2.9 0 1 1-2.9-2.9") + h(1.65, "M8.7 12.55h1.35M12 12.55h2.05", "flat") + m("M14.05 11.72a.83 .83 0 1 0 0 1.66 .83 .83 0 1 0 0-1.66z")), wk = /* @__PURE__ */ l("arch-linux", m("M12 2c2.9 6.4 6 13 10 20-2.6-1.6-5.2-2.8-7.8-3.3.5-2.8-.3-5-2.2-5s-2.7 2.2-2.2 5C7.2 19.2 4.6 20.4 2 22 5.8 15.4 9.1 8.7 12 2z"), m("M9.6 6.9c.7 1.2 1.6 2.2 2.9 2.9-1.5-.2-2.8-.7-3.9-1.5zM19.2 16.6c-.9-.7-1.9-1.1-3-1.3 1.5.9 2.9 2 4 3.3z")), Tk = /* @__PURE__ */ l("linux-mint", h(1.55, "M12 2.78a9.22 9.22 0 1 0 0 18.44 9.22 9.22 0 1 0 0-18.44z") + h(1.55, "M7.35 6.95v6.65a2.7 2.7 0 0 0 2.7 2.7h3.85a2.7 2.7 0 0 0 2.7-2.7V10a1.53 1.53 0 0 0-3.07 0v3.95M13.53 10a1.53 1.53 0 0 0-3.07 0v3.95", "flat")), Ek = /* @__PURE__ */ l("manjaro", m("M2.5 4.1A1.6 1.6 0 0 1 4.1 2.5L14.6 2.5L14.6 7.7L7.7 7.7L7.7 21.5L4.1 21.5A1.6 1.6 0 0 1 2.5 19.9zM9.4 9.4L14.6 9.4L14.6 21.5L9.4 21.5zM16.3 2.5L19.9 2.5A1.6 1.6 0 0 1 21.5 4.1L21.5 19.9A1.6 1.6 0 0 1 19.9 21.5L16.3 21.5z")), eA = /* @__PURE__ */ l("nix-os", m("M11.05 3.35L13.15 3.35L14.45 5.65L15.75 3.35L16.95 3.35L17.55 4.4L15.7 7.55L16.75 9.4L15.6 11.25zM19.02 6.85L20.07 8.67L18.72 10.95L21.37 10.92L21.97 11.96L21.36 13.01L17.7 12.98L16.63 14.81L14.45 14.74zM19.97 15.5L18.92 17.32L16.27 17.3L17.62 19.57L17.02 20.61L15.81 20.61L14 17.43L11.88 17.41L10.85 15.49zM12.95 20.65L10.85 20.65L9.55 18.35L8.25 20.65L7.05 20.65L6.45 19.6L8.3 16.45L7.25 14.6L8.4 12.75zM4.98 17.15L3.93 15.33L5.28 13.05L2.63 13.08L2.03 12.04L2.64 10.99L6.3 11.02L7.37 9.19L9.55 9.26zM4.03 8.5L5.08 6.68L7.73 6.7L6.38 4.43L6.98 3.39L8.19 3.39L10 6.57L12.12 6.59L13.15 8.51z")), tA = /* @__PURE__ */ l("red-hat", m("M6.45 8.9C6.44 7.51 6.85 6.11 7.9 5.2C8.2 4.94 8.51 4.64 8.9 4.55C9.49 4.42 10 5.18 10.6 5.15C11.19 5.12 11.62 4.5 12.2 4.4C13.1 4.25 13.95 4.76 14.8 5.1C15.82 5.51 16.98 5.79 17.6 6.7C18.09 7.42 18.04 8.35 18.2 9.2C18.36 10.04 18.86 10.9 18.55 11.7C18.34 12.22 17.99 12.68 17.5 12.95C16.97 13.25 16.31 13.14 15.7 13.15C14.58 13.18 13.48 12.98 12.4 12.7C11.14 12.37 9.93 11.85 8.8 11.2C7.95 10.72 6.73 10.55 6.5 9.6C6.44 9.37 6.45 9.13 6.45 8.9zM6 9.7C5.93 10.06 5.93 10.44 6 10.8C6.18 11.74 7.07 12.32 7.8 12.95C8.78 13.79 9.97 14.34 11.2 14.75C12.49 15.18 13.84 15.45 15.2 15.35C16.26 15.27 17.46 15.36 18.2 14.6C18.63 14.16 18.95 13.61 19 13C19.03 12.64 18.98 12.28 18.85 11.95C19.81 12.3 20.63 12.95 21.2 13.8C21.65 14.46 22.01 15.2 22 16C21.99 16.96 21.5 17.84 20.8 18.5C20.01 19.23 18.86 19.32 17.8 19.5C16.54 19.71 15.27 19.53 14 19.4C12.16 19.21 10.32 18.88 8.6 18.2C6.85 17.51 5.03 16.82 3.8 15.4C2.92 14.38 1.77 13.33 2 12C2.12 11.3 2.46 10.66 3 10.2C3.83 9.49 4.98 9.3 6 9.7z")), nA = /* @__PURE__ */ l("alpine-linux", m("M2 12L7 3.35L17 3.35L22 12L17 20.65L7 20.65z"), m("M4.65 13.55 10.25 7.95 15.9 13.6Q14.8 14.4 13.4 13.75L10.25 10.6 7.15 13.7Q5.7 14.4 4.65 13.55zM12.75 9.95 14.2 8.55 19.35 13.55Q18.1 14.4 16.65 13.75z")), rA = /* @__PURE__ */ l("kali-linux", m("M1.9 3.9C3.71 3.54 5.57 3.47 7.4 3.7C9.42 3.95 11.39 4.56 13.2 5.5L12.75 6.4C11.02 5.69 9.23 5.12 7.4 4.7C5.59 4.28 3.75 4.02 1.9 3.9zM1.5 7.35C3.22 6.48 5.08 5.94 7 5.75C8.85 5.57 10.71 5.72 12.5 6.2L12.6 7.2C10.75 6.87 8.88 6.72 7 6.75C5.15 6.78 3.31 6.98 1.5 7.35zM3 10.6C4.21 9.61 5.56 8.8 7 8.2C8.81 7.45 10.74 7.04 12.7 7L12.9 8C11.04 8.16 9.2 8.5 7.4 9C5.89 9.42 4.42 9.95 3 10.6zM15.3 6.9C16.14 6.95 16.96 7.19 17.7 7.6C18.45 8.01 18.98 8.71 19.6 9.3C20.15 9.82 20.68 10.35 21.2 10.9L20 11.9C19.55 11.54 19.08 11.21 18.6 10.9C18.15 10.61 17.68 10.34 17.2 10.1L17.3 8.6L15.3 6.9zM16.5 13.2C17.49 13.11 18.5 13.28 19.4 13.7C20.23 14.09 20.96 14.66 21.5 15.4C22.04 16.13 22.39 17 22.5 17.9C22.02 17.13 21.41 16.46 20.7 15.9C20.12 15.45 19.49 15.05 18.8 14.8C18.06 14.54 17.28 14.42 16.5 14.45L16.5 13.2zM17.6 14.2C18.64 14.6 19.54 15.3 20.2 16.2C21 17.3 21.39 18.64 21.3 20C20.84 19.01 20.27 18.07 19.6 17.2C18.85 16.23 17.97 15.35 17 14.6L17.6 14.2z") + h(1.25, "M12.75 5.95 13.6 8.75M18.2 9.85C16.7 9 15.3 8.65 14.2 8.65c-3.2 0-3.3 5.15 0 5.15h2.5", "flat")), iA = /* @__PURE__ */ l("gentoo", m("M10.3 2.2C11.23 2.23 12.14 2.45 13 2.8C14.36 3.35 15.42 4.41 16.5 5.4C17.5 6.31 18.46 7.27 19.2 8.4C19.59 8.99 20.23 9.5 20.2 10.2C20.17 10.78 19.72 11.22 19.4 11.7C18.56 12.97 17.2 13.77 16 14.7C14.57 15.81 13.12 16.9 11.5 17.7C10.37 18.26 9.23 18.82 8 19.05C7.1 19.22 6.16 19.52 5.3 19.2C4.7 18.98 4.09 18.68 3.8 18.1C3.52 17.54 3.64 16.9 3.8 16.3C3.99 15.6 4.54 15.06 5 14.5C5.83 13.5 7.15 12.99 8 12C8.25 11.7 8.68 11.49 8.7 11.1C8.73 10.52 7.88 10.43 7.4 10.1C6.45 9.44 5.11 9.31 4.4 8.4C4.03 7.92 3.66 7.41 3.6 6.8C3.52 6.03 3.94 5.33 4.4 4.7C4.9 4.02 5.66 3.61 6.4 3.2C7.03 2.85 7.7 2.57 8.4 2.4C9.02 2.25 9.66 2.18 10.3 2.2zM21.3 10C21.57 10.56 21.67 11.18 21.6 11.8C21.51 12.55 21.01 13.17 20.6 13.8C19.71 15.17 18.28 16.08 17 17.1C15.43 18.35 13.81 19.55 12 20.4C10.71 21 9.41 21.63 8 21.8C6.99 21.92 5.95 22.07 5 21.7C4.09 21.35 3.26 20.76 2.8 19.9C2.42 19.2 2.32 18.39 2.4 17.6C2.46 17.04 2.63 16.5 2.9 16C2.69 16.8 2.76 17.65 3.1 18.4C3.51 19.29 4.28 19.97 5.2 20.3C6.16 20.65 7.2 20.3 8.2 20.1C9.54 19.83 10.78 19.21 12 18.6C13.64 17.78 15.15 16.72 16.6 15.6C17.96 14.55 19.53 13.68 20.4 12.2C20.8 11.51 21.11 10.77 21.3 10zM2.7 7C2.89 7.81 3.27 8.56 3.8 9.2C4.77 10.37 6.18 11.08 7.7 11.15L6.9 12.1C5.55 11.83 4.32 11.13 3.4 10.1C2.99 9.64 2.51 9.2 2.4 8.6C2.3 8.05 2.41 7.48 2.7 7z"), m("M11.4 5.5C12.09 5.53 12.77 5.76 13.3 6.2C13.81 6.62 14.31 7.14 14.3 7.8C14.29 8.42 13.93 8.97 13.4 9.3C12.93 9.59 12.35 9.58 11.8 9.5C11.1 9.39 10.43 9.07 10 8.5C9.63 8.01 9.39 7.41 9.5 6.8C9.58 6.37 9.75 5.95 10.1 5.7C10.47 5.44 10.95 5.48 11.4 5.5z"), m("M11.9 6.55a1.25 .95 0 1 0 0 1.9 1.25 .95 0 1 0 0-1.9z")), aA = /* @__PURE__ */ l("pop-os", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), m("M5.95 7C6.11 6.38 6.35 5.76 6.8 5.3C7.42 4.67 8.32 4.49 9.2 4.4C10.06 4.32 10.95 4.38 11.7 4.8C12.42 5.2 12.98 5.84 13.3 6.6C13.61 7.32 13.64 8.13 13.5 8.9C13.37 9.63 13.11 10.35 12.6 10.9C12.11 11.43 11.46 11.8 10.75 11.95C11.91 12.68 12.42 14.1 12 15.4C11.87 15.81 11.81 16.34 11.4 16.45C11.03 16.55 10.72 16.2 10.4 16C9.16 15.23 9.06 13.5 8.4 12.2C7.51 10.43 5.46 8.92 5.95 7zM9.1 6.35C9.5 6.17 9.79 6.69 10.1 7C10.59 7.48 10.89 8.12 10.95 8.8C10.99 9.24 11.21 9.83 10.8 10C10.53 10.11 10.25 9.94 10 9.8C9.5 9.53 9.33 8.92 9.1 8.4C8.89 7.91 8.51 7.4 8.7 6.9C8.78 6.68 8.89 6.45 9.1 6.35zM16.4 8.05C16.92 8 17.47 8.16 17.75 8.6C18.01 9.01 17.77 9.52 17.7 10C17.51 11.36 17.05 12.71 16 13.6C15.71 13.85 15.47 14.3 15.1 14.2C14.73 14.1 14.77 13.57 14.65 13.2C14.21 11.85 14.15 10.34 15 9.2C15.38 8.69 15.77 8.1 16.4 8.05zM14.6 15a.75 .75 0 1 0 0 1.5 .75 .75 0 1 0 0-1.5zM6.7 18.17A.82 .82 0 0 1 7.52 17.35L16.48 17.35A.82 .82 0 0 1 17.3 18.17L17.3 18.18A.82 .82 0 0 1 16.48 19L7.52 19A.82 .82 0 0 1 6.7 18.18z")), oA = /* @__PURE__ */ l("open-suse", m("M3.1 5.9A10 10 0 1 1 3.4 18.5C3.93 18.36 4.46 18.26 5 18.2C6.33 18.05 7.66 18.52 9 18.5C10.52 18.48 12.04 18.41 13.5 18C14.75 17.65 16.1 17.43 17 16.5C17.49 15.99 17.87 15.37 18.1 14.7C17.56 15.03 16.99 15.3 16.4 15.5C15.63 15.76 14.82 15.93 14 15.95C12.98 15.97 11.98 15.69 11 15.4C9.77 15.03 8.59 14.49 7.5 13.8L6.7 11.85C7.76 12.7 8.94 13.39 10.2 13.9C11.42 14.39 12.68 14.86 14 14.85C14.89 14.85 15.78 14.75 16.6 14.4C17.23 14.14 17.8 13.76 18.3 13.3C18.16 12.3 17.89 11.33 17.5 10.4C17.2 9.7 16.9 8.98 16.4 8.4C15.9 7.82 15.26 7.38 14.6 7C13.51 6.37 12.22 6.22 11 5.9C9.18 5.43 7.32 5.08 5.45 4.85L5.4 6.5L3.1 5.9zM13.5 9.65a.95 .65 0 1 0 0 1.3 .95 .65 0 1 0 0-1.3z") + h(1, "M13.05 8.3a2.45 2.45 0 1 0 0 4.9 2.45 2.45 0 1 0 0-4.9z")), sA = /* @__PURE__ */ l("elementary", h(1.05, "M12 2.53a9.47 9.47 0 1 0 0 18.94 9.47 9.47 0 1 0 0-18.94z") + h(1.1, "M3.9 17.3C5.46 17.16 6.98 16.76 8.4 16.1C10.37 15.19 12.11 13.84 13.4 12.1C14.33 10.85 15.36 9.56 15.4 8C15.42 7 15.43 5.89 14.7 5.2C14 4.54 12.96 4.52 12 4.6C10.77 4.71 9.73 5.49 8.8 6.3C7.67 7.29 6.77 8.54 6.4 10C6.05 11.36 6.04 12.81 6.6 14.1C7.13 15.3 8.03 16.31 9.2 16.9C10.37 17.48 11.71 17.51 13 17.3C14.33 17.08 15.52 16.4 16.6 15.6C17.73 14.77 18.59 13.65 19.4 12.5C20.06 11.56 20.63 10.55 21.1 9.5", "flat")), cA = /* @__PURE__ */ l("free-bsd", m("M12.33 2.5A9.67 9.67 0 0 0 2.66 12.16A9.67 9.67 0 0 0 12.33 21.83A9.67 9.67 0 0 0 22 12.16A9.67 9.67 0 0 0 12.33 2.5z"), m("M15.49 4.53C15.65 3.48 17.18 3.55 18.16 3.12C19.06 2.7 19.9 1.88 20.88 2.08C21.29 2.17 21.73 2.23 21.97 2.57C22.28 3.01 21.93 3.57 21.81 4.1C21.62 4.95 21.16 5.71 20.77 6.5C20.43 7.23 20.44 8.28 19.68 8.57C19.34 8.7 18.95 8.69 18.59 8.62C17.88 8.49 17.36 7.89 16.85 7.37C16.41 6.92 15.99 6.43 15.76 5.84C15.6 5.42 15.42 4.98 15.49 4.53z") + h(1.9, "M15.49 4.53C15.65 3.48 17.18 3.55 18.16 3.12C19.06 2.7 19.9 1.88 20.88 2.08C21.29 2.17 21.73 2.23 21.97 2.57C22.28 3.01 21.93 3.57 21.81 4.1C21.62 4.95 21.16 5.71 20.77 6.5C20.43 7.23 20.44 8.28 19.68 8.57C19.34 8.7 18.95 8.69 18.59 8.62C17.88 8.49 17.36 7.89 16.85 7.37C16.41 6.92 15.99 6.43 15.76 5.84C15.6 5.42 15.42 4.98 15.49 4.53z"), m("M15.49 4.53C15.65 3.48 17.18 3.55 18.16 3.12C19.06 2.7 19.9 1.88 20.88 2.08C21.29 2.17 21.73 2.23 21.97 2.57C22.28 3.01 21.93 3.57 21.81 4.1C21.62 4.95 21.16 5.71 20.77 6.5C20.43 7.23 20.44 8.28 19.68 8.57C19.34 8.7 18.95 8.69 18.59 8.62C17.88 8.49 17.36 7.89 16.85 7.37C16.41 6.92 15.99 6.43 15.76 5.84C15.6 5.42 15.42 4.98 15.49 4.53zM6.71 3.23C6.04 3.62 5.42 4.09 4.86 4.64C4.25 5.25 3.74 5.95 3.33 6.71C2.52 5.91 2.06 4.81 2.08 3.66C2.09 3.16 2 2.6 2.35 2.24C2.78 1.81 3.49 2.07 4.1 2.14C5.06 2.24 5.96 2.62 6.71 3.23z")), lA = /* @__PURE__ */ l("raspberry-pi", m("M12 7C13.13 7 14.27 7.05 15.4 7.15C16.18 7.15 16.93 7.46 17.5 8C18.23 8.7 18.56 9.71 18.4 10.7C19.09 11.13 19.59 11.81 19.8 12.6C19.94 13.12 19.93 13.67 19.8 14.2C19.66 14.76 19.39 15.28 19 15.7C19.08 16.65 18.84 17.61 18.3 18.4C17.9 18.99 17.29 19.4 16.7 19.8C16.11 20.21 15.47 20.54 14.8 20.8C14.07 21.57 13.06 22 12 22C10.94 22 9.93 21.57 9.2 20.8C8.53 20.54 7.89 20.21 7.3 19.8C6.71 19.4 6.1 18.99 5.7 18.4C5.16 17.61 4.92 16.65 5 15.7C4.61 15.28 4.34 14.76 4.2 14.2C4.07 13.67 4.06 13.12 4.2 12.6C4.41 11.81 4.91 11.13 5.6 10.7C5.44 9.71 5.77 8.7 6.5 8C7.07 7.46 7.82 7.15 8.6 7.15C9.73 7.05 10.87 7 12 7zM12 4.4L14 7.5L10 7.5z") + h(1, "M12.9 6.4C12.57 5.86 12.45 5.22 12.55 4.6C12.66 3.92 13.03 3.3 13.6 2.9C14.17 2.5 14.91 2.54 15.6 2.5C16.67 2.44 17.75 2.61 18.75 3C18.81 3.79 18.66 4.59 18.3 5.3C17.92 6.06 17.38 6.75 16.6 7.1C15.97 7.38 15.27 7.44 14.6 7.3C13.96 7.17 13.37 6.86 12.9 6.4zM11.1 6.4C11.43 5.86 11.55 5.22 11.45 4.6C11.34 3.92 10.97 3.3 10.4 2.9C9.83 2.5 9.09 2.54 8.4 2.5C7.33 2.44 6.25 2.61 5.25 3C5.19 3.79 5.34 4.59 5.7 5.3C6.08 6.06 6.62 6.75 7.4 7.1C8.03 7.38 8.73 7.44 9.4 7.3C10.04 7.17 10.63 6.86 11.1 6.4z"), m("M12 7.6a2.05 1.2 0 1 0 0 2.4 2.05 1.2 0 1 0 0-2.4zM12 14.25a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 1 0 0-4.5zM12 19.55a2.2 .9 0 1 0 0 1.8 2.2 .9 0 1 0 0-1.8zM14.3 8.3C14.83 7.87 15.55 7.74 16.2 7.95C16.72 8.12 17.14 8.52 17.4 9C17.72 9.58 17.77 10.27 17.55 10.9C17 10.66 16.48 10.36 16 10C15.35 9.52 14.78 8.95 14.3 8.3zM9.7 8.3C9.17 7.87 8.45 7.74 7.8 7.95C7.28 8.12 6.86 8.52 6.6 9C6.28 9.58 6.23 10.27 6.45 10.9C7 10.66 7.52 10.36 8 10C8.65 9.52 9.22 8.95 9.7 8.3zM14.7 10.05A2.25 2.35 0 0 0 12.45 12.4A2.25 2.35 0 0 0 14.7 14.75A2.25 2.35 0 0 0 16.95 12.4A2.25 2.35 0 0 0 14.7 10.05zM9.3 10.05A2.25 2.35 0 0 1 11.55 12.4A2.25 2.35 0 0 1 9.3 14.75A2.25 2.35 0 0 1 7.05 12.4A2.25 2.35 0 0 1 9.3 10.05zM18.18 11.46A.9 1.95-5 0 0 17.45 13.48A.9 1.95-5 0 0 18.52 15.34A.9 1.95-5 0 0 19.25 13.32A.9 1.95-5 0 0 18.18 11.46zM5.82 11.46A.9 1.95 5 0 1 6.55 13.48A.9 1.95 5 0 1 5.48 15.34A.9 1.95 5 0 1 4.75 13.32A.9 1.95 5 0 1 5.82 11.46zM17.38 15.26A1.55 2.2 28 0 0 14.98 16.47A1.55 2.2 28 0 0 15.32 19.14A1.55 2.2 28 0 0 17.72 17.93A1.55 2.2 28 0 0 17.38 15.26zM6.62 15.26A1.55 2.2-28 0 1 9.02 16.47A1.55 2.2-28 0 1 8.68 19.14A1.55 2.2-28 0 1 6.28 17.93A1.55 2.2-28 0 1 6.62 15.26z")), uA = /* @__PURE__ */ l("home-assistant", m("M10.94 2.74A1.5 1.5 0 0 1 13.06 2.74L20.87 10.48A3.8 3.8 0 0 1 22 13.19L22 20.7A1 1 0 0 1 21 21.7L3 21.7A1 1 0 0 1 2 20.7L2 13.19A3.8 3.8 0 0 1 3.13 10.48z"), m("M12 6.95a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 1 0 0-3.5zM17 12.15a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 1 0 0-3.5zM7 14.95a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 1 0 0-3.5z") + h(1.5, "M12 8.7V23M17 13.9l-5 5M7 16.7l6 6", "flat")), dA = /* @__PURE__ */ l("gnome", m("M13.4 8.75C14.42 8.85 15.56 8.79 16.3 9.5C16.78 9.96 17.19 10.53 17.2 11.2C17.21 11.91 16.64 12.45 16.2 13C15.51 13.86 14.39 14.24 13.5 14.9C12.75 15.46 11.81 15.82 11.3 16.6C11.01 17.03 10.67 17.48 10.7 18C10.74 18.59 11.07 19.14 11.6 19.4C12.12 19.65 12.73 19.63 13.2 19.3C13.6 19.02 13.57 18.4 13.85 18C14.12 17.62 14.4 17.23 14.8 17C15.35 16.69 15.99 16.59 16.6 16.75C17.03 16.86 17.48 17.01 17.7 17.4C18.03 17.99 17.42 18.61 17.1 19.2C16.65 20.02 15.99 20.71 15.2 21.2C14.47 21.65 13.66 21.97 12.8 22C11.73 22.04 10.73 21.53 9.8 21C8.56 20.29 7.61 19.18 6.8 18C6.08 16.95 5.31 15.87 5.2 14.6C5.11 13.56 5.27 12.5 5.8 11.6C6.41 10.57 7.52 10.01 8.6 9.5C10.09 8.8 11.76 8.59 13.4 8.75zM19.4 2C19.88 2.19 20.22 2.61 20.4 3.1C20.71 3.93 20.07 4.75 19.6 5.5C19.06 6.36 18.36 7.15 17.4 7.5C16.74 7.75 16 8.07 15.4 7.7C14.89 7.39 14.67 6.79 14.6 6.2C14.49 5.32 15.14 4.59 15.7 3.9C16.21 3.26 16.85 2.73 17.6 2.4C18.19 2.14 18.8 1.77 19.4 2zM11.96 2.72A1.35 2.2 8 0 0 10.31 4.71A1.35 2.2 8 0 0 11.34 7.08A1.35 2.2 8 0 0 12.99 5.09A1.35 2.2 8 0 0 11.96 2.72zM7.58 4.32A1.12 1.95-8 0 0 6.74 6.41A1.12 1.95-8 0 0 8.12 8.18A1.12 1.95-8 0 0 8.96 6.09A1.12 1.95-8 0 0 7.58 4.32zM4.52 6.91A1 1.72-18 0 0 4.1 8.86A1 1.72-18 0 0 5.58 10.19A1 1.72-18 0 0 6 8.24A1 1.72-18 0 0 4.52 6.91z")), fA = /* @__PURE__ */ l("kde", m("M17.67 16.1A6.6 6.6 0 1 1 10.24 6.42L10.57 7.63A5.35 5.35 0 1 0 16.58 15.48z") + m("M14.81 18.7L17.57 20.19L19.09 18.67L17.57 15.95L16.12 16.97zM9.8 19L10.7 22L12.85 22L13.7 19L11.95 18.7zM6.05 15.66L4.56 18.42L6.08 19.94L8.8 18.42L7.78 16.97zM5.75 10.65L2.75 11.55L2.75 13.7L5.75 14.55L6.05 12.8zM9.09 6.9L6.33 5.41L4.81 6.93L6.33 9.65L7.78 8.63z"), m("M10.25 2.3L13.55 2L13.55 8L18 2.2L21.4 3L16.95 8.9L21.4 15.1L18 16.1L13.55 9.7L13.55 15.6L10.25 16z") + h(1.5, "M10.25 2.3L13.55 2L13.55 8L18 2.2L21.4 3L16.95 8.9L21.4 15.1L18 16.1L13.55 9.7L13.55 15.6L10.25 16z", "flat"), m("M10.25 2.3L13.55 2L13.55 8L18 2.2L21.4 3L16.95 8.9L21.4 15.1L18 16.1L13.55 9.7L13.55 15.6L10.25 16z")), pA = /* @__PURE__ */ l("intel", m("M2 7.95L3.57 7.95L3.57 9.46L2 9.46zM2 10.49L3.57 10.49L3.57 16.05L2 16.05zM20.47 7.79L22 7.79L22 16.05L20.47 16.05z") + h(1.55, "M5.16 16.05L5.16 10.49M5.16 13.4A2.08 2.08 0 0 1 7.25 11.32A2.08 2.08 0 0 1 9.33 13.4L9.33 16.05M11.61 8.22L11.61 14.11A1.21 1.21 0 0 0 12.82 15.32L13.47 15.32M11.61 11.19L13.5 11.19", "flat") + h(1.5, "M18.52 14.54A2.14 2.14 0 1 1 18.99 13.21", "flat") + h(1, "M14.74 13.19L19.71 13.19", "flat")), mA = /* @__PURE__ */ l("amd", m("M2 2L22 2L22 22L16.5 16.5L16.5 7.5L7.5 7.5zM2 14.2L7.5 8.7L7.5 16.5L15.3 16.5L9.8 22L2 22z")), hA = /* @__PURE__ */ l("nvidia", m("M9.45 5.4L22 5.4L22 18.6L9.45 18.6zM9.45 7.1C10.92 7.1 12.37 7.43 13.7 8.05C15.1 8.71 16.34 9.68 17.3 10.9C16.48 12.2 15.35 13.26 14 14C12.61 14.76 11.04 15.14 9.45 15.1L9.45 14.15C10.58 14.21 11.71 13.95 12.7 13.4C13.74 12.82 14.6 11.96 15.15 10.9C14.5 10.04 13.66 9.34 12.7 8.85C11.69 8.34 10.58 8.08 9.45 8.1L9.45 7.1zM9.45 9.05C10.23 9.02 11 9.17 11.7 9.5C12.39 9.82 12.99 10.3 13.45 10.9L11.9 12.4C11.7 11.83 11.36 11.33 10.9 10.95C10.48 10.6 9.98 10.36 9.45 10.25L9.45 9.05zM9.45 17.1C11.16 17.03 12.85 16.78 14.5 16.35C16.64 15.79 18.7 14.93 20.6 13.8L18.2 12.45C17.13 13.6 15.84 14.52 14.4 15.15C12.84 15.83 11.15 16.16 9.45 16.1L9.45 17.1zM9.45 7.15C8.04 7.33 6.67 7.75 5.4 8.4C4.12 9.06 2.97 9.94 2 11C2.52 12.55 3.45 13.94 4.7 15C6.04 16.15 7.7 16.88 9.45 17.1L9.45 16.1C8.16 15.83 6.96 15.21 6 14.3C5.05 13.4 4.35 12.26 4 11C4.6 10.15 5.39 9.45 6.3 8.95C7.27 8.42 8.35 8.13 9.45 8.1L9.45 7.15zM9.45 9.1C8.66 9.2 7.89 9.45 7.2 9.85C6.59 10.2 6.05 10.66 5.6 11.2C5.79 12.19 6.28 13.1 7 13.8C7.68 14.46 8.53 14.91 9.45 15.1L9.45 14.15C8.84 13.91 8.31 13.51 7.9 13C7.51 12.51 7.25 11.92 7.15 11.3C7.43 11.02 7.75 10.78 8.1 10.6C8.52 10.38 8.98 10.25 9.45 10.2L9.45 9.1z")), gA = /* @__PURE__ */ l("arm", h(1.45, "M4.95 9.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 1 0 0-4.5zM7.15 9.15V14.85M10.1 9.15V14.85M10.1 12.4C10.1 10.3 11.2 9.5 13.05 9.85M14.7 9.15V14.85M14.7 11.45a1.65 1.65 0 0 1 3.3 0V14.85M18 11.45a1.65 1.65 0 0 1 3.3 0V14.85", "flat")), _A = /* @__PURE__ */ l("qualcomm", h(2.5, "M12 3.25C16.3 3.25 19.45 6.5 19.45 10.7S16.3 18.2 12 18.2 4.55 14.9 4.55 10.7 7.7 3.25 12 3.25z") + m("M12.21 13.04A.4 .4 0 0 1 12.58 12.5L13.99 12.5A.8 .8 0 0 1 14.74 13.02L17.9 21.46A.4 .4 0 0 1 17.52 22L16.2 22A.8 .8 0 0 1 15.45 21.49z")), vA = /* @__PURE__ */ l("arduino", h(1.75, "M12 12C10.3 9.3 8.8 7.95 6.93 7.95a4.05 4.05 0 0 0 0 8.1C8.8 16.05 10.3 14.7 12 12c1.7-2.7 3.2-4.05 5.07-4.05a4.05 4.05 0 0 1 0 8.1C15.2 16.05 13.7 14.7 12 12z") + h(1, "M5.5 12h3M15.5 12h3M17 10.5v3", "flat")), yA = /* @__PURE__ */ l("lg", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), h(1.05, "M12.5 4.1A7.9 7.9 0 1 0 19.9 12.1H14.5M12.05 7.6V16H14.5", "flat") + m("M8.95 7.57a1.28 1.28 0 1 0 0 2.56 1.28 1.28 0 1 0 0-2.56z")), bA = /* @__PURE__ */ l("dell", h(1.1, "M12 2.55a9.45 9.45 0 1 0 0 18.9 9.45 9.45 0 1 0 0-18.9z") + m("M4.93 9.77L6.73 9.77A2.2 2.2 0 0 1 8.93 11.97A2.2 2.2 0 0 1 6.73 14.17L4.93 14.17zM5.9 10.67L5.9 13.3L6.67 13.3A1.3 1.3 0 0 0 6.67 10.67zM13.73 9.77L14.73 9.77L14.73 13.23L16.6 13.23L16.6 14.17L13.73 14.17zM17 9.77L18 9.77L18 13.23L19.8 13.23L19.8 14.17L17 14.17z") + m("M8.6 11.57L11.33 9.47L12.03 10.07L9.67 11.87L10.17 12.3L12.5 10.47L13.23 11.07L10.83 12.9L11.33 13.33L13.87 11.37L13.87 12.47L11.33 14.47L8.6 12.33z")), xA = /* @__PURE__ */ l("hp", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), m("M9.83 1L11.95 1L9.55 7.7L11.57 7.7A1.2 1.2 0 0 1 12.69 9.32L10.05 16.4L7.9 16.4L10.6 8.95L9.05 8.95L6.35 16.4L4.2 16.4zM14.72 7.7L18.69 7.7A1.3 1.3 0 0 1 19.91 9.45L17.71 15.42A1.5 1.5 0 0 1 16.3 16.4L13.75 16.4L11.35 23L9.2 23zM16.4 8.95L18.05 8.95L15.85 15.05L14.2 15.05z")), SA = /* @__PURE__ */ l("asus", m("M3.9 11L4.45 10.18A.5 .5 0 0 1 4.87 9.95L6.95 9.95L6.95 11zM1.95 14.08L3.85 11.1L5.1 11.2L3.35 14.08zM5.75 11.3L6.93 11.38L6.93 14.08L5.75 14.08zM6.95 11C7 10.3 7.5 9.95 8.35 9.95L11.75 9.95L11.75 11zM6.93 11.38L10.65 11.6C11.65 11.68 12 12.15 12 12.85C12 13.75 11.5 14.08 10.5 14.08L6.93 14.08L6.93 13.03L10.5 13.03C10.95 13.03 10.95 12.58 10.5 12.55L8.25 12.38C7.4 12.3 7 12 6.93 11.38zM11.95 9.95L13.1 9.95L13.1 11L11.95 11zM15.65 9.95L16.8 9.95L16.8 11L15.65 11zM11.95 11.1L13.1 11.18L13.1 12.58A.45 .45 0 0 0 13.55 13.03L15.2 13.03A.45 .45 0 0 0 15.65 12.58L15.65 11.3L16.8 11.38L16.8 12.73A1.35 1.35 0 0 1 15.45 14.08L13.35 14.08A1.4 1.4 0 0 1 11.95 12.68zM16.85 11C16.9 10.3 17.4 9.95 18.25 9.95L21.65 9.95L21.65 11zM16.83 11.38L20.55 11.6C21.55 11.68 21.9 12.15 21.9 12.85C21.9 13.75 21.4 14.08 20.4 14.08L16.83 14.08L16.83 13.03L20.4 13.03C20.85 13.03 20.85 12.58 20.4 12.55L18.15 12.38C17.3 12.3 16.9 12 16.83 11.38z")), CA = /* @__PURE__ */ l("acer", h(.95, "M3.4 10.15C4.75 9.95 5.95 9.95 6.75 10.15C7.5 10.35 7.7 10.85 7.5 11.5L6.9 13.4C6.75 13.85 6.5 13.9 6 13.93C5.1 14 4.25 14 3.5 13.85C2.5 13.65 2.3 13.1 2.7 12.55C3.15 11.95 4.15 11.9 7.15 11.5", "flat") + h(.95, "M12.5 10.1C11 10 10 10 9.35 10.4C8.6 10.85 8.1 12 8.1 12.85C8.1 13.65 8.6 13.93 9.6 13.95C10.5 13.95 11.2 13.9 11.95 13.8", "flat") + h(.95, "M13.25 12.25C14.75 12.05 15.75 11.95 16.6 11.65C17.4 11.35 17.65 10.75 17.25 10.35C16.9 10 16.1 10 15 10C13.55 10.1 12.85 10.65 12.5 11.75C11.9 13.65 12.5 13.9 14.1 13.95C15.1 13.98 15.75 13.9 16.65 13.8", "flat") + h(.95, "M17.52 14.3L18.6 10.95C18.85 10.2 19.25 10.05 20 10.03C20.75 10 21.35 10 21.9 10.1", "flat")), wA = /* @__PURE__ */ l("logitech", m("M2.05 5.4L3.7 5.4L3.7 15L2.05 15zM20.1 8.2L21.75 8.2L21.75 15L20.1 15zM20.9 5.12a1.13 1.13 0 1 0 0 2.26 1.13 1.13 0 1 0 0-2.26zM16 8.2L19.3 8.2L19.3 9.8L17.6 9.9z") + h(1.65, "M7.95 8.75a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 1 0 0-5.5zM15.75 8.75a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 1 0 0-5.5zM13 15.35a2.75 2.75 0 0 0 5.5 0", "flat")), TA = /* @__PURE__ */ l("corsair", m("M3.7 10.9L8 13.1C8.1 13.96 8.12 14.83 8.05 15.7C7.98 16.6 7.81 17.49 7.55 18.35C8.06 17.29 8.42 16.16 8.6 15C8.76 14.01 8.8 13 8.7 12C8.58 10.79 8.28 9.61 7.8 8.5C8.55 8.91 9.28 9.34 10 9.8C10.79 10.3 11.55 10.84 12.3 11.4C12.47 12.42 12.52 13.46 12.45 14.5C12.38 15.5 12.2 16.49 11.9 17.45C12.46 16.54 12.86 15.54 13.1 14.5C13.4 13.19 13.37 11.83 13.2 10.5C13 8.92 12.5 7.4 11.75 6C13.24 6.85 14.66 7.82 16 8.9C17.25 9.91 18.45 10.98 19.5 12.2C20.32 13.15 21.35 14 21.7 15.2C21.89 15.85 22.02 16.53 21.9 17.2C21.78 17.87 21.46 18.5 21 19C20.76 18.42 20.34 17.93 19.8 17.6C18.99 17.1 17.95 17.41 17 17.4C15.32 17.39 13.65 17.64 12 17.95C10.3 18.27 8.63 18.72 7 19.3C5.27 19.92 3.6 20.69 2 21.6C2.88 20.53 3.56 19.31 4 18C4.38 16.87 4.64 15.69 4.6 14.5C4.56 13.25 4.25 12.02 3.7 10.9zM4.6 8.1L7 9.4L7.75 11.75L5.7 11.2C5.74 10.76 5.71 10.32 5.6 9.9C5.43 9.22 5.09 8.6 4.6 8.1zM8.6 5.4L11.3 7.2L12.1 9.9L9.8 9.1C9.86 8.56 9.82 8.02 9.7 7.5C9.52 6.72 9.14 6 8.6 5.4zM13 2.4C14.21 3.12 15.32 3.99 16.3 5C17.24 5.97 18.31 6.9 18.7 8.2C18.92 8.95 18.99 9.73 18.9 10.5C18.36 9.75 17.72 9.08 17 8.5C16.16 7.82 15.21 7.28 14.2 6.9C14.27 6.23 14.24 5.56 14.1 4.9C13.91 4 13.54 3.15 13 2.4z")), EA = /* @__PURE__ */ l("huawei", m("M12.55 15.7C12.32 14.14 12.22 12.57 12.25 11C12.28 9.73 12.37 8.45 12.6 7.2C12.77 6.29 13.01 5.38 13.3 4.5C14.07 4.35 14.87 4.53 15.5 5C16.18 5.51 16.48 6.36 16.6 7.2C16.77 8.41 15.88 9.47 15.4 10.6C14.63 12.4 13.68 14.1 12.55 15.7zM11.45 15.7C11.68 14.14 11.78 12.57 11.75 11C11.72 9.73 11.63 8.45 11.4 7.2C11.23 6.29 10.99 5.38 10.7 4.5C9.93 4.35 9.13 4.53 8.5 5C7.82 5.51 7.52 6.36 7.4 7.2C7.23 8.41 8.12 9.47 8.6 10.6C9.37 12.4 10.32 14.1 11.45 15.7zM13.35 16.2C14.08 14.77 14.87 13.37 15.7 12C16.7 10.36 17.77 8.75 18.9 7.2C19.73 7.66 20.31 8.47 20.5 9.4C20.66 10.18 20.46 10.98 20.1 11.7C19.61 12.69 18.5 13.15 17.6 13.8C16.28 14.75 14.85 15.56 13.35 16.2zM10.65 16.2C9.92 14.77 9.13 13.37 8.3 12C7.3 10.36 6.23 8.75 5.1 7.2C4.27 7.66 3.69 8.47 3.5 9.4C3.34 10.18 3.54 10.98 3.9 11.7C4.39 12.69 5.5 13.15 6.4 13.8C7.72 14.75 9.15 15.56 10.65 16.2zM13.95 17C15.04 16.23 16.16 15.5 17.3 14.8C18.76 13.9 20.27 13.07 21.8 12.3C22.06 13.01 22.09 13.77 21.9 14.5C21.7 15.25 21.33 15.95 20.7 16.4C20.11 16.83 19.32 16.82 18.6 16.95C17.06 17.23 15.49 17.24 13.95 17zM10.05 17C8.96 16.23 7.84 15.5 6.7 14.8C5.24 13.9 3.73 13.07 2.2 12.3C1.94 13.01 1.91 13.77 2.1 14.5C2.3 15.25 2.67 15.95 3.3 16.4C3.89 16.83 4.68 16.82 5.4 16.95C6.94 17.23 8.51 17.24 10.05 17zM13.95 17.6C14.96 17.7 15.98 17.77 17 17.8C18.07 17.84 19.13 17.84 20.2 17.8C19.98 18.48 19.47 19.03 18.8 19.3C18.33 19.49 17.8 19.48 17.3 19.4C16.68 19.3 16.16 18.9 15.6 18.6C15.03 18.3 14.48 17.96 13.95 17.6zM10.05 17.6C9.04 17.7 8.02 17.77 7 17.8C5.93 17.84 4.87 17.84 3.8 17.8C4.02 18.48 4.53 19.03 5.2 19.3C5.67 19.49 6.2 19.48 6.7 19.4C7.32 19.3 7.84 18.9 8.4 18.6C8.97 18.3 9.52 17.96 10.05 17.6z")), ej = /* @__PURE__ */ l("xiaomi", m("M12 2C19.6 2 22 4.4 22 12s-2.4 10-10 10S2 19.6 2 12 4.4 2 12 2z"), m("M6 8.2h5.4C13.6 8.2 14.6 9.3 14.6 11.4v4.45H12.8V11.2C12.8 10.2 12.4 9.8 11.4 9.8H7.85v6.05H6zM9.35 11.15L11.25 11.15L11.25 15.85L9.35 15.85zM16.1 8.2L17.95 8.2L17.95 15.85L16.1 15.85z")), tj = /* @__PURE__ */ l("oneplus", h(1.85, "M11.65 6.08H2.93V21.08H17.98V12.4M13.9 6.08H22M17.98 2V10.1", "flat") + m("M10 9.4h1.65V17.65H9.8V12.4H8V11C9.2 10.95 9.9 10.5 10 9.4z")), nj = /* @__PURE__ */ l("motorola", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), m("M9 4.5L12 14.35L15 4.5L18.8 17.1L18.1 17.1C18.01 15.97 17.59 14.9 16.9 14C16.34 13.28 15.81 12.33 14.9 12.35C14.21 12.37 13.69 12.91 13.2 13.4C12.58 14.01 12.17 14.8 12 15.65C11.83 14.8 11.42 14.01 10.8 13.4C10.31 12.91 9.79 12.37 9.1 12.35C8.19 12.33 7.66 13.28 7.1 14C6.41 14.9 5.99 15.97 5.9 17.1L5.2 17.1L9 4.5z")), rj = /* @__PURE__ */ l("beats", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), m("M7 0h2V8A5 5 0 1 1 7 12z"), m("M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z")), ij = /* @__PURE__ */ l("cisco", h(.87, "M2.43 9.9v1.1M4.82 8.75V11M7.21 7.15v4.7M9.61 8.75V11M12 9.9v1.1M14.39 8.75V11M16.79 7.15v4.7M19.18 8.75V11M21.57 9.9v1.1") + h(1.05, "M6.45 14.35a1.35 1.35 0 1 0 0 2.3M8.07 13.7v3.7M12 14.35C11.2 14 9.95 14.05 9.95 14.75 9.95 15.6 11.95 15.3 11.95 16.25 11.95 17.05 10.6 17 9.8 16.7M15.6 14.35a1.35 1.35 0 1 0 0 2.3M18.33 14.15a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 1 0 0-2.7z", "flat")), aj = /* @__PURE__ */ l("ibm", m("M2 7.98L5.88 7.98L5.88 9.86L4.77 9.86L4.77 14.1L5.88 14.1L5.88 15.97L2 15.97L2 14.1L3.12 14.1L3.12 9.86L2 9.86zM6.47 7.98L10.48 7.98C12.09 7.98 12.67 8.96 12.67 10.12C12.67 11.11 12.36 11.64 11.82 11.97C12.36 12.31 12.67 12.89 12.67 13.83C12.67 14.99 12.09 15.97 10.48 15.97L6.47 15.97L6.47 14.1L7.54 14.1L7.54 9.86L6.47 9.86zM9.23 9.95L9.23 10.84L10.8 10.84L10.8 9.95zM9.23 13.07L9.23 14.01L10.8 14.01L10.8 13.07zM13.12 7.98L16.29 7.98L17.54 11.64L18.79 7.98L22 7.98L22 9.86L20.89 9.86L20.89 14.1L22 14.1L22 15.97L19.19 15.97L19.19 11.2L17.54 15.97L15.84 11.2L15.84 15.97L13.12 15.97L13.12 14.1L14.23 14.1L14.23 9.86L13.12 9.86z"), h(.51, "M1.11 8.79L22.54 8.79M1.11 9.86L22.54 9.86M1.11 10.92L22.54 10.92M1.11 11.99L22.54 11.99M1.11 13.05L22.54 13.05M1.11 14.12L22.54 14.12M1.11 15.18L22.54 15.18", "flat")), oj = /* @__PURE__ */ l("oracle", h(2.25, "M3.13 12A5.17 5.17 0 0 1 8.3 6.83L15.7 6.83A5.17 5.17 0 0 1 20.87 12L20.87 12A5.17 5.17 0 0 1 15.7 17.17L8.3 17.17A5.17 5.17 0 0 1 3.13 12z")), sj = /* @__PURE__ */ l("sap", m("M2 7.05L22 7.05L12.1 16.95L2 16.95z"), m("M6.92 9.38L6.23 10.62C5.84 10.32 5.34 10.18 4.85 10.23C4.52 10.27 4.08 10.22 4 10.54C3.91 10.86 4.35 11.02 4.62 11.23C5.05 11.58 5.71 11.52 6.15 11.85C6.54 12.13 6.85 12.5 7.08 12.92L8.5 9L10.23 9L11.92 13.62L11.92 9L14.31 9.04C15.05 8.95 15.78 9.25 16.23 9.85C16.52 10.22 16.65 10.68 16.65 11.15C16.65 11.7 16.45 12.22 16.08 12.62C15.69 13.01 15.17 13.23 14.62 13.23L13.58 13.23L13.58 15L10.58 15L10.35 14.23C10.01 14.33 9.66 14.38 9.31 14.38C8.95 14.38 8.61 14.33 8.27 14.23L8 15L6.31 15C5.83 15.12 5.34 15.19 4.85 15.19C4.38 15.19 3.92 15.15 3.46 15.04C3.05 14.94 2.65 14.8 2.27 14.62L2.88 13.42C3.28 13.8 3.85 13.96 4.38 13.85C4.73 13.77 5.2 13.74 5.23 13.38C5.25 13.12 4.97 12.95 4.77 12.77C4.37 12.39 3.67 12.49 3.23 12.15C2.81 11.82 2.36 11.45 2.31 10.92C2.25 10.39 2.55 9.92 2.92 9.54C3.36 9.09 4 8.95 4.62 8.88C5.42 8.79 6.23 8.97 6.92 9.38zM9.35 10.92L9.96 12.85L8.73 12.85zM13.58 10.31L14.08 10.31C14.77 10.31 15.08 10.62 15.08 11.08S14.77 11.88 14.08 11.88L13.58 11.88z")), cj = /* @__PURE__ */ l("google", m("M19.07 4.93A10 10 0 1 0 21.96 11.1H12.2V13.9H18.94A7.2 7.2 0 1 1 17.09 6.91z")), lj = /* @__PURE__ */ l("google-chrome", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), h(1, "M12 7.9a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 1 0 0-8.2z") + h(1, "M12 7.9L24 7.9M15.55 14.05L9.55 24.44M8.45 14.05L2.45 3.66", "flat")), uj = /* @__PURE__ */ l("firefox", m("M6.7 3.95C7.43 3.38 8.24 2.93 9.1 2.6C10.03 2.25 11.01 2.04 12 2A10 10 0 1 1 2.63 8.5L4.65 5.7C4.33 6.19 4.09 6.73 3.95 7.3C3.81 7.85 3.76 8.43 3.8 9C4.01 8.33 4.31 7.69 4.7 7.1C5.21 6.32 5.82 5.61 6.6 5.1C7.33 4.63 8.14 4.29 9 4.2C10.08 4.08 11.16 4.31 12.1 4.85C11.22 5.18 10.43 5.71 9.8 6.4C9.12 7.14 8.66 8.04 8.4 9C8.21 9.72 8.13 10.46 8.2 11.2C8.27 11.89 8.45 12.57 8.75 13.2C8.54 12.45 8.56 11.64 8.8 10.9C9 10.29 9.29 9.69 9.8 9.3C10.23 8.97 10.76 8.78 11.3 8.75C10.82 9.12 10.47 9.62 10.3 10.2C10.12 10.82 10.19 11.48 10.4 12.1C10.66 12.89 11.2 13.56 11.9 14C12.58 14.43 13.39 14.58 14.2 14.55C15.07 14.51 15.9 14.22 16.6 13.7C17.39 13.11 17.88 12.23 18.2 11.3C18.53 10.34 18.57 9.3 18.4 8.3C18.22 7.24 17.77 6.24 17.1 5.4C16.44 4.57 15.56 3.94 14.6 3.5C13.54 3.01 12.37 2.86 11.2 2.85C9.63 2.84 8.09 3.22 6.7 3.95z")), dj = /* @__PURE__ */ l("safari", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), h(.85, "M12 3L12 4.7M16.5 4.21L15.65 5.68M19.79 7.5L18.32 8.35M21 12L19.3 12M19.79 16.5L18.32 15.65M16.5 19.79L15.65 18.32M12 21L12 19.3M7.5 19.79L8.35 18.32M4.21 16.5L5.68 15.65M3 12L4.7 12M4.21 7.5L5.68 8.35M7.5 4.21L8.35 5.68", "flat") + m("M18.9 6.1L13 13.15L5.1 17.9L11 10.85z"), m("M11.15 11.7L12.1 12.75L7.6 15.9z")), fj = /* @__PURE__ */ l("microsoft-edge", m("M2.9 8.25C3.41 6.67 4.34 5.27 5.6 4.2C6.59 3.36 7.76 2.76 9 2.4C10.13 2.07 11.32 1.98 12.5 2.05C14 2.14 15.48 2.49 16.8 3.2C18.21 3.96 19.4 5.07 20.3 6.4C21.25 7.79 22.16 9.32 22 11C21.92 11.85 21.69 12.7 21.2 13.4C20.7 14.12 20 14.66 19.2 15C18.48 15.31 17.68 15.37 16.9 15.35C16.1 15.33 15.27 15.34 14.6 14.9C14.23 14.66 13.79 14.43 13.7 14C13.6 13.51 14.26 13.18 14.4 12.7C14.57 12.15 14.59 11.57 14.5 11C14.37 10.17 13.94 9.44 13.4 8.8C12.77 8.05 11.91 7.55 11 7.2C9.99 6.81 8.89 6.76 7.8 6.8C6.85 6.83 5.91 7.01 5 7.3C4.27 7.54 3.56 7.86 2.9 8.25zM12 9.55C11.49 9.11 10.92 8.76 10.3 8.5C9.51 8.17 8.66 8 7.8 8C6.83 8 5.88 8.2 5 8.6C4.16 8.98 3.35 9.46 2.8 10.2C2.4 10.73 2.13 11.35 2 12C1.76 13.19 2.26 14.37 2.7 15.5C3.16 16.68 3.84 17.77 4.7 18.7C5.48 19.55 6.4 20.24 7.4 20.8C8.37 21.34 9.41 21.72 10.5 21.95C9.66 21.38 8.95 20.65 8.4 19.8C7.82 18.89 7.44 17.87 7.3 16.8C7.15 15.69 7.22 14.56 7.6 13.5C7.95 12.51 8.51 11.6 9.3 10.9C10.07 10.22 11 9.76 12 9.55zM9.6 12.75C9.82 13.48 10.16 14.18 10.6 14.8C11.18 15.62 11.94 16.29 12.8 16.8C13.72 17.34 14.74 17.69 15.8 17.8C16.6 17.88 17.42 17.85 18.2 17.65C18.86 17.49 19.42 16.55 20 16.9C20.23 17.04 20.4 17.25 20.5 17.5C20.77 18.18 19.89 18.66 19.4 19.2C18.74 19.94 17.9 20.48 17 20.9C15.99 21.38 14.91 21.75 13.8 21.7C12.92 21.66 12.05 21.45 11.3 21C10.41 20.47 9.77 19.62 9.3 18.7C8.88 17.89 8.64 17.01 8.6 16.1C8.57 15.46 8.6 14.81 8.8 14.2C8.97 13.67 9.25 13.18 9.6 12.75z")), pj = /* @__PURE__ */ l("opera", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), m("M18.75 4.6C18.15 4.1 17.45 3.72 16.7 3.5C15.96 3.28 15.17 3.26 14.4 3.3C13.17 3.37 11.96 3.68 10.9 4.3C9.59 5.06 8.61 6.26 7.9 7.6C7.18 8.95 6.85 10.47 6.85 12C6.85 13.53 7.18 15.05 7.9 16.4C8.61 17.74 9.59 18.94 10.9 19.7C11.96 20.32 13.17 20.63 14.4 20.7C15.17 20.74 15.96 20.72 16.7 20.5C17.45 20.28 18.15 19.9 18.75 19.4C18.06 19.66 17.33 19.82 16.6 19.9C16 19.96 15.4 19.99 14.8 19.9C14.18 19.81 13.57 19.62 13 19.35C13.91 19.08 14.74 18.58 15.4 17.9C16.17 17.11 16.57 16.05 16.9 15C17.21 14.03 17.35 13.02 17.35 12C17.35 10.98 17.21 9.97 16.9 9C16.57 7.95 16.17 6.89 15.4 6.1C14.74 5.42 13.91 4.92 13 4.65C13.57 4.38 14.18 4.19 14.8 4.1C15.4 4.01 16 4.04 16.6 4.1C17.33 4.18 18.06 4.34 18.75 4.6z")), mj = /* @__PURE__ */ l("brave", m("M12 2L15.09 2L16.77 4C17.16 3.85 17.58 3.79 18 3.86C18.4 3.93 18.75 4.15 19.09 4.36C19.6 4.69 20.04 5.13 20.36 5.64L19.91 6.82L20.5 8.45L18.55 16C18.4 16.75 18.09 17.47 17.64 18.09C17.26 18.59 16.75 18.96 16.27 19.36C15.18 20.28 14.05 21.18 12.73 21.73C12.48 21.83 12.26 22 12 22C11.74 22 11.52 21.83 11.27 21.73C9.95 21.18 8.82 20.28 7.73 19.36C7.25 18.96 6.74 18.59 6.36 18.09C5.91 17.47 5.6 16.75 5.45 16L3.5 8.45L4.09 6.82L3.64 5.64C3.96 5.13 4.4 4.69 4.91 4.36C5.25 4.15 5.6 3.93 6 3.86C6.42 3.79 6.84 3.85 7.23 4L8.91 2L12 2z"), m("M12 5C12.75 5 13.43 5.55 14.18 5.59C14.91 5.63 15.64 5.52 16.32 5.27C17.18 5.97 17.85 6.88 18.27 7.91C18.38 8.18 18.58 8.44 18.55 8.73C18.51 9.02 18.25 9.22 18.09 9.45C17.59 10.17 16.72 10.6 16.27 11.36C16.15 11.57 16.01 11.76 15.95 12C15.85 12.45 16.35 12.89 16.32 13.36C16.28 13.81 16.17 14.27 15.82 14.55C15.54 14.76 15.17 14.83 14.82 14.82C14.26 14.81 13.82 14.4 13.36 14.09C12.85 13.74 12.39 13.31 12 12.82C11.61 13.31 11.15 13.74 10.64 14.09C10.18 14.4 9.74 14.81 9.18 14.82C8.83 14.83 8.46 14.76 8.18 14.55C7.83 14.27 7.72 13.81 7.68 13.36C7.65 12.89 8.15 12.45 8.05 12C7.99 11.76 7.85 11.57 7.73 11.36C7.28 10.6 6.41 10.17 5.91 9.45C5.75 9.22 5.49 9.02 5.45 8.73C5.42 8.44 5.62 8.18 5.73 7.91C6.15 6.88 6.82 5.97 7.68 5.27C8.36 5.52 9.09 5.63 9.82 5.59C10.57 5.55 11.25 5 12 5zM12 14.45C12.45 14.45 12.85 14.74 13.27 14.91C13.73 15.1 14.42 15.02 14.55 15.5C14.58 15.65 14.57 15.8 14.55 15.95C14.45 16.43 13.83 16.55 13.45 16.86C13.09 17.16 12.8 17.57 12.36 17.77C12.25 17.83 12.13 17.91 12 17.91C11.87 17.91 11.75 17.83 11.64 17.77C11.2 17.57 10.91 17.16 10.55 16.86C10.17 16.55 9.55 16.43 9.45 15.95C9.43 15.8 9.42 15.65 9.45 15.5C9.58 15.02 10.27 15.1 10.73 14.91C11.15 14.74 11.55 14.45 12 14.45z"), m("M12.91 7.82C13.33 7.46 13.83 7.21 14.36 7.09C15.13 6.92 15.94 7.01 16.64 7.36C15.75 7.38 14.92 7.73 14.27 8.32C14.03 8.55 13.75 8.77 13.64 9.09C13.44 9.69 14.57 10.21 14.41 10.82C14.35 11.04 14.22 11.23 14.09 11.41C13.71 11.95 12.75 11.95 12.45 12.55C12.3 12.85 12.22 13.2 12.23 13.55L11.77 13.55C11.78 13.2 11.7 12.85 11.55 12.55C11.25 11.95 10.29 11.95 9.91 11.41C9.78 11.23 9.65 11.04 9.59 10.82C9.43 10.21 10.56 9.69 10.36 9.09C10.25 8.77 9.97 8.55 9.73 8.32C9.08 7.73 8.25 7.38 7.36 7.36C8.06 7.01 8.87 6.92 9.64 7.09C10.17 7.21 10.67 7.46 11.09 7.82L10.64 11C11.03 11.29 11.51 11.45 12 11.45C12.49 11.45 12.97 11.29 13.36 11L12.91 7.82z")), hj = /* @__PURE__ */ l("arc-logo", h(1, "M6.86 10.82L9.82 5A1.91 1.91 0 0 1 13.27 5L19.05 17.23A1.91 1.91 0 0 1 18.14 19.77A1.91 1.91 0 0 1 15.59 18.86L11.55 10.36L10.14 13.27M4.86 15.5L4.05 17.23A1.91 1.91 0 0 0 4.96 19.77A1.91 1.91 0 0 0 7.5 18.86L8.23 17.32M12.86 13.41C10 13.82 7.45 12.64 6.18 10.36A1.91 1.91 0 0 0 3.75 9.2A1.91 1.91 0 0 0 2.59 11.64C4.09 15.18 7.64 17.41 11.55 17.41C12.64 17.41 13.55 17.27 14.5 17M16.5 10.86C17.27 9.73 17.64 8.91 17.77 8.05A1.91 1.91 0 0 1 20.05 6.59A1.91 1.91 0 0 1 21.5 8.86C20.91 11 19.91 12.91 18.36 14.45")), gj = /* @__PURE__ */ l("vivaldi", m("M12 2C20.9 2 22 3.1 22 12s-1.1 10-10 10S2 20.9 2 12 3.1 2 12 2z"), m("M12 4.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 1 0 0-15z"), m("M8.35 8.25C8.83 8.25 9.18 8.65 9.55 8.95C10.41 9.66 10.3 11.13 11.1 11.9C11.57 12.35 12.05 12.89 12.7 12.95C13.29 13.01 13.88 12.81 14.3 12.4C14.65 12.06 14.86 11.59 14.9 11.1C14.93 10.65 14.57 10.25 14.55 9.8C14.54 9.44 14.49 9.05 14.7 8.75C14.95 8.4 15.37 8.22 15.8 8.25C16.34 8.29 16.79 8.68 16.95 9.2C17.06 9.56 16.88 9.93 16.8 10.3C16.53 11.5 15.61 12.43 15 13.5C14.4 14.55 14.14 15.85 13.2 16.6C12.83 16.9 12.48 17.3 12 17.3C11.52 17.3 11.17 16.9 10.8 16.6C9.83 15.83 9.61 14.48 9 13.4C8.39 12.32 7.36 11.42 7.2 10.2C7.14 9.76 6.98 9.29 7.2 8.9C7.44 8.49 7.88 8.25 8.35 8.25z")), _j = /* @__PURE__ */ l("tor-browser", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), h(1.3, "M12 4.45a7.55 7.55 0 0 1 0 15.1", "flat") + h(1.2, "M12 7.5a4.5 4.5 0 0 1 0 9", "flat") + m("M12 9.9a2.1 2.1 0 0 1 0 4.2z")), vj = /* @__PURE__ */ l("duckduckgo", h(1, "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 1 0 0-19z") + m("M12 3.8a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 1 0 0-16.4z"), m("M8.23 5.31C8.84 5.15 9.47 5.15 10.08 5.31C10.86 5.51 11.56 5.95 12.08 6.58C12.7 6.81 13.26 7.18 13.69 7.69C14.11 8.18 14.34 8.78 14.54 9.38C14.76 10.08 14.87 10.81 14.85 11.54C15.39 11.47 15.93 11.37 16.46 11.23C16.82 11.14 17.2 10.65 17.46 10.92C17.6 11.06 17.63 11.27 17.62 11.46C17.58 11.86 17.11 12.02 16.77 12.23C16.16 12.61 15.41 12.62 14.69 12.69C14.15 12.75 13.57 12.46 13.08 12.69C12.79 12.82 12.42 12.92 12.38 13.23C12.34 13.58 12.77 13.75 13.08 13.92C13.55 14.2 14.15 14.07 14.69 14.08C15.35 14.08 16.12 13.49 16.62 13.92C16.75 14.03 16.88 14.15 16.92 14.31C17 14.67 16.48 14.75 16.15 14.92C15.59 15.21 14.94 15.11 14.31 15.08C13.62 15.05 12.95 14.92 12.31 14.69C12.25 15.08 12.25 15.46 12.31 15.85C12.36 16.22 12.46 16.58 12.62 16.92C12.92 16.99 13.23 17.02 13.54 17C14.29 16.95 15.01 16.62 15.54 16.08C15.77 16.48 15.92 16.92 16 17.38C16.07 17.79 16.07 18.21 16 18.62L14.31 18.31L13.69 19.08L14.23 20.62L9.46 20.62C8.93 18.71 8.44 16.78 8 14.85C7.72 13.65 7.28 12.46 7.23 11.23C7.19 10.42 7.09 9.59 7.38 8.85C7.59 8.32 7.88 7.83 8.31 7.46C8.76 7.06 9.32 6.79 9.92 6.69C9.6 6.55 9.27 6.45 8.92 6.38C8.65 6.33 8.36 6.31 8.08 6.31L8.77 5.69L8.23 5.31z"), m("M9.5 9.75a.75 .75 0 1 0 0 1.5 .75 .75 0 1 0 0-1.5zM13.85 9.55a.65 .65 0 1 0 0 1.3 .65 .65 0 1 0 0-1.3z") + h(.6, "M9.85 17.23C9.73 17.63 9.7 18.05 9.77 18.46C9.85 18.92 9.9 19.45 10.31 19.69C10.88 20.02 11.37 19.02 12 18.85C12.55 18.69 13.12 18.65 13.69 18.69M12.04 17.38L12.04 18.77")), yj = /* @__PURE__ */ l("bing", m("M5.2 15L5.2 2.81A.9 .9 0 0 1 6.59 2.05L9.14 3.71A2 2 0 0 1 10.05 5.39L10.05 17.7C9.56 18.19 8.9 18.48 8.2 18.5C7.5 18.52 6.84 18.24 6.3 17.8C5.47 17.12 5.06 16.06 5.2 15zM5.5 18.3C5.86 18.83 6.39 19.22 7 19.4C7.63 19.59 8.3 19.55 8.9 19.3L15.8 15.3C16.32 15.33 16.79 15.58 17.1 16C17.39 16.4 17.45 16.91 17.4 17.4C17.34 17.97 16.94 18.43 16.6 18.9C15.85 19.94 14.76 20.66 13.6 21.2C12.65 21.64 11.65 22.01 10.6 22C9.5 21.99 8.4 21.73 7.5 21.1C6.53 20.43 5.82 19.44 5.5 18.3zM12.5 8.3C13.12 8.27 13.64 8.73 14.2 9C14.82 9.3 15.44 9.6 16 10C16.93 10.67 17.78 11.47 18.3 12.5C18.69 13.28 18.93 14.13 18.95 15C18.97 15.94 18.74 16.87 18.3 17.7C18.41 17.09 18.34 16.47 18.1 15.9C17.9 15.43 17.6 15.02 17.2 14.7C16.82 14.4 16.35 14.27 15.9 14.1C15.29 13.87 14.56 13.94 14 13.6C13.56 13.33 13.22 12.91 12.9 12.5C12.18 11.59 11.5 10.56 11.55 9.4C11.56 9.09 11.48 8.72 11.7 8.5C11.9 8.3 12.22 8.31 12.5 8.3z")), bj = /* @__PURE__ */ l("yandex", m("M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z"), m("M13.25 18.5H15.35V5.5H12.3C9.25 5.5 7.65 7.05 7.65 9.35 7.65 11.2 8.55 12.25 10.15 13.4L7.35 18.5H9.65L12.75 12.85 11.7 12.15C10.4 11.25 9.75 10.6 9.75 9.2 9.75 7.95 10.6 7.15 12.3 7.15H13.25z")), xj = /* @__PURE__ */ l("baidu", m("M12 10.1C12.84 10.14 13.54 10.68 14.2 11.2C14.98 11.82 15.32 12.87 16 13.6C16.74 14.39 17.82 14.85 18.5 15.7C19.11 16.46 19.79 17.23 19.9 18.2C20 19.13 19.79 20.08 19.2 20.8C18.64 21.49 17.77 21.83 16.9 22C16 22.17 15.1 21.84 14.2 21.7C13.46 21.59 12.75 21.32 12 21.3C11.23 21.28 10.47 21.53 9.7 21.6C8.83 21.68 7.95 21.89 7.1 21.7C6.33 21.53 5.55 21.27 5 20.7C4.39 20.06 4.07 19.19 4.1 18.3C4.12 17.49 4.55 16.77 5 16.1C5.55 15.27 6.52 14.82 7.2 14.1C8.02 13.24 8.45 12.01 9.4 11.3C10.19 10.71 11.02 10.05 12 10.1zM4.84 6.61A2.3 3-4 0 0 2.76 9.76A2.3 3-4 0 0 5.26 12.59A2.3 3-4 0 0 7.34 9.44A2.3 3-4 0 0 4.84 6.61zM9.65 2.02a2.18 3.08 0 1 0 0 6.16 2.18 3.08 0 1 0 0-6.16zM15.82 2.45A2.3 3 10 0 0 13.03 5A2.3 3 10 0 0 14.78 8.35A2.3 3 10 0 0 17.57 5.8A2.3 3 10 0 0 15.82 2.45zM18.69 7.96A2.3 2.95-4 0 0 16.61 11.06A2.3 2.95-4 0 0 19.11 13.84A2.3 2.95-4 0 0 21.19 10.74A2.3 2.95-4 0 0 18.69 7.96z"), h(1.2, "M10.7 13.35V19.6H8.95a1.85 1.85 0 0 1 0-3.7H10.7M12.7 15.4V18.2a1.4 1.4 0 0 0 1.4 1.4H16V15.4", "flat")), Sj = /* @__PURE__ */ l("vs-code", m("M22 5.09A1.1 1.1 0 0 0 21.38 4.1L17.43 2.15A1.5 1.5 0 0 0 15.74 2.4L7.95 9.65L4.61 6.93A1 1 0 0 0 3.32 6.96L2.22 7.92A.9 .9 0 0 0 2.22 9.28L5.35 12L2.22 14.72A.9 .9 0 0 0 2.22 16.08L3.32 17.04A1 1 0 0 0 4.61 17.07L7.95 14.35L15.74 21.6A1.5 1.5 0 0 0 17.43 21.85L21.38 19.9A1.1 1.1 0 0 0 22 18.91zM17.05 7.45L11.1 12L17.05 16.55z")), Cj = /* @__PURE__ */ l("visual-studio", m("M22 5.09A1.1 1.1 0 0 0 21.38 4.1L17.51 2.2A1.5 1.5 0 0 0 15.74 2.53L9.2 9.7L4.92 6.19A1 1 0 0 0 3.89 6.04L2.48 6.64A.8 .8 0 0 0 2 7.38L2 16.62A.8 .8 0 0 0 2.48 17.36L3.89 17.96A1 1 0 0 0 4.92 17.81L9.2 14.3L15.74 21.47A1.5 1.5 0 0 0 17.51 21.8L21.38 19.9A1.1 1.1 0 0 0 22 18.91zM17.05 7.75L11.9 12L17.05 16.25zM4.5 9.1L7.15 12L4.5 14.9z")), wj = /* @__PURE__ */ l("jetbrains", h(1.05, "M8 4.1A3.6 3.6 0 0 1 10.54 3.05L19.65 3.05A1.3 1.3 0 0 1 20.95 4.35L20.95 13.46A3.6 3.6 0 0 1 19.9 16L16 19.9A3.6 3.6 0 0 1 13.46 20.95L4.35 20.95A1.3 1.3 0 0 1 3.05 19.65L3.05 10.54A3.6 3.6 0 0 1 4.1 8z") + m("M5.6 7.7L16.3 7.7L16.3 18.4L5.6 18.4z"), h(1.2, "M6.9 16.55H11.5", "flat")), Tj = /* @__PURE__ */ l("intellij-idea", m("M2.5 3.5A1 1 0 0 1 3.5 2.5L20.5 2.5A1 1 0 0 1 21.5 3.5L21.5 20.5A1 1 0 0 1 20.5 21.5L3.5 21.5A1 1 0 0 1 2.5 20.5z"), h(1.7, "M5.4 5.85H9.4M5.4 12.05H9.4M7.4 5.85V12.05M15.15 5V9.9C15.15 11.4 14.3 12.15 13 12.15 12.1 12.15 11.5 11.8 10.9 11.1", "flat") + h(1.25, "M4.25 18.55H11.4", "flat")), Ej = /* @__PURE__ */ l("webstorm", m("M2.5 3.5A1 1 0 0 1 3.5 2.5L20.5 2.5A1 1 0 0 1 21.5 3.5L21.5 20.5A1 1 0 0 1 20.5 21.5L3.5 21.5A1 1 0 0 1 2.5 20.5z"), m("M3.95 5L5.75 5L6.95 9.5L8.3 5L9.6 5L10.95 9.5L12.1 5L13.9 5L11.65 12.9L10.25 12.9L8.95 8.4L7.65 12.9L6.2 12.9z") + h(1.65, "M18.7 6.7C18 6.1 17.2 5.8 16.3 5.8 15 5.8 14.2 6.5 14.2 7.4 14.2 9.7 18.95 8.3 18.95 10.5 18.95 11.55 18 12.2 16.7 12.2 15.5 12.2 14.5 11.7 13.7 10.95", "flat") + h(1.25, "M4.25 18.55H11.4", "flat")), eM = /* @__PURE__ */ l("pycharm", m("M2.5 3.5A1 1 0 0 1 3.5 2.5L20.5 2.5A1 1 0 0 1 21.5 3.5L21.5 20.5A1 1 0 0 1 20.5 21.5L3.5 21.5A1 1 0 0 1 2.5 20.5z"), h(1.7, "M5.1 12.9V5.8H7.8a2.05 2.05 0 0 1 0 4.1H5.1M17.8 6.75a3.2 3.2 0 1 0 0 4.45", "flat") + h(1.25, "M4.25 18.55H11.4", "flat")), tM = /* @__PURE__ */ l("rider", m("M2.5 3.5A1 1 0 0 1 3.5 2.5L20.5 2.5A1 1 0 0 1 21.5 3.5L21.5 20.5A1 1 0 0 1 20.5 21.5L3.5 21.5A1 1 0 0 1 2.5 20.5z"), h(1.7, "M5.1 12.9V5.8H8a1.95 1.95 0 0 1 0 3.9H5.1M7.7 9.5 10.25 12.9M13.35 5.8H15.5a3.2 3.2 0 0 1 0 6.4H13.35z", "flat") + h(1.25, "M4.25 18.55H11.4", "flat")), nM = /* @__PURE__ */ l("neovim", m("M5.3 4.9L8.2 2L19.1 18.6L16.1 21.6zM15.95 2L20.15 6.2L20.15 17.6L19.8 17.95L15.95 12.1zM3.95 6.25L4.55 5.65L8.2 11.2L8.2 22L3.95 17.7z")), rM = /* @__PURE__ */ l("vim", m("M12 2L22 12L12 22L2 12z") + m("M3.86 3.36L10.36 3.36L10.36 4.59L9.32 4.59L9.32 11.86L16.64 4.59L14.77 4.59L14.77 3.36L21.27 3.36L21.27 4.36L6.64 19.41L5 19.41L5 4.59L3.86 4.59z") + h(1.6, "M3.86 3.36L10.36 3.36L10.36 4.59L9.32 4.59L9.32 11.86L16.64 4.59L14.77 4.59L14.77 3.36L21.27 3.36L21.27 4.36L6.64 19.41L5 19.41L5 4.59L3.86 4.59z", "flat"), m("M3.86 3.36L10.36 3.36L10.36 4.59L9.32 4.59L9.32 11.86L16.64 4.59L14.77 4.59L14.77 3.36L21.27 3.36L21.27 4.36L6.64 19.41L5 19.41L5 4.59L3.86 4.59z")), iM = /* @__PURE__ */ l("emacs", h(.95, "M12 2.48a9.52 9.52 0 1 0 0 19.04 9.52 9.52 0 1 0 0-19.04z") + m("M10.5 5.7C11.21 5.3 11.99 5.03 12.8 4.9C13.43 4.8 14.09 4.65 14.7 4.85C15.28 5.04 15.89 5.32 16.1 5.9C16.25 6.33 16.23 6.81 16 7.2C15.71 7.69 15.05 7.75 14.5 7.9C13.79 8.09 13.02 7.83 12.3 7.95C11.74 8.04 11.12 8.03 10.7 8.4C10.48 8.6 10.25 8.81 10.2 9.1C10.08 9.74 11.06 9.84 11.6 10.2C12.7 10.93 13.92 11.45 15.2 11.75C14.01 11.74 12.83 11.93 11.7 12.3C10.92 12.56 10 12.64 9.5 13.3C9.21 13.69 8.9 14.12 9 14.6C9.1 15.08 9.58 15.34 10 15.6C10.73 16.04 11.65 15.83 12.5 15.9C13.5 15.98 14.51 15.83 15.5 16C16.21 16.12 17.3 15.78 17.4 16.5C17.45 16.82 17.28 17.13 17.1 17.4C16.71 17.99 15.88 18 15.2 18.2C14.36 18.45 13.47 18.49 12.6 18.6C11.34 18.76 10.07 18.88 8.8 18.95C9.96 18.57 11.13 18.22 12.3 17.9C13.21 17.65 14.91 18.19 14.6 17.3C14.35 16.58 13.26 17.09 12.5 17C11.17 16.84 9.77 17.12 8.5 16.7C7.66 16.42 6.68 16.25 6.2 15.5C5.91 15.05 5.72 14.53 5.8 14C5.9 13.35 6.49 12.92 7 12.5C7.78 11.87 8.82 11.72 9.8 11.5C10.52 11.34 11.26 11.23 12 11.2C10.89 10.98 9.84 10.53 8.9 9.9C8.28 9.48 7.34 9.25 7.3 8.5C7.28 8.1 7.44 7.71 7.7 7.4C8.12 6.91 8.87 7.02 9.5 6.9C10.48 6.71 11.52 6.93 12.5 6.7C13.12 6.55 14.23 6.79 14 6.2C13.88 5.9 13.5 5.83 13.2 5.7C12.34 5.32 11.36 5.32 10.5 5.7z")), aM = /* @__PURE__ */ l("sublime-text", m("M4.35 6.99A.6 .6 0 0 1 4.78 6.42L18.88 2.14A.6 .6 0 0 1 19.65 2.71L19.65 7.11A.6 .6 0 0 1 19.23 7.68L13.15 9.55L19.23 11.52A.6 .6 0 0 1 19.65 12.09L19.65 17.01A.6 .6 0 0 1 19.22 17.58L5.12 21.86A.6 .6 0 0 1 4.35 21.29L4.35 16.89A.6 .6 0 0 1 4.77 16.32L10.85 14.4L4.77 12.48A.6 .6 0 0 1 4.35 11.91z")), oM = /* @__PURE__ */ l("zed", h(1.2, "M12 2.6H20.7L3.3 21.4H12") + h(1.2, "M2.6 17.65V3.7a1.1 1.1 0 0 1 1.1-1.1H12M12 21.4H20.3a1.1 1.1 0 0 0 1.1-1.1V6.35M6.05 14.5V7.15a1.1 1.1 0 0 1 1.1-1.1H17.6M6.4 17.9H16.9a1.1 1.1 0 0 0 1.1-1.1V9.5M9.5 11.35V10.4a.85 .85 0 0 1 .85-.85H14.3M9.7 14.45H13.65a.85 .85 0 0 0 .85-.85V12.65", "flat")), sM = /* @__PURE__ */ l("xcode", m("M2.2 8.1A4.6 4.6 0 0 1 6.8 3.5L15.1 3.5A4.6 4.6 0 0 1 19.7 8.1L19.7 16.7A4.6 4.6 0 0 1 15.1 21.3L6.8 21.3A4.6 4.6 0 0 1 2.2 16.7z"), h(1.5, "M12.27 7.45L6.45 17M10 7.45L15.45 17M5.64 14.45L16.27 14.45") + m("M12 2.82C12.65 2.62 13.36 2.65 14 2.91C14.51 3.12 14.98 3.44 15.27 3.91C15.59 4.42 15.62 5.04 15.59 5.64C15.55 6.35 15.15 6.97 14.91 7.64C13.35 11.86 9.56 15.07 8.18 19.36C8.02 19.89 7.57 20.38 7.73 20.91C7.9 21.48 8.41 21.87 9 21.95C9.42 22.01 9.84 21.87 10.18 21.64C10.67 21.3 10.73 20.62 11 20.09C12.67 16.85 13.4 13.14 15.27 10C15.95 8.85 16.28 7.37 17.45 6.73C17.86 6.5 18.27 6.15 18.73 6.27C19.02 6.35 19.2 6.65 19.45 6.82C19.86 7.09 20.28 7.34 20.73 7.55L21.95 5.27C21.65 4.96 21.25 4.75 20.82 4.68C20.52 4.63 20.2 4.8 19.91 4.73C19.38 4.6 19.15 3.97 18.73 3.64C18.21 3.23 17.69 2.82 17.09 2.55C16.21 2.15 15.24 2.02 14.27 2C13.51 1.98 12.75 2.08 12 2.27L12 2.82z") + h(1.7, "M12 2.82C12.65 2.62 13.36 2.65 14 2.91C14.51 3.12 14.98 3.44 15.27 3.91C15.59 4.42 15.62 5.04 15.59 5.64C15.55 6.35 15.15 6.97 14.91 7.64C13.35 11.86 9.56 15.07 8.18 19.36C8.02 19.89 7.57 20.38 7.73 20.91C7.9 21.48 8.41 21.87 9 21.95C9.42 22.01 9.84 21.87 10.18 21.64C10.67 21.3 10.73 20.62 11 20.09C12.67 16.85 13.4 13.14 15.27 10C15.95 8.85 16.28 7.37 17.45 6.73C17.86 6.5 18.27 6.15 18.73 6.27C19.02 6.35 19.2 6.65 19.45 6.82C19.86 7.09 20.28 7.34 20.73 7.55L21.95 5.27C21.65 4.96 21.25 4.75 20.82 4.68C20.52 4.63 20.2 4.8 19.91 4.73C19.38 4.6 19.15 3.97 18.73 3.64C18.21 3.23 17.69 2.82 17.09 2.55C16.21 2.15 15.24 2.02 14.27 2C13.51 1.98 12.75 2.08 12 2.27L12 2.82z"), m("M12 2.82C12.65 2.62 13.36 2.65 14 2.91C14.51 3.12 14.98 3.44 15.27 3.91C15.59 4.42 15.62 5.04 15.59 5.64C15.55 6.35 15.15 6.97 14.91 7.64C13.35 11.86 9.56 15.07 8.18 19.36C8.02 19.89 7.57 20.38 7.73 20.91C7.9 21.48 8.41 21.87 9 21.95C9.42 22.01 9.84 21.87 10.18 21.64C10.67 21.3 10.73 20.62 11 20.09C12.67 16.85 13.4 13.14 15.27 10C15.95 8.85 16.28 7.37 17.45 6.73C17.86 6.5 18.27 6.15 18.73 6.27C19.02 6.35 19.2 6.65 19.45 6.82C19.86 7.09 20.28 7.34 20.73 7.55L21.95 5.27C21.65 4.96 21.25 4.75 20.82 4.68C20.52 4.63 20.2 4.8 19.91 4.73C19.38 4.6 19.15 3.97 18.73 3.64C18.21 3.23 17.69 2.82 17.09 2.55C16.21 2.15 15.24 2.02 14.27 2C13.51 1.98 12.75 2.08 12 2.27L12 2.82z")), cM = /* @__PURE__ */ l("android-studio", m("M3.77 6.27C3.77 5.83 3.95 5.4 4.27 5.09C4.58 4.79 5.04 4.73 5.45 4.64C6.03 4.52 6.61 4.52 7.18 4.64C6.73 4.97 6.35 5.41 6.09 5.91C5.83 6.4 5.67 6.95 5.64 7.5C5.22 7.54 4.8 7.42 4.45 7.18C4.14 6.96 3.9 6.65 3.77 6.27zM6.86 7.5A5.14 5.14 0 0 1 12 2.36A5.14 5.14 0 0 1 17.14 7.5zM3.77 8.27L18.77 8.27A1.45 1.45 0 0 1 20.23 9.73L20.23 9.85A1.34 1.34 0 0 1 18.89 11.18L17.55 11.18L17.55 19.27L5.32 19.27A1.55 1.55 0 0 1 3.77 17.73zM18.32 12.09L20.23 12.09L20.23 21A.95 .95 0 0 1 19.27 21.95L18.32 21.95z") + h(.9, "M8.64 2.41L9.73 4.27M15.36 2.41L14.27 4.27"), m("M9.64 5.41A.55 .55 0 0 0 9.09 5.95A.55 .55 0 0 0 9.64 6.5A.55 .55 0 0 0 10.18 5.95A.55 .55 0 0 0 9.64 5.41zM14.36 5.41A.55 .55 0 0 0 13.82 5.95A.55 .55 0 0 0 14.36 6.5A.55 .55 0 0 0 14.91 5.95A.55 .55 0 0 0 14.36 5.41z") + h(3.2, "M12 9.55L12 11.09M12 14L8.36 21.09M12 14L15.64 21.09") + m("M12 10.18A2.18 2.18 0 0 0 9.82 12.36A2.18 2.18 0 0 0 12 14.55A2.18 2.18 0 0 0 14.18 12.36A2.18 2.18 0 0 0 12 10.18z"), h(1.4, "M12 9.55L12 11.09M12 14L8.36 21.09M12 14L15.64 21.09") + h(1, "M12 11.18A1.18 1.18 0 0 0 10.82 12.36A1.18 1.18 0 0 0 12 13.55A1.18 1.18 0 0 0 13.18 12.36A1.18 1.18 0 0 0 12 11.18z")), lM = /* @__PURE__ */ l("eclipse", m("M13.05 3.05a8.95 8.95 0 1 0 0 17.9 8.95 8.95 0 1 0 0-17.9zM12 2A10 10 0 0 0 12 22A10.1 10.1 0 0 1 12 2z"), h(1.1, "M3.9 9.8H23M3.9 12H23M3.9 14.2H23", "flat")), uM = /* @__PURE__ */ l("notepad-plus-plus", m("M4.9 12.7C4.89 11.74 5.06 10.79 5.4 9.9C5.8 8.87 6.35 7.9 7.2 7.2C7.95 6.58 8.83 6.12 9.8 6C10.76 5.88 11.74 6.05 12.6 6.5L17 9.5L18.7 9.2C19.37 9.53 19.71 10.29 19.5 11C19.31 11.65 18.51 11.81 17.9 12.1C17.15 12.46 16.33 12.66 15.5 12.7L4.9 12.7z") + m("M14.4 3.6a2.7 3.4 0 1 0 0 6.8 2.7 3.4 0 1 0 0-6.8zM19.44 4.76A2 2.6 12 0 0 16.94 6.88A2 2.6 12 0 0 18.36 9.84A2 2.6 12 0 0 20.86 7.72A2 2.6 12 0 0 19.44 4.76z") + m("M2 13.6L18.6 13.6L22 14.4L18.6 15.2L2 15.2z") + h(1.1, "M5.6 14.8C5.62 15.71 5.86 16.6 6.3 17.4C6.72 18.16 7.2 18.94 8 19.3C8.73 19.63 9.58 19.75 10.3 19.4C10.96 19.08 11.54 18.53 11.6 17.8C11.65 17.18 11.42 16.55 10.9 16.2C10.41 15.88 9.78 15.76 9.3 16.1C8.89 16.39 8.69 16.91 8.8 17.4"), m("M14.4 4.6a1.7 2.4 0 1 0 0 4.8 1.7 2.4 0 1 0 0-4.8zM19.28 5.63A1 1.6 12 0 0 17.97 6.99A1 1.6 12 0 0 18.62 8.77A1 1.6 12 0 0 19.93 7.41A1 1.6 12 0 0 19.28 5.63z"), m("M14.5 6.65a.75 .75 0 1 0 0 1.5 .75 .75 0 1 0 0-1.5zM19.05 6.9a.5 .5 0 1 0 0 1 .5 .5 0 1 0 0-1z")), dM = /* @__PURE__ */ l("obs-studio", h(1, "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 1 0 0-19z") + m("M9.65 3.7C8.96 4.22 8.39 4.86 7.95 5.6C7.51 6.34 7.14 7.14 7.1 8C7.07 8.8 7.26 9.6 7.65 10.3C8.32 10.25 8.99 10.37 9.6 10.65C10.25 10.95 10.8 11.41 11.2 12C11.64 12.65 11.83 13.42 11.85 14.2C11.87 14.97 11.68 15.73 11.3 16.4C10.88 17.14 10.27 17.75 9.5 18.1C8.47 18.57 7.28 18.55 6.27 18.05C7.06 18.38 7.9 18.56 8.76 18.57C9.62 18.58 10.5 18.5 11.27 18.11C11.98 17.73 12.57 17.17 12.98 16.48C12.6 15.92 12.37 15.28 12.31 14.62C12.25 13.91 12.37 13.19 12.68 12.55C13.02 11.85 13.59 11.29 14.26 10.89C14.92 10.49 15.67 10.27 16.44 10.27C17.29 10.26 18.13 10.48 18.81 10.98C19.73 11.64 20.31 12.67 20.38 13.8C20.28 12.95 20.01 12.13 19.59 11.38C19.17 10.63 18.66 9.91 17.93 9.44C17.26 9.01 16.47 8.78 15.67 8.77C15.38 9.38 14.94 9.9 14.39 10.28C13.81 10.7 13.13 10.95 12.42 11C11.64 11.05 10.87 10.84 10.19 10.46C9.52 10.09 8.95 9.55 8.56 8.88C8.13 8.15 7.9 7.32 7.99 6.47C8.1 5.35 8.71 4.33 9.65 3.7z")), fM = /* @__PURE__ */ l("vlc", m("M10.9 2.5C11.05 2.15 11.3 2 11.6 2H12.4C12.7 2 12.95 2.15 13.1 2.5L13.9 4.85Q12 5.5 10.1 4.85zM9 8.25Q12 9.8 15 8.25L16.15 11.85Q12 14.6 7.85 11.85zM7.15 14.6H6C5.5 14.6 5.25 14.8 5.1 15.25L3.25 21.3C3.1 21.8 3.3 22 3.7 22H20.3C20.7 22 20.9 21.8 20.75 21.3L18.9 15.25C18.75 14.8 18.5 14.6 18 14.6H16.85C17.35 15.7 16.9 16 15.9 16.45 13.5 17.5 10.5 17.5 8.1 16.45 7.1 16 6.65 15.7 7.15 14.6z")), pM = /* @__PURE__ */ t({
	AirbnbIcon: () => gM,
	AudiIcon: () => tN,
	BmwIcon: () => EM,
	BookingIcon: () => _M,
	DoordashIcon: () => xM,
	GoogleMapsIcon: () => yM,
	HondaIcon: () => rN,
	HyundaiIcon: () => iN,
	LyftIcon: () => hM,
	MazdaIcon: () => aN,
	MercedesIcon: () => eN,
	MitsubishiIcon: () => sN,
	NasaIcon: () => dN,
	NissanIcon: () => oN,
	RenaultIcon: () => cN,
	SpacexIcon: () => uN,
	TeslaIcon: () => wM,
	ToyotaIcon: () => TM,
	TripadvisorIcon: () => vM,
	TrustpilotIcon: () => SM,
	UberIcon: () => mM,
	VolkswagenIcon: () => nN,
	VolvoIcon: () => lN,
	WazeIcon: () => bM,
	YelpIcon: () => CM
}), mM = /* @__PURE__ */ l("uber", h(1.05, "M2.53 8.6V12.4C2.53 15.55 6.75 15.55 6.75 12.4M6.75 8.6V15.25M8.75 8.6V15.25M8.75 12.8A2.05 2.05 0 1 0 12.85 12.8A2.05 2.05 0 1 0 8.75 12.8zM14.4 12.85H18.35A2 2 0 1 0 17.75 14.2M19.95 10.4V15.25M19.95 13.1V12.9C19.95 11.6 20.8 10.95 22 11", "flat")), hM = /* @__PURE__ */ l("lyft", m("M2 5.4H4.95V13.1C4.95 14.2 5.3 14.9 5.8 15.4C5.3 15.6 4.8 15.65 4.4 15.65C2.9 15.65 2 14.4 2 12.9zM5.75 8.3H8.6V12.1C8.6 12.45 8.8 12.7 9.1 12.7C9.4 12.7 9.55 12.45 9.55 12.1V8.3H12.4V15C12.4 17.4 10.9 18.75 8.6 18.75C7.7 18.75 7 18.6 6.4 18.35V15.8C7 16.1 7.4 16.25 8 16.25C9 16.25 9.5 15.8 9.7 15C9.4 15.4 8.9 15.6 8.3 15.6C6.7 15.6 5.75 14.4 5.75 12.7zM13.3 15.65V9.1C13.3 6.8 14.9 5.15 17.1 5.15C19.2 5.15 20.7 6.5 21 8.3H22V11.3H21.05V11.6C21.05 12.4 21.4 12.7 22 12.7V15.65C19.6 15.65 18.1 14.3 18.1 12V9C18.1 8.5 17.7 8.1 17.15 8.1C16.5 8.1 16.1 8.5 16.1 9V9.8H17.35V12.75H16.1C16 14.5 15.1 15.6 13.3 15.65z")), gM = /* @__PURE__ */ l("airbnb", h(1.35, "M12 2.7C10.6 2.7 9.85 3.5 9.3 4.6C7.4 8.3 5.6 12 3.8 15.7C2.3 19 4.4 21.3 6.9 21.3C10 21.3 14.7 16.6 14.7 12.7C14.7 11 13.6 10 12 10C10.4 10 9.3 11 9.3 12.7C9.3 16.6 14 21.3 17.1 21.3C19.6 21.3 21.7 19 20.2 15.7C18.4 12 16.6 8.3 14.7 4.6C14.15 3.5 13.4 2.7 12 2.7z")), _M = /* @__PURE__ */ l("booking", m("M4 2.5H20A1.5 1.5 0 0 1 21.5 4V20A1.5 1.5 0 0 1 20 21.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5z"), m("M8.44 8.68A.95 .95 0 0 1 9.39 7.73H11.72C13.43 7.73 14.19 8.58 14.19 9.82C14.19 10.76 13.81 11.43 13.14 11.76C14.09 12.1 14.52 12.95 14.52 13.9C14.52 15.51 13.43 16.51 11.81 16.51H8.44zM10.2 9.72A.48 .48 0 0 1 10.67 9.24H11.53C12.19 9.24 12.48 9.67 12.48 10.24C12.48 10.81 12.19 11.24 11.53 11.24H10.2zM10.2 13.14A.48 .48 0 0 1 10.67 12.67H11.62C12.38 12.67 12.76 13.14 12.76 13.81C12.76 14.47 12.38 14.99 11.62 14.99H10.2zM16.65 14.42A1.14 1.14 0 1 0 16.65 16.7A1.14 1.14 0 1 0 16.65 14.42z")), vM = /* @__PURE__ */ l("tripadvisor", m("M12 5.65C9.6 5.65 7.5 6.3 5.65 7.6H2L3.65 9.4L7 9.5L8.3 8.05C9.5 7.55 10.8 7.25 12 7.25C13.2 7.25 14.5 7.55 15.7 8.05L17 9.5L20.35 9.4L22 7.6H18.35C16.5 6.3 14.4 5.65 12 5.65z") + m("M7 8.05A5 5 0 1 0 7 18.05A5 5 0 1 0 7 8.05z") + m("M17 8.05A5 5 0 1 0 17 18.05A5 5 0 1 0 17 8.05z") + m("M10 15H14V16.3L12 18.4L10 16.3z"), m("M7 9.65A3.4 3.4 0 1 0 7 16.45A3.4 3.4 0 1 0 7 9.65zM17 9.65A3.4 3.4 0 1 0 17 16.45A3.4 3.4 0 1 0 17 9.65z"), m("M7 11.25A1.8 1.8 0 1 0 7 14.85A1.8 1.8 0 1 0 7 11.25zM17 11.25A1.8 1.8 0 1 0 17 14.85A1.8 1.8 0 1 0 17 11.25z")), yM = /* @__PURE__ */ l("google-maps", m("M12 2C8.1 2 5.1 5 5.1 8.9C5.1 11 6 12.6 7.4 14.3C9.4 16.8 10.6 18.7 11.2 21.2C11.35 21.85 11.65 22 12 22C12.35 22 12.65 21.85 12.8 21.2C13.4 18.7 14.6 16.8 16.6 14.3C18 12.6 18.9 11 18.9 8.9C18.9 5 15.9 2 12 2zM12 5.95A2.95 2.95 0 1 0 12 11.85A2.95 2.95 0 1 0 12 5.95z"), h(.8, "M14.6 1.5L4.9 13.1M18.7 5.05L7.9 17.9M6 3.95L10.2 7.45", "flat")), bM = /* @__PURE__ */ l("waze", h(1.15, "M13 2.58A8.42 8.42 0 0 1 13 19.42H10.5C7 19.1 4 17.6 2.6 14.55C3.7 14.4 4.58 13.6 4.58 12.3V11A8.42 8.42 0 0 1 13 2.58zM10.85 12.55C11.9 15.1 16.1 15.1 17.15 12.55") + m("M8.5 17A2.5 2.5 0 1 0 8.5 22A2.5 2.5 0 1 0 8.5 17z") + m("M13 19.5A2.5 2.5 0 1 0 17.7 18.3z") + m("M11 7.9A1.1 1.1 0 1 0 11 10.1A1.1 1.1 0 1 0 11 7.9zM17 7.9A1.1 1.1 0 1 0 17 10.1A1.1 1.1 0 1 0 17 7.9z")), xM = /* @__PURE__ */ l("doordash", m("M2.45 6.35H16.3C19.6 6.35 22 8.8 22 12C22 15.2 19.6 17.65 16.4 17.65H12.6C12.3 17.65 12 17.5 11.7 17.2L9.1 14.5C8.6 14 8.9 13.35 9.5 13.35H16.3A1.35 1.35 0 0 0 16.3 10.65H6.1C5.8 10.65 5.5 10.5 5.3 10.3L2.25 7.2C1.8 6.8 2 6.35 2.45 6.35z")), SM = /* @__PURE__ */ l("trustpilot", m("M12 2.5L14.35 9.75H22L12 17L5.8 21.5L8.2 14.25L2 9.75H9.65zM12 17L16.4 15.9L18.2 21.5z")), CM = /* @__PURE__ */ l("yelp", m("M6.86 5.1A1.6 1.6 0 0 1 7.84 2.77L11.35 1.83A1.2 1.2 0 0 1 12.86 3.05L12.41 11.37A.85 .85 0 0 1 11.35 12.15L11.1 12.09A.85 .85 0 0 1 10.57 11.68zM12.86 12.89A.8 .8 0 0 1 12.92 11.95L16.45 7.64A1.2 1.2 0 0 1 18.42 7.79L19.97 10.45A1.2 1.2 0 0 1 19.25 12.21L14.02 13.64A.8 .8 0 0 1 13.13 13.31zM13.53 14.43A.8 .8 0 0 1 14.54 14.23L19.06 16.77A1.2 1.2 0 0 1 19.37 18.61L17.64 20.57A1.2 1.2 0 0 1 15.71 20.38L13.03 15.88A.8 .8 0 0 1 13.1 14.97zM10.39 15.17A.8 .8 0 0 1 11.1 14.83L11.56 14.85A.8 .8 0 0 1 12.31 15.69L12.03 21.03A1.2 1.2 0 0 1 10.45 22.1L8.18 21.34A1.3 1.3 0 0 1 7.52 19.38zM10.95 12.28A.9 .9 0 0 1 11.57 13.23L11.52 13.74A.9 .9 0 0 1 10.8 14.53L5.08 15.64A1 1 0 0 1 3.89 14.56L4.2 11.66A1.2 1.2 0 0 1 5.75 10.64z")), wM = /* @__PURE__ */ l("tesla", m("M2 3.95C5 2.6 8.4 2 12 2C15.6 2 19 2.6 22 3.95L21.45 5.1C18.5 3.8 15.3 3.2 12 3.2C8.7 3.2 5.5 3.8 2.55 5.1zM12 6.6L10.05 4.15C7.4 4.3 4.95 4.9 2.95 5.85C3.6 6.7 4.5 7.35 5.6 7.8C5.75 6.65 6.4 6.25 7.6 6.2H9.2L12 22L14.8 6.2H16.4C17.6 6.25 18.25 6.65 18.4 7.8C19.5 7.35 20.4 6.7 21.05 5.85C19.05 4.9 16.6 4.3 13.95 4.15L12 6.6z")), TM = /* @__PURE__ */ l("toyota", m("M12 5.2A10 6.8 0 1 0 12 18.8A10 6.8 0 1 0 12 5.2zM12 6.25A8.35 5.75 0 1 0 12 17.75A8.35 5.75 0 1 0 12 6.25z") + m("M12 5.25A7.45 3.4 0 1 0 12 12.05A7.45 3.4 0 1 0 12 5.25zM12 6.25A6.05 2.1 0 1 0 12 10.45A6.05 2.1 0 1 0 12 6.25z") + m("M12 6.05A2.5 6 0 1 0 12 18.05A2.5 6 0 1 0 12 6.05zM12 7.65A1.3 4.1 0 1 0 12 15.85A1.3 4.1 0 1 0 12 7.65z")), EM = /* @__PURE__ */ l("bmw", h(.8, "M12 2.4A9.6 9.6 0 1 0 12 21.6A9.6 9.6 0 1 0 12 2.4z") + m("M12 6.1A5.9 5.9 0 1 0 12 17.9A5.9 5.9 0 1 0 12 6.1zM12 6.95A5.05 5.05 0 0 1 17.05 12H12zM12 17.05A5.05 5.05 0 0 1 6.95 12H12z") + m("M4.79 6.78L5.62 5.86C6.49 4.89 7.34 5.52 7.06 6.2C7.88 5.67 8.64 6.69 7.77 7.65L6.87 8.66zM5.77 6.59L6.1 6.89L6.34 6.63C6.6 6.33 6.27 6.03 6 6.33zM6.59 7.33L6.96 7.66L7.23 7.36C7.53 7.03 7.15 6.7 6.85 7.03zM10.5 5.7V3.2H11.35L12 4.5L12.65 3.2H13.5V5.7H12.75V4.5L12.3 5.4H11.7L11.25 4.5V5.7zM17.14 4.61L17.69 5.19L16.9 6.4L18.2 5.74L18.67 6.25L17.92 7.5L19.19 6.8L19.73 7.39L17.35 8.65L16.88 8.14L17.63 6.75L16.19 7.41L15.72 6.89z")), eN = /* @__PURE__ */ l("mercedes", h(1.35, "M12 2.67A9.33 9.33 0 1 0 12 21.33A9.33 9.33 0 1 0 12 2.67z") + m("M10.4 11.08L11.7 3H12.3L13.6 11.08L12 12zM13.6 11.07L19.94 16.24L19.64 16.76L12 13.85V12zM12 13.85L4.36 16.76L4.06 16.24L10.4 11.07L12 12z")), tN = /* @__PURE__ */ l("audi", h(1, "M5.18 8.85A3.15 3.15 0 1 0 5.18 15.15A3.15 3.15 0 1 0 5.18 8.85zM9.73 8.85A3.15 3.15 0 1 0 9.73 15.15A3.15 3.15 0 1 0 9.73 8.85zM14.27 8.85A3.15 3.15 0 1 0 14.27 15.15A3.15 3.15 0 1 0 14.27 8.85zM18.82 8.85A3.15 3.15 0 1 0 18.82 15.15A3.15 3.15 0 1 0 18.82 8.85z")), nN = /* @__PURE__ */ l("volkswagen", h(1.25, "M12 2.62A9.38 9.38 0 1 0 12 21.38A9.38 9.38 0 1 0 12 2.62z") + m("M12 9.7L9 3.5L7.55 3.9L10.95 11.2H12H13.05L16.45 3.9L15 3.5L12 9.7zM12 12.2H10.95L9.05 16.1L4.4 7.35L3.35 8.65L8.6 18.95C8.8 19.4 9.3 19.4 9.5 18.95L12 13.5L14.5 18.95C14.7 19.4 15.2 19.4 15.4 18.95L20.65 8.65L19.6 7.35L14.95 16.1L13.05 12.2H12z")), rN = /* @__PURE__ */ l("honda", m("M12 3.9C8.5 3.9 6.5 4 5 4.35C3 4.85 2 6.3 2 8.7C2 11.5 2.4 14 2.8 16C3.4 18.8 4.7 19.6 7 19.9C8.5 20.1 10 20.1 12 20.1C14 20.1 15.5 20.1 17 19.9C19.3 19.6 20.6 18.8 21.2 16C21.6 14 22 11.5 22 8.7C22 6.3 21 4.85 19 4.35C17.5 4 15.5 3.9 12 3.9zM12 4.75C8.6 4.75 6.7 4.85 5.4 5.15C3.7 5.55 2.95 6.7 2.95 8.7C2.95 11.4 3.35 13.8 3.7 15.8C4.2 18.1 5.2 18.7 7.2 19C8.6 19.2 10 19.25 12 19.25C14 19.25 15.4 19.2 16.8 19C18.8 18.7 19.8 18.1 20.3 15.8C20.65 13.8 21.05 11.4 21.05 8.7C21.05 6.7 20.3 5.55 18.6 5.15C17.3 4.85 15.4 4.75 12 4.75zM12 14.05H11.2C9.8 14.05 9.2 13.2 8.8 11.6L7.45 5.5L5.95 5.55L6.95 18.45L9 18.5L9.55 16.2C9.8 15.35 10.3 15.1 11.1 15.1H12H12.9C13.7 15.1 14.2 15.35 14.45 16.2L15 18.5L17.05 18.45L18.05 5.55L16.55 5.5L15.2 11.6C14.8 13.2 14.2 14.05 12.8 14.05H12z")), iN = /* @__PURE__ */ l("hyundai", m("M12 6.85A10 5.15 0 1 0 12 17.15A10 5.15 0 1 0 12 6.85zM8.7 8.3C8.95 8.25 8.95 8.45 8.75 8.7C7.2 10.4 6.1 12.3 5.1 14.2C5.15 14.55 4.95 14.6 4.7 14.4C3.65 13.7 3.1 12.9 3.1 12C3.1 10.4 5.4 9 8.6 8.4zM12.5 7.95C14 7.9 15.4 8.05 16.8 8.4C17.1 8.5 17.1 8.65 16.9 8.8C15.2 10 13.1 10.9 10.95 11.35C10.15 11.5 9.85 11 10 10.25C10.3 9 11 8.05 12.5 7.95zM15.3 15.7C15.05 15.75 15.05 15.55 15.25 15.3C16.8 13.6 17.9 11.7 18.9 9.8C18.85 9.45 19.05 9.4 19.3 9.6C20.35 10.3 20.9 11.1 20.9 12C20.9 13.6 18.6 15 15.4 15.6zM11.5 16.05C10 16.1 8.6 15.95 7.2 15.6C6.9 15.5 6.9 15.35 7.1 15.2C8.8 14 10.9 13.1 13.05 12.65C13.85 12.5 14.15 13 14 13.75C13.7 15 13 15.95 11.5 16.05z")), aN = /* @__PURE__ */ l("mazda", m("M12 4C5.3 4 2 7.2 2 12C2 16.8 5.3 20 12 20C18.7 20 22 16.8 22 12C22 7.2 18.7 4 12 4zM12 5.1C8.8 5.1 6.5 6 5.3 8.1C7.5 9.2 10.7 9.3 12 12.75C13.3 9.3 16.5 9.2 18.7 8.1C17.5 6 15.2 5.1 12 5.1zM12 15.65C11.7 15.65 11.6 15.4 11.5 15.1C10.2 11.9 7.8 11.6 4.6 10.5C4 14.9 6.6 18.65 12 18.65C17.4 18.65 20 14.9 19.4 10.5C16.2 11.6 13.8 11.9 12.5 15.1C12.4 15.4 12.3 15.65 12 15.65z")), oN = /* @__PURE__ */ l("nissan", h(.95, "M2.6 9.2H3.6C4.4 9.2 4.7 8.8 4.9 8.3A8 8 0 0 1 19.1 8.3C19.3 8.8 19.6 9.2 20.4 9.2H21.4M2.6 14.8H3.6C4.4 14.8 4.7 15.2 4.9 15.7A8 8 0 0 0 19.1 15.7C19.3 15.2 19.6 14.8 20.4 14.8H21.4", "flat") + m("M2 13.35V10.65H2.85L4.15 12.2V10.65H4.9V13.35H4.05L2.75 11.8V13.35z") + h(.75, "M6.3 10.65V13.35M10.2 11.02H8.5C7.6 11.02 7.6 12 8.5 12H9.45C10.35 12 10.35 12.98 9.45 12.98H7.75M13.8 11.02H12.1C11.2 11.02 11.2 12 12.1 12H13.05C13.95 12 13.95 12.98 13.05 12.98H11.35", "flat") + m("M14.4 13.35L16 10.65H16.9L18.5 13.35H17.6L17.25 12.75H15.65L15.3 13.35zM16.05 12.05L16.45 11.4L16.85 12.05z") + m("M19.1 13.35V10.65H19.95L21.25 12.2V10.65H22V13.35H21.15L19.85 11.8V13.35z")), sN = /* @__PURE__ */ l("mitsubishi", m("M12 14.9L8.65 9.1L12 3.3L15.35 9.1zM12 14.9H18.7L22.05 20.7H15.35zM12 14.9L8.65 20.7H1.95L5.3 14.9z")), cN = /* @__PURE__ */ l("renault", m("M12.8 2H14.25L19.6 12L14.25 22H12.75L18.05 12L13.5 3.5L9 12L11.65 17L10.9 18.4L7.45 12zM11.2 22H9.75L4.4 12L9.75 2H11.25L5.95 12L10.5 20.5L15 12L12.35 7L13.1 5.6L16.55 12z")), lN = /* @__PURE__ */ l("volvo", h(1.45, "M12 2.72A9.28 9.28 0 1 0 12 21.28A9.28 9.28 0 1 0 12 2.72z"), m("M17.05 2.4H21.7V7.05L20.25 5.6L18.8 7.05L16.95 5.2L18.4 3.75z") + h(1.9, "M17.05 2.4H21.7V7.05L20.25 5.6L18.8 7.05L16.95 5.2L18.4 3.75z", "flat"), m("M17.05 2.4H21.7V7.05L20.25 5.6L18.8 7.05L16.95 5.2L18.4 3.75z") + m("M3.9 10.65H5L5.65 12.3L6.3 10.65H7.4L6.15 13.4H5.15zM9 10.57A1.6 1.45 0 1 0 9 13.47A1.6 1.45 0 1 0 9 10.57zM9 11.42A.65 .6 0 1 0 9 12.62A.65 .6 0 1 0 9 11.42zM10.95 10.65H11.95V12.45H13.1V13.4H10.95zM12.9 10.65H14L14.65 12.3L15.3 10.65H16.4L15.15 13.4H14.15zM18.15 10.57A1.6 1.45 0 1 0 18.15 13.47A1.6 1.45 0 1 0 18.15 10.57zM18.15 11.42A.65 .6 0 1 0 18.15 12.62A.65 .6 0 1 0 18.15 11.42z")), uN = /* @__PURE__ */ l("spacex", m("M1.5 16.2C6.75 11 13.58 7.96 22.5 7.8C15.05 8.69 8.8 11.58 4.18 16.2zM1.6 10.9H4.34L6.12 12.16L4.6 13.05zM6.44 14.47L7.75 13.47L11.48 16.2H8.8z")), dN = /* @__PURE__ */ l("nasa", h(1.2, "M2.1 14.89V10.85C2.1 9.17 3.81 9.22 4.23 10.53L5.23 13.42C5.6 14.73 6.44 14.63 6.44 13.47V9.27M7.28 14.89L8.9 10.53C9.27 9.32 10.32 9.32 10.69 10.53L12.05 14.26H15.73C17.15 14.26 17.15 12 15.73 12H13.84C12.42 12 12.42 9.85 13.84 9.85H16.78M17.09 14.89L18.77 10.53C19.14 9.32 20.19 9.32 20.56 10.53L21.92 14.89", "flat")), fN = /* @__PURE__ */ t({
	ActivityIcon: () => mN,
	ChartAreaIcon: () => bN,
	ChartBarHorizontalIcon: () => SN,
	ChartCandlestickIcon: () => CN,
	ChartDonutIcon: () => yN,
	ChartGanttIcon: () => wN,
	ChartIcon: () => hN,
	ChartLineIcon: () => _N,
	ChartPieIcon: () => vN,
	ChartScatterIcon: () => xN,
	ChartStackedIcon: () => TN,
	GaugeIcon: () => gN,
	PresentationIcon: () => tP,
	TrendingDownIcon: () => eP,
	TrendingUpIcon: () => EN
}), pN = "M3 20.5h18", mN = /* @__PURE__ */ c("activity", { bold: u("M2.75 12H6l3-8 6 16 3-8h3.25") }), hN = /* @__PURE__ */ c("chart", { bold: u(`M6.5 20.5v-7M12 20.5v-17M17.5 20.5V10${pN}`) }), gN = /* @__PURE__ */ c("gauge", { bold: `${u("M5.1 19.25a9 9 0 1 1 13.8 0M12 13.75l3.5-3.5")}${g(12, 13.75, 1.75)}` }), _N = /* @__PURE__ */ c("chart-line", { bold: u(`M3.5 14 9 8.5l4.5 4 7-8${pN}`) }), vN = /* @__PURE__ */ c("chart-pie", { body: u("M10.5 5.5a8 8 0 1 0 8 8h-8zM14.5 3A6.5 6.5 0 0 1 21 9.5h-6.5z") }), yN = /* @__PURE__ */ c("chart-donut", {
	body: `${_}${d(12, 12, 4)}`,
	split: u("M12 8V3M16 12h5"),
	pieces: u("M13.6 3.14a9 9 0 0 1 7.26 7.26h-5.19a4 4 0 0 0-2.07-2.07zM20.86 13.6A9 9 0 1 1 10.4 3.14v5.19a4 4 0 1 0 5.27 5.27z")
}), bN = /* @__PURE__ */ c("chart-area", { body: u("M3.5 19v-6.25a1.5 1.5 0 0 1 .4-1L8.5 6.75l5 4.5 5.4-6.6a.9.9 0 0 1 1.6.6V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z") }), xN = /* @__PURE__ */ c("chart-scatter", { bold: `${u(pN)}${g(5.5, 13.5, 1.75)}${g(9.75, 7.5, 1.75)}${g(14, 12.5, 1.75)}${g(18.5, 5, 1.75)}` }), SN = /* @__PURE__ */ c("chart-bar-horizontal", { bold: u("M3.5 3v18M3.5 6.5h7M3.5 12h17M3.5 17.5h10.5") }), CN = /* @__PURE__ */ c("chart-candlestick", {
	body: `${f(3.1, 8.5, 3.75, 7, 1)}${f(10.1, 6.5, 3.75, 8, 1)}${f(17.1, 9.5, 3.75, 7.5, 1)}`,
	bold: u("M4.98 5v3.5M4.98 15.5V20M11.98 3v3.5M11.98 14.5V18M18.98 6v3.5M18.98 17v4")
}), wN = /* @__PURE__ */ c("chart-gantt", { bold: u("M3.5 3v14.5a3 3 0 0 0 3 3H21M8 5.25h5M10.5 10.25h7M15 15.25h5.5") }), TN = /* @__PURE__ */ c("chart-stacked", {
	body: `${u("M5 20.5V10A1.5 1.5 0 0 1 6.5 8.5h2A1.5 1.5 0 0 1 10 10v10.5z")}${u("M14 20.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 19 5v15.5z")}`,
	split: u("M5 14.5h5M14 11h5"),
	pieces: `${S(5, 8.5, 5, 4, [
		1.5,
		1.5,
		.5,
		.5
	])}${S(5, 16, 5, 4.5, [
		.5,
		.5,
		.5,
		.5
	])}${S(14, 3.5, 5, 6, [
		1.5,
		1.5,
		.5,
		.5
	])}${S(14, 13, 5, 7.5, [
		.5,
		.5,
		.5,
		.5
	])}`,
	bold: u(pN)
}), EN = /* @__PURE__ */ c("trending-up", { bold: u("m3 17.5 6-6 4 4 8-9M15.25 6.5H21v5.75") }), eP = /* @__PURE__ */ c("trending-down", { bold: u("m3 6.5 6 6 4-4 8 9M15.25 17.5H21v-5.75") }), tP = /* @__PURE__ */ c("presentation", {
	body: u("M4 4v9.5a2.5 2.5 0 0 0 2.5 2.5h11a2.5 2.5 0 0 0 2.5-2.5V4z"),
	cut: u("m8 11.75 2.75-2.75 2 2L16 7.75"),
	bold: u("M2.75 4h18.5M12 16v2M9.5 20.5 12 18l2.5 2.5")
}), nP = /* @__PURE__ */ t({
	CapIcon: () => dP,
	DressIcon: () => sP,
	HandbagIcon: () => hP,
	HatIcon: () => uP,
	MittenIcon: () => gP,
	PantsIcon: () => oP,
	RingIcon: () => mP,
	ShirtIcon: () => aP,
	ShoeIcon: () => cP,
	SockIcon: () => lP,
	SunglassesIcon: () => fP,
	TieIcon: () => pP
}), rP = (e) => `<g transform="matrix(-1 0 0 1 24 0)">${e}</g>`, iP = "<path fill=\"currentColor\" d=\"M3.75 9h6v3a3 3 0 0 1-6 0z\"/>", aP = /* @__PURE__ */ c("shirt", { body: u("M8.25 3.5 2.75 6.75l2.25 4.5 2.25-1V19a1.5 1.5 0 0 0 1.5 1.5h6.5a1.5 1.5 0 0 0 1.5-1.5v-8.75l2.25 1 2.25-4.5L15.75 3.5a3.75 3.75 0 0 1-7.5 0z") }), oP = /* @__PURE__ */ c("pants", {
	body: u("M6.5 3.25h11l1.6 16.4a1 1 0 0 1-1 1.1h-3.25a1 1 0 0 1-1-.8L12 11.5l-1.85 8.45a1 1 0 0 1-1 .8H5.9a1 1 0 0 1-1-1.1z"),
	split: u("M6.1 7.25h11.8"),
	pieces: `${u("M6.5 3.25h11l.17 1.75H6.33z")}${u("M5.95 8.75h12.1l1.05 10.9a1 1 0 0 1-1 1.1h-3.25a1 1 0 0 1-1-.8L12 12.5l-1.85 7.45a1 1 0 0 1-1 .8H5.9a1 1 0 0 1-1-1.1z")}`
}), sP = /* @__PURE__ */ c("dress", {
	body: u("M8 2.75V7l1.5 3.75-4.1 8.6a1.1 1.1 0 0 0 1 1.65h11.2a1.1 1.1 0 0 0 1-1.65l-4.1-8.6L16 7V2.75C15 4.75 13.75 5.75 12 5.75S9 4.75 8 2.75z"),
	split: u("M9.5 10.75h5"),
	pieces: `${u("M8 2.75V7l.65 1.75h6.7L16 7V2.75C15 4.75 13.75 5.75 12 5.75S9 4.75 8 2.75z")}${u("M9 11.75h6l3.6 7.6a1.1 1.1 0 0 1-1 1.65H6.4a1.1 1.1 0 0 1-1-1.65z")}`
}), cP = /* @__PURE__ */ c("shoe", {
	body: u("M3 6.75c2 1.4 4 1 5.5-1l5.25 5 4.6 1.3A3.6 3.6 0 0 1 21 15.5v1.25a1.5 1.5 0 0 1-1.5 1.5h-15a1.5 1.5 0 0 1-1.5-1.5z"),
	split: u("M3 14.5h17.85"),
	pieces: `${u("M3 6.75c2 1.4 4 1 5.5-1l5.25 5 4.6 1.3c.5.15 1 .4 1.35.75H3z")}${S(3, 16.5, 18, 1.75, [
		.5,
		.5,
		.75,
		.75
	])}`
}), lP = /* @__PURE__ */ c("sock", {
	body: u("M10.75 3h7.5v9.4a4 4 0 0 1-1.2 2.85l-4.6 4.5a4 4 0 0 1-5.6-5.7l2.75-2.8a4 4 0 0 0 1.15-2.8z"),
	split: u("M10.75 7h7.5"),
	pieces: `${S(10.75, 3, 7.5, 2, [
		.5,
		.5,
		.5,
		.5
	])}${u("M10.75 8.75h7.5v3.65a4 4 0 0 1-1.2 2.85l-4.6 4.5a4 4 0 0 1-5.6-5.7l2.75-2.8a4 4 0 0 0 1.15-2.5z")}`
}), uP = /* @__PURE__ */ c("hat", {
	body: u("M6.25 4.25h11.5L17 19H7z"),
	split: u("M6.85 14.5h10.3"),
	pieces: `${u("M6.25 4.25h11.5l-.4 7.75H6.65z")}${u("M6.85 15.75h10.3L17 19H7z")}`,
	bold: u("M2.75 19h18.5")
}), dP = /* @__PURE__ */ c("cap", {
	body: u("M2.75 15.75V12.5a6.75 6.75 0 0 1 13.5 0v3.25z"),
	split: u("M9.5 5.75c2 2.4 2.75 5.6 2.75 10"),
	pieces: u("M2.75 16.1V12.5a6.75 6.75 0 0 1 13.5 0v3.6z"),
	bold: u("M14.25 15.75h4c1.9 0 3 .75 3.25 2.25")
}), fP = /* @__PURE__ */ c("sunglasses", { bold: `${u("M2.5 8.75h19")}${iP}${rP(iP)}` }), pP = /* @__PURE__ */ c("tie", {
	body: u("M8.75 2.75h6.5L13.75 7.5 16.5 17 12 21.25 7.5 17l2.75-9.5z"),
	split: u("M10.25 7.5h3.5"),
	pieces: `${u("M8.75 2.75h6.5l-.8 2.5h-4.9z")}${u("M10.05 8.25h3.9L16.5 17 12 21.25 7.5 17z")}`
}), mP = /* @__PURE__ */ c("ring", {
	body: u("M9 2.5h6l2 2.5-5 4.5L7 5z"),
	bold: d(12, 15.25, 5.75)
}), hP = /* @__PURE__ */ c("handbag", {
	body: u("M4.75 9.75h14.5l1.85 8.35a2 2 0 0 1-1.95 2.4H4.85a2 2 0 0 1-1.95-2.4z"),
	split: u("M4.75 9.75 12 14.75l7.25-5"),
	pieces: u("M4.75 9.75h14.5l1.85 8.35a2 2 0 0 1-1.95 2.4H4.85a2 2 0 0 1-1.95-2.4z"),
	cut: u("M7.85 11.9 12 14.75l4.15-2.85"),
	bold: u("M6.75 9.75a5.25 5.75 0 0 1 10.5 0")
}), gP = /* @__PURE__ */ c("mitten", {
	body: u("M9.5 15.5 5 11.6a2 2 0 0 1 2.7-2.95l1.8 1.4V7.5a4.75 4.75 0 0 1 9.5 0v11.75a1.5 1.5 0 0 1-1.5 1.5H11a1.5 1.5 0 0 1-1.5-1.5z"),
	split: u("M9.5 15.75H19"),
	pieces: `${u("M7.9 13.75 5 11.35a2 2 0 0 1 2.7-2.95l1.8 1.4V7.5a4.75 4.75 0 0 1 9.5 0v6.25z")}${S(9.5, 17.5, 9.5, 3.25, [
		.5,
		.5,
		1.5,
		1.5
	])}`
}), _P = /* @__PURE__ */ t({
	AlignCenterIcon: () => sF,
	AlignJustifyIcon: () => lF,
	AlignLeftIcon: () => oF,
	AlignRightIcon: () => cF,
	BinaryIcon: () => oI,
	BoldIcon: () => TP,
	BracesIcon: () => SP,
	BracketsIcon: () => nI,
	BugIcon: () => wP,
	BugOffIcon: () => pI,
	CodeBlockIcon: () => tI,
	CodeIcon: () => xP,
	FontIcon: () => bP,
	GitCommitIcon: () => cI,
	GitCompareIcon: () => dI,
	GitForkIcon: () => fI,
	GitMergeIcon: () => lI,
	GitPullRequestIcon: () => uI,
	HeadingIcon: () => nF,
	HeadingOneIcon: () => rF,
	HeadingThreeIcon: () => aF,
	HeadingTwoIcon: () => iF,
	IndentIcon: () => fF,
	ItalicIcon: () => EP,
	LanguageIcon: () => wF,
	LetterSpacingIcon: () => bF,
	LineHeightIcon: () => yF,
	ListChecksIcon: () => dF,
	ListOrderedIcon: () => uF,
	MarkdownIcon: () => sI,
	OutdentIcon: () => pF,
	PageBreakIcon: () => eI,
	ParenthesesIcon: () => rI,
	PilcrowIcon: () => hF,
	QuoteIcon: () => mF,
	RegexIcon: () => iI,
	RemoveFormattingIcon: () => SF,
	SeparatorHorizontalIcon: () => TF,
	SeparatorVerticalIcon: () => EF,
	SpellCheckIcon: () => CF,
	StrikethroughIcon: () => tF,
	TerminalIcon: () => CP,
	TextColorIcon: () => vF,
	TextCursorIcon: () => gF,
	TextSizeIcon: () => _F,
	TypeIcon: () => yP,
	UnderlineIcon: () => eF,
	VariableIcon: () => aI,
	WrapTextIcon: () => xF
}), vP = u("M3 5v14M11 5v14M3 12h8"), yP = /* @__PURE__ */ c("type", { bold: u("M4.5 7.5v-3h15v3M12 4.5v15M8.75 19.5h6.5") }), bP = /* @__PURE__ */ c("font", { bold: `${u("M2.5 18.5l4.75-13L12 18.5M4.1 14.1h6.3M21 13v5.5")}${d(18.25, 15.75, 2.75)}` }), xP = /* @__PURE__ */ c("code", { bold: u("M7.25 7.5 2.75 12l4.5 4.5M16.75 7.5l4.5 4.5-4.5 4.5M13.25 5l-2.5 14") }), SP = /* @__PURE__ */ c("braces", { bold: `${u("M8.5 3.5H8a3 3 0 0 0-3 3v2.75A2.75 2.75 0 0 1 2.5 12 2.75 2.75 0 0 1 5 14.75v2.75a3 3 0 0 0 3 3h.5M15.5 3.5h.5a3 3 0 0 1 3 3v2.75A2.75 2.75 0 0 0 21.5 12a2.75 2.75 0 0 0-2.5 2.75v2.75a3 3 0 0 1-3 3h-.5")}<path fill="currentColor" d="M12 8.75c.4 2.1 1.15 2.85 3.25 3.25-2.1.4-2.85 1.15-3.25 3.25-.4-2.1-1.15-2.85-3.25-3.25 2.1-.4 2.85-1.15 3.25-3.25z"/>` }), CP = /* @__PURE__ */ c("terminal", {
	body: v,
	cut: u("M7 9.25 9.75 12 7 14.75M13 15h4")
}), wP = /* @__PURE__ */ c("bug", {
	body: f(7, 8.5, 10, 12.5, 5),
	cut: u("M12 13v4"),
	bold: u("M9 9V6.5a3 3 0 0 1 6 0V9M7 14H3M17 14h4M7.75 10.5 4.5 8M16.25 10.5 19.5 8M7.4 18l-3.15 2.25M16.6 18l3.15 2.25")
}), TP = /* @__PURE__ */ c("bold", { bold: u("M7 4.5h6a3.75 3.75 0 0 1 0 7.5H7zM7 12h7a3.75 3.75 0 0 1 0 7.5H7z") }), EP = /* @__PURE__ */ c("italic", { bold: u("M10 4.5h8M6 19.5h8M14.25 4.5l-4.5 15") }), eF = /* @__PURE__ */ c("underline", { bold: u("M6.5 3.5v7a5.5 5.5 0 0 0 11 0v-7M5 20.5h14") }), tF = /* @__PURE__ */ c("strikethrough", { bold: u("M16.75 6.5C16 4.6 14.25 3.5 12 3.5c-2.75 0-4.75 1.6-4.75 4 0 2 1.25 3.25 3 4.5M3.5 12h17M14 12c1.9.75 3 2 3 4 0 2.75-2.1 4.5-5 4.5-2.5 0-4.4-1.25-5-3.5") }), nF = /* @__PURE__ */ c("heading", { bold: u("M6 4.5v15M18 4.5v15M6 12h12") }), rF = /* @__PURE__ */ c("heading-one", { bold: `${vP}${D(1, 19.5, 15.5)}` }), iF = /* @__PURE__ */ c("heading-two", { bold: `${vP}${D(2, 18.5, 15.5)}` }), aF = /* @__PURE__ */ c("heading-three", { bold: `${vP}${D(3, 18.5, 15.5)}` }), oF = /* @__PURE__ */ c("align-left", { bold: u("M3.5 4.5h17M3.5 9.5h10M3.5 14.5h17M3.5 19.5h10") }), sF = /* @__PURE__ */ c("align-center", { bold: u("M3.5 4.5h17M7 9.5h10M3.5 14.5h17M7 19.5h10") }), cF = /* @__PURE__ */ c("align-right", { bold: u("M3.5 4.5h17M10.5 9.5h10M3.5 14.5h17M10.5 19.5h10") }), lF = /* @__PURE__ */ c("align-justify", { bold: u("M3.5 4.5h17M3.5 9.5h17M3.5 14.5h17M3.5 19.5h17") }), uF = /* @__PURE__ */ c("list-ordered", { bold: `${D(1, 5.5, 6.5)}${D(2, 5.25, 17.5)}${u("M12 6.5h8.5M12 17.5h8.5")}` }), dF = /* @__PURE__ */ c("list-checks", { bold: u("m2.75 7 2 2 4-4M2.75 17l2 2 4-4M13 7h7.5M13 17h7.5") }), fF = /* @__PURE__ */ c("indent", { bold: u("M3.5 4.5h17M11.5 9.5h9M11.5 14.5h9M3.5 19.5h17M4 9.25 6.75 12 4 14.75") }), pF = /* @__PURE__ */ c("outdent", { bold: u("M3.5 4.5h17M11.5 9.5h9M11.5 14.5h9M3.5 19.5h17M6.5 9.25 3.75 12l2.75 2.75") }), mF = /* @__PURE__ */ c("quote", {
	body: `${f(3.5, 6, 6.5, 6.5, 1.5)}${f(14, 6, 6.5, 6.5, 1.5)}`,
	split: u("M10 10v2.5A5.5 5.5 0 0 1 6 18M20.5 10v2.5a5.5 5.5 0 0 1-4 5.5"),
	pieces: u("M5 6h3.5A1.5 1.5 0 0 1 10 7.5v5c0 2.9-1.5 4.75-4 5.5 1.1-1.25 1.6-2.75 1.6-5.5H5A1.5 1.5 0 0 1 3.5 11V7.5A1.5 1.5 0 0 1 5 6zM15.5 6H19a1.5 1.5 0 0 1 1.5 1.5v5c0 2.9-1.5 4.75-4 5.5 1.1-1.25 1.6-2.75 1.6-5.5h-2.6A1.5 1.5 0 0 1 14 11V7.5A1.5 1.5 0 0 1 15.5 6z")
}), hF = /* @__PURE__ */ c("pilcrow", {
	body: u("M12 4.5H9.25a4.25 4.25 0 0 0 0 8.5H12z"),
	pieces: u("M12 4.125v8.5H9.25a4.25 4.25 0 0 1 0-8.5z"),
	bold: u("M12 4.5h7.25M12 4.5v15.5M16.5 4.5V20")
}), gF = /* @__PURE__ */ c("text-cursor", { bold: u("M8 3.5h.5A3.5 3.5 0 0 1 12 7a3.5 3.5 0 0 1 3.5-3.5h.5M12 7v10M8 20.5h.5A3.5 3.5 0 0 0 12 17a3.5 3.5 0 0 0 3.5 3.5h.5") }), _F = /* @__PURE__ */ c("text-size", { bold: u("M3 7.5v-3h11v3M8.5 4.5v15M6 19.5h5M14.5 13v-1.75h6.75V13M17.9 11.25v8.25M16.4 19.5h3") }), vF = /* @__PURE__ */ c("text-color", { bold: u("M6.5 15 12 3l5.5 12M8.25 11.25h7.5M4 20.5h16") }), yF = /* @__PURE__ */ c("line-height", { bold: u("M6.5 3.5v17M3.5 6.5l3-3 3 3M3.5 17.5l3 3 3-3M13.5 6h7M13.5 12h7M13.5 18h7") }), bF = /* @__PURE__ */ c("letter-spacing", { bold: u("M3.5 4.5v15M20.5 4.5v15M7.75 17.5 12 6.5l4.25 11M9.25 13.75h5.5") }), xF = /* @__PURE__ */ c("wrap-text", { bold: u("M3.5 4h17M3.5 10.5h13.25a3.5 3.5 0 0 1 0 7H12.5M15.25 14.75 12.5 17.5l2.75 2.75M3.5 17.5H8") }), SF = /* @__PURE__ */ c("remove-formatting", { bold: `${u("M3 6.75V4h13v2.75M10 4 7.75 19M5 19h5.5")}${T(18.25, 16.25)}` }), CF = /* @__PURE__ */ c("spell-check", { bold: u("M3 13.5 7.75 3.5l4.75 10M4.6 10.25h6.3M10.5 17l4 4 7-7.5") }), wF = /* @__PURE__ */ c("language", { bold: u("M3 5.75h10.5M8.25 3.25v2.5M11 5.75c-.75 4-3.5 7-7.5 8.5M5.75 9c1.25 1.75 2.75 3.25 4.75 4.25M12 21l4.5-10.25L21 21M13.6 17.5h5.8") }), TF = /* @__PURE__ */ c("separator-horizontal", { bold: u("M3.5 12h17M8.75 6.75 12 3.5l3.25 3.25M8.75 17.25 12 20.5l3.25-3.25") }), EF = /* @__PURE__ */ c("separator-vertical", { bold: u("M12 3.5v17M6.75 8.75 3.5 12l3.25 3.25M17.25 8.75 20.5 12l-3.25 3.25") }), eI = /* @__PURE__ */ c("page-break", { bold: u("M5 8V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2M5 16v2a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-2M3.5 12h2.75M10.6 12h2.8M17.75 12h2.75") }), tI = /* @__PURE__ */ c("code-block", {
	body: v,
	cut: u("M9.75 9l-3 3 3 3M14.25 9l3 3-3 3")
}), nI = /* @__PURE__ */ c("brackets", { bold: u("M9 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h2M15 3.5h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-2") }), rI = /* @__PURE__ */ c("parentheses", { bold: u("M8.75 3.5C6.25 6 5 9 5 12s1.25 6 3.75 8.5M15.25 3.5C17.75 6 19 9 19 12s-1.25 6-3.75 8.5") }), iI = /* @__PURE__ */ c("regex", { bold: `<circle fill="currentColor" cx="5.75" cy="18" r="1.5"/>${u("M15.25 4v10.5M10.7 6.63l9.1 5.25M10.7 11.88l9.1-5.25")}` }), aI = /* @__PURE__ */ c("variable", { bold: `${u("M6.25 4C4 6.25 2.75 9 2.75 12S4 17.75 6.25 20M17.75 4C20 6.25 21.25 9 21.25 12S20 17.75 17.75 20")}${T(12, 12)}` }), oI = /* @__PURE__ */ c("binary", { bold: `${D(1, 7.5, 6.5)}${D(0, 16, 6.5)}${D(0, 7.75, 17.5)}${D(1, 16.25, 17.5)}` }), sI = /* @__PURE__ */ c("markdown", { bold: u("M2.5 17.5v-11L7 12.25l4.5-5.75v11M18.5 6.5v11M15.5 14.5l3 3 3-3") }), cI = /* @__PURE__ */ c("git-commit", {
	body: d(12, 12, 2.5),
	bold: u("M3 12h6.5M14.5 12H21")
}), lI = /* @__PURE__ */ c("git-merge", {
	body: `${d(6.5, 5.5, 2.5)}${d(6.5, 18.5, 2.5)}${d(17.5, 14, 2.5)}`,
	bold: u("M6.5 8v8M6.5 8c.25 3.5 3 6 6.5 6h2")
}), uI = /* @__PURE__ */ c("git-pull-request", {
	body: `${d(5.5, 5.5, 2.5)}${d(5.5, 18.5, 2.5)}${d(18.5, 18.5, 2.5)}`,
	bold: u("M5.5 8v8M18.5 16V7.5a2 2 0 0 0-2-2H12M14.5 3 12 5.5 14.5 8")
}), dI = /* @__PURE__ */ c("git-compare", {
	body: `${d(5.5, 5.5, 2.5)}${d(18.5, 18.5, 2.5)}`,
	bold: u("M5.5 8v8.5a2 2 0 0 0 2 2H12M9.5 16l2.5 2.5L9.5 21M18.5 16V7.5a2 2 0 0 0-2-2H12M14.5 3 12 5.5 14.5 8")
}), fI = /* @__PURE__ */ c("git-fork", {
	body: `${d(6.5, 5.5, 2.5)}${d(17.5, 5.5, 2.5)}${d(12, 18.5, 2.5)}`,
	bold: u("M6.5 8v1.5a3 3 0 0 0 3 3h5a3 3 0 0 0 3-3V8M12 12.5V16")
}), pI = /* @__PURE__ */ c("bug-off", {
	body: u("M9.75 6.4A4.25 4.25 0 0 1 14 10.65v1.85a4.25 4.25 0 0 1-8.5 0v-1.85A4.25 4.25 0 0 1 9.75 6.4z"),
	cut: u("M9.75 10v2.75"),
	bold: `${u("M7.2 6.75V4.8a2.55 2.55 0 0 1 5.1 0v1.95M5.5 11.25H2.25M14 11.25h3.25M6.15 8.25 3.5 6M13.35 8.25 16 6M5.9 14.5l-2.65 2")}${T(19.25, 18.75)}`
}), mI = /* @__PURE__ */ t({
	AntennaIcon: () => CL,
	BluetoothIcon: () => EL,
	BroadcastIcon: () => CI,
	ChatAlertIcon: () => iL,
	ChatCheckIcon: () => nL,
	ChatHeartIcon: () => oL,
	ChatIcon: () => yI,
	ChatOffIcon: () => eL,
	ChatPlusIcon: () => tL,
	ChatQuestionIcon: () => rL,
	ChatTextIcon: () => aL,
	ChatsIcon: () => sL,
	ForwardIcon: () => rR,
	MailCheckIcon: () => uL,
	MailCloseIcon: () => dL,
	MailIcon: () => bI,
	MailOpenIcon: () => cL,
	MailPlusIcon: () => lL,
	MailUnreadIcon: () => fL,
	MailboxIcon: () => iR,
	MailsIcon: () => pL,
	MegaphoneIcon: () => bL,
	NfcIcon: () => eR,
	PhoneCallIcon: () => hL,
	PhoneIcon: () => mL,
	PhoneIncomingIcon: () => gL,
	PhoneOffIcon: () => vL,
	PhoneOutgoingIcon: () => _L,
	ReplyAllIcon: () => nR,
	ReplyIcon: () => tR,
	RssIcon: () => xL,
	SatelliteDishIcon: () => SL,
	SendIcon: () => xI,
	ShareIcon: () => SI,
	SignalIcon: () => wL,
	SignalOffIcon: () => TL,
	VoicemailIcon: () => yL,
	WifiAlertIcon: () => EI,
	WifiIcon: () => wI,
	WifiOffIcon: () => TI
}), hI = `${u("M2.45 8.95a13.5 13.5 0 0 1 19.1 0M5.46 11.96a9.25 9.25 0 0 1 13.08 0M8.46 14.96a5 5 0 0 1 7.08 0")}${g(12, 18.5, 1.75)}`, gI = `${u("M2.45 8.95a13.5 13.5 0 0 1 19.1 0M5.46 11.96a9.25 9.25 0 0 1 10.88-1.63M8.46 14.96A5 5 0 0 1 12 13.5")}${g(12, 18.5, 1.75)}`, U = u("M12 3.5c5 0 9 3.5 9 7.75S17 19 12 19c-1.2 0-2.4-.2-3.5-.6L4 20.5l1.1-4.1A7.2 7.2 0 0 1 3 11.25C3 7 7 3.5 12 3.5z"), _I = (e) => ({
	body: u("M11 18.25H5.5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5.11"),
	split: u("m2.5 6.15 7.5 5.1a2.7 2.7 0 0 0 3 0l7.5-5.1"),
	pieces: `${u("M3.7 3.85a3 3 0 0 1 1.8-.6h12a3 3 0 0 1 1.8.6v.7l-6.7 4.56a2 2 0 0 1-2.2 0L3.7 4.55z")}${u("M11 18.25H5.5a3 3 0 0 1-3-3V8.57l6.4 4.35a4.6 4.6 0 0 0 3.82.64A7.25 7.25 0 0 0 11 18.25z")}`,
	bold: e
}), vI = u("M10.25 5.6v3.65C17.5 9.5 21 13 21 18.5a.75.75 0 0 1-1.4.4c-2-2.9-4.85-4.15-9.35-4.15v3.65a1 1 0 0 1-1.7.7L3.3 12.7a1 1 0 0 1 0-1.4l5.25-6.4a1 1 0 0 1 1.7.7z"), W = u("M6 3.5h2.2a1.75 1.75 0 0 1 1.65 1.2l1 3a1.75 1.75 0 0 1-.5 1.85L8.9 10.8a13 13 0 0 0 4.3 4.3l1.25-1.45a1.75 1.75 0 0 1 1.85-.5l3 1a1.75 1.75 0 0 1 1.2 1.65V18a2.5 2.5 0 0 1-2.5 2.5C10 20.5 3.5 14 3.5 6A2.5 2.5 0 0 1 6 3.5z"), yI = /* @__PURE__ */ c("chat", {
	body: U,
	cut: `${g(8, 11.25)}${g(12, 11.25)}${g(16, 11.25)}`
}), bI = /* @__PURE__ */ c("mail", {
	body: v,
	split: u("m3 7.4 7.5 5.1a2.7 2.7 0 0 0 3 0L21 7.4"),
	pieces: `${u("M4.2 5.1A3 3 0 0 1 6 4.5h12a3 3 0 0 1 1.8.6v.7l-6.7 4.56a2 2 0 0 1-2.2 0L4.2 5.8z")}${u("m3 9.82 6.4 4.35a4.6 4.6 0 0 0 5.2 0L21 9.82v6.68a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z")}`
}), xI = /* @__PURE__ */ c("send", {
	body: u("M20.5 3.5 3 9.75l7.5 3.75 3.75 7.5z"),
	split: u("m10.5 13.5 4.75-4.75"),
	pieces: u("M20.5 3.5 3 9.75l5.85 2.92 5.05-5.05a1.75 1.75 0 0 1 2.48 2.48l-5.05 5.05L14.25 21z")
}), SI = /* @__PURE__ */ c("share", {
	body: `${d(17.5, 5.5, 2.75)}${d(6.25, 12, 2.75)}${d(17.5, 18.5, 2.75)}`,
	bold: u("m8.63 10.63 6.49-3.75M8.63 13.37l6.49 3.75")
}), CI = /* @__PURE__ */ c("broadcast", { bold: `${g(12, 12, 1.75)}${u("M8.1 8.1a5.5 5.5 0 0 0 0 7.8M15.9 8.1a5.5 5.5 0 0 1 0 7.8M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4")}` }), wI = /* @__PURE__ */ c("wifi", { bold: hI }), TI = /* @__PURE__ */ c("wifi-off", { bold: `${gI}${T(19, 17)}` }), EI = /* @__PURE__ */ c("wifi-alert", { bold: `${gI}${u("M19.5 13v1.75")}${g(19.5, 19)}` }), eL = /* @__PURE__ */ c("chat-off", {
	body: U,
	cut: T(12, 11.25)
}), tL = /* @__PURE__ */ c("chat-plus", {
	body: U,
	cut: C(12, 11.25)
}), nL = /* @__PURE__ */ c("chat-check", {
	body: U,
	cut: E(12, 11.5)
}), rL = /* @__PURE__ */ c("chat-question", {
	body: U,
	cut: `${u("M9.9 9.1a2.1 2.1 0 0 1 4.2.1c0 1.4-2.1 1.5-2.1 2.6")}${g(12, 15.4)}`
}), iL = /* @__PURE__ */ c("chat-alert", {
	body: U,
	cut: _e(12, 11.25)
}), aL = /* @__PURE__ */ c("chat-text", {
	body: U,
	cut: u("M8 9.5h8M8 13.25h4.5")
}), oL = /* @__PURE__ */ c("chat-heart", {
	body: U,
	cut: "<path fill=\"currentColor\" d=\"M12 15s-4.1-2.2-4.1-5a2.2 2.2 0 0 1 4.1-1.1A2.2 2.2 0 0 1 16.1 10c0 2.8-4.1 5-4.1 5z\"/>"
}), sL = /* @__PURE__ */ c("chats", {
	body: u("M12 9h5.5a3.5 3.5 0 0 1 3.5 3.5v8.25L17.9 19H12a3.5 3.5 0 0 1-3.5-3.5v-3A3.5 3.5 0 0 1 12 9z"),
	bold: u("M3 13.5v-7A3.5 3.5 0 0 1 6.5 3h6a3.5 3.5 0 0 1 3.4 2.25")
}), cL = /* @__PURE__ */ c("mail-open", {
	body: u("M3 10a3 3 0 0 1 1.35-2.5l6-4a3 3 0 0 1 3.3 0l6 4A3 3 0 0 1 21 10v7.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"),
	split: u("m3.3 8.9 7.2 4.9a2.7 2.7 0 0 0 3 0l7.2-4.9"),
	pieces: `${u("M5.25 7.6 10.35 4.1a3 3 0 0 1 3.3 0l5.1 3.5-5.65 3.86a2 2 0 0 1-2.2 0z")}${u("m3 11.1 6.4 4.35a4.6 4.6 0 0 0 5.2 0L21 11.1v6.4a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z")}`
}), lL = /* @__PURE__ */ c("mail-plus", _I(C(18.25, 18.25))), uL = /* @__PURE__ */ c("mail-check", _I(E(18.25, 18.25))), dL = /* @__PURE__ */ c("mail-close", _I(T(18.25, 18.25))), fL = /* @__PURE__ */ c("mail-unread", {
	body: u("M12.55 18.25H5.5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5.96"),
	split: u("m2.5 6.15 7.5 5.1a2.7 2.7 0 0 0 3 0l7.5-5.1"),
	pieces: `${u("M3.7 3.85a3 3 0 0 1 1.8-.6h12a3 3 0 0 1 1.8.6v.7l-6.7 4.56a2 2 0 0 1-2.2 0L3.7 4.55z")}${u("M12.55 18.25H5.5a3 3 0 0 1-3-3V8.57l6.4 4.35a4.6 4.6 0 0 0 5.2 0l6.4-4.35v3.64a5.75 5.75 0 0 0-7.95 6.04z")}`,
	bold: "<circle fill=\"currentColor\" cx=\"18.75\" cy=\"18\" r=\"2\"/>"
}), pL = /* @__PURE__ */ c("mails", {
	body: f(6.5, 8.5, 14.5, 11.5, 3),
	split: u("m6.5 11 5.7 3.85a2.7 2.7 0 0 0 3.1 0L21 11"),
	pieces: `${u("M8.1 9a3 3 0 0 1 1.4-.5H18a3 3 0 0 1 1.4.5l-4.7 3.2a1.7 1.7 0 0 1-1.9 0z")}${u("m6.5 13.4 4.65 3.15a4.6 4.6 0 0 0 5.2 0L21 13.4V17a3 3 0 0 1-3 3H9.5a3 3 0 0 1-3-3z")}`,
	bold: u("M3 15.5V7.5a3.5 3.5 0 0 1 3.5-3.5H17")
}), mL = /* @__PURE__ */ c("phone", { body: W }), hL = /* @__PURE__ */ c("phone-call", {
	body: W,
	bold: u("M14.5 3.5a6 6 0 0 1 6 6M14.5 7.25a2.25 2.25 0 0 1 2.25 2.25")
}), gL = /* @__PURE__ */ c("phone-incoming", {
	body: W,
	bold: u("m20.5 3.5-6 6M14.5 4.75V9.5h4.75")
}), _L = /* @__PURE__ */ c("phone-outgoing", {
	body: W,
	bold: u("m14.5 9.5 6-6M15.75 3.5h4.75v4.75")
}), vL = /* @__PURE__ */ c("phone-off", {
	body: W,
	bold: T(17.5, 6.5)
}), yL = /* @__PURE__ */ c("voicemail", { bold: `${d(6.5, 12, 3.75)}${d(17.5, 12, 3.75)}${u("M6.5 15.75h11")}` }), bL = /* @__PURE__ */ c("megaphone", {
	body: `${u("M5 8.25h4l9.6-4.1a1 1 0 0 1 1.4.92v12.86a1 1 0 0 1-1.4.92L9 14.75H5a2 2 0 0 1-2-2v-2.5a2 2 0 0 1 2-2z")}${u("M6 14.75l1 4.9a1 1 0 0 0 1 .85h1.5a1 1 0 0 0 1-1.2L9.75 15")}`,
	split: u("M9 8.25v6.5")
}), xL = /* @__PURE__ */ c("rss", { bold: `${g(5.5, 18.5, 1.75)}${u("M4 11.25A8.75 8.75 0 0 1 12.75 20M4 4a16 16 0 0 1 16 16")}` }), SL = /* @__PURE__ */ c("satellite-dish", {
	body: u("M5.6 7.6a.9.9 0 0 0-1.5.2 8.75 8.75 0 0 0 12.1 12.1.9.9 0 0 0 .2-1.5z"),
	bold: u("m11 13 3-3M14 6a4 4 0 0 1 4 4M14 2.25A7.75 7.75 0 0 1 21.75 10")
}), CL = /* @__PURE__ */ c("antenna", { bold: `${g(12, 9, 1.75)}${u("M12 9v12M8 21h8M8.25 5.25a5.25 5.25 0 0 0 0 7.5M15.75 5.25a5.25 5.25 0 0 1 0 7.5M5.5 2.5a9.2 9.2 0 0 0 0 13M18.5 2.5a9.2 9.2 0 0 1 0 13")}` }), wL = /* @__PURE__ */ c("signal", { bold: u("M4.5 20v-3M9.5 20v-7M14.5 20V9M19.5 20V4") }), TL = /* @__PURE__ */ c("signal-off", { bold: `${u("M4.5 20v-3M9.5 20v-7M14.5 20V9M19.5 20V4")}${T(6.25, 6.25)}` }), EL = /* @__PURE__ */ c("bluetooth", { bold: u("M6.75 7.5 17 16.5l-5 4.5V3l5 4.5-10.25 9") }), eR = /* @__PURE__ */ c("nfc", { bold: u("M6 9.25a5.5 5.5 0 0 1 0 5.5M10.5 6.5a11 11 0 0 1 0 11M15 3.75a16 16 0 0 1 0 16.5") }), tR = /* @__PURE__ */ c("reply", { body: vI }), nR = /* @__PURE__ */ c("reply-all", {
	body: u("M13.1 5.6v3.65C19.1 9.5 21.85 13 21.85 18.5a.75.75 0 0 1-1.4.4c-1.6-2.9-3.6-4.15-7.35-4.15v3.65a1 1 0 0 1-1.7.7L7.15 12.7a1 1 0 0 1 0-1.4l4.25-6.4a1 1 0 0 1 1.7.7z"),
	bold: u("M6.25 6.25 2.5 12l3.75 5.75")
}), rR = /* @__PURE__ */ c("forward", { body: `<g transform="matrix(-1 0 0 1 24 0)">${vI}</g>` }), iR = /* @__PURE__ */ c("mailbox", {
	body: u("M7 6.5h10a4 4 0 0 1 4 4V16H3v-5.5a4 4 0 0 1 4-4z"),
	split: u("M7 6.5a4 4 0 0 1 4 4V16"),
	pieces: u("M3 10.5a3 3 0 0 1 6 0V16H3zM12.25 6.5H17a4 4 0 0 1 4 4V16h-8v-5.5c0-1.5-.3-2.9-.75-4z"),
	bold: u("M14.5 16v5M16 6.5V2.75h3")
}), aR = /* @__PURE__ */ t({
	BatteryChargingIcon: () => cz,
	BatteryFullIcon: () => sz,
	BatteryIcon: () => iz,
	BatteryLowIcon: () => az,
	BatteryMediumIcon: () => oz,
	CableIcon: () => fz,
	CalculatorIcon: () => bz,
	ChipDownIcon: () => vR,
	ChipIcon: () => _R,
	CommandIcon: () => Ez,
	CursorIcon: () => hR,
	DesktopTowerIcon: () => ER,
	DevicesIcon: () => Tz,
	DroneIcon: () => vz,
	FanIcon: () => eB,
	FlashlightIcon: () => tB,
	GamepadIcon: () => yR,
	GraphicsCardIcon: () => uz,
	JoystickIcon: () => gz,
	KeyboardIcon: () => mR,
	LaptopIcon: () => SR,
	LightSwitchIcon: () => iB,
	MemoryIcon: () => lz,
	MonitorIcon: () => fR,
	MonitorOffIcon: () => Cz,
	MonitorPlayIcon: () => wz,
	MouseIcon: () => tz,
	OutletIcon: () => hz,
	PhoneVibrateIcon: () => Sz,
	PlugIcon: () => xR,
	PlugOffIcon: () => pz,
	PlugsConnectedIcon: () => mz,
	PrinterIcon: () => ez,
	RemoteIcon: () => yz,
	RobotIcon: () => bR,
	RotateDeviceIcon: () => xz,
	RouterIcon: () => rz,
	ServerIcon: () => gR,
	SimCardIcon: () => nB,
	SmartphoneIcon: () => pR,
	TabletIcon: () => CR,
	TvIcon: () => TR,
	UsbIcon: () => dz,
	VrHeadsetIcon: () => _z,
	WalkieTalkieIcon: () => rB,
	WatchIcon: () => wR,
	WebcamIcon: () => nz
}), oR = f(5.5, 5.5, 13, 13, 3), sR = u("M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3"), cR = f(2.25, 6, 15.75, 12, 3), lR = (e) => ({ bold: `${cR}${u("M21.75 10.25v3.5")}<g fill="currentColor">${f(6, 10, e, 4, .5)}</g>` }), uR = (e) => [
	0,
	120,
	240
].map((t) => `<g transform="rotate(${t} 12 13)">${u(e)}</g>`).join(""), dR = f(6, 2.5, 12, 19, 3), fR = /* @__PURE__ */ c("monitor", {
	body: te,
	bold: ne
}), pR = /* @__PURE__ */ c("smartphone", {
	body: dR,
	cut: u("M10.75 17.5h2.5")
}), mR = /* @__PURE__ */ c("keyboard", {
	body: f(2.5, 5.5, 19, 13, 3),
	cut: `${g(7.5, 9.75)}${g(12, 9.75)}${g(16.5, 9.75)}${u("M8.5 14.25h7")}`
}), hR = /* @__PURE__ */ c("cursor", {
	body: u("m4.6 6.1 4.3 12.3c.35 1 1.75 1 2.1 0l1.9-5.5 5.5-1.9c1-.35 1-1.75 0-2.1L6.1 4.6a1.15 1.15 0 0 0-1.5 1.5z"),
	bold: u("m14 14 6 6")
}), gR = /* @__PURE__ */ c("server", {
	body: `${f(3.5, 3.5, 17, 6.75, 1.5)}${f(3.5, 13.75, 17, 6.75, 1.5)}`,
	cut: `${g(16.5, 6.875)}${g(16.5, 17.125)}${u("M7.5 6.875h4M7.5 17.125h4")}`
}), _R = /* @__PURE__ */ c("chip", {
	body: oR,
	hole: f(9.5, 9.5, 5, 5, 1),
	bold: sR
}), vR = /* @__PURE__ */ c("chip-down", {
	body: oR,
	cut: u("M12 8.75v6.5M9.25 12.5 12 15.25l2.75-2.75"),
	bold: sR
}), yR = /* @__PURE__ */ c("gamepad", {
	body: u("M8 6h8a5 5 0 0 1 4.9 4.1l.85 4.9a2.8 2.8 0 0 1-4.8 2.4L15 15.5H9l-1.95 1.9a2.8 2.8 0 0 1-4.8-2.4l.85-4.9A5 5 0 0 1 8 6z"),
	cut: `${u("M8.25 9.25v3M6.75 10.75h3")}${g(14, 12)}${g(16.75, 9.6)}`
}), bR = /* @__PURE__ */ c("robot", {
	body: f(4.5, 8, 15, 12.5, 3),
	cut: `${g(9, 12.5)}${g(15, 12.5)}${u("M10 16.5h4")}`,
	bold: `${u("M12 8V4.5M2.25 14.25H4.5M19.5 14.25h2.25")}${g(12, 3.5, 1.75)}`
}), xR = /* @__PURE__ */ c("plug", {
	body: u("M6.5 10A1.5 1.5 0 0 1 8 8.5h8a1.5 1.5 0 0 1 1.5 1.5v1.5a5.5 5.5 0 0 1-11 0z"),
	bold: u("M9 3v5.5M15 3v5.5M12 17v4")
}), SR = /* @__PURE__ */ c("laptop", {
	body: f(4.5, 4.5, 15, 11.5, 3),
	bold: u("M2.5 19.75h19")
}), CR = /* @__PURE__ */ c("tablet", {
	body: f(4, 2.75, 16, 18.5, 3),
	cut: g(12, 17.25, 1.75)
}), wR = /* @__PURE__ */ c("watch", {
	body: `${f(6, 6, 12, 12, 3)}${u("M8.75 6 9.4 3.3a1 1 0 0 1 1-.8h3.2a1 1 0 0 1 1 .8L15.25 6M8.75 18l.65 2.7a1 1 0 0 0 1 .8h3.2a1 1 0 0 0 1-.8l.65-2.7")}`,
	cut: u("M12 9.75V12l1.5 1.25")
}), TR = /* @__PURE__ */ c("tv", {
	body: f(3, 7.5, 18, 12.5, 3),
	bold: u("M7.75 3.25 12 7.5l4.25-4.25")
}), ER = /* @__PURE__ */ c("desktop-tower", {
	body: f(6, 3, 12, 18, 3),
	cut: `${u("M10 7.25h4M10 11h4")}${g(12, 16.75, 1.75)}`
}), ez = /* @__PURE__ */ c("printer", {
	body: `${u("M7 8.5V4.5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v4")}${u("M7 17.5H6a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-1")}${f(7, 14, 10, 7, 1)}`,
	pieces: `${f(7, 3, 10, 3, 1)}${u("M6 9h12a3 3 0 0 1 3 3v2.5a3 3 0 0 1-1.5 2.6V14a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2v3.1A3 3 0 0 1 3 14.5V12a3 3 0 0 1 3-3z")}${f(7.5, 15, 9, 6, 1)}`
}), tz = /* @__PURE__ */ c("mouse", {
	body: u("M12 2.5a6 6 0 0 1 6 6v7a6 6 0 0 1-12 0v-7a6 6 0 0 1 6-6z"),
	cut: u("M12 6.75V10")
}), nz = /* @__PURE__ */ c("webcam", {
	body: d(12, 10, 7),
	hole: d(12, 10, 2.5),
	bold: u("M12 17v3.5M7 20.5h10")
}), rz = /* @__PURE__ */ c("router", {
	body: f(3, 13, 18, 7.5, 3),
	cut: `${g(7.5, 16.75)}${u("M12 16.75h4.5")}`,
	bold: u("M8 13 5.5 4M16 13l2.5-9")
}), iz = /* @__PURE__ */ c("battery", {
	body: cR,
	bold: u("M21.75 10.25v3.5")
}), az = /* @__PURE__ */ c("battery-low", lR(.75)), oz = /* @__PURE__ */ c("battery-medium", lR(4)), sz = /* @__PURE__ */ c("battery-full", lR(8.25)), cz = /* @__PURE__ */ c("battery-charging", { bold: u("M5.25 18a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h1M15 6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-1M21.75 10.25v3.5M11 6.25 7.5 12h5.25L9.25 17.75") }), lz = /* @__PURE__ */ c("memory", {
	body: f(2.5, 5.75, 19, 9.5, 1.5),
	cut: u("M7 9v3M12 9v3M17 9v3"),
	bold: u("M6 15.25v3M10 15.25v3M14 15.25v3M18 15.25v3")
}), uz = /* @__PURE__ */ c("graphics-card", {
	body: f(3.5, 5.75, 17.5, 11.5, 1.5),
	hole: d(13.5, 11.5, 2.5),
	bold: u("M3.5 3.25V20.5M9 17.25V20M13 17.25V20")
}), dz = /* @__PURE__ */ c("usb", { bold: `${g(12, 20, 1.75)}${g(5.25, 10, 1.75)}${u("M12 20V3M9.25 5.75 12 3l2.75 2.75M12 17.25l-5.4-2.6a2.4 2.4 0 0 1-1.35-2.15V10M12 14.25l5.4-2.6a2.4 2.4 0 0 0 1.35-2.15V9")}<path fill="currentColor" d="M17.75 7.5h2v2h-2z"/>` }), fz = /* @__PURE__ */ c("cable", {
	body: `${f(3.75, 15, 5.5, 5.5, 1.5)}${f(14.75, 3.5, 5.5, 5.5, 1.5)}`,
	bold: u("M6.5 15V6.25a2.75 2.75 0 0 1 5.5 0v11.5a2.75 2.75 0 0 0 5.5 0V9")
}), pz = /* @__PURE__ */ c("plug-off", {
	body: u("M2.75 9.5a1.5 1.5 0 0 1 1.5-1.5h7a1.5 1.5 0 0 1 1.5 1.5v1.25a5 5 0 0 1-10 0z"),
	bold: `${u("M5.25 2.75V8M10.25 2.75V8M7.75 15.75v4.75")}${T(18.75, 18.5)}`
}), mz = /* @__PURE__ */ c("plugs-connected", {
	body: O(`${u("M7.5 10.25V9.5a4.5 4.5 0 0 1 9 0v.75z")}${u("M7.5 13.75v.75a4.5 4.5 0 0 0 9 0v-.75z")}`),
	bold: O(u("M12 5V.5M12 19v4.5"))
}), hz = /* @__PURE__ */ c("outlet", {
	body: b,
	cut: `${u("M9 8.5v3M15 8.5v3")}${g(12, 15.75, 1.75)}`
}), gz = /* @__PURE__ */ c("joystick", {
	body: `${f(3.5, 14, 17, 6.75, 1.5)}${d(12, 5.75, 3)}`,
	cut: u("M15.5 17.4h1.25"),
	bold: u("M12 14V8.75")
}), _z = /* @__PURE__ */ c("vr-headset", {
	body: u("M6 8.25h12a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-2.15a2 2 0 0 1-1.6-.8l-.65-.85a2 2 0 0 0-3.2 0l-.65.85a2 2 0 0 1-1.6.8H6a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3z"),
	bold: u("M6.25 8.25A5.5 5.5 0 0 1 11 4h2a5.5 5.5 0 0 1 4.75 4.25")
}), vz = /* @__PURE__ */ c("drone", {
	body: `${d(5.5, 5.5, 2.75)}${d(18.5, 5.5, 2.75)}${d(5.5, 18.5, 2.75)}${d(18.5, 18.5, 2.75)}`,
	bold: `${u("M7.45 7.45l9.1 9.1M16.55 7.45l-9.1 9.1")}<g fill="currentColor">${f(10, 9.25, 4, 5.5, 1)}</g>`
}), yz = /* @__PURE__ */ c("remote", {
	body: f(6.5, 2.5, 11, 19, 3),
	cut: `${g(12, 6.75, 1.75)}${g(10, 11.5)}${g(14, 11.5)}${g(10, 15.5)}${g(14, 15.5)}`
}), bz = /* @__PURE__ */ c("calculator", {
	body: f(4.5, 3, 15, 18, 3),
	cut: `${u("M8.5 7.25h7")}${g(8.5, 12)}${g(12, 12)}${g(15.5, 12)}${g(8.5, 16.5)}${g(12, 16.5)}${g(15.5, 16.5)}`
}), xz = /* @__PURE__ */ c("rotate-device", {
	body: f(3, 7, 9, 13.5, 1.5),
	bold: u("M8.5 3.25H15a3.5 3.5 0 0 1 3.5 3.5V14M15.75 11.25 18.5 14l2.75-2.75")
}), Sz = /* @__PURE__ */ c("phone-vibrate", {
	body: f(7.25, 3, 9.5, 18, 3),
	cut: u("M11.5 17h1"),
	bold: u("m2.5 8.5 1.25 1.75L2.5 12l1.25 1.75L2.5 15.5M21.5 8.5l-1.25 1.75L21.5 12l-1.25 1.75 1.25 1.75")
}), Cz = /* @__PURE__ */ c("monitor-off", {
	body: u("M12.45 15.5H5.5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v5.32"),
	pieces: u("M12.45 15.5H5.5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v5.32a7.2 7.2 0 0 0-7.05 4.18z"),
	bold: `${u("M9.5 15.5v4.25M6 19.75h5.5")}${T(19, 18.5)}`
}), wz = /* @__PURE__ */ c("monitor-play", {
	body: te,
	cut: "<path fill=\"currentColor\" d=\"M10.5 7.25v5.5l4.25-2.75z\"/>",
	bold: ne
}), Tz = /* @__PURE__ */ c("devices", {
	body: f(14.5, 9.5, 7, 11.5, 1.5),
	bold: u("M10.75 16.5H5.5a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 2.25M7 20.5h3.75")
}), Ez = /* @__PURE__ */ c("command", { bold: u("M9 6.25A2.75 2.75 0 1 0 6.25 9h11.5A2.75 2.75 0 1 0 15 6.25v11.5A2.75 2.75 0 1 0 17.75 15H6.25A2.75 2.75 0 1 0 9 17.75z") }), eB = /* @__PURE__ */ c("fan", {
	body: uR("M12 13c-2.25-1.5-4-3.75-4-6.25A4.25 4.25 0 0 1 12.25 2.5c2.75 0 4.25 1.5 4.25 3.25 0 3-3.5 3.25-4.5 7.25z"),
	pieces: uR("M10.6 8.7C8.9 8 7.6 6.8 7.6 5.1c0-1.6 1.2-2.6 2.9-2.6h2.2a2.9 2.9 0 0 1 2.7 4l-.9 2.3a5 5 0 0 0-3.9-.1z"),
	bold: g(12, 13, 1.75)
}), tB = /* @__PURE__ */ c("flashlight", {
	body: O(`${u("M8 2.75h8a1 1 0 0 1 1 1V6.5l-1.75 4h-6.5L7 6.5V3.75a1 1 0 0 1 1-1z")}${u("M8.75 10.5v10.25a1.5 1.5 0 0 0 1.5 1.5h3.5a1.5 1.5 0 0 0 1.5-1.5V10.5")}`),
	cut: O(u("M12 14.5v2"))
}), nB = /* @__PURE__ */ c("sim-card", {
	body: u("M8 3h4.75a2 2 0 0 1 1.4.6l4.25 4.25a2 2 0 0 1 .6 1.4V18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z"),
	hole: f(8.75, 11.5, 6.5, 6, 1)
}), rB = /* @__PURE__ */ c("walkie-talkie", {
	body: f(6, 7.5, 12, 14, 3),
	cut: u("M10 12.25h4M10 16.5h4"),
	bold: u("M9 7.5v-5M14.5 7.5V5.75")
}), iB = /* @__PURE__ */ c("light-switch", {
	body: f(5, 3, 14, 18, 3),
	cut: `${g(12, 6.5)}${g(12, 17.5)}<path fill="currentColor" d="M11 10.5h2v3h-2z"/>`
}), aB = /* @__PURE__ */ t({
	AlienIcon: () => SB,
	AngryIcon: () => hB,
	CoolIcon: () => _B,
	FrownIcon: () => dB,
	GhostIcon: () => xB,
	LaughIcon: () => pB,
	MehIcon: () => fB,
	SkullIcon: () => bB,
	SleepyIcon: () => vB,
	SmileIcon: () => uB,
	SmilePlusIcon: () => yB,
	SurprisedIcon: () => gB,
	WinkIcon: () => mB
}), oB = `${g(8.75, 10, 1.75)}${g(15.25, 10, 1.75)}`, sB = u("M8 14.25a4.5 4.5 0 0 0 8 0"), cB = u("M8.5 16.5a4.25 4.25 0 0 1 7 0"), lB = "M20.97 11.25A9 9 0 1 1 12.75 3.03", uB = /* @__PURE__ */ c("smile", {
	body: _,
	cut: `${oB}${sB}`
}), dB = /* @__PURE__ */ c("frown", {
	body: _,
	cut: `${oB}${cB}`
}), fB = /* @__PURE__ */ c("meh", {
	body: _,
	cut: `${oB}${u("M8.5 15.25h7")}`
}), pB = /* @__PURE__ */ c("laugh", {
	body: _,
	cut: `${g(8.75, 9, 1.75)}${g(15.25, 9, 1.75)}<path fill="currentColor" d="M8 13.5h8a4 4 0 0 1-8 0z"/>`
}), mB = /* @__PURE__ */ c("wink", {
	body: _,
	cut: `${g(8.75, 10, 1.75)}${u("M13.6 10.4c.8-1.1 2.6-1.1 3.4 0")}${sB}`
}), hB = /* @__PURE__ */ c("angry", {
	body: _,
	cut: `${u("M7.5 8.75l2.75 1.75M16.5 8.75l-2.75 1.75")}${cB}`
}), gB = /* @__PURE__ */ c("surprised", {
	body: _,
	cut: `${oB}<ellipse fill="currentColor" cx="12" cy="15.75" rx="1.25" ry="1.75"/>`
}), _B = /* @__PURE__ */ c("cool", {
	body: _,
	cut: `<path fill="currentColor" d="M7.1 9h9.8v1a1.5 1.5 0 0 1-3 0V9h-3.8v1a1.5 1.5 0 0 1-3 0z"/>${u("M8.75 15.25a4.5 4.5 0 0 0 6.5 0")}`
}), vB = /* @__PURE__ */ c("sleepy", {
	body: _,
	cut: `${u("M7.25 9.5a1.75 1.75 0 0 0 3 0M13.75 9.5a1.75 1.75 0 0 0 3 0")}${g(12, 15.5, 1.75)}`
}), yB = /* @__PURE__ */ c("smile-plus", {
	body: u(lB),
	pieces: u(`${lB}A6.4 6.4 0 0 0 20.97 11.25z`),
	cut: `${g(7.75, 11.25, 1.75)}${g(12.75, 11.25, 1.75)}${u("M7.25 15.4a4.25 4.25 0 0 0 7 0")}`,
	bold: C(18.75, 5.25)
}), bB = /* @__PURE__ */ c("skull", {
	body: u("M12 3a8 8 0 0 0-8 8c0 2.6 1.1 4.5 3 5.75v2.75A1.5 1.5 0 0 0 8.5 21h7a1.5 1.5 0 0 0 1.5-1.5v-2.75c1.9-1.25 3-3.15 3-5.75a8 8 0 0 0-8-8z"),
	cut: `${g(8.75, 11, 1.75)}${g(15.25, 11, 1.75)}${u("M12 16.5v1")}`
}), xB = /* @__PURE__ */ c("ghost", {
	body: u("M4.75 10.25a7.25 7.25 0 0 1 14.5 0v9.5a1 1 0 0 1-1.65.75l-1.9-1.6-2.4 1.95a2 2 0 0 1-2.6 0L8.3 18.9l-1.9 1.6a1 1 0 0 1-1.65-.75z"),
	cut: `${g(9.25, 10.5, 1.75)}${g(14.75, 10.5, 1.75)}`
}), SB = /* @__PURE__ */ c("alien", {
	body: u("M12 2.75c4.75 0 8 2.9 8 7 0 4.75-4.75 11.5-8 11.5s-8-6.75-8-11.5c0-4.1 3.25-7 8-7z"),
	cut: "<path fill=\"currentColor\" d=\"M7.5 10.25c1.75 0 2.65.9 2.65 2.65-1.75 0-2.65-.9-2.65-2.65zM16.5 10.25c-1.75 0-2.65.9-2.65 2.65 1.75 0 2.65-.9 2.65-2.65z\"/>"
}), CB = /* @__PURE__ */ t({
	AppleIcon: () => nV,
	AvocadoIcon: () => lV,
	BananaIcon: () => rV,
	BeerIcon: () => sH,
	BottleIcon: () => lH,
	BreadIcon: () => gV,
	BurgerIcon: () => pV,
	CakeIcon: () => yV,
	CakeSliceIcon: () => bV,
	CandyIcon: () => CV,
	CarrotIcon: () => uV,
	CheeseIcon: () => vV,
	ChefHatIcon: () => fH,
	CherryIcon: () => iV,
	CocktailIcon: () => cH,
	CoffeeIcon: () => rH,
	CookieIcon: () => xV,
	CookingPotIcon: () => pH,
	CroissantIcon: () => _V,
	CupStrawIcon: () => iH,
	DonutIcon: () => SV,
	DrumstickIcon: () => mV,
	FriedEggIcon: () => hV,
	FryingPanIcon: () => mH,
	GlassIcon: () => aH,
	GrapeIcon: () => aV,
	IceCreamIcon: () => TV,
	LemonIcon: () => oV,
	LollipopIcon: () => wV,
	MilkIcon: () => uH,
	PepperIcon: () => dV,
	PizzaIcon: () => fV,
	PopcornIcon: () => eH,
	PopsicleIcon: () => EV,
	SaladIcon: () => tH,
	SoupIcon: () => nH,
	StrawberryIcon: () => sV,
	UtensilsIcon: () => dH,
	WatermelonIcon: () => cV,
	WineIcon: () => oH
}), wB = u("M3 12.5h18a9 8 0 0 1-9 8 9 8 0 0 1-9-8z"), TB = (e, ...t) => u(t.map((t) => `M${t} ${e}c-1.25-1.6 1.25-2.9 0-4.5`).join("")), G = (e, t) => `<circle fill="currentColor" cx="${e}" cy="${t}" r="1"/>`, EB = u("M3 11.5 14.25 4.9a2 2 0 0 1 1.25-.25C18.6 5.1 21 8 21 11.5v6.25a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"), eV = u("M3 11.5h18"), tV = `${u("M6.4 9.5l7.85-4.6a2 2 0 0 1 1.25-.25c2.35.35 4.25 2.2 5.1 4.85z")}${S(3, 13.5, 18, 6.25, [
	.5,
	.5,
	2,
	2
])}`, nV = /* @__PURE__ */ c("apple", {
	body: u("M12 7.5c-1-.75-2.25-1-3.5-1-3 0-4.75 2.5-4.75 6 0 4.5 2.75 8.5 5.5 8.5 1 0 1.75-.5 2.75-.5s1.75.5 2.75.5c2.75 0 5.5-4 5.5-8.5 0-3.5-1.75-6-4.75-6-1.25 0-2.5.25-3.5 1z"),
	bold: u("M12 7.5c0-2 .75-3.75 2.5-4.75")
}), rV = /* @__PURE__ */ c("banana", { body: u("M6 2.75h2.25v3C8.25 12 12.5 15.25 19.75 15.75a1.25 1.25 0 0 1 .95 2c-1.6 2.1-4.2 3-6.95 3-6 0-10.25-4.25-10.25-9.75 0-2 .6-3.6 1.5-5 .6-.95 1-2 1-3.25z") }), iV = /* @__PURE__ */ c("cherry", {
	body: `${d(6.75, 16.75, 3.75)}${d(17.25, 16.25, 3.75)}`,
	bold: u("M7 13c.5-4.25 3-7.75 7-9.75.4 3.75 1.25 6.5 2.75 9.25M14 3.25h4.5")
}), aV = /* @__PURE__ */ c("grape", { bold: `${G(6.25, 9)}${G(12, 9)}${G(17.75, 9)}${G(9.1, 14.25)}${G(14.9, 14.25)}${G(12, 19.5)}${u("M12 4.25c0-1 .9-1.6 2.75-1.75")}` }), oV = /* @__PURE__ */ c("lemon", {
	body: `<g transform="rotate(-45 12 12)">${u("M1.75 12c1.4 0 1.9-.7 2.6-1.9A8.8 8.8 0 0 1 12 5.25a8.8 8.8 0 0 1 7.65 4.85c.7 1.2 1.2 1.9 2.6 1.9-1.4 0-1.9.7-2.6 1.9A8.8 8.8 0 0 1 12 18.75a8.8 8.8 0 0 1-7.65-4.85c-.7-1.2-1.2-1.9-2.6-1.9z")}</g>`,
	cut: u("M9 11a5 5 0 0 1 3.75-2.75")
}), sV = /* @__PURE__ */ c("strawberry", {
	body: u("M12 21c-4-1.5-8-6-8-10.25A3.75 3.75 0 0 1 7.75 7h8.5A3.75 3.75 0 0 1 20 10.75C20 15 16 19.5 12 21z"),
	cut: `${g(12, 11)}${g(9.25, 14.25)}${g(14.75, 14.25)}`,
	bold: u("M8 3.5 12 7l4-3.5M12 7V2.75")
}), cV = /* @__PURE__ */ c("watermelon", {
	body: `<g transform="translate(10.35 10.35) rotate(-45)">${u("M-7.6 0H7.6A7.6 7.6 0 0 1-7.6 0z")}</g>`,
	cut: `<g transform="translate(10.35 10.35) rotate(-45)">${g(-2.05, 3.6)}${g(2.05, 3.6)}</g>`,
	bold: `<g transform="translate(10.35 10.35) rotate(-45)">${u("M-11.25 0a11.25 11.25 0 0 0 22.5 0")}</g>`
}), lV = /* @__PURE__ */ c("avocado", {
	body: u("M12 2.75c2.5 0 3.5 2 4 4.25.5 2 2.75 3.5 2.75 7.25a6.75 6.75 0 0 1-13.5 0C5.25 10.5 7.5 9 8 7c.5-2.25 1.5-4.25 4-4.25z"),
	hole: d(12, 14.25, 2.5)
}), uV = /* @__PURE__ */ c("carrot", {
	body: O(u("M7.75 9a4.25 4.25 0 0 1 8.5 0c0 4.75-1.5 9.5-3.4 13.5a.95.95 0 0 1-1.7 0C9.25 18.5 7.75 13.75 7.75 9z")),
	cut: O(u("M11.4 10.5h1.2M11.75 14.5h.5")),
	bold: O(u("M12 4.75V2M12 4.75 9.25 2.5M12 4.75l2.75-2.25"))
}), dV = /* @__PURE__ */ c("pepper", {
	body: u("M14.5 7.5h1.75a4 4 0 0 1 4 4C20.25 17 14 20.75 4 20.25a.75.75 0 0 1-.2-1.45c4.95-1.3 7.2-4.05 7.2-7.8a3.5 3.5 0 0 1 3.5-3.5z"),
	bold: u("M15.5 7.5c0-2 .5-3.5 2.5-4.5")
}), fV = /* @__PURE__ */ c("pizza", {
	body: u("M3.75 9c5.5-1.9 11-1.9 16.5 0L13 20.6a1.2 1.2 0 0 1-2 0z"),
	cut: `${g(9.95, 11.6)}${g(14.05, 11.6)}${g(12, 15)}`,
	bold: u("M3 5.25c6-2.5 12-2.5 18 0")
}), pV = /* @__PURE__ */ c("burger", {
	body: `${u("M3.5 9.25A6.25 6.25 0 0 1 9.75 3.5h4.5a6.25 6.25 0 0 1 6.25 5.75.75.75 0 0 1-.75.75H4.25a.75.75 0 0 1-.75-.75z")}${u("M3.75 17.5h16.5V18a2.75 2.75 0 0 1-2.75 2.75h-11A2.75 2.75 0 0 1 3.75 18z")}`,
	bold: u("M3 13.75h18")
}), mV = /* @__PURE__ */ c("drumstick", {
	body: u("M9.25 17.25 6.75 14.75C5.5 9.25 9.25 3.25 15 3.25A5.75 5.75 0 0 1 20.75 9c0 5.75-6 9.5-11.5 8.25z"),
	bold: `${u("M8 16l-3 3")}${g(3.9, 18.1, 1.75)}${g(5.9, 20.1, 1.75)}`
}), hV = /* @__PURE__ */ c("fried-egg", {
	body: u("M12 3.25c3.5 0 4.25 2.5 6.25 4.25s3.4 3.5 2.65 6.5-3.5 3.5-6 4.75-4.9 2.75-7.65 1.25-2.25-3.25-3.5-6S2.25 9.25 4.75 7.25 8.5 3.25 12 3.25z"),
	hole: d(11.5, 11.5, 3)
}), gV = /* @__PURE__ */ c("bread", { body: u("M7.25 4h9.5a4 4 0 0 1 2.5 7.15V18a2.5 2.5 0 0 1-2.5 2.5h-9.5a2.5 2.5 0 0 1-2.5-2.5v-6.85A4 4 0 0 1 7.25 4z") }), _V = /* @__PURE__ */ c("croissant", {
	body: u("M2.6 17.4C2 10.5 6.25 5 12 5s10 5.5 9.4 12.4a1.25 1.25 0 0 1-1.9 1c-1.25-.7-2-1.65-2.6-2.9-1-1.75-2.65-2.5-4.9-2.5s-3.9.75-4.9 2.5c-.6 1.25-1.35 2.2-2.6 2.9a1.25 1.25 0 0 1-1.9-1z"),
	split: u("M8.5 5.75 10 13.2M15.5 5.75 14 13.2M3.9 11.1l3.6 3.6M20.1 11.1l-3.6 3.6"),
	cut: u("M9 8.1l.55 2.7M15 8.1l-.55 2.7")
}), vV = /* @__PURE__ */ c("cheese", {
	body: EB,
	split: eV,
	pieces: tV,
	cut: `${g(8.25, 15.9, 1.75)}${g(14.5, 15.4)}`
}), yV = /* @__PURE__ */ c("cake", {
	body: u("M4 20.5V14a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 14v6.5z"),
	split: u("M4 15.25c1.35 1.5 2.65 1.5 4 0s2.65 1.5 4 0 2.65 1.5 4 0 2.65 1.5 4 0"),
	bold: u("M3 20.5h18M7.5 11.5v-3M12 11.5v-3M16.5 11.5v-3M7.5 4.25v.25M12 4.25v.25M16.5 4.25v.25")
}), bV = /* @__PURE__ */ c("cake-slice", {
	body: EB,
	split: eV,
	pieces: tV,
	cut: u("M6.5 15.75h11"),
	bold: g(7.25, 4.25, 1.75)
}), xV = /* @__PURE__ */ c("cookie", {
	body: u("M12 3a9 9 0 1 0 9 9 3.75 3.75 0 0 1-4.6-3.9A4.25 4.25 0 0 1 12 3z"),
	cut: `${g(8.5, 10)}${g(9.5, 15.5)}${g(14.5, 14)}`
}), SV = /* @__PURE__ */ c("donut", {
	body: _,
	hole: d(12, 12, 2.5),
	cut: u("M14.6 6.85l.6.35M17.75 12.7l-.15.7M12.9 17.7l-.7.05M7.2 15.2l-.35-.6M6.9 9.35l.3-.6")
}), CV = /* @__PURE__ */ c("candy", {
	body: `<g transform="rotate(-45 12 12)">${d(12, 12, 4.75)}${u("M7.25 12l-4.9-4v8zM16.75 12l4.9-4v8z")}</g>`,
	cut: u("M12 11v2")
}), wV = /* @__PURE__ */ c("lollipop", {
	body: d(12, 8.75, 6.25),
	cut: u("M9 8.75a3 3 0 1 1 3 3"),
	bold: u("M12 15v6.5")
}), TV = /* @__PURE__ */ c("ice-cream", {
	body: `${u("M6.5 9.75a1 1 0 0 1-1-1 6.5 6.5 0 0 1 13 0 1 1 0 0 1-1 1z")}${u("M6.75 9.75l4.6 11a.7.7 0 0 0 1.3 0l4.6-11")}`,
	pieces: `${u("M6.5 9a1 1 0 0 1-1-1 6.5 6 0 0 1 13 0 1 1 0 0 1-1 1z")}${u("M7.9 12.75h8.2l-3.45 8a.7.7 0 0 1-1.3 0z")}`
}), EV = /* @__PURE__ */ c("popsicle", {
	body: u("M6.75 7.75a5.25 5.25 0 0 1 10.5 0V15a1.5 1.5 0 0 1-1.5 1.5h-7.5a1.5 1.5 0 0 1-1.5-1.5z"),
	cut: u("M10.25 8v4.5M13.75 8v4.5"),
	bold: u("M12 16.5v5")
}), eH = /* @__PURE__ */ c("popcorn", {
	body: u("M4.5 11.75h15l-1.7 7.9a2 2 0 0 1-1.95 1.6h-7.7a2 2 0 0 1-1.95-1.6z"),
	split: u("M9.5 11.75l.75 9.5M14.5 11.75l-.75 9.5"),
	pieces: u("M4.5 12.1h2.65l.9 9.15a2 2 0 0 1-1.85-1.6zM10.7 12.1h2.6l-.5 9.15h-1.6zM16.85 12.1h2.65l-1.7 7.55a2 2 0 0 1-1.85 1.6z"),
	bold: `${g(6.5, 7.75, 1.75)}${g(12, 7.75, 1.75)}${g(17.5, 7.75, 1.75)}${g(9.25, 3.1, 1.75)}${g(14.75, 3.1, 1.75)}`
}), tH = /* @__PURE__ */ c("salad", { body: `${wB}${u("M11 8.75C6.75 9 4.5 7 4.25 3 8.5 2.75 11 4.75 11 8.75z")}${u("M14.5 8.75a3 3 0 0 1 6 0z")}` }), nH = /* @__PURE__ */ c("soup", {
	body: wB,
	bold: TB(8.5, 7.5, 12, 16.5)
}), rH = /* @__PURE__ */ c("coffee", {
	body: u("M3.75 10.75h12.5V17a4 4 0 0 1-4 4h-4.5a4 4 0 0 1-4-4z"),
	bold: `${u("M16.25 12.25h1.25a3 3 0 0 1 0 6h-1.5")}${TB(7.25, 7.75, 12.25)}`
}), iH = /* @__PURE__ */ c("cup-straw", {
	body: u("M6 9h12l-1.2 10.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z"),
	split: u("M6.5 13.5h11"),
	pieces: u("M6.45 12.75h11.1l-.75 6.45a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z"),
	bold: u("M4.5 9h15M12 9l1-6h3.5")
}), aH = /* @__PURE__ */ c("glass", {
	split: u("M6.25 9h11.5"),
	pieces: u("M6.4 9.4h11.2l-.75 9.8a2 2 0 0 1-2 1.8h-5.7a2 2 0 0 1-2-1.8z"),
	bold: u("M5.75 3h12.5l-1.4 16.2a2 2 0 0 1-2 1.8h-5.7a2 2 0 0 1-2-1.8z")
}), oH = /* @__PURE__ */ c("wine", {
	split: u("M6.25 8.25h11.5"),
	pieces: u("M6.4 8.6h11.2a5.8 5.8 0 0 1-11.2 0z"),
	bold: u("M7 2.75h10l.75 5.5a5.8 5.8 0 0 1-11.5 0zM12 13.5V21M8 21h8")
}), sH = /* @__PURE__ */ c("beer", {
	body: `${u("M4.1 8.75a2.9 2.9 0 0 1 1.1-4.6 3 3 0 0 1 2.9.1 3 3 0 0 1 4 0 3 3 0 0 1 2.9-.1 2.9 2.9 0 0 1 1.1 4.6z")}${u("M4.1 8.75h12V18a2.75 2.75 0 0 1-2.75 2.75h-6.5A2.75 2.75 0 0 1 4.1 18z")}`,
	pieces: `${u("M4.1 7.25a2.9 2.9 0 0 1 1.1-3.1 3 3 0 0 1 2.9.1 3 3 0 0 1 4 0 3 3 0 0 1 2.9-.1 2.9 2.9 0 0 1 1.1 3.1z")}${u("M4.1 11h12v7a2.75 2.75 0 0 1-2.75 2.75h-6.5A2.75 2.75 0 0 1 4.1 18z")}`,
	cut: u("M8.1 13.5v4M12.1 13.5v4"),
	bold: u("M16.1 11.5h1.75a2 2 0 0 1 2 2v2.75a2 2 0 0 1-2 2H16.1")
}), cH = /* @__PURE__ */ c("cocktail", {
	split: u("M7.2 7.75h9.6"),
	pieces: u("M7.4 8h9.2L12 13.25z"),
	bold: u("M3.5 3.5h17L12 13.25zM12 13.25V21M8 21h8")
}), lH = /* @__PURE__ */ c("bottle", {
	body: u("M10 2.5h4v4c0 1 .5 1.75 1.25 2.65.75 1 1.25 1.85 1.25 3.1V19a2.5 2.5 0 0 1-2.5 2.5h-4A2.5 2.5 0 0 1 7.5 19v-6.75c0-1.25.5-2.1 1.25-3.1C9.5 8.25 10 7.5 10 6.5z"),
	split: u("M7.5 12.75h9M7.5 17.25h9"),
	pieces: `${u("M10 2.5h4v4c0 1 .5 1.75 1.25 2.65.6.75 1 1.5 1.2 2.35H7.55c.2-.85.6-1.6 1.2-2.35C9.5 8.25 10 7.5 10 6.5z")}${u("M7.5 15.5h9V19a2.5 2.5 0 0 1-2.5 2.5h-4A2.5 2.5 0 0 1 7.5 19z")}`
}), uH = /* @__PURE__ */ c("milk", {
	body: u("M4 10.5 7 5.75V3h10v2.75l3 4.75V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"),
	split: u("M4 10.5h10L17 5.75M14 10.5V21"),
	pieces: `${u("M7 3h9.5v2.4l-2.3 3.1H5.3L7 5.75z")}${S(4, 12.5, 8, 8.5, [
		.5,
		.5,
		.5,
		2
	])}${u("M16 11.6l1.9-2.7 2.1 2.9V19a2 2 0 0 1-2 2h-2z")}`
}), dH = /* @__PURE__ */ c("utensils", {
	body: u("M19.25 14.5V3C16.5 4.25 15 7.25 15 11.25v1.75a1.5 1.5 0 0 0 1.5 1.5z"),
	pieces: u("M19.6 14.5V3C16.5 4.25 15 7.25 15 11.25v1.75a1.5 1.5 0 0 0 1.5 1.5z"),
	bold: u("M19.25 14.5V21M8 3v18M4.5 3v4.5a3.5 3.5 0 0 0 7 0V3")
}), fH = /* @__PURE__ */ c("chef-hat", {
	body: u("M7 20.75V14.9a4.25 4.25 0 0 1-1-8.15 6.2 5.75 0 0 1 12 0 4.25 4.25 0 0 1-1 8.15v5.85z"),
	split: u("M7 17h10"),
	pieces: `${u("M7 14.9a4.25 4.25 0 0 1-1-8.15 6.2 5.75 0 0 1 12 0 4.25 4.25 0 0 1-1 8.15z")}${S(7, 18.75, 10, 2, [
		.5,
		.5,
		.5,
		.5
	])}`
}), pH = /* @__PURE__ */ c("cooking-pot", {
	body: u("M4.75 10.5h14.5v7a3 3 0 0 1-3 3h-8.5a3 3 0 0 1-3-3z"),
	bold: u("M3.75 6.75h16.5M12 6.75V3.5M4.75 13.5h-2.5M19.25 13.5h2.5")
}), mH = /* @__PURE__ */ c("frying-pan", {
	body: u("M2.75 12.5H16V15a4.5 4.5 0 0 1-4.5 4.5H7.25A4.5 4.5 0 0 1 2.75 15z"),
	bold: `${u("M16 14l5.75-2.5")}${TB(8.75, 7.25, 11.75)}`
}), hH = /* @__PURE__ */ t({
	BasketballIcon: () => xH,
	BombIcon: () => CU,
	BowIcon: () => xU,
	BowlingIcon: () => EH,
	CampfireIcon: () => tW,
	ChessKingIcon: () => _U,
	ChessPawnIcon: () => hU,
	ChessRookIcon: () => gU,
	ClubIcon: () => mU,
	CrystalBallIcon: () => EU,
	DPadIcon: () => vU,
	DiceFourIcon: () => lU,
	DiceOneIcon: () => oU,
	DiceSixIcon: () => uU,
	DiceThreeIcon: () => cU,
	DiceTwoIcon: () => sU,
	DicesIcon: () => dU,
	DominoIcon: () => fU,
	DumbbellIcon: () => eU,
	EightBallIcon: () => aU,
	FishHookIcon: () => rW,
	FishingRodIcon: () => nW,
	FootballIcon: () => wH,
	GolfIcon: () => TH,
	KnightHelmetIcon: () => SU,
	PlayingCardsIcon: () => pU,
	PodiumIcon: () => tU,
	PotionIcon: () => wU,
	SkateboardIcon: () => rU,
	SoccerBallIcon: () => bH,
	SpadeIcon: () => iW,
	SwordIcon: () => yU,
	SwordsIcon: () => bU,
	TableTennisIcon: () => iU,
	TennisBallIcon: () => SH,
	TorchIcon: () => eW,
	TreasureChestIcon: () => TU,
	VolleyballIcon: () => CH,
	WhistleIcon: () => nU
}), K = (e, t) => Array.from({ length: t }, (n, r) => `<g transform="rotate(${360 / t * r} 12 12)">${e}</g>`).join(""), gH = (...e) => ({
	body: b,
	cut: e.map(([e, t]) => g(e, t)).join("")
}), _H = f(5.5, 17, 13, 3.75, 1.5), vH = u("M12 14.5v6.25M8.75 20.75h6.5"), yH = (e) => {
	let t = `${e}<g transform="matrix(-1 0 0 1 24 0)">${e}</g>`;
	return `${t}<g transform="matrix(1 0 0 -1 0 24)">${t}</g>`;
}, bH = /* @__PURE__ */ c("soccer-ball", {
	body: _,
	split: `<path fill="currentColor" d="M12 7.6l4.18 3.04-1.6 4.92H9.42l-1.6-4.92z"/>${K(u("M12 7.6V3"), 5)}`,
	pieces: `${u("M12 8.84l3 2.18-1.14 3.54h-3.72L9 11.02z")}${K(`<g transform="rotate(36 12 12)">${u("M9.68 6.25h4.64L16 3.94a9 9 0 0 0-8 0z")}</g>`, 5)}`
}), xH = /* @__PURE__ */ c("basketball", {
	body: _,
	split: u("M12 3v18M3 12h18M5.1 6.2a9.6 9.6 0 0 1 0 11.6M18.9 6.2a9.6 9.6 0 0 0 0 11.6"),
	pieces: yH(u("M10.5 3.13V10.5H9a12.4 12.4 0 0 0-1.95-6A9 9 0 0 1 10.5 3.13zM4.6 6.9a9 9 0 0 0-1.5 3.6H6a9.4 9.4 0 0 0-1.4-3.6z"))
}), SH = /* @__PURE__ */ c("tennis-ball", {
	body: _,
	cut: K(u("M6.5 7.67a7 7 0 0 1 0 8.66"), 2),
	split: K(u("M6.5 7.67A7 7 0 0 0 5.05 6.28M6.5 16.33a7 7 0 0 1-1.45 1.39"), 2)
}), CH = /* @__PURE__ */ c("volleyball", {
	body: _,
	cut: K(u("M12 12a9 9 0 0 1 2.72-6.45M8.02 13.15a13 13 0 0 1 1.81-7.8"), 3),
	split: K(u("M14.72 5.55A9 9 0 0 1 16.5 4.2M9.83 5.35A13 13 0 0 1 11.6 3"), 3)
}), wH = /* @__PURE__ */ c("football", {
	body: O(u("M11 .9a1.5 1.5 0 0 1 2 0c3.4 3 5.25 6.85 5.25 11.1s-1.85 8.1-5.25 11.1a1.5 1.5 0 0 1-2 0c-3.4-3-5.25-6.85-5.25-11.1S7.6 3.9 11 .9z")),
	split: O(u("M7.1 6.25h9.8M7.1 17.75h9.8")),
	pieces: O(u("M11 .9a1.5 1.5 0 0 1 2 0c1.25 1.1 2.3 2.35 3.1 3.6H7.9c.8-1.25 1.85-2.5 3.1-3.6zM6.75 8h10.5c1.3 2.6 1.3 5.4 0 8H6.75c-1.3-2.6-1.3-5.4 0-8zM11 23.1a1.5 1.5 0 0 0 2 0c1.25-1.1 2.3-2.35 3.1-3.6H7.9c.8 1.25 1.85 2.5 3.1 3.6z")),
	cut: O(u("M12 9.75v4.5M10.75 12h2.5"))
}), TH = /* @__PURE__ */ c("golf", {
	body: `${u("M7.5 3l9.1 3.6a.75.75 0 0 1 0 1.4L7.5 11.75z")}${d(18.25, 18.25, 2.25)}`,
	bold: u("M7.5 2.75V20.5M2.75 20.5h9.5")
}), EH = /* @__PURE__ */ c("bowling", {
	body: `${u("M6.5 2.75A2.25 2.25 0 0 1 8.75 5c0 1.75-.55 2.75-.55 4.25 0 2 1.55 3.25 1.55 6.25 0 1.9-.4 3.4-1 4.7a1 1 0 0 1-.9.55h-2.7a1 1 0 0 1-.9-.55c-.6-1.3-1-2.8-1-4.7 0-3 1.55-4.25 1.55-6.25 0-1.5-.55-2.5-.55-4.25A2.25 2.25 0 0 1 6.5 2.75z")}${d(17.25, 16.5, 4.25)}`,
	cut: g(16.7, 15.95)
}), eU = /* @__PURE__ */ c("dumbbell", {
	body: `${f(4.75, 6, 4.5, 12, 1.5)}${f(14.75, 6, 4.5, 12, 1.5)}`,
	bold: u("M9.25 12h5.5M4.75 12H2M19.25 12H22")
}), tU = /* @__PURE__ */ c("podium", {
	body: u("M7.75 5A1.5 1.5 0 0 1 9.25 3.5L14.75 3.5A1.5 1.5 0 0 1 16.25 5L16.25 11.5A.5 .5 0 0 0 16.75 12L20 12A1.5 1.5 0 0 1 21.5 13.5L21.5 19A1.5 1.5 0 0 1 20 20.5L4 20.5A1.5 1.5 0 0 1 2.5 19L2.5 10.5A1.5 1.5 0 0 1 4 9L7.25 9A.5 .5 0 0 0 7.75 8.5z"),
	split: u("M7.75 9v11.5M16.25 12v8.5"),
	cut: u("M11.25 8.75l1.5-1v7")
}), nU = /* @__PURE__ */ c("whistle", {
	body: u("M3.5 8.75h11.25a6.1 6.1 0 1 1-6.05 6.9L3.35 14.4a1.1 1.1 0 0 1-.85-1.05V9.75a1 1 0 0 1 1-1z"),
	cut: g(14.75, 14.85, 1.75),
	bold: u("M14.75 2.25V4.5M9.75 2.9l.9 2.1M19.75 2.9l-.9 2.1")
}), rU = /* @__PURE__ */ c("skateboard", {
	body: `${d(7.25, 15.25, 2)}${d(16.75, 15.25, 2)}`,
	bold: u("M2.25 6.9l1.6 2.1a3 3 0 0 0 2.4 1.2h11.5a3 3 0 0 0 2.4-1.2l1.6-2.1M7.25 10.2v3.05M16.75 10.2v3.05")
}), iU = /* @__PURE__ */ c("table-tennis", {
	body: O(u("M9.75 15.75a7 7 0 1 1 4.5 0v5.35a1.75 1.75 0 0 1-1.75 1.75h-1a1.75 1.75 0 0 1-1.75-1.75z")),
	split: O(u("M5.65 12.1h12.7")),
	pieces: O(`${u("M6.35 12.75a7 7 0 1 1 11.3 0z")}${u("M9.75 16.75h4.5v4.35a1.75 1.75 0 0 1-1.75 1.75h-1a1.75 1.75 0 0 1-1.75-1.75z")}`),
	bold: g(18.5, 20.25, 1.75)
}), aU = /* @__PURE__ */ c("eight-ball", {
	body: _,
	cut: `${d(12, 9.35, 2.1)}${d(12, 14.1, 2.65)}`
}), oU = /* @__PURE__ */ c("dice-one", {
	body: b,
	cut: g(12, 12, 1.75)
}), sU = /* @__PURE__ */ c("dice-two", gH([16, 8], [8, 16])), cU = /* @__PURE__ */ c("dice-three", gH([16, 8], [12, 12], [8, 16])), lU = /* @__PURE__ */ c("dice-four", gH([8, 8], [16, 8], [8, 16], [16, 16])), uU = /* @__PURE__ */ c("dice-six", gH([8, 8], [16, 8], [8, 12], [16, 12], [8, 16], [16, 16])), dU = /* @__PURE__ */ c("dices", {
	body: `${f(2.5, 11.75, 9.75, 9.75, 3)}<g transform="rotate(45 17 7)">${f(12.75, 2.75, 8.5, 8.5, 3)}</g>`,
	cut: `${g(5.9, 15.15)}${g(8.85, 18.1)}${g(17, 7)}`
}), fU = /* @__PURE__ */ c("domino", {
	body: f(6, 2.5, 12, 19, 3),
	split: u("M6 12h12"),
	pieces: `${S(6, 2.5, 12, 7.5, [
		3,
		3,
		.5,
		.5
	])}${S(6, 14, 12, 7.5, [
		.5,
		.5,
		3,
		3
	])}`,
	cut: `${g(12, 7.25)}${g(14.25, 15.6)}${g(9.75, 18)}`
}), pU = /* @__PURE__ */ c("playing-cards", {
	body: f(10, 6, 10.75, 15, 3),
	cut: "<path fill=\"currentColor\" d=\"M15.38 16.2s-2.2-1.35-2.2-2.9a1.2 1.2 0 0 1 2.2-.55 1.2 1.2 0 0 1 2.2.55c0 1.55-2.2 2.9-2.2 2.9z\"/>",
	bold: `<g transform="rotate(-16 9 12)">${u("M4.25 15.25V6a3 3 0 0 1 3-3h5")}</g>`
}), mU = /* @__PURE__ */ c("club", {
	body: u("M7.71 8.66a4.6 4.6 0 1 1 8.58 0A4.6 4.6 0 1 1 12 13.25 4.6 4.6 0 1 1 7.71 8.66z"),
	bold: vH
}), hU = /* @__PURE__ */ c("chess-pawn", { body: `${d(12, 6.25, 3.5)}${u("M10 9.75h4c.2 3.5 1 5.75 3 7.25H7c2-1.5 2.8-3.75 3-7.25z")}${_H}` }), gU = /* @__PURE__ */ c("chess-rook", { body: `${u("M5 4a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 .75.75v2h3V4a.75.75 0 0 1 .75-.75h2a.75.75 0 0 1 .75.75v2h3V4a.75.75 0 0 1 .75-.75h.75A.75.75 0 0 1 19 4v4.96a.75.75 0 0 1-.51.71l-2.55.77L16.5 17h-9l.56-6.56-2.55-.77A.75.75 0 0 1 5 8.96z")}${_H}` }), _U = /* @__PURE__ */ c("chess-king", {
	body: `${u("M9.5 8.5h5a3.1 3.1 0 0 1 3.1 3.1c0 2.4-1.6 3.4-1.85 5.4h-7.5c-.25-2-1.85-3-1.85-5.4A3.1 3.1 0 0 1 9.5 8.5z")}${_H}`,
	bold: u("M12 8.5V2.75M9.5 5h5")
}), vU = /* @__PURE__ */ c("d-pad", {
	body: u("M8.1 4.25a1.5 1.5 0 0 1 1.5-1.5h4.8a1.5 1.5 0 0 1 1.5 1.5V8.1h3.85a1.5 1.5 0 0 1 1.5 1.5v4.8a1.5 1.5 0 0 1-1.5 1.5H15.9v3.85a1.5 1.5 0 0 1-1.5 1.5H9.6a1.5 1.5 0 0 1-1.5-1.5V15.9H4.25a1.5 1.5 0 0 1-1.5-1.5V9.6a1.5 1.5 0 0 1 1.5-1.5H8.1z"),
	cut: K("<path fill=\"currentColor\" d=\"M12 6.5l.6.9h-1.2z\"/>", 4)
}), yU = /* @__PURE__ */ c("sword", {
	body: O(u("M9.75 15V3L12-.25 14.25 3V15z")),
	bold: O(`${u("M7 15h10M12 15v6")}${g(12, 21.75, 1.75)}`)
}), bU = /* @__PURE__ */ c("swords", { bold: u("M3.5 3.5l17 17M20.5 3.5l-17 17M19.25 13.75l-5.5 5.5M4.75 13.75l5.5 5.5") }), xU = /* @__PURE__ */ c("bow", { bold: O(u("M2.5 15.25C3.5 10.75 7 7.75 12 7.75s8.5 3 9.5 7.5zM12 22.5V-.5M8.75 2.75L12-.5l3.25 3.25")) }), SU = /* @__PURE__ */ c("knight-helmet", {
	body: u("M4.75 10.25a7.25 7.25 0 0 1 14.5 0v7a1.5 1.5 0 0 1-.85 1.35l-5.75 2.7a1.5 1.5 0 0 1-1.3 0L5.6 18.6a1.5 1.5 0 0 1-.85-1.35z"),
	cut: "<path fill=\"currentColor\" d=\"M8.4 9.1l2.85 1.4h1.5l2.85-1.4v1.9a1.25 1.25 0 0 1-1.25 1.25h-1.6V17h-1.5v-4.75h-1.6A1.25 1.25 0 0 1 8.4 11z\"/>"
}), CU = /* @__PURE__ */ c("bomb", {
	body: d(9.75, 14.25, 7),
	cut: u("M6.4 14.25a3.35 3.35 0 0 1 3.35-3.35"),
	bold: `${u("M14.15 7.55l2.3 2.3M15.3 8.7c.9-1.5 1.5-2.4 2.45-2.65")}${g(21, 2.9, 1.75)}`
}), wU = /* @__PURE__ */ c("potion", {
	body: u("M9.5 3.5v4.4a7 7 0 1 0 5 0V3.5z"),
	split: u("M5.1 13h13.8"),
	pieces: `<path fill="none" d="M9.5 3.5v4.4a7 7 0 1 0 5 0V3.5z"/>${u("M5.1 13.25h13.8a7 7 0 1 1-13.8 0z")}`,
	cut: g(12, 17.1, 1.75),
	bold: u("M8 3.5h8")
}), TU = /* @__PURE__ */ c("treasure-chest", {
	body: u("M3 9a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18z"),
	split: `${u("M3 11h7M14 11h7")}${f(10, 9, 4, 5, 1)}`,
	pieces: `${u("M3 9a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5z")}${u("M3 13h5v1a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3v-1h5v5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18z")}${f(11.5, 12.5, 1, 1, .5)}`
}), EU = /* @__PURE__ */ c("crystal-ball", {
	body: `${d(12, 9.75, 7)}${u("M7.75 15.35 6 19.4a1 1 0 0 0 .9 1.35h10.2a1 1 0 0 0 .9-1.35l-1.75-4.05")}`,
	cut: "<path fill=\"currentColor\" d=\"M12 6.75c.35 2 1 2.65 3 3-2 .35-2.65 1-3 3-.35-2-1-2.65-3-3 2-.35 2.65-1 3-3z\"/>"
}), eW = /* @__PURE__ */ c("torch", { body: u("M12.4 1.75c.2 1.7 2.85 2.75 2.85 5a3.25 3.25 0 0 1-6.5 0c0-1 .25-1.75.65-2.5.3.75.75 1.2 1.3 1.35.05-1.35.6-2.8 1.7-3.85zM7 13.25h10l-1.5 3.25h-7zM9.25 16.5h5.5l-1 4.6a1 1 0 0 1-1 .8h-1.5a1 1 0 0 1-1-.8z") }), tW = /* @__PURE__ */ c("campfire", {
	body: u("M12.75 2.25c.2 2.5 4.25 4 4.25 8.25a5 5 0 0 1-10 0c0-1.75.35-3 .9-4.25.35 1.5 1.1 2.65 2.6 3 -.35-2.5.35-5.25 2.25-7z"),
	bold: u("M4 21.25l16-3.5M4 17.75l16 3.5")
}), nW = /* @__PURE__ */ c("fishing-rod", { bold: u("M3.75 21C5.75 12 10.75 4.5 20.25 3.25V14.5a3 3 0 0 1-6 0V13M5.4 16.43l2.85 1.32") }), rW = /* @__PURE__ */ c("fish-hook", {
	body: d(16.25, 5.25, 2.25),
	bold: u("M16.25 7.5v7.75a5.25 5.25 0 0 1-10.5 0V10.5l3.5 3.25")
}), iW = /* @__PURE__ */ c("spade", {
	body: u("M12 2.75C13.5 6 20.5 8.5 20.5 13.1A4.4 4.4 0 0 1 12 15a4.4 4.4 0 0 1-8.5-1.9C3.5 8.5 10.5 6 12 2.75z"),
	bold: vH
}), aW = /* @__PURE__ */ t({
	HandCoinIcon: () => TW,
	HandGrabIcon: () => CW,
	HandHeartIcon: () => wW,
	HandIcon: () => xW,
	HandPointerIcon: () => SW,
	TapIcon: () => tG,
	ThumbsDownIcon: () => eG,
	ThumbsUpIcon: () => EW
}), oW = "V14a7 7 0 0 1-7 7h-1.4a7 7 0 0 1-5.7-2.95L2.6 14a1.7 1.7 0 0 1 2.7-2.05l1.45 1.8", q = (e, t = 0) => `<g transform="translate(.65 ${t})">${e}</g>`, sW = u("M7.75 13.75V4.4a1.625 1.625 0 0 1 3.25 0v5.85a1.625 1.625 0 0 1 3.25 0v.5a1.625 1.625 0 0 1 3.25 0v.5a1.625 1.625 0 0 1 3.25 0V14.5a6.75 6.75 0 0 1-6.75 6.75h-1.15a7 7 0 0 1-5.6-2.8L3.6 14.6a1.7 1.7 0 0 1 2.65-2.1z"), cW = u("M11 10.25v2.25M14.25 10.75v1.75M17.5 11.25v1.25"), lW = u("M8.75 15.25V8.4a1.625 1.625 0 0 1 3.25 0v3.85a1.625 1.625 0 0 1 3.25 0v.5a1.625 1.625 0 0 1 3.25 0v2.5a6.5 6.5 0 0 1-6.5 6.5h-.4a6 6 0 0 1-4.9-2.5L5.1 16.9a1.6 1.6 0 0 1 2.4-2.1z"), uW = u("M12 12.25v2M15.25 12.75v1.5"), dW = u("M4.25 11H7l3.75-7a2.2 2.2 0 0 1 4.1 1.45L14 9.25h4.4a2.5 2.5 0 0 1 2.45 3.05l-1.45 6.25a2.5 2.5 0 0 1-2.45 1.95H4.25a1.5 1.5 0 0 1-1.5-1.5v-6.5a1.5 1.5 0 0 1 1.5-1.5z"), fW = u("M7 11v9.5"), pW = `${u("M9 7.75 10.75 4a2.2 2.2 0 0 1 4.1 1.45L14 9.25h4.4a2.5 2.5 0 0 1 2.45 3.05l-1.45 6.25a2.5 2.5 0 0 1-2.45 1.95H9z")}${f(2.75, 11, 2.5, 9.5, 1)}`, mW = (e) => `<g transform="matrix(1 0 0 -1 0 24)">${e}</g>`, hW = u("M4.25 13H9.5a4 4 0 0 1 2.4.8l1 .75h2.35a1.55 1.55 0 0 1 1.5 1.95l2.3-1.5a1.6 1.6 0 0 1 1.85 2.6l-3.1 2.2a4 4 0 0 1-2.3.75H4.25a1.5 1.5 0 0 1-1.5-1.5v-4.55a1.5 1.5 0 0 1 1.5-1.5z"), gW = u("M6.25 13v7.55"), _W = `${f(2.75, 13, 2, 7.55, 1)}${u("M8.75 13h.75a4 4 0 0 1 2.4.8l1 .75h2.35a1.55 1.55 0 0 1 1.5 1.95l2.3-1.5a1.6 1.6 0 0 1 1.85 2.6l-3.1 2.2a4 4 0 0 1-2.3.75h-6.75z")}`, vW = u("M14.5 10.5s-4.25-2.35-4.25-5.3a2.25 2.25 0 0 1 4.25-1.1 2.25 2.25 0 0 1 4.25 1.1c0 2.95-4.25 5.3-4.25 5.3z"), yW = d(14.5, 6.5, 3.75), bW = [
	5.275,
	2.775,
	3.775,
	6.775
].map((e, t) => f(6.75 + 4 * t, e, 1, 13.5 - e, .5)).join(""), xW = /* @__PURE__ */ c("hand", {
	body: q(u(`M6.75 13.75V6.9a1.625 1.625 0 0 1 3.25 0V4.4a1.625 1.625 0 0 1 3.25 0v1a1.625 1.625 0 0 1 3.25 0v3a1.625 1.625 0 0 1 3.25 0${oW}`)),
	split: q(u("M10 6.9v4.6M13.25 5.4v6.1M16.5 8.4v3.1")),
	pieces: q(`${bW}${u(`M6.75 12.75h13${oW}z`)}`)
}), SW = /* @__PURE__ */ c("hand-pointer", {
	body: sW,
	cut: cW
}), CW = /* @__PURE__ */ c("hand-grab", {
	body: q(u(`M6.75 13.75V9.9a1.625 1.625 0 0 1 3.25 0V8.9a1.625 1.625 0 0 1 3.25 0v.25a1.625 1.625 0 0 1 3.25 0v1a1.625 1.625 0 0 1 3.25 0${oW}`), -2.1),
	cut: q(u("M10 9.9v2.6M13.25 9.15v3.35M16.5 10.15v2.35"), -2.1)
}), wW = /* @__PURE__ */ c("hand-heart", {
	body: `${hW}${vW}`,
	split: gW,
	pieces: `${_W}${vW}`
}), TW = /* @__PURE__ */ c("hand-coin", {
	body: `${hW}${yW}`,
	split: gW,
	pieces: `${_W}${yW}`
}), EW = /* @__PURE__ */ c("thumbs-up", {
	body: dW,
	split: fW,
	pieces: pW
}), eG = /* @__PURE__ */ c("thumbs-down", {
	body: mW(dW),
	split: mW(fW),
	pieces: mW(pW)
}), tG = /* @__PURE__ */ c("tap", {
	body: lW,
	cut: uW,
	bold: u("M10.38 2v1.25M5.25 4l1 1M15.5 4l-1 1")
}), nG = /* @__PURE__ */ t({
	BandageIcon: () => dG,
	CapsuleIcon: () => lG,
	DnaIcon: () => vG,
	FaceMaskIcon: () => gG,
	FirstAidIcon: () => fG,
	HeartPulseIcon: () => oG,
	LungsIcon: () => hG,
	MedicalCrossIcon: () => pG,
	PillIcon: () => cG,
	StethoscopeIcon: () => sG,
	SyringeIcon: () => uG,
	ToothIcon: () => mG,
	VirusIcon: () => _G
}), rG = (e, t) => u(`M${12 - t} ${12 - e}a${t} ${t} 0 0 1 ${2 * t} 0v${2 * e}a${t} ${t} 0 0 1 ${-2 * t} 0z`), iG = (e, t) => u(`M${12 - t} 10v${2 - e}a${t} ${t} 0 0 1 ${2 * t} 0v${e - 2}zM${12 - t} 14v${e - 2}a${t} ${t} 0 0 0 ${2 * t} 0V14z`), aG = (e) => `<g transform="translate(-3.5 -3.5)">${O(e)}</g>`, oG = /* @__PURE__ */ c("heart-pulse", {
	body: u("M12 20.5S3 15.3 3 9.4a4.9 4.9 0 0 1 9-2.7 4.9 4.9 0 0 1 9 2.7c0 5.9-9 11.1-9 11.1z"),
	cut: u("M7.6 12.5h1.65l1.75-2.75 2 5.25 1.6-2.5h1.8")
}), sG = /* @__PURE__ */ c("stethoscope", {
	body: d(18.75, 10.5, 2.25),
	bold: u("M6 3H4.75a1.25 1.25 0 0 0-1.25 1.25V8a5 5 0 0 0 10 0V4.25A1.25 1.25 0 0 0 12.25 3H11M8.5 13v2.75a5 5 0 0 0 10.25 0v-3")
}), cG = /* @__PURE__ */ c("pill", {
	body: `${aG(rG(2.75, 3.25))}${d(17, 17, 4.25)}`,
	split: aG(u("M8.75 12h6.5")),
	pieces: `${aG(iG(2.75, 3.25))}${d(17, 17, 4.25)}`,
	cut: u("M16 17h2")
}), lG = /* @__PURE__ */ c("capsule", {
	body: O(rG(5.5, 4.5)),
	split: O(u("M7.5 12h9")),
	pieces: O(iG(5.5, 4.5))
}), uG = /* @__PURE__ */ c("syringe", {
	body: O(u("M8.25 7.5h7.5v8.25a1.5 1.5 0 0 1-1.5 1.5h-4.5a1.5 1.5 0 0 1-1.5-1.5z")),
	cut: O(u("M12 11v2.75")),
	bold: O(u("M6.5 7.5h11M12 7.5V2.5M9 2.5h6M12 17.25v6"))
}), dG = /* @__PURE__ */ c("bandage", {
	body: O(f(7, 2.5, 10, 19, 3)),
	split: O(u("M7 6.75h10M7 17.25h10")),
	cut: O(`${g(10.3, 10.3)}${g(13.7, 10.3)}${g(10.3, 13.7)}${g(13.7, 13.7)}`)
}), fG = /* @__PURE__ */ c("first-aid", {
	body: f(3, 7.5, 18, 13, 3),
	cut: C(12, 14),
	bold: u("M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2")
}), pG = /* @__PURE__ */ c("medical-cross", { body: u("M8.75 4.5A1.5 1.5 0 0 1 10.25 3L13.75 3A1.5 1.5 0 0 1 15.25 4.5L15.25 8.25A.5 .5 0 0 0 15.75 8.75L19.5 8.75A1.5 1.5 0 0 1 21 10.25L21 13.75A1.5 1.5 0 0 1 19.5 15.25L15.75 15.25A.5 .5 0 0 0 15.25 15.75L15.25 19.5A1.5 1.5 0 0 1 13.75 21L10.25 21A1.5 1.5 0 0 1 8.75 19.5L8.75 15.75A.5 .5 0 0 0 8.25 15.25L4.5 15.25A1.5 1.5 0 0 1 3 13.75L3 10.25A1.5 1.5 0 0 1 4.5 8.75L8.25 8.75A.5 .5 0 0 0 8.75 8.25z") }), mG = /* @__PURE__ */ c("tooth", { body: u("M12 5.1c-1.2-.9-2.5-1.6-4.1-1.6-2.9 0-4.9 2.3-4.9 5.25 0 2.2.95 3.6 1.7 5.25.6 1.35.7 2.9 1 4.5.25 1.35.7 2.25 1.75 2.25 1.4 0 1.65-1.6 2.05-3.35.35-1.6.85-2.9 2.5-2.9s2.15 1.3 2.5 2.9c.4 1.75.65 3.35 2.05 3.35 1.05 0 1.5-.9 1.75-2.25.3-1.6.4-3.15 1-4.5.75-1.65 1.7-3.05 1.7-5.25C21 5.8 19 3.5 16.1 3.5c-1.6 0-2.9.7-4.1 1.6z") }), hG = /* @__PURE__ */ c("lungs", {
	body: `${u("M9 9.25C9 7.75 8.4 7 7.4 7 5 7 2.75 12 2.75 17.25c0 1.85.9 3 2.35 3C7.25 20.25 9 19 9 16.5z")}${u("M15 9.25c0-1.5.6-2.25 1.6-2.25 2.4 0 4.65 5 4.65 10.25 0 1.85-.9 3-2.35 3-2.15 0-3.9-1.25-3.9-3.75z")}`,
	bold: u("M12 3v7.5M12 10.5l-3 2.25M12 10.5l3 2.25")
}), gG = /* @__PURE__ */ c("face-mask", {
	body: u("M6.25 7.65c2-.5 3.75-1.75 5.75-1.75s3.75 1.25 5.75 1.75v5.25c0 3-3 5.25-5.75 5.25s-5.75-2.25-5.75-5.25z"),
	cut: u("M9.75 10.25h4.5M9.75 14h4.5"),
	bold: u("M6.25 8.15L3.6 7.4a1.1 1.1 0 0 0-1.35 1.25c.4 2.6 1.75 4.4 4 5.5M17.75 8.15l2.65-.75a1.1 1.1 0 0 1 1.35 1.25c-.4 2.6-1.75 4.4-4 5.5")
}), _G = /* @__PURE__ */ c("virus", {
	body: d(12, 12, 5.5),
	cut: `${g(10.9, 10.1)}${g(13.1, 13.9)}`,
	bold: `${u("M12 6.5v-3M12 17.5v3M7.24 9.25l-2.6-1.5M16.76 9.25l2.6-1.5M7.24 14.75l-2.6 1.5M16.76 14.75l2.6 1.5")}${g(12, 3.25, 1.75)}${g(12, 20.75, 1.75)}${g(4.42, 7.62, 1.75)}${g(19.58, 7.62, 1.75)}${g(4.42, 16.38, 1.75)}${g(19.58, 16.38, 1.75)}`
}), vG = /* @__PURE__ */ c("dna", { bold: O(u("M8.5 1.75C9 3.4 10.5 4.25 12 5.25S16.75 8.5 16.75 12 13.5 17.75 12 18.75 9 20.6 8.5 22.25M15.5 1.75C15 3.4 13.5 4.25 12 5.25S7.25 8.5 7.25 12s3.25 5.75 4.75 6.75 3 1.85 3.5 3.5M7.6 10h8.8M7.6 14h8.8")) }), yG = /* @__PURE__ */ t({
	AirConditionerIcon: () => fK,
	ArmchairIcon: () => TG,
	BabyCarriageIcon: () => _K,
	BathtubIcon: () => tK,
	BedIcon: () => eK,
	ChairIcon: () => EG,
	FaucetIcon: () => iK,
	FireplaceIcon: () => pK,
	FridgeIcon: () => cK,
	HangerIcon: () => vK,
	LampCeilingIcon: () => sK,
	LampDeskIcon: () => oK,
	LampIcon: () => aK,
	MicrowaveIcon: () => lK,
	ShowerIcon: () => nK,
	SoapIcon: () => mK,
	SofaIcon: () => wG,
	ToiletIcon: () => rK,
	ToiletPaperIcon: () => gK,
	ToothbrushIcon: () => hK,
	VacuumIcon: () => dK,
	WashingMachineIcon: () => uK
}), bG = (e) => `<g transform="matrix(-1 0 0 1 24 0)">${e}</g>`, xG = u("M2.75 12.1a2 2 0 0 1 4 0v1.5h10.5v-1.5a2 2 0 0 1 4 0v3.75a1.75 1.75 0 0 1-1.75 1.75h-15a1.75 1.75 0 0 1-1.75-1.75z"), SG = u("M5 6.85a3 3 0 0 1 3-2.5h2v6h-.3A5.25 5.25 0 0 0 5 6.85z"), CG = u("M6.75 9.9V5.25A2.25 2.25 0 0 1 9 3h1v6.9z"), wG = /* @__PURE__ */ c("sofa", {
	body: `${u("M5.5 10.25V7.6a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v2.65")}${xG}`,
	split: u("M12 4.6v9"),
	pieces: `${SG}${bG(SG)}${xG}`,
	bold: u("M5.5 17.6v1.9M18.5 17.6v1.9")
}), TG = /* @__PURE__ */ c("armchair", {
	body: `${u("M6.75 11.05V6a3 3 0 0 1 3-3h4.5a3 3 0 0 1 3 3v5.05")}${u("M4 12.5a1.75 1.75 0 0 1 3.5 0V14h9v-1.5a1.75 1.75 0 0 1 3.5 0v4.25a1.75 1.75 0 0 1-1.75 1.75H5.75A1.75 1.75 0 0 1 4 16.75z")}`,
	pieces: `${u("M6.5 7.8V6a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v1.8a4.75 4.75 0 0 0-3.67 2.95h-3.66A4.75 4.75 0 0 0 6.5 7.8z")}${u("M4 12.5a1.75 1.75 0 0 1 3.5 0V14h9v-1.5a1.75 1.75 0 0 1 3.5 0v4.25a1.75 1.75 0 0 1-1.75 1.75H5.75A1.75 1.75 0 0 1 4 16.75z")}`,
	bold: u("M7 18.5V21M17 18.5V21")
}), EG = /* @__PURE__ */ c("chair", {
	body: `${u("M6.75 12.5V5.25a2.25 2.25 0 0 1 2.25-2.25h6a2.25 2.25 0 0 1 2.25 2.25v7.25")}${f(5, 12.5, 14, 4, 1.5)}`,
	split: u("M12 3v9.5"),
	pieces: `${CG}${bG(CG)}${f(5, 12.9, 14, 3.6, 1.5)}`,
	bold: u("M7 16.5V21M17 16.5V21")
}), eK = /* @__PURE__ */ c("bed", {
	body: u("M3 11.25h14.5a3.5 3.5 0 0 1 3.5 3.5v1.5H3z"),
	pieces: u("M3 11.25h14.85a3.5 3.5 0 0 1 3.5 3.5v1.5H3z"),
	bold: `${u("M3 4.5v15M21 16.25v3.25")}<g fill="currentColor">${f(7, 6.25, 4.5, 1, .5)}</g>`
}), tK = /* @__PURE__ */ c("bathtub", {
	body: u("M3.5 12.5h17v1.75a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5z"),
	bold: u("M2.5 12.5h19M7.5 19.25 6.5 21M16.5 19.25l1 1.75M5.5 12.5V5.25a2.25 2.25 0 0 1 4.5 0v1")
}), nK = /* @__PURE__ */ c("shower", {
	body: u("M9 12.25a5 5 0 0 1 10 0z"),
	bold: u("M5.25 21V7a4.25 4.25 0 0 1 8.5 0v.25M10.25 16v2.25M14 16v4.5M17.75 16v2.25")
}), rK = /* @__PURE__ */ c("toilet", {
	body: `${u("M5 12V4.5A1.5 1.5 0 0 1 6.5 3h2A1.5 1.5 0 0 1 10 4.5V12")}${u("M5 12h14.5a7 7 0 0 1-4.75 6.6V21H7.5v-3.25A7 7 0 0 1 5 12z")}`,
	pieces: `${S(5, 3, 5, 5.75, [
		1.5,
		1.5,
		.5,
		.5
	])}${u("M5 12h14.5a7 7 0 0 1-4.75 6.6V21H7.5v-3.25A7 7 0 0 1 5 12z")}`
}), iK = /* @__PURE__ */ c("faucet", {
	body: u("M3.75 9.25H9.5v-1h4v1h2A5.25 5.25 0 0 1 20.75 14.5v1.25H16v-1a1.5 1.5 0 0 0-1.5-1.5H3.75z"),
	bold: `${u("M11.5 8.25V4M8 4h7M3.75 7.75v7")}${g(18.4, 20, 1.75)}`
}), aK = /* @__PURE__ */ c("lamp", {
	body: u("M8.5 3.25h7l3.25 8.5H5.25z"),
	bold: u("M12 11.75v9M8 20.75h8")
}), oK = /* @__PURE__ */ c("lamp-desk", {
	body: `<g transform="translate(13.25 4.85) rotate(-45)">${u("M-1 0h2L4.5 5.5h-9z")}</g>`,
	pieces: `<g transform="translate(13.25 4.85) rotate(-45)">${u("M-1-.375h2L4.5 5.5h-9z")}</g>`,
	bold: u("M4 20.1h9.5M8.75 20.1l-2.5-7.75 7-7.5")
}), sK = /* @__PURE__ */ c("lamp-ceiling", {
	body: u("M3.5 15.5a8.5 8 0 0 1 17 0z"),
	bold: `${u("M12 7.5v-5M8.75 2.5h6.5")}<path fill="currentColor" d="M10.25 19.25h3.5a1.75 1.75 0 0 1-3.5 0z"/>`
}), cK = /* @__PURE__ */ c("fridge", {
	body: f(5, 2.5, 14, 19, 3),
	split: u("M5 9.75h14"),
	pieces: `${S(5, 2.5, 14, 5.25, [
		3,
		3,
		.5,
		.5
	])}${S(5, 11.75, 14, 9.75, [
		.5,
		.5,
		3,
		3
	])}`,
	cut: u("M9 14v2.75")
}), lK = /* @__PURE__ */ c("microwave", {
	body: f(2.75, 4.5, 18.5, 13, 3),
	hole: f(6.25, 8, 7.25, 6, 1),
	cut: `${g(17.4, 8.75)}${g(17.4, 13.25)}`,
	bold: u("M6.5 17.5v2M17.5 17.5v2")
}), uK = /* @__PURE__ */ c("washing-machine", {
	body: f(4, 3, 16, 18, 3),
	hole: d(12, 14, 3.5),
	cut: `${g(8, 6.75)}${u("M13.5 6.75H16")}`
}), dK = /* @__PURE__ */ c("vacuum", {
	body: u("M2.75 18.5v-3a5.5 5.5 0 0 1 11 0v3a1.5 1.5 0 0 1-1.5 1.5h-8a1.5 1.5 0 0 1-1.5-1.5z"),
	cut: g(8.25, 15.5, 1.75),
	bold: u("M8.25 10V6.75A3.75 3.75 0 0 1 12 3h1.25a3 3 0 0 1 2.9 2.25L19.5 19.5M17 20h5")
}), fK = /* @__PURE__ */ c("air-conditioner", {
	body: f(2.75, 3.75, 18.5, 8.25, 3),
	cut: u("M7 8.5h10"),
	bold: u("M7.75 15.5v1.25a3 3 0 0 1-3 3M12 15.5v5M16.25 15.5v1.25a3 3 0 0 0 3 3")
}), pK = /* @__PURE__ */ c("fireplace", {
	body: u("M4 20.25V4h16v16.25"),
	pieces: u("M4 20.25V4h16v16.25h-1.85V10a2 2 0 0 0-2-2h-8.3a2 2 0 0 0-2 2v10.25z"),
	bold: `${u("M2.5 4h19M2.5 20.25h19")}<path fill="currentColor" d="M12.3 11.55c.1 1 1.55 1.7 1.55 3.1a1.85 1.85 0 0 1-3.7 0c0-.7.15-1.2.4-1.7.15.5.4.85.85 1.05-.05-.95.2-1.8.9-2.45z"/>`
}), mK = /* @__PURE__ */ c("soap", {
	body: `${f(3, 13, 18, 7.5, 3)}${d(9, 6.75, 2.75)}`,
	cut: u("M8.5 16.75h7"),
	bold: `${g(15.5, 8.5, 1.75)}${g(15, 3.75)}`
}), hK = /* @__PURE__ */ c("toothbrush", {
	body: O(`${f(11.25, 1.5, 3.5, 22, 1.5)}${f(6.75, 2.5, 4.5, 7.5, .5)}`),
	pieces: O(`${f(11.8, 2.4, 3.25, 20.75, 1.5)}${f(6.05, 3.4, 2.75, 7.25, .5)}`)
}), gK = /* @__PURE__ */ c("toilet-paper", {
	body: `${p(7.25, 9, 4, 5.5)}${u("M7.25 3.5h9.5c2.2 0 4 2.46 4 5.5v11.5h-9.5V9")}`,
	pieces: `${p(7.25, 9, 4, 5.5)}${u("M12.75 3.5h4c2.2 0 4 2.46 4 5.5v11.5h-9.5V17c2-1.6 3.35-4.5 3.35-8 0-2.1-.7-4-1.85-5.5z")}`,
	cut: g(7.25, 9, 1.75)
}), _K = /* @__PURE__ */ c("baby-carriage", {
	body: `${u("M4.5 10.25H21a6 6 0 0 1-6 6h-4.5a6 6 0 0 1-6-6z")}${u("M12.75 10.25V2.75A8.25 7.5 0 0 1 21 10.25")}`,
	pieces: `${u("M4.12 11.5H21a6 5.25 0 0 1-6 5h-4.88a6 5.25 0 0 1-6-5z")}${u("M12.75 7.75v-5a8.25 7 0 0 1 7.85 5z")}`,
	bold: `${u("M4.5 10.75V9.5A1.75 1.75 0 0 0 2.75 7.75")}${g(9.25, 20.5, 1.75)}${g(16.25, 20.5, 1.75)}`
}), vK = /* @__PURE__ */ c("hanger", { bold: u("M9.5 6.35a2.5 2.5 0 1 1 3.75 2.15c-.85.5-1.25 1-1.25 1.85V11.6l8.6 5.6a1.5 1.5 0 0 1-.8 2.75H4.2a1.5 1.5 0 0 1-.8-2.75L12 11.6") }), yK = /* @__PURE__ */ t({
	AngleIcon: () => sq,
	ApproximatelyIcon: () => oq,
	DivideIcon: () => SK,
	EqualIcon: () => bK,
	FunctionIcon: () => rq,
	GreaterThanIcon: () => aq,
	InfinityIcon: () => TK,
	LessThanIcon: () => iq,
	NotEqualIcon: () => xK,
	OmegaIcon: () => tq,
	PercentIcon: () => CK,
	PiIcon: () => eq,
	PlusMinusIcon: () => wK,
	SigmaIcon: () => EK,
	SquareRootIcon: () => nq,
	SubscriptIcon: () => lq,
	SuperscriptIcon: () => cq
}), bK = /* @__PURE__ */ c("equal", { bold: u("M5 9h14M5 15h14") }), xK = /* @__PURE__ */ c("not-equal", { bold: u("M5 9h14M5 15h14M16 4.5l-8 15") }), SK = /* @__PURE__ */ c("divide", { bold: `${u("M4.5 12h15")}${g(12, 6, 1.75)}${g(12, 18, 1.75)}` }), CK = /* @__PURE__ */ c("percent", {
	body: `${d(7, 7, 2.75)}${d(17, 17, 2.75)}`,
	bold: u("M18.5 5.5l-13 13")
}), wK = /* @__PURE__ */ c("plus-minus", { bold: u("M12 4v10M7 9h10M7 20h10") }), TK = /* @__PURE__ */ c("infinity", { bold: u("M12 12c-1.9-2.75-3.4-4.25-5.5-4.25a4.25 4.25 0 0 0 0 8.5c2.1 0 3.6-1.5 5.5-4.25s3.4-4.25 5.5-4.25a4.25 4.25 0 0 1 0 8.5c-2.1 0-3.6-1.5-5.5-4.25z") }), EK = /* @__PURE__ */ c("sigma", { bold: u("M17.75 7.75V4.5H6.25L13 12l-6.75 7.5h11.5v-3.25") }), eq = /* @__PURE__ */ c("pi", { bold: u("M4 5.5h16M8.5 5.5v13.75M15.5 5.5v10.75a3 3 0 0 0 3 3h1") }), tq = /* @__PURE__ */ c("omega", { bold: u("M4.5 20h4.75v-2.29a7.25 7.25 0 1 1 5.5 0V20h4.75") }), nq = /* @__PURE__ */ c("square-root", { bold: u("M3 13h2.75L9.5 20 14 4.5h7") }), rq = /* @__PURE__ */ c("function", { bold: `${u("M14 4.4c-2.75-.9-4.35.4-4.65 3.1l-1 9c-.3 2.7-1.9 4-4.6 3.1M5 10.5h8")}${T(18, 16.5)}` }), iq = /* @__PURE__ */ c("less-than", { bold: u("M18.5 5.5 5.5 12l13 6.5") }), aq = /* @__PURE__ */ c("greater-than", { bold: u("m5.5 5.5 13 6.5-13 6.5") }), oq = /* @__PURE__ */ c("approximately", { bold: u("M4 9.75c2.75-3 5.25-3 8-1.5s5.25 1.5 8-1.5M4 17.25c2.75-3 5.25-3 8-1.5s5.25 1.5 8-1.5") }), sq = /* @__PURE__ */ c("angle", { bold: u("M20.5 19.5h-17L14 4.5M12 19.5a8.5 8.5 0 0 0-3.63-6.96") }), cq = /* @__PURE__ */ c("superscript", { bold: `${u("M3.5 8.5l9 11M12.5 8.5l-9 11")}${D(2, 18.5, 7.5)}` }), lq = /* @__PURE__ */ c("subscript", { bold: `${u("M3.5 4.5l9 11M12.5 4.5l-9 11")}${D(2, 18.5, 16.5)}` }), uq = /* @__PURE__ */ t({
	CactusIcon: () => Cq,
	CloverIcon: () => Sq,
	FeatherIcon: () => nJ,
	FlowerIcon: () => bq,
	LeafIcon: () => hq,
	MountainIcon: () => Tq,
	MushroomIcon: () => wq,
	PalmTreeIcon: () => vq,
	PottedPlantIcon: () => rJ,
	ShellIcon: () => tJ,
	SproutIcon: () => mq,
	TreeIcon: () => gq,
	TreePineIcon: () => _q,
	TreesIcon: () => yq,
	TulipIcon: () => xq,
	VolcanoIcon: () => Eq,
	WheatIcon: () => eJ
}), dq = u("M12 11 8.25 7.25A2.9 2.9 0 0 1 12 2.9a2.9 2.9 0 0 1 3.75 4.35z"), fq = (e = "") => [
	45,
	135,
	225,
	315
].map((t) => `<g transform="rotate(${t} 12 11)${e}">${dq}</g>`).join(""), pq = (e) => `${u(`M12 ${e}c0-1.9 1.4-3.4 4-3.4 0 1.9-1.4 3.4-4 3.4zM12 ${e}c0-1.9-1.4-3.4-4-3.4 0 1.9 1.4 3.4 4 3.4z`)}`, mq = /* @__PURE__ */ c("sprout", {
	body: u("M12 13.25C12 8.75 9 5.75 3.5 5.75c0 4.75 3.25 7.5 8.5 7.5zM12 10.5c0-4.25 3-7 8.5-7 0 4.5-3.25 7-8.5 7z"),
	bold: u("M12 21V10.5")
}), hq = /* @__PURE__ */ c("leaf", {
	body: u("M20.5 3.5c.75 8-2 15-9 15a6.25 6.25 0 0 1-6.25-6.25C5.25 6.5 11 3.5 20.5 3.5z"),
	split: u("M7.05 16.65c1.75-2.9 3.75-5 6.95-6.65"),
	cut: u("M9.75 13.4c1.15-1.4 2.5-2.5 4.25-3.4"),
	bold: u("M3.25 20.75l3.8-4.1")
}), gq = /* @__PURE__ */ c("tree", {
	body: u("M8 16a4.6 4.6 0 0 1-1.8-8.6 6.1 6.1 0 0 1 11.6 0A4.6 4.6 0 0 1 16 16z"),
	bold: u("M12 11.5V21")
}), _q = /* @__PURE__ */ c("tree-pine", {
	body: u("M12 2.5l5.25 6.5H14.5l5.25 7.25H4.25L9.5 9H6.75z"),
	bold: u("M12 16.25V21")
}), vq = /* @__PURE__ */ c("palm-tree", { bold: u("M10.25 20.5c.5-4.5 1.25-8 2.5-11.5M12.75 9C11 5.75 7 5 3.75 7.75M12.75 9c-4-.25-6.75 2-7 6M12.75 9c.75-3.5 4-5.5 7.5-4.5M12.75 9c3.75-1 7 1.25 7.75 5M6 20.5h9") }), yq = /* @__PURE__ */ c("trees", {
	body: `${d(6.75, 9.75, 4)}${u("M17 4.25l4.25 11.25h-8.5z")}`,
	bold: u("M6.75 13.75v6.75M17 15.5v5M3 20.5h18")
}), bq = /* @__PURE__ */ c("flower", {
	body: u("M8.47 7.15a3.6 3.6 0 1 1 7.06 0 3.6 3.6 0 1 1 2.18 6.7 3.6 3.6 0 1 1-5.71 4.15 3.6 3.6 0 1 1-5.71-4.15 3.6 3.6 0 1 1 2.18-6.7z"),
	hole: d(12, 12, 2.5)
}), xq = /* @__PURE__ */ c("tulip", {
	body: u("M7 3.75 9.75 6 12 2.75 14.25 6 17 3.75v5a5 5 0 0 1-10 0z"),
	bold: u("M12 13.75V21M12 21c-3.75 0-6-1.75-6-5M12 21c3.75 0 6-1.75 6-5")
}), Sq = /* @__PURE__ */ c("clover", {
	body: fq(),
	pieces: fq(" translate(1.2 -1.2) scale(.9)"),
	bold: u("M13.5 19.4c.2.8.6 1.5 1.1 2.1")
}), Cq = /* @__PURE__ */ c("cactus", {
	body: u("M9 20.5V6a3 3 0 0 1 6 0v14.5z"),
	bold: u("M9 15.5H7a2.5 2.5 0 0 1-2.5-2.5V9.5M15 13h2a2.5 2.5 0 0 0 2.5-2.5V7.5M5.5 20.5h13")
}), wq = /* @__PURE__ */ c("mushroom", {
	body: `${u("M12 3c5 0 9 3.75 9 8.25a1.75 1.75 0 0 1-1.75 1.75H4.75A1.75 1.75 0 0 1 3 11.25C3 6.75 7 3 12 3z")}${u("M9 13c.25 2.25.1 4-.45 5.75A1.75 1.75 0 0 0 10.2 21h3.6a1.75 1.75 0 0 0 1.65-2.25C14.9 17 14.75 15.25 15 13")}`,
	cut: `${g(11.5, 7.5, 1.75)}${g(7.3, 9.4)}${g(16.25, 9.4)}`
}), Tq = /* @__PURE__ */ c("mountain", {
	body: u("M2.9 18.2 9.4 5.3a1.5 1.5 0 0 1 2.7 0l3.15 6.3.95-1.5a1.25 1.25 0 0 1 2.15.05l3 7.5a1.35 1.35 0 0 1-1.25 1.85H3.75a.9.9 0 0 1-.85-1.3z"),
	split: u("M7.1 9.9l1.9 1.75 1.75-1.5 1.75 1.5 1.75-1.75"),
	pieces: `${u("M8.3 7.5l1.1-2.2a1.5 1.5 0 0 1 2.7 0l1.1 2.2-.7.8-1.75-1.3L9 8.3z")}${u("M6.6 10.9 9 12.6l1.75-1.4 1.75 1.4 1.5-1.2 1.25 1.9 1.65-2.4a.9.9 0 0 1 1.6.2l2.6 6.4a1.35 1.35 0 0 1-1.25 1.85H3.75a.9.9 0 0 1-.85-1.3z")}`
}), Eq = /* @__PURE__ */ c("volcano", {
	body: u("M9 9.5h6l5.75 9.6a1 1 0 0 1-.85 1.5H4.1a1 1 0 0 1-.85-1.5z"),
	split: u("M6.6 13.5c1.1 1.6 2.4 1.6 3 0 .5-1.3 1.7-1.3 2 0l.35 1.6c.35 1.4 1.7 1.4 2 0l.35-1.35c.35-1.2 1.6-1.25 3.1-.25"),
	bold: u("M12 5.5V2.75M8 5.75 6.25 3.5M16 5.75l1.75-2.25")
}), eJ = /* @__PURE__ */ c("wheat", { bold: `<g fill="currentColor">${u("M12 6.75c-1.15-1.25-1.15-2.9 0-4.25 1.15 1.35 1.15 3 0 4.25z")}${pq(12.25)}${pq(18)}</g>${u("M12 21.5V7")}` }), tJ = /* @__PURE__ */ c("shell", {
	body: u("M10 17.5 4.1 13a2 2 0 0 1-.75-2.2 9 9 0 0 1 17.3 0A2 2 0 0 1 19.9 13L14 17.5v1.75a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z"),
	cut: u("M12 8.25v5M7.75 9.6l.8 2.2M16.25 9.6l-.8 2.2")
}), nJ = /* @__PURE__ */ c("feather", {
	body: O(u("M12 17.75C9 16.25 7.75 13.25 7.75 9.25c0-4 1.5-7.25 4.25-9.75 2.75 2.5 4.25 5.25 4.25 8.25L14.5 9.25l1.75 1.25c-.1 3.25-1.35 5.85-4.25 7.25z")),
	split: O(u("M12 17.75V5.5")),
	pieces: O(u("M9.95 15.1c-1.5-1.4-2.2-3.35-2.2-5.85 0-2.9.75-5.4 2.2-7.5zM14.05 1.75c1.45 1.9 2.2 3.9 2.2 6L14.9 9.25l1.35 1.25c-.15 1.85-.9 3.4-2.2 4.6z")),
	bold: O(u("M12 23.25V17.9"))
}), rJ = /* @__PURE__ */ c("potted-plant", {
	body: `${u("M6.5 14.25h11l-1.1 5a2 2 0 0 1-1.95 1.6H9.55a2 2 0 0 1-1.95-1.6z")}${u("M12 10.25C12 6.75 9.5 4.75 5 4.75c0 3.75 2.75 5.5 7 5.5zM12 8c0-3.25 2.25-5.25 6.75-5.25C18.75 6.25 16.25 8 12 8z")}`,
	bold: u("M12 14.25V8")
}), iJ = /* @__PURE__ */ t({
	AccessibilityIcon: () => EJ,
	BabyIcon: () => TJ,
	ContactBookIcon: () => rY,
	EarIcon: () => iY,
	FaceScanIcon: () => fJ,
	FigureIcon: () => dJ,
	FootprintsIcon: () => aY,
	GlassesIcon: () => oY,
	IdCardIcon: () => nY,
	RunIcon: () => tY,
	SignatureIcon: () => pJ,
	SpeakingIcon: () => sY,
	TeamIcon: () => wJ,
	UserCheckIcon: () => hJ,
	UserCircleIcon: () => SJ,
	UserCloseIcon: () => gJ,
	UserEditIcon: () => vJ,
	UserIcon: () => cJ,
	UserLockIcon: () => xJ,
	UserMinusIcon: () => mJ,
	UserPlusIcon: () => uJ,
	UserSearchIcon: () => bJ,
	UserSettingsIcon: () => yJ,
	UserSquareIcon: () => CJ,
	UserStarIcon: () => _J,
	UsersIcon: () => lJ,
	WalkIcon: () => eY
}), J = `${d(9, 7.5, 3.75)}${u("M2.5 19.5A4.5 4.5 0 0 1 7 15h4a4.5 4.5 0 0 1 4.5 4.5A1.5 1.5 0 0 1 14 21H4a1.5 1.5 0 0 1-1.5-1.5z")}`, aJ = "M8.34 20.5H4A1.5 1.5 0 0 1 2.5 19 4.5 4.5 0 0 1 7 14.5h.79", oJ = (e, t = {}) => ({
	body: `${d(9, 7, 3.75)}${u(aJ)}${e}`,
	pieces: `${d(9, 7, 3.75)}${u(`${aJ}A8.75 8.75 0 0 0 8.34 20.5z`)}${e}`,
	...t
}), sJ = `<g fill="currentColor">${d(12, 8.75, 1.75)}${u("M8.3 16.4c0-1.7 1.65-2.65 3.7-2.65s3.7.95 3.7 2.65z")}</g>`, cJ = /* @__PURE__ */ c("user", { body: `${d(12, 7.25, 4)}${u("M4 19.5A4.5 4.5 0 0 1 8.5 15h7a4.5 4.5 0 0 1 4.5 4.5 1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5z")}` }), lJ = /* @__PURE__ */ c("users", {
	body: J,
	bold: u("M16 4a3.75 3.75 0 0 1 0 7M18.75 15.25a4.5 4.5 0 0 1 2.75 4.25")
}), uJ = /* @__PURE__ */ c("user-plus", {
	body: J,
	bold: C(18.75, 10)
}), dJ = /* @__PURE__ */ c("figure", {
	body: d(12, 4.5, 2),
	bold: u("M5 9.75c2 .75 4.5 1 7 1s5-.25 7-1M12 10.75v4M12 14.75 8.75 21M12 14.75 15.25 21")
}), fJ = /* @__PURE__ */ c("face-scan", {
	body: d(12, 8.5, 2.25),
	bold: u("M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M7.75 16.75a3 3 0 0 1 3-2.5h2.5a3 3 0 0 1 3 2.5")
}), pJ = /* @__PURE__ */ c("signature", { bold: u("M3.5 15c2.75-1.5 4.25-10 7-10 2.25 0-.25 9 1.75 9 1.75 0 2.5-3.5 4.25-3.5 1.5 0 1 2.75 2.5 2.75.6 0 1.1-.3 1.5-.75M3.5 20h17") }), mJ = /* @__PURE__ */ c("user-minus", {
	body: J,
	bold: w(18.75, 10)
}), hJ = /* @__PURE__ */ c("user-check", {
	body: J,
	bold: u("m16.25 10 2 2 3.75-3.75")
}), gJ = /* @__PURE__ */ c("user-close", {
	body: J,
	bold: T(19, 10)
}), _J = /* @__PURE__ */ c("user-star", {
	body: J,
	bold: ye(18.85, 11)
}), vJ = /* @__PURE__ */ c("user-edit", oJ(Ce)), yJ = /* @__PURE__ */ c("user-settings", oJ(we, { bold: Te })), bJ = /* @__PURE__ */ c("user-search", oJ(Ee, { bold: et })), xJ = /* @__PURE__ */ c("user-lock", oJ(tt, { bold: nt })), SJ = /* @__PURE__ */ c("user-circle", {
	body: _,
	cut: sJ
}), CJ = /* @__PURE__ */ c("user-square", {
	body: b,
	cut: sJ
}), wJ = /* @__PURE__ */ c("team", {
	body: `${d(12, 7.5, 3.25)}${u("M6.75 18.75a4 4 0 0 1 4-4h2.5a4 4 0 0 1 4 4 1.5 1.5 0 0 1-1.5 1.5h-7.5a1.5 1.5 0 0 1-1.5-1.5z")}`,
	bold: `${g(4.25, 9.25, 1.75)}${g(19.75, 9.25, 1.75)}${u("M2.25 17a3 3 0 0 1 2.25-2.9M21.75 17a3 3 0 0 0-2.25-2.9")}`
}), TJ = /* @__PURE__ */ c("baby", {
	body: d(12, 13, 7.75),
	cut: `${g(9.25, 13)}${g(14.75, 13)}${u("M9.75 16.5a3 3 0 0 0 4.5 0")}`,
	bold: `${g(3.5, 13.5)}${g(20.5, 13.5)}${u("M12 5.25c-.9-1.6.4-3 2-2.5")}`
}), EJ = /* @__PURE__ */ c("accessibility", {
	body: d(10, 4.25, 2),
	bold: u("M10 9.75v5.75h4.75l2.75 5h2M10 11.75h4M6.18 12.75a5 5 0 0 0 6.75 7.37")
}), eY = /* @__PURE__ */ c("walk", {
	body: d(13, 4.25, 2),
	bold: u("M12.75 9.75 11.25 15l3.25 2.25 1 4M11.25 15 10 18.25l-3 3M7.5 13.75l1-3 4.25-1 2.25 3 2.75.75")
}), tY = /* @__PURE__ */ c("run", {
	body: d(15.5, 4.25, 2),
	bold: u("M13.25 9.5l-2.75 5 3.75 2.25-1 4.75M10.5 14.5 9 17.25H4.25M5.5 11.75l3.25-3 4.5.75 2.25 3h4")
}), nY = /* @__PURE__ */ c("id-card", {
	body: v,
	cut: `${k(9, 12)}${u("M15.25 10.25h2.25M15.25 13.75h2.25")}`
}), rY = /* @__PURE__ */ c("contact-book", {
	body: f(5.5, 3, 14.5, 18, 3),
	cut: k(12.75, 12),
	bold: u("M3.5 7.5h2M3.5 12h2M3.5 16.5h2")
}), iY = /* @__PURE__ */ c("ear", { bold: u("M6.25 9.25a5.75 5.75 0 0 1 11.5 0c0 3.25-2.75 3.9-3.5 6.25-.65 2.1-1.5 5-4 5a3.25 3.25 0 0 1-3.25-3.25M10 9.25a2 2 0 1 1 3.75 1") }), aY = /* @__PURE__ */ c("footprints", {
	body: `${u("M4 6.75A3.4 3.4 0 0 1 7 3c1.85 0 2.75 1.9 2.75 4 0 1.75-.4 2.25-.4 4H5c-.1-1.25-1-2.5-1-4.25z")}${u("M20 9.75A3.4 3.4 0 0 0 17 6c-1.85 0-2.75 1.9-2.75 4 0 1.75.4 2.25.4 4H19c.1-1.25 1-2.5 1-4.25z")}`,
	bold: "<path fill=\"currentColor\" d=\"M5.5 15H9v.75a1.75 1.75 0 0 1-3.5 0zM15 18h3.5v.75a1.75 1.75 0 0 1-3.5 0z\"/>"
}), oY = /* @__PURE__ */ c("glasses", {
	body: `${d(6.75, 14.5, 3.75)}${d(17.25, 14.5, 3.75)}`,
	pieces: `${d(6.75, 14.5, 4.125)}${d(17.25, 14.5, 4.125)}`,
	bold: u("M10.25 13.5c1.1-.75 2.4-.75 3.5 0M3 14.25 5 7.5a1.5 1.5 0 0 1 1.45-1.1H7.5M21 14.25l-2-6.75a1.5 1.5 0 0 0-1.45-1.1H16.5")
}), sY = /* @__PURE__ */ c("speaking", {
	body: J,
	bold: u("M16 5a3.75 3.75 0 0 1 0 5M19 2.75a7.25 7.25 0 0 1 0 9.5")
}), cY = /* @__PURE__ */ t({
	BackpackIcon: () => fX,
	BankIcon: () => eX,
	BridgeIcon: () => iX,
	BriefcaseIcon: () => dX,
	BuildingIcon: () => xY,
	BuildingsIcon: () => SY,
	CastleIcon: () => tX,
	CompassIcon: () => vY,
	DoorIcon: () => oX,
	DoorOpenIcon: () => sX,
	ElevatorIcon: () => lX,
	FactoryIcon: () => CY,
	GasPumpIcon: () => mX,
	GlobeIcon: () => dY,
	HomeIcon: () => lY,
	HospitalIcon: () => TY,
	IslandIcon: () => hX,
	LighthouseIcon: () => rX,
	MapIcon: () => pY,
	MapPinCheckIcon: () => hY,
	MapPinIcon: () => fY,
	MapPinOffIcon: () => gY,
	MapPinPlusIcon: () => mY,
	NavigationIcon: () => yY,
	ParkingIcon: () => pX,
	RoadIcon: () => aX,
	RouteIcon: () => _Y,
	SchoolIcon: () => EY,
	SignpostIcon: () => bY,
	StoreIcon: () => uY,
	SuitcaseIcon: () => uX,
	TentIcon: () => nX,
	TowerIcon: () => gX,
	WarehouseIcon: () => wY,
	WindowIcon: () => cX
}), Y = u("M12 21.5S4.75 16 4.75 9.9a7.25 7.25 0 0 1 14.5 0c0 6.1-7.25 11.6-7.25 11.6z"), X = u("M3 20.5h18"), lY = /* @__PURE__ */ c("home", {
	body: u("M3.5 10.9a3 3 0 0 1 1.1-2.3l5.5-4.45a3 3 0 0 1 3.8 0l5.5 4.45a3 3 0 0 1 1.1 2.3v6.6a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3z"),
	split: u("M9.5 20.5V16a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5v4.5"),
	pieces: u("M3.5 10.9a3 3 0 0 1 1.1-2.3l5.5-4.45a3 3 0 0 1 3.8 0l5.5 4.45a3 3 0 0 1 1.1 2.3v6.6a3 3 0 0 1-3 3H15v-4a1.5 1.5 0 0 0-1.5-1.5h-3A1.5 1.5 0 0 0 9 16.5v4H6.5a3 3 0 0 1-3-3z")
}), uY = /* @__PURE__ */ c("store", {
	body: `${u("M5.5 3.5h13L21 9.25a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z")}${u("M5 12.1v5.4a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-5.4")}`,
	split: `${u("M4.3 11.72A3 3 0 0 0 9 9.25a3 3 0 0 0 6 0 3 3 0 0 0 4.7 2.47")}${u("M9.75 20.5V16h4.5v4.5")}`,
	pieces: `${u("M5.5 3.5h13l2.5 3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z")}${u("M5 13.5h14v4a3 3 0 0 1-3 3h-1v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3H8a3 3 0 0 1-3-3z")}`
}), dY = /* @__PURE__ */ c("globe", {
	body: _,
	split: u("M3 12h18M12 3a11.65 11.65 0 0 1 0 18 11.65 11.65 0 0 1 0-18z"),
	pieces: `${u("M15.42 3.68A9 9 0 0 1 20.77 10H18.1a13.65 13.65 0 0 0-2.68-6.32zM15.42 20.32A9 9 0 0 0 20.77 14H18.1a13.65 13.65 0 0 1-2.68 6.32z")}${u("M8.58 3.68A9 9 0 0 0 3.23 10H5.9a13.65 13.65 0 0 1 2.68-6.32zM8.58 20.32A9 9 0 0 1 3.23 14H5.9a13.65 13.65 0 0 0 2.68 6.32z")}${u("M12 5.81A9.65 9.65 0 0 1 14.04 10H9.96A9.65 9.65 0 0 1 12 5.81zM12 18.19A9.65 9.65 0 0 0 14.04 14H9.96A9.65 9.65 0 0 0 12 18.19z")}`
}), fY = /* @__PURE__ */ c("map-pin", {
	body: Y,
	hole: d(12, 9.9, 2.5)
}), pY = /* @__PURE__ */ c("map", {
	body: u("M3.5 7.25a1 1 0 0 1 .55-.9L9 4l6 3 4.05-2.05a1 1 0 0 1 1.45.9v10.9a1 1 0 0 1-.55.9L15 20l-6-3-4.05 2.05a1 1 0 0 1-1.45-.9z"),
	split: u("M9 4v13M15 7v13"),
	cut: u("M9 7.75v5.5M15 10.75v5.5")
}), mY = /* @__PURE__ */ c("map-pin-plus", {
	body: Y,
	cut: C(12, 9.9)
}), hY = /* @__PURE__ */ c("map-pin-check", {
	body: Y,
	cut: u("m9 10 2.15 2.15L15.25 8")
}), gY = /* @__PURE__ */ c("map-pin-off", {
	body: Y,
	cut: T(12, 9.9)
}), _Y = /* @__PURE__ */ c("route", {
	body: `${d(6, 18.5, 2.5)}${d(18, 5.5, 2.5)}`,
	bold: u("M8.5 18.5h7.25a3.25 3.25 0 0 0 0-6.5h-7.5a3.25 3.25 0 0 1 0-6.5h7.25")
}), vY = /* @__PURE__ */ c("compass", {
	body: _,
	cut: "<path fill=\"currentColor\" d=\"M15.75 8.25l-2.25 5.25-5.25 2.25 2.25-5.25z\"/>"
}), yY = /* @__PURE__ */ c("navigation", { body: u("M11.05 3.6a1 1 0 0 1 1.9 0l6.3 15.2a1 1 0 0 1-1.35 1.3L12 17.5l-5.9 2.6a1 1 0 0 1-1.35-1.3z") }), bY = /* @__PURE__ */ c("signpost", {
	body: `${u("M6 3.5h10.5L20 6.25 16.5 9H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z")}${u("M18 12.5H7.5L4 15.25 7.5 18H18a1 1 0 0 0 1-1v-3.5a1 1 0 0 0-1-1z")}`,
	bold: u("M12 9v3.5M12 18v2.75")
}), xY = /* @__PURE__ */ c("building", {
	body: u("M6 20.5V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v14.5z"),
	cut: `${g(10, 7.75)}${g(14, 7.75)}${g(10, 12)}${g(14, 12)}${u("M12 16.5v4")}`,
	bold: X
}), SY = /* @__PURE__ */ c("buildings", {
	body: `${u("M4 20.5V6a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v14.5z")}${u("M14 9.5h3.5a2.5 2.5 0 0 1 2.5 2.5v8.5h-6")}`,
	pieces: `${u("M4 20.5V6a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v14.5z")}${u("M16 9.5h1.5A2.5 2.5 0 0 1 20 12v8.5h-4z")}`,
	cut: `${g(8, 8)}${g(8, 12)}${g(8, 16)}`,
	bold: X
}), CY = /* @__PURE__ */ c("factory", {
	body: u("M3.5 19v-8.6a.75.75 0 0 1 1.15-.63l4.6 2.98V10.4a.75.75 0 0 1 1.15-.63L15 12.75V4.5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z"),
	cut: u("M8 16.75h1.5M14.5 16.75H16")
}), wY = /* @__PURE__ */ c("warehouse", {
	body: u("M3 19V9.75a2 2 0 0 1 1.15-1.8l7-3.25a2 2 0 0 1 1.7 0l7 3.25A2 2 0 0 1 21 9.75V19a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19z"),
	split: u("M7.5 20.5v-8h9v8M7.5 16.5h9"),
	pieces: `${u("M3 19V9.75a2 2 0 0 1 1.15-1.8l7-3.25a2 2 0 0 1 1.7 0l7 3.25A2 2 0 0 1 21 9.75V19a1.5 1.5 0 0 1-1.5 1.5H19V13a1.5 1.5 0 0 0-1.5-1.5h-11A1.5 1.5 0 0 0 5 13v7.5h-.5A1.5 1.5 0 0 1 3 19z")}${u("M8 14.75h8M8 19.25h8")}`
}), TY = /* @__PURE__ */ c("hospital", {
	body: u("M3 20.5v-5a2 2 0 0 1 2-2h1v-8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8h1a2 2 0 0 1 2 2v5z"),
	split: u("M12 17v3.5"),
	pieces: u("M3 20.5v-5a2 2 0 0 1 2-2h1v-8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8h1a2 2 0 0 1 2 2v5h-7.25V17.5h-3.5v3z"),
	cut: u("M12 6.75v5.5M9.25 9.5h5.5")
}), EY = /* @__PURE__ */ c("school", {
	body: u("M3 20.5v-6a2 2 0 0 1 2-2h2.5v-2L12 7.25l4.5 3.25v2H19a2 2 0 0 1 2 2v6z"),
	split: u("M12 17v3.5"),
	pieces: u("M3 20.5v-6a2 2 0 0 1 2-2h2.5v-2L12 7.25l4.5 3.25v2H19a2 2 0 0 1 2 2v6h-7.25V17.5h-3.5v3z"),
	cut: g(12, 13, 1.75),
	bold: u("M12 7.25V2.75h4")
}), eX = /* @__PURE__ */ c("bank", {
	body: u("M11.1 3.7a2 2 0 0 1 1.8 0l7.3 3.9a.75.75 0 0 1-.35 1.4H4.15a.75.75 0 0 1-.35-1.4z"),
	bold: `${u("M6 12.75v4M10 12.75v4M14 12.75v4M18 12.75v4")}${X}`
}), tX = /* @__PURE__ */ c("castle", {
	body: u("M4 4.5h3v3.25h3.5V4.5h3v3.25H17V4.5h3V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"),
	split: u("M9.25 20.5V16a2.75 2.75 0 0 1 5.5 0v4.5"),
	pieces: u("M4 4.5h3v3.25h3.5V4.5h3v3.25H17V4.5h3V19a1.5 1.5 0 0 1-1.5 1.5H15.25V16a3.25 3.25 0 0 0-6.5 0v4.5H5.5A1.5 1.5 0 0 1 4 19z")
}), nX = /* @__PURE__ */ c("tent", {
	body: u("M11.15 4a1 1 0 0 1 1.7 0l8.2 14.5a1.35 1.35 0 0 1-1.2 2H4.15a1.35 1.35 0 0 1-1.2-2z"),
	split: u("M8 20.5l4-7.5 4 7.5"),
	pieces: `${u("M11.15 4a1 1 0 0 1 1.7 0l8.2 14.5a1.35 1.35 0 0 1-1.2 2H18L12.9 11a1 1 0 0 0-1.8 0L6 20.5H4.15a1.35 1.35 0 0 1-1.2-2z")}${u("M12 16.25l2.2 4.25H9.8z")}`
}), rX = /* @__PURE__ */ c("lighthouse", {
	body: `${u("M9.25 10.5h5.5l1.5 10h-8.5z")}${u("M9.25 10.5V6L12 3l2.75 3v4.5")}`,
	pieces: `${u("M9.1 12h5.8l1.35 8.5h-8.5z")}${u("M9.25 8V6L12 3l2.75 3v2z")}`,
	bold: u("M5.5 5.75 3 4.5M5.5 9.5 3 10.75M18.5 5.75 21 4.5M18.5 9.5l2.5 1.25M5 20.5h14")
}), iX = /* @__PURE__ */ c("bridge", { bold: u("M3 16.5h18M7.25 4.5v15.5M16.75 4.5v15.5M7.25 5.5c1.25 4.5 2.75 6.25 4.75 6.25s3.5-1.75 4.75-6.25M3 12c2-1 3.5-3.25 4.25-6.5M21 12c-2-1-3.5-3.25-4.25-6.5") }), aX = /* @__PURE__ */ c("road", {
	body: u("M8.6 4.7a1.5 1.5 0 0 1 1.47-1.2h3.86a1.5 1.5 0 0 1 1.47 1.2l2.9 14a1.5 1.5 0 0 1-1.47 1.8H7.17a1.5 1.5 0 0 1-1.47-1.8z"),
	cut: u("M12 7v1.25M12 11.5v1.25M12 16v.9")
}), oX = /* @__PURE__ */ c("door", {
	body: u("M6 20.5V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v14.5z"),
	cut: g(14, 12.5, 1.75),
	bold: X
}), sX = /* @__PURE__ */ c("door-open", {
	body: u("M5.5 6.1a1.5 1.5 0 0 1 1.1-1.45l5.6-1.6a1 1 0 0 1 1.3.95v16.5h-8z"),
	cut: g(10, 12.5),
	bold: `${u("M13.5 5H16a2 2 0 0 1 2 2v13.5")}${X}`
}), cX = /* @__PURE__ */ c("window", {
	body: u("M5 20.5V5a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 5v15.5z"),
	split: u("M12 3.5v17M5 12h14"),
	pieces: `${S(5, 3.5, 5.4, 6.9, [
		1.5,
		.5,
		.5,
		.5
	])}${S(13.6, 3.5, 5.4, 6.9, [
		.5,
		1.5,
		.5,
		.5
	])}${S(5, 13.6, 5.4, 6.9, [
		.5,
		.5,
		.5,
		.5
	])}${S(13.6, 13.6, 5.4, 6.9, [
		.5,
		.5,
		.5,
		.5
	])}`,
	bold: X
}), lX = /* @__PURE__ */ c("elevator", {
	body: b,
	cut: "<path fill=\"currentColor\" d=\"M8.5 10 7 14h3zM15.5 14 14 10h3z\"/>"
}), uX = /* @__PURE__ */ c("suitcase", {
	body: f(5, 7, 14, 12.5, 3),
	cut: u("M9.5 11v4.5M14.5 11v4.5"),
	bold: u("M9 7V3h6v4M8 19.5v2M16 19.5v2")
}), dX = /* @__PURE__ */ c("briefcase", {
	body: f(3, 7.5, 18, 13, 3),
	split: u("M3 13.5h18"),
	pieces: `${S(3, 7.5, 18, 4, [
		3,
		3,
		.5,
		.5
	])}${S(3, 15.5, 18, 5, [
		.5,
		.5,
		3,
		3
	])}`,
	bold: u("M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2")
}), fX = /* @__PURE__ */ c("backpack", {
	body: u("M5 13a7 7 0 0 1 14 0v5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"),
	cut: `${u("M10.25 10.25h3.5")}${u("M8.5 14h7v2.25a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5z")}`,
	bold: u("M9 6.7V4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v2.7")
}), pX = /* @__PURE__ */ c("parking", {
	body: b,
	cut: u("M9.75 16.75v-9.5H13a3 3 0 0 1 0 6H9.75")
}), mX = /* @__PURE__ */ c("gas-pump", {
	body: u("M4.5 20.5V6a2.5 2.5 0 0 1 2.5-2.5h4.5A2.5 2.5 0 0 1 14 6v14.5z"),
	cut: "<path fill=\"currentColor\" d=\"M8 7.5h2.5V9H8z\"/>",
	bold: u("M2.75 20.5h13M14 12h1.25a1.5 1.5 0 0 1 1.5 1.5v3a1.9 1.9 0 0 0 3.75 0V8.75L17.25 5.5")
}), hX = /* @__PURE__ */ c("island", {
	body: u("M4.1 20.5a1 1 0 0 1-.8-1.6c1.8-2.4 5-3.9 8.7-3.9s6.9 1.5 8.7 3.9a1 1 0 0 1-.8 1.6z"),
	bold: u("M12 15c.25-3 .75-5.5 1.75-7.75M13.75 7.25C12 5.25 9.25 5 7.25 7M13.75 7.25c-3 0-4.75 1.75-5 4.25M13.75 7.25c.5-2.5 3-4 5.5-3.25M13.75 7.25c2.5-.5 4.75.75 5.5 3.25")
}), gX = /* @__PURE__ */ c("tower", { bold: u("M12 2.5v6.75M8.75 9.25h6.5M10.25 9.25C9.6 14 7.9 17.75 5 21M13.75 9.25C14.4 14 16.1 17.75 19 21M9 16h6") }), _X = /* @__PURE__ */ t({
	AtomIcon: () => SX,
	BeakerIcon: () => CX,
	BiohazardIcon: () => rZ,
	ChalkboardIcon: () => aZ,
	GraduationCapIcon: () => iZ,
	MagnetIcon: () => eZ,
	MicroscopeIcon: () => TX,
	PlanetIcon: () => tZ,
	RadiationIcon: () => nZ,
	TelescopeIcon: () => EX,
	TestTubeIcon: () => wX
}), vX = (e, t, n) => [
	0,
	120,
	240
].map((r) => `<g transform="rotate(${r} ${t} ${n})">${e}</g>`).join(""), yX = u("M-5.73-2.86A12 3.25 0 1 0 5.73-2.86"), bX = (e) => `<g transform="translate(12 12) rotate(-35)">${e}</g>`, xX = (e) => `<g transform="translate(-1.5 1.6)">${O(e)}</g>`, SX = /* @__PURE__ */ c("atom", { bold: `<g transform="rotate(45 12 12)">${p(12, 12, 10.5, 4.35)}${p(12, 12, 4.35, 10.5)}</g>${g(12, 12, 1.75)}` }), CX = /* @__PURE__ */ c("beaker", {
	body: u("M3.75 3.5c1.25.5 2 1.4 2 2.75v11.5a3 3 0 0 0 3 3h7a3 3 0 0 0 3-3V3.5z"),
	split: u("M5.75 11.5h13"),
	pieces: `<path fill="none" d="M5.75 12V6.25c0-1.35-.75-2.25-2-2.75h15V12"/>${u("M5.75 11.5h13v6.25a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3z")}`,
	cut: u("M15 16.25h-2.5"),
	bold: u("M3.75 3.5h16.5")
}), wX = /* @__PURE__ */ c("test-tube", {
	body: O(u("M8.25 4.25v14.5a3.75 3.75 0 0 0 7.5 0V4.25z")),
	split: O(u("M8.25 12h7.5")),
	pieces: O(`<path fill="none" d="M8.25 12V4.25M15.75 12V4.25"/>${u("M8.25 12h7.5v6.75a3.75 3.75 0 0 1-7.5 0z")}`),
	bold: O(u("M6.75 4.25h10.5"))
}), TX = /* @__PURE__ */ c("microscope", {
	body: `<g transform="rotate(-22 8.5 7.5)">${f(6, 2.75, 5, 9.5, 1.5)}</g>`,
	bold: u("M15 7.75a6.4 6.4 0 0 1 0 12.75M4 20.5h16.5M6 16.5h6.5")
}), EX = /* @__PURE__ */ c("telescope", {
	body: `<g transform="translate(-.3 .5) rotate(-22 12 9)">${f(15.25, 4.25, 5.5, 9, 1.5)}${u("M15.25 5.75h-7v6h7z")}${u("M8.25 6.75h-4a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h4z")}</g>`,
	bold: u("M11.75 14l-4 7M11.75 14l4 7")
}), eZ = /* @__PURE__ */ c("magnet", {
	body: xX(u("M4.5 4.4h4.75V12a2.75 2.75 0 0 0 5.5 0V4.4h4.75V12a7.5 7.5 0 0 1-15 0z")),
	split: xX(u("M4.5 8.25h4.75M14.75 8.25h4.75")),
	pieces: xX(`${f(4.5, 3.9, 4.75, 2.6, .5)}${f(14.75, 3.9, 4.75, 2.6, .5)}${u("M4.5 10.5h4.75V12a2.75 2.75 0 0 0 5.5 0v-1.5h4.75V12a7.5 7.5 0 0 1-15 0z")}`)
}), tZ = /* @__PURE__ */ c("planet", {
	body: bX(d(0, 0, 6.4)),
	bold: bX(yX)
}), nZ = /* @__PURE__ */ c("radiation", {
	body: _,
	cut: `${vX("<path fill=\"currentColor\" d=\"M11.1 8.5 10.1 6.75a.35.35 0 0 1 .2-.5 6 6 0 0 1 3.4 0 .35.35 0 0 1 .2.5l-1 1.75a3.6 3.6 0 0 0-1.8 0z\"/>", 12, 12)}${g(12, 12)}`
}), rZ = /* @__PURE__ */ c("biohazard", { bold: `${vX(u("M9.4 4.2a4 4 0 1 0 5.2 0"), 12, 12.75)}<circle fill="currentColor" cx="12" cy="12.75" r="1.25"/>` }), iZ = /* @__PURE__ */ c("graduation-cap", {
	body: `${u("M12 4 2.5 8.75 12 13.5l9.5-4.75z")}${u("M6.25 10.75v5.5c1.25 1.75 3.25 2.75 5.75 2.75s4.5-1 5.75-2.75v-5.5L12 13.5z")}<path fill="none" d="M21.5 8.75v6"/>`,
	pieces: `${u("M12 4 2.5 8.75 12 13.5l9.5-4.75z")}${u("M6.25 14.75v1.75c1.25 1.75 3.25 2.75 5.75 2.75s4.5-1 5.75-2.75v-1.75L12 17.6z")}<path fill="none" d="M21.5 8.75v6"/>`
}), aZ = /* @__PURE__ */ c("chalkboard", {
	body: f(3, 5, 18, 11.5, 1.5),
	cut: u("M7 9h5.5M7 12.75h3"),
	bold: u("M12 5V2.75M7.75 16.5l-2 4.75M16.25 16.5l2 4.75M12 16.5v3")
}), oZ = /* @__PURE__ */ t({
	CctvIcon: () => tQ,
	CertificateIcon: () => nQ,
	FingerprintIcon: () => TZ,
	IncognitoIcon: () => eQ,
	KeyIcon: () => pZ,
	KeyRoundIcon: () => SZ,
	KeyholeIcon: () => CZ,
	LockClockIcon: () => xZ,
	LockIcon: () => dZ,
	PasswordIcon: () => wZ,
	ShieldAlertIcon: () => vZ,
	ShieldCheckIcon: () => hZ,
	ShieldCloseIcon: () => _Z,
	ShieldIcon: () => mZ,
	ShieldOffIcon: () => bZ,
	ShieldPlusIcon: () => gZ,
	ShieldUserIcon: () => yZ,
	UnlockIcon: () => fZ,
	VaultIcon: () => EZ
}), Z = u("M12 2.75 19.5 5.5v5.75c0 4.7-3.1 8.3-7.5 10-4.4-1.7-7.5-5.3-7.5-10V5.5z"), sZ = ["M9.48 3.68 12 2.75l7.5 2.75v5.75c0 .77-.08 1.5-.24 2.21", "M14.31 20.11c-.72.44-1.49.82-2.31 1.14-4.4-1.7-7.5-5.3-7.5-10v-.95"], cZ = f(4.5, 10.5, 15, 10.5, 3), lZ = "M11.2 17.25H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2.39", uZ = `${d(17.25, 14.25, 3)}${u("M15.25 16.5v5l2-1.1 2 1.1v-5")}`, dZ = /* @__PURE__ */ c("lock", {
	body: cZ,
	bold: u("M8 10.5V7a4 4 0 0 1 8 0v3.5")
}), fZ = /* @__PURE__ */ c("unlock", {
	body: cZ,
	bold: u("M8 10.5V7a4 4 0 0 1 7.75-1.4")
}), pZ = /* @__PURE__ */ c("key", {
	body: d(8, 16, 5),
	cut: g(8, 16, 1.75),
	bold: u("m11.55 12.45 8.95-8.95M17.75 6.25l2.75 2.75M14.5 9.5l2.5 2.5")
}), mZ = /* @__PURE__ */ c("shield", { body: Z }), hZ = /* @__PURE__ */ c("shield-check", {
	body: Z,
	cut: E(12, 11.75)
}), gZ = /* @__PURE__ */ c("shield-plus", {
	body: Z,
	cut: C(12, 11.75)
}), _Z = /* @__PURE__ */ c("shield-close", {
	body: Z,
	cut: T(12, 11.75)
}), vZ = /* @__PURE__ */ c("shield-alert", {
	body: Z,
	cut: _e(12, 11.75)
}), yZ = /* @__PURE__ */ c("shield-user", {
	body: Z,
	cut: k(12, 11.75)
}), bZ = /* @__PURE__ */ c("shield-off", {
	body: sZ.map(u).join(""),
	pieces: sZ.map((e) => u(`${e}z`)).join(""),
	bold: x
}), xZ = /* @__PURE__ */ c("lock-clock", {
	body: `${u("M8.6 21H5.5a3 3 0 0 1-3-3v-4.5a3 3 0 0 1 3-3h4.63")}${xe}`,
	pieces: `${u("M8.6 21H5.5a3 3 0 0 1-3-3v-4.5a3 3 0 0 1 3-3h5A8.75 8.75 0 0 0 8.6 21z")}${xe}`,
	cut: Se,
	bold: u("M4.63 10.5v-5a2.75 2.75 0 0 1 5.5 0v5")
}), SZ = /* @__PURE__ */ c("key-round", {
	body: d(12, 7.75, 5),
	cut: g(12, 7.75, 1.75),
	bold: u("M12 12.75v8.5M12 16.75h3M12 21.25h4")
}), CZ = /* @__PURE__ */ c("keyhole", {
	body: _,
	cut: "<path fill=\"currentColor\" d=\"M10 9.5a2 2 0 1 1 3 1.73l1 4.27h-4l1-4.27A2 2 0 0 1 10 9.5z\"/>"
}), wZ = /* @__PURE__ */ c("password", {
	body: f(2.5, 6, 19, 12, 3),
	cut: `${g(7.25, 12, 1.75)}${g(12, 12, 1.75)}${g(16.75, 12, 1.75)}`
}), TZ = /* @__PURE__ */ c("fingerprint", { bold: u("M3.9 15.5c.25-1.25.35-2.5.35-4a7.75 7.75 0 0 1 15.5 0c0 2.4-.1 4.4-.5 6.25M6.75 19.5c.85-2.3 1.25-5 1.25-8a4 4 0 0 1 8 0c0 3.2-.35 6-1.25 8.75M12 11.5c0 3.5-.45 6.5-1.6 9.25") }), EZ = /* @__PURE__ */ c("vault", {
	body: f(3.5, 3, 17, 16.5, 3),
	cut: `${d(12, 11.25, 2.5)}${u("M12 8.75v-2M12 13.75v2M9.5 11.25h-2M14.5 11.25h2")}`,
	bold: u("M7.5 19.5v1.75M16.5 19.5v1.75")
}), eQ = /* @__PURE__ */ c("incognito", {
	body: `${u("M6.75 10.5l1.1-5a2.5 2.5 0 0 1 3.3-1.8l.2.07a2 2 0 0 0 1.3 0l.2-.07a2.5 2.5 0 0 1 3.3 1.8l1.1 5z")}${d(7, 17.5, 3)}${d(17, 17.5, 3)}`,
	bold: u("M2.75 10.5h18.5M10 17.1c1.1-.8 2.9-.8 4 0")
}), tQ = /* @__PURE__ */ c("cctv", {
	body: `<g transform="rotate(20 12.5 9.5)">${f(3.5, 5.75, 16, 7, 1.5)}</g>`,
	cut: `<g transform="rotate(20 12.5 9.5)">${g(15.25, 9.25)}</g>`,
	bold: u("M7.63 11.75V16a2 2 0 0 1-2 2H4M4 15v6")
}), nQ = /* @__PURE__ */ c("certificate", {
	body: `${u(lZ)}${uZ}`,
	pieces: `${u(`${lZ}A6.75 6.75 0 0 0 11.2 17.25z`)}<path fill-rule="evenodd" d="M14.25 14.25a3 3 0 1 1 6 0a3 3 0 1 1-6 0zM15.2 14.25a2.05 2.05 0 1 0 4.1 0a2.05 2.05 0 1 0-4.1 0z"/>${u("M15.25 18.5v3l2-1.1 2 1.1v-3z")}`,
	cut: u("M7 7.5h5.5M7 11.25h2.5")
}), rQ = /* @__PURE__ */ t({
	CircleIcon: () => iQ,
	ConeIcon: () => hQ,
	CurveIcon: () => bQ,
	CylinderIcon: () => mQ,
	DiamondIcon: () => sQ,
	HexagonIcon: () => lQ,
	LineIcon: () => yQ,
	OctagonIcon: () => uQ,
	OvalIcon: () => fQ,
	PentagonIcon: () => cQ,
	PyramidIcon: () => gQ,
	RectangleIcon: () => dQ,
	SemicircleIcon: () => pQ,
	ShapesIcon: () => vQ,
	SphereIcon: () => _Q,
	SquareIcon: () => aQ,
	TriangleIcon: () => oQ
}), iQ = /* @__PURE__ */ c("circle", { body: _ }), aQ = /* @__PURE__ */ c("square", { body: f(3.5, 3.5, 17, 17, 1.5) }), oQ = /* @__PURE__ */ c("triangle", { body: re }), sQ = /* @__PURE__ */ c("diamond", { body: u("M10.41 3.34a2.25 2.25 0 0 1 3.18 0l7.07 7.07a2.25 2.25 0 0 1 0 3.18l-7.07 7.07a2.25 2.25 0 0 1-3.18 0l-7.07-7.07a2.25 2.25 0 0 1 0-3.18z") }), cQ = /* @__PURE__ */ c("pentagon", { body: u("M11.12 3.14a1.5 1.5 0 0 1 1.76 0l7.75 5.63a1.5 1.5 0 0 1 .54 1.68l-2.96 9.1a1.5 1.5 0 0 1-1.42 1.04H7.21a1.5 1.5 0 0 1-1.42-1.04l-2.96-9.1a1.5 1.5 0 0 1 .54-1.68z") }), lQ = /* @__PURE__ */ c("hexagon", { body: u("M11.25 2.68a1.5 1.5 0 0 1 1.5 0l6.94 4.01a1.5 1.5 0 0 1 .75 1.3v8.02a1.5 1.5 0 0 1-.75 1.3l-6.94 4.01a1.5 1.5 0 0 1-1.5 0l-6.94-4.01a1.5 1.5 0 0 1-.75-1.3V7.99a1.5 1.5 0 0 1 .75-1.3z") }), uQ = /* @__PURE__ */ c("octagon", { body: ie }), dQ = /* @__PURE__ */ c("rectangle", { body: f(3, 6, 18, 12, 3) }), fQ = /* @__PURE__ */ c("oval", { body: p(12, 12, 9, 6) }), pQ = /* @__PURE__ */ c("semicircle", { body: u("M4.5 17.25a1.5 1.5 0 0 1-1.5-1.5 9 9 0 0 1 18 0 1.5 1.5 0 0 1-1.5 1.5z") }), mQ = /* @__PURE__ */ c("cylinder", {
	body: `${p(12, 5.5, 6.5, 2.5)}${u("M5.5 5.5v13C5.5 19.88 8.41 21 12 21s6.5-1.12 6.5-2.5v-13")}`,
	pieces: `${p(12, 5, 6.5, 2)}${u("M5.5 9c0 1.1 2.91 2 6.5 2s6.5-.9 6.5-2v9.5c0 1.38-2.91 2.5-6.5 2.5s-6.5-1.12-6.5-2.5z")}`
}), hQ = /* @__PURE__ */ c("cone", {
	body: u("M10.9 3.7a1.25 1.25 0 0 1 2.2 0l6.4 13.8c0 1.95-3.36 3.5-7.5 3.5s-7.5-1.55-7.5-3.5z"),
	split: u("M4.5 17.5C4.5 15.85 7.86 14.5 12 14.5s7.5 1.35 7.5 3")
}), gQ = /* @__PURE__ */ c("pyramid", {
	body: u("M11 3 3 17l12 4 6-6z"),
	split: u("M11 3l4 18"),
	pieces: u("M9.5 5.1 3 16.5l9.75 3.25zM13.8 5.85 21 14.5l-4.35 4.35z")
}), _Q = /* @__PURE__ */ c("sphere", {
	body: _,
	cut: u("M7 12a5 5 0 0 1 5-5")
}), vQ = /* @__PURE__ */ c("shapes", { body: `${u("M11.36 3.54a.75.75 0 0 1 1.28 0l3.26 5.32a.75.75 0 0 1-.64 1.14H8.74a.75.75 0 0 1-.64-1.14z")}${f(3.5, 14, 6.5, 6.5, 1.5)}${d(17.25, 17.25, 3.25)}` }), yQ = /* @__PURE__ */ c("line", { bold: `${g(5, 19, 1.75)}${g(19, 5, 1.75)}${u("M5 19 19 5")}` }), bQ = /* @__PURE__ */ c("curve", { bold: `${g(5, 19, 1.75)}${g(19, 5, 1.75)}${u("M5 19C5 9.5 9.5 5 19 5")}` }), xQ = /* @__PURE__ */ t({
	BagCheckIcon: () => a$,
	BagIcon: () => i$,
	BanknoteIcon: () => d$,
	BasketIcon: () => o$,
	CartCheckIcon: () => r$,
	CartIcon: () => t$,
	CartPlusIcon: () => n$,
	CashRegisterIcon: () => v$,
	CoinIcon: () => l$,
	CoinsIcon: () => u$,
	CreditCardIcon: () => s$,
	DiscountIcon: () => _$,
	DollarIcon: () => p$,
	EuroIcon: () => m$,
	InvoiceIcon: () => b$,
	PiggyBankIcon: () => f$,
	PoundIcon: () => h$,
	RefundIcon: () => y$,
	WalletIcon: () => c$,
	YenIcon: () => g$
}), SQ = u("M2.5 3.5h1.8a1.5 1.5 0 0 1 1.47 1.2L6.3 7.25"), CQ = `${g(9.25, 20, 1.75)}${g(17.25, 20, 1.75)}`, wQ = "M11.54 7.25H6.3l1.42 7.13a2 2 0 0 0 1.96 1.62h7.7a2 2 0 0 0 1.94-1.5l.64-2.46", TQ = (e) => ({
	body: u(wQ),
	pieces: u("M11.54 6.88H5.85l1.5 7.57A2.38 2.38 0 0 0 9.68 16h7.7a2.38 2.38 0 0 0 2.31-1.79l.61-2.27a7 7 0 0 1-8.76-5.06z"),
	bold: `${SQ}${CQ}${e}`
}), EQ = u("M8.5 7.75a3.5 3.5 0 0 0 7 0"), e$ = (e, t) => u(`M${e + 2.6} ${t - 2.1}c-.35-.9-1.3-1.4-2.6-1.4-1.6 0-2.7.7-2.7 1.8 0 2.7 5.4.7 5.4 3.4 0 1.1-1.1 1.8-2.7 1.8-1.3 0-2.3-.5-2.65-1.4M${e} ${t - 4.75}v1.25M${e} ${t + 3.5}v1.25`), t$ = /* @__PURE__ */ c("cart", {
	body: u("M6.3 7.25h13.6a1 1 0 0 1 .97 1.25l-1.55 6a2 2 0 0 1-1.94 1.5h-7.7a2 2 0 0 1-1.96-1.62z"),
	pieces: u("M5.85 6.88H19.9a1.38 1.38 0 0 1 1.35 1.7l-1.55 6A2.38 2.38 0 0 1 17.38 16h-7.7a2.38 2.38 0 0 1-2.33-1.55z"),
	bold: `${SQ}${CQ}`
}), n$ = /* @__PURE__ */ c("cart-plus", TQ(C(18.25, 5.25))), r$ = /* @__PURE__ */ c("cart-check", TQ(E(18.25, 5.25))), i$ = /* @__PURE__ */ c("bag", {
	body: u("M7 3h10a2.5 2.5 0 0 1 2.48 2.2l1 12.75A2.75 2.75 0 0 1 17.75 21H6.25a2.75 2.75 0 0 1-2.73-3.05l1-12.75A2.5 2.5 0 0 1 7 3z"),
	cut: EQ
}), a$ = /* @__PURE__ */ c("bag-check", {
	body: u("M10.25 20.5H5.75a2.75 2.75 0 0 1-2.73-3.05l1-12.75A2.25 2.25 0 0 1 6.25 2.5h8a2.25 2.25 0 0 1 2.23 2.2l.5 6.2"),
	pieces: u("M10.25 20.5H5.75a2.75 2.75 0 0 1-2.73-3.05l1-12.75A2.25 2.25 0 0 1 6.25 2.5h8a2.25 2.25 0 0 1 2.23 2.2l.5 6.2a7.75 7.75 0 0 0-6.73 9.6z"),
	cut: u("M7.25 7.25a3 3 0 0 0 6 0"),
	bold: E(17.75, 18.25)
}), o$ = /* @__PURE__ */ c("basket", {
	body: u("M4.25 10.25h15.5l-1.5 8.6a2 2 0 0 1-1.97 1.65H7.72a2 2 0 0 1-1.97-1.65z"),
	cut: u("M9.75 14v2.75M14.25 14v2.75"),
	bold: u("M2.5 10.25h19M6.75 10.25l3-6.5M17.25 10.25l-3-6.5")
}), s$ = /* @__PURE__ */ c("credit-card", {
	body: v,
	split: u("M3 9.75h18"),
	pieces: `${S(3, 4.5, 18, 3.25, [
		3,
		3,
		.5,
		.5
	])}${S(3, 11.5, 18, 8, [
		.5,
		.5,
		3,
		3
	])}`,
	cut: u("M7 15.25h4.5")
}), c$ = /* @__PURE__ */ c("wallet", {
	body: `<path fill="none" d="M5.5 9l10.2-5.15a1.5 1.5 0 0 1 2.1.95L18.6 9"/>${f(3, 9, 18, 11.5, 3)}`,
	cut: g(16.5, 14.75, 1.75)
}), l$ = /* @__PURE__ */ c("coin", {
	body: _,
	cut: e$(12, 12)
}), u$ = /* @__PURE__ */ c("coins", {
	body: `${d(9, 15, 6)}${u("M8.6 5.05A6 6 0 1 1 18.95 15.4")}`,
	pieces: `${d(9, 15, 6)}${u("M8.63 5.26A6 6 0 1 1 18.74 15.37 9.75 9.75 0 0 0 8.63 5.26z")}`,
	cut: u("M8.25 13.35l1-.6v4.5M7.9 17.25h2.7")
}), d$ = /* @__PURE__ */ c("banknote", {
	body: f(2.5, 6, 19, 12, 3),
	hole: d(12, 12, 2.5),
	cut: `${g(5.95, 12)}${g(18.05, 12)}`
}), f$ = /* @__PURE__ */ c("piggy-bank", {
	body: u("M11.3 5.75h2.9c.8-.95 1.9-1.55 3.35-1.65v3.2c.8.65 1.45 1.45 1.85 2.45h1.4a.75.75 0 0 1 .75.75v3.25a.75.75 0 0 1-.75.75h-1.5a6.5 6.5 0 0 1-2.1 2.4V19a1 1 0 0 1-1 1h-1.65a1 1 0 0 1-1-1V17.75H10.3V19a1 1 0 0 1-1 1H7.7a1 1 0 0 1-1-1v-2.3A6.25 6.25 0 0 1 11.3 5.75z"),
	cut: `${g(15.1, 10.6, 1.75)}${u("M9 9.75h1.75")}`,
	bold: u("M4.55 11.4c-1-.15-1.5-.85-1.5-1.9")
}), p$ = /* @__PURE__ */ c("dollar", { bold: u("M17.25 8.5c-.55-1.9-2.5-3-5.25-3-3 0-5.25 1.3-5.25 3.4C6.75 13.5 17.25 10.5 17.25 15.1c0 2.1-2.25 3.4-5.25 3.4-2.75 0-4.7-1.1-5.25-3M12 2.75v18.5") }), m$ = /* @__PURE__ */ c("euro", { bold: u("M19.75 6.25a7.75 7.75 0 1 0 0 11.5M3.75 10H14M3.75 14h8.5") }), h$ = /* @__PURE__ */ c("pound", { bold: u("M17.5 6.75a4.5 4.5 0 0 0-8.5 2v4.25c0 3-.75 5.25-2.75 7.25h11.5M5.75 12.75h8.5") }), g$ = /* @__PURE__ */ c("yen", { bold: u("M5.5 3.5 12 11.5l6.5-8M12 11.5v9M7 12.25h10M7 16.25h10") }), _$ = /* @__PURE__ */ c("discount", {
	body: fe,
	cut: `${u("M15 9l-6 6")}${g(8.75, 9, 1.75)}${g(15.25, 15, 1.75)}`
}), v$ = /* @__PURE__ */ c("cash-register", {
	body: `${f(5, 2.75, 9, 4, 1)}${u("M6.1 9.5h11.8a1.5 1.5 0 0 1 1.46 1.15L20.5 15.5v2.75a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5V15.5l1.14-4.85A1.5 1.5 0 0 1 6.1 9.5z")}`,
	split: u("M3.5 16.25h17"),
	pieces: `${f(5, 2.75, 9, 4, 1)}${u("M6.1 9.5h11.8a1.5 1.5 0 0 1 1.46 1.15l.8 3.4H3.84l.8-3.4A1.5 1.5 0 0 1 6.1 9.5z")}${S(3.5, 17.6, 17, 3.15, [
		.5,
		.5,
		2,
		2
	])}`,
	cut: `${g(8, 12.5)}${g(12, 12.5)}${g(16, 12.5)}`,
	bold: u("M9.5 6.75V9.5")
}), y$ = /* @__PURE__ */ c("refund", {
	body: u("M5 6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v15l-2.35-2-2.3 2L12 19l-2.35 2-2.3-2L5 21z"),
	cut: u("M8.35 9.4h4a3.15 3.15 0 0 1 0 6.3H8.75M11.25 6.5l-2.9 2.9 2.9 2.9")
}), b$ = /* @__PURE__ */ c("invoice", {
	body: f(5, 3, 14, 18, 3),
	cut: e$(12, 12)
}), x$ = /* @__PURE__ */ t({
	AirplaneIcon: () => Ne,
	AirplaneLandingIcon: () => Fe,
	AirplaneTakeoffIcon: () => Pe,
	AnchorIcon: () => We,
	BicycleIcon: () => Ae,
	BusIcon: () => T$,
	CableCarIcon: () => Be,
	CarIcon: () => w$,
	ForkliftIcon: () => ke,
	HelicopterIcon: () => Ie,
	HotAirBalloonIcon: () => qe,
	LifeBuoyIcon: () => Ge,
	MotorcycleIcon: () => je,
	ParachuteIcon: () => Je,
	SailboatIcon: () => Re,
	ScooterIcon: () => Me,
	ShipIcon: () => Le,
	SteeringWheelIcon: () => Ue,
	SubmarineIcon: () => ze,
	TractorIcon: () => Oe,
	TrafficConeIcon: () => He,
	TrafficLightIcon: () => Ve,
	TrainIcon: () => E$,
	TruckIcon: () => De,
	UfoIcon: () => Ke
}), Q = (e, t = 2.5) => d(e, 20 - t, t), S$ = u("M3 20.5h18"), C$ = u("M3 6.25h1.75l2 3.25h12.4a2.1 2.1 0 0 1 0 4.2h-4.4l-4.4 3.8H8.1l1.9-3.8H6.75a2.5 2.5 0 0 1-2.2-1.3z"), w$ = /* @__PURE__ */ c("car", {
	body: u("M4.5 17.5H4A1.5 1.5 0 0 1 2.5 16v-3a2.5 2.5 0 0 1 2.1-2.45L6.4 6.1A3 3 0 0 1 9.1 4.2h4.4a3 3 0 0 1 2.35 1.1l3.65 5.25A2.5 2.5 0 0 1 21.5 13v3a1.5 1.5 0 0 1-1.5 1.5h-.5a2.5 2.5 0 0 0-5 0h-5a2.5 2.5 0 0 0-5 0z"),
	cut: u("M8.5 9.9h6.25"),
	bold: `${Q(7)}${Q(17)}`
}), T$ = /* @__PURE__ */ c("bus", {
	body: f(5.5, 2.75, 13, 16, 3),
	split: u("M5.5 11.25h13"),
	pieces: `${S(5.5, 2.75, 13, 6.5, [
		3,
		3,
		.5,
		.5
	])}${S(5.5, 13.25, 13, 5.5, [
		.5,
		.5,
		3,
		3
	])}`,
	cut: `${g(9.25, 15.25)}${g(14.75, 15.25)}`,
	bold: u("M8.25 18.75v2.5M15.75 18.75v2.5M2 7.25v3.25M22 7.25v3.25")
}), E$ = /* @__PURE__ */ c("train", {
	body: u("M5 8.5A5.5 5.5 0 0 1 10.5 3h3A5.5 5.5 0 0 1 19 8.5v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"),
	split: u("M5 10h14"),
	pieces: `${u("M5 8A5.5 5.5 0 0 1 10.5 3h3A5.5 5.5 0 0 1 19 8z")}${S(5, 12, 14, 5.5, [
		.5,
		.5,
		3,
		3
	])}`,
	cut: g(12, 13.8),
	bold: u("M8.25 17.5 6 21M15.75 17.5 18 21")
}), De = /* @__PURE__ */ c("truck", {
	body: u("M4.5 17.5H4A1.5 1.5 0 0 1 2.5 16V6.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2V9h3.7a2 2 0 0 1 1.65.85l2.3 3.2a2 2 0 0 1 .35 1.15V16a1.5 1.5 0 0 1-1.5 1.5 2.5 2.5 0 0 0-5 0H9.5a2.5 2.5 0 0 0-5 0z"),
	split: u("M13.5 9v8.5"),
	pieces: `${u("M4.5 17.5H4A1.5 1.5 0 0 1 2.5 16V6.5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v11h-2a2.5 2.5 0 0 0-5 0z")}${u("M15.5 9h1.7a2 2 0 0 1 1.65.85l2.3 3.2a2 2 0 0 1 .35 1.15V16a1.5 1.5 0 0 1-1.5 1.5 2.5 2.5 0 0 0-4.5-1.5z")}`,
	bold: `${Q(7)}${Q(17.5)}`
}), Oe = /* @__PURE__ */ c("tractor", {
	body: u("M6.5 11.1V5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 .85l.8 5.15h4.2a2 2 0 0 1 2 2v5.5a2.5 2.5 0 0 0-5 0h-3.96a4.5 4.5 0 0 0-5.04-6.4z"),
	pieces: u("M6.5 11.1V5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 .85l.8 5.15h4.58a2 2 0 0 1 2 2v5.5a2.5 2.5 0 0 0-5.38 0h-3.96a4.5 4.5 0 0 0-5.04-6.4z"),
	bold: `${Q(7.5, 4.5)}${Q(18)}${g(7.5, 15.5)}${u("M17.5 10V6.25")}`
}), ke = /* @__PURE__ */ c("forklift", {
	body: u("M3 17.5a1 1 0 0 1-1-1V13a2 2 0 0 1 2-2h10a1.5 1.5 0 0 1 1.5 1.5v5a2.5 2.5 0 0 0-5 0H8a2.5 2.5 0 0 0-5 0z"),
	pieces: u("M3 17.5a1 1 0 0 1-1-1V13a2 2 0 0 1 2-2h10.38a1.5 1.5 0 0 1 1.5 1.5v5a2.5 2.5 0 0 0-5.38 0H8a2.5 2.5 0 0 0-5 0z"),
	bold: `${Q(5.5)}${Q(13)}${u("M5.5 11V4.5H10a1.5 1.5 0 0 1 1.4.95L13.6 11M19.25 3.5v16.25H22")}`
}), Ae = /* @__PURE__ */ c("bicycle", { bold: `${Q(5.5, 3.5)}${Q(18.5, 3.5)}${u("M5.85 16.5h5.4L15 9.25H8.75l2.5 7.25M8.75 9.25 7.8 6.5M6.3 6.5h3M18.38 16.15 14.25 4.5H17")}` }), je = /* @__PURE__ */ c("motorcycle", {
	body: u("M2.75 9h7.5l2.25-1.75h4.3L17.49 11l-3.24 5.5H9.5A5 5 0 0 0 5 11.5z"),
	bold: `${Q(5.5, 3.5)}${Q(18.5, 3.5)}${u("M14 4.25h2.25l2.19 11.9")}`
}), Me = /* @__PURE__ */ c("scooter", { bold: `${Q(5.5)}${Q(18.5)}${u("M8 17.5h3.5a5.75 5.75 0 0 1 5.7-5.75M18.5 15 16 4h-3.75")}` }), Ne = /* @__PURE__ */ c("airplane", { body: u("M12 2.5a2 2 0 0 1 2 2v4.75l7 4.25a1 1 0 0 1 .5.85v1.9L14 14v4.25L16.25 20v1.5L12 20.25 7.75 21.5V20L10 18.25V14l-7.5 2.25v-1.9a1 1 0 0 1 .5-.85l7-4.25V4.5a2 2 0 0 1 2-2z") }), Pe = /* @__PURE__ */ c("airplane-takeoff", {
	body: `<g transform="translate(.2 -2.75) rotate(-20 12 10)">${C$}</g>`,
	bold: S$
}), Fe = /* @__PURE__ */ c("airplane-landing", {
	body: `<g transform="translate(.5 -1.2) rotate(17 12 10)">${C$}</g>`,
	bold: S$
}), Ie = /* @__PURE__ */ c("helicopter", {
	body: u("M10 7.75h4a7.25 7.25 0 0 1 7.25 7.25 1.5 1.5 0 0 1-1.5 1.5H12a4 4 0 0 1-3.6-2.3L7.25 11.75z"),
	cut: "<path fill=\"currentColor\" d=\"M14.25 11.25c1.4.15 2.3.75 2.9 1.75h-2.9z\"/>",
	bold: u("M5 3.75h14M12 3.75v4M7.25 11.75H2.75M2.75 9v5.5M8.5 20.5h12M12.5 16.5v4M17.5 16.5v4")
}), Le = /* @__PURE__ */ c("ship", {
	body: `${u("M3 14h18l-2.35 5a2.5 2.5 0 0 1-2.25 1.5H7.6A2.5 2.5 0 0 1 5.35 19z")}${u("M6.5 14V8.5A1.5 1.5 0 0 1 8 7h8a1.5 1.5 0 0 1 1.5 1.5V14")}`,
	pieces: `${u("M3 14h18l-2.35 5a2.5 2.5 0 0 1-2.25 1.5H7.6A2.5 2.5 0 0 1 5.35 19z")}${S(6.5, 7, 11, 3.25, [
		1.5,
		1.5,
		.5,
		.5
	])}`,
	bold: u("M12 7V3.25")
}), Re = /* @__PURE__ */ c("sailboat", { body: `${u("M10.25 3v10.5h-6.5z")}${u("M14.25 6c3.25 1.25 5.25 3.9 5.75 7.5h-5.75z")}${u("M3 17h18l-1.05 2.4a2.5 2.5 0 0 1-2.3 1.5H6.35a2.5 2.5 0 0 1-2.3-1.5z")}` }), ze = /* @__PURE__ */ c("submarine", {
	body: u("M9.75 10.5v-2a1.5 1.5 0 0 1 1.5-1.5h2.5a1.5 1.5 0 0 1 1.5 1.5v2h1.25a5 5 0 0 1 0 10H9.75a5 5 0 0 1 0-10z"),
	cut: `${g(10.5, 15.5, 1.75)}${g(16.25, 15.5, 1.75)}`,
	bold: u("M12.5 7V3.5h3M4.75 15.5h-2M2.75 12.25v6.5")
}), Be = /* @__PURE__ */ c("cable-car", {
	body: f(4.5, 9, 15, 11.75, 3),
	split: u("M4.5 15h15"),
	pieces: `${S(4.5, 9, 15, 4, [
		3,
		3,
		.5,
		.5
	])}${S(4.5, 17, 15, 3.75, [
		.5,
		.5,
		3,
		3
	])}`,
	bold: u("M3 5.25 21 2.75M12 4v5")
}), Ve = /* @__PURE__ */ c("traffic-light", {
	body: f(7, 2.5, 10, 19, 3),
	cut: `${g(12, 7, 1.75)}${g(12, 12, 1.75)}${g(12, 17, 1.75)}`,
	bold: "<path fill=\"currentColor\" d=\"M7 5.75H4L7 9zM17 5.75h3L17 9zM7 12.75H4L7 16zM17 12.75h3L17 16z\"/>"
}), He = /* @__PURE__ */ c("traffic-cone", {
	body: u("M10.6 3.9a1.5 1.5 0 0 1 2.8 0L18 20.5H6z"),
	split: u("M8.98 9.75h6.04M7.8 14h8.4"),
	pieces: `${u("M10.6 3.9a1.5 1.5 0 0 1 2.8 0l1.27 4.6H9.33z")}${u("M8.17 12.75h7.66L18 20.5H6z")}`,
	bold: S$
}), Ue = /* @__PURE__ */ c("steering-wheel", {
	body: d(12, 12, 2.5),
	bold: `${_}${u("M9.5 11.5 3.1 10.75M14.5 11.5l6.4-.75M12 14.5V21")}`
}), We = /* @__PURE__ */ c("anchor", { bold: `${d(12, 5.25, 2.5)}${u("M12 7.75V21M8.25 11.75h7.5M6.5 13.5H3.75a8.25 7.5 0 0 0 16.5 0H17.5")}` }), Ge = /* @__PURE__ */ c("life-buoy", {
	body: `${_}${d(12, 12, 4)}`,
	split: u("M14.83 14.83l3.53 3.53M9.17 14.83l-3.53 3.53M9.17 9.17 5.64 5.64M14.83 9.17l3.53-3.53"),
	pieces: u("M19.48 6.99a9 9 0 0 1 0 10.02l-3.7-3.7a4 4 0 0 0 0-2.62zM17.01 19.48a9 9 0 0 1-10.02 0l3.7-3.7a4 4 0 0 0 2.62 0zM4.52 17.01a9 9 0 0 1 0-10.02l3.7 3.7a4 4 0 0 0 0 2.62zM6.99 4.52a9 9 0 0 1 10.02 0l-3.7 3.7a4 4 0 0 0-2.62 0z")
}), Ke = /* @__PURE__ */ c("ufo", {
	body: `${u("M12 11.5c5 0 9.25 1.75 9.25 4s-4.25 4-9.25 4-9.25-1.75-9.25-4 4.25-4 9.25-4z")}${u("M7.25 12.1V9.25a4.75 4.75 0 0 1 9.5 0v2.85")}`,
	pieces: `${u("M12 11.75c5 0 9.25 1.65 9.25 3.85s-4.25 3.9-9.25 3.9-9.25-1.65-9.25-3.9 4.25-3.85 9.25-3.85z")}${u("M7.4 7.75a4.75 4.75 0 0 1 9.2 0z")}`,
	cut: `${g(8, 15.5)}${g(12, 15.5)}${g(16, 15.5)}`
}), qe = /* @__PURE__ */ c("hot-air-balloon", {
	body: u("M12 2.25A7.5 7.5 0 0 1 19.5 9.6c0 2.6-2.25 4.4-4.75 6.15h-5.5C6.75 14 4.5 12.2 4.5 9.6A7.5 7.5 0 0 1 12 2.25z"),
	split: u("M10.75 2.4C8.75 5.25 8.75 12 10.75 15.6M13.25 2.4c2 2.85 2 9.6 0 13.2"),
	pieces: u("M6.7 4.45C5.35 5.75 4.5 7.55 4.5 9.6c0 2.2 1.6 3.85 3.5 5.3-1.35-3.4-1.8-7.1-1.3-10.45zM17.3 4.45c1.35 1.3 2.2 3.1 2.2 5.15 0 2.2-1.6 3.85-3.5 5.3 1.35-3.4 1.8-7.1 1.3-10.45zM10.8 2.5h2.4c1.15 3.6.85 9.2-.85 13h-.7c-1.7-3.8-2-9.4-.85-13z"),
	bold: "<path fill=\"currentColor\" d=\"M10 19.75h4V21h-4z\"/>"
}), Je = /* @__PURE__ */ c("parachute", {
	body: u("M12 2.75a9 8.5 0 0 1 9 8.5c-1.5-1.25-4.5-1.25-6 0-1.5-1.25-4.5-1.25-6 0-1.5-1.25-4.5-1.25-6 0a9 8.5 0 0 1 9-8.5z"),
	bold: `${u("M3.7 11.9 12 20l8.3-8.1")}${g(12, 19.75, 1.75)}`
}), Ye = /* @__PURE__ */ t({
	CloudFogIcon: () => Rt,
	CloudIcon: () => At,
	CloudLightningIcon: () => Ft,
	CloudMoonIcon: () => Lt,
	CloudRainIcon: () => Nt,
	CloudSnowIcon: () => Pt,
	CloudSunIcon: () => It,
	CloudsIcon: () => zt,
	CometIcon: () => Zt,
	DropletIcon: () => Mt,
	DropletOffIcon: () => Xt,
	DropletsIcon: () => Yt,
	MoonIcon: () => kt,
	MoonStarsIcon: () => Jt,
	RainbowIcon: () => Wt,
	SnowflakeIcon: () => Ht,
	SunDimIcon: () => qt,
	SunIcon: () => Ot,
	SunriseIcon: () => Gt,
	SunsetIcon: () => Kt,
	ThermometerIcon: () => jt,
	TornadoIcon: () => Vt,
	UmbrellaIcon: () => Ut,
	WavesIcon: () => Qt,
	WindIcon: () => Bt
}), Xe = u("M7.73 14.4h9a3.83 3.83 0 0 0 .85-7.56 5.31 5.31 0 0 0-10.53-.36 4.01 4.01 0 0 0 .67 7.92z"), Ze = u("M5.14 21h6.8a2.9 2.9 0 0 0 .65-5.72 4.02 4.02 0 0 0-7.96-.27 3.03 3.03 0 0 0 .51 5.99z"), Qe = (e, t) => `<path fill="currentColor" d="M${e} ${t - 3}c.35 2 1 2.65 3 3-2 .35-2.65 1-3 3-.35-2-1-2.65-3-3 2-.35 2.65-1 3-3z"/>`, $e = u("M3 20.75h18M2.5 17h1.25M20.25 17h1.25"), Dt = u("M7.5 17a4.5 4.5 0 0 1 9 0z"), Ot = /* @__PURE__ */ c("sun", {
	body: d(12, 12, 4),
	bold: u("M12 2.5V4M12 20v1.5M2.5 12H4M20 12h1.5M5.28 5.28l1.06 1.06M17.66 17.66l1.06 1.06M5.28 18.72l1.06-1.06M17.66 6.34l1.06-1.06")
}), kt = /* @__PURE__ */ c("moon", { body: u("M20.5 14.4A9 9 0 0 1 9.6 3.5a9 9 0 1 0 10.9 10.9z") }), At = /* @__PURE__ */ c("cloud", { body: y }), jt = /* @__PURE__ */ c("thermometer", {
	body: u("M9.5 12.75V5a2.5 2.5 0 0 1 5 0v7.75a4.75 4.75 0 1 1-5 0z"),
	cut: g(12, 16.75, 1.75)
}), Mt = /* @__PURE__ */ c("droplet", {
	body: u("M12 3c3.9 4.2 6.75 7.6 6.75 11.25a6.75 6.75 0 0 1-13.5 0C5.25 10.6 8.1 7.2 12 3z"),
	cut: u("M15 14.5a3 3 0 0 1-2.5 2.75")
}), Nt = /* @__PURE__ */ c("cloud-rain", {
	body: Xe,
	bold: u("m8.25 18.5-1 2.75M12.75 18.5l-1 2.75M17.25 18.5l-1 2.75")
}), Pt = /* @__PURE__ */ c("cloud-snow", {
	body: Xe,
	bold: `${g(7, 18.75, 1.75)}${g(12, 20.75, 1.75)}${g(17, 18.75, 1.75)}`
}), Ft = /* @__PURE__ */ c("cloud-lightning", {
	body: y,
	cut: "<path fill=\"currentColor\" d=\"M12.5 9l-3 3.75h2.25l-.35 3L14.5 12h-2.3z\"/>"
}), It = /* @__PURE__ */ c("cloud-sun", {
	body: Ze,
	bold: `<circle fill="currentColor" cx="16.25" cy="8.25" r="1.5"/>${u("M16.25 3v-.5M21.5 8.25h.5M19.96 4.54l.35-.35M12.54 4.54l-.35-.35M19.96 11.96l.35.35M11 8.25h-.5")}`
}), Lt = /* @__PURE__ */ c("cloud-moon", { body: `${Ze}${u("M21.75 8a4.25 4.25 0 0 1-5.5-5.5 4.5 4.5 0 1 0 5.5 5.5z")}` }), Rt = /* @__PURE__ */ c("cloud-fog", {
	body: Xe,
	bold: u("M5 18.1h14M8.5 21.85h7")
}), zt = /* @__PURE__ */ c("clouds", {
	body: u("M5.65 21h8a3.4 3.4 0 0 0 .76-6.72 4.72 4.72 0 0 0-9.36-.32A3.56 3.56 0 0 0 5.65 21z"),
	bold: u("M9.25 5.9a4.9 4.9 0 0 1 9.5 1.85 3.85 3.85 0 0 1 1.1 7")
}), Bt = /* @__PURE__ */ c("wind", { bold: u("M3 8.75h6.25a2.75 2.75 0 1 0-2.6-3.65M3 12.5h14.75a2.75 2.75 0 1 0-2.6-3.65M3 16.25h9a2.5 2.5 0 1 1-2.35 3.35") }), Vt = /* @__PURE__ */ c("tornado", { bold: u("M3.5 3.75h17M4.5 8h12.5M8.5 12.25h10M11 16.5h5.5M10 20.75h2.5") }), Ht = /* @__PURE__ */ c("snowflake", { bold: [
	0,
	60,
	120,
	180,
	240,
	300
].map((e) => `<g transform="rotate(${e} 12 12)">${u("M12 12V2.75M9.75 4.5 12 6.75l2.25-2.25")}</g>`).join("") }), Ut = /* @__PURE__ */ c("umbrella", {
	body: u("M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z"),
	bold: u("M12 12v6.75a2.25 2.25 0 0 0 4.5 0")
}), Wt = /* @__PURE__ */ c("rainbow", { bold: u("M2.5 17.5V16a9.5 9.5 0 0 1 19 0v1.5M6.25 17.5V16a5.75 5.75 0 0 1 11.5 0v1.5M10 17.5V16a2 2 0 0 1 4 0v1.5") }), Gt = /* @__PURE__ */ c("sunrise", {
	body: Dt,
	bold: `${$e}${u("M12 9V2.75M8.5 6.25 12 2.75l3.5 3.5")}`
}), Kt = /* @__PURE__ */ c("sunset", {
	body: Dt,
	bold: `${$e}${u("M12 2.75V9M8.5 5.5 12 9l3.5-3.5")}`
}), qt = /* @__PURE__ */ c("sun-dim", {
	body: d(12, 12, 4),
	bold: `${g(20.5, 12)}${g(18.01, 18.01)}${g(12, 20.5)}${g(5.99, 18.01)}${g(3.5, 12)}${g(5.99, 5.99)}${g(12, 3.5)}${g(18.01, 5.99)}`
}), Jt = /* @__PURE__ */ c("moon-stars", {
	body: u("M20.5 14.4A9 9 0 0 1 9.6 3.5a9 9 0 1 0 10.9 10.9z"),
	bold: `${Qe(16.75, 6)}${g(20.75, 9.75)}`
}), Yt = /* @__PURE__ */ c("droplets", { body: `${u("M8.36 8.04c2.81 3.02 4.86 5.47 4.86 8.1a4.86 4.86 0 0 1-9.72 0c0-2.63 2.05-5.08 4.86-8.1z")}${u("M17.13 2.75c1.95 2.1 3.37 3.8 3.37 5.63a3.38 3.38 0 0 1-6.75 0c0-1.83 1.43-3.53 3.38-5.63z")}` }), Xt = /* @__PURE__ */ c("droplet-off", {
	body: u("M11.27 19.78a6.55 6.55 0 0 1-8.17-6.35c0-3.54 2.77-6.84 6.55-10.91 3.25 3.5 5.75 6.43 6.39 9.43"),
	pieces: u("M11.27 19.78a6.55 6.55 0 0 1-8.17-6.35c0-3.54 2.77-6.84 6.55-10.91 3.25 3.5 5.75 6.43 6.39 9.43a7.2 7.2 0 0 0-4.77 7.83z"),
	bold: T(18.4, 18.75)
}), Zt = /* @__PURE__ */ c("comet", {
	body: d(8.25, 15.75, 5),
	bold: u("m8 7.25 4-4M14.5 9.5l6-6M16.75 16l4-4")
}), Qt = /* @__PURE__ */ c("waves", { bold: [
	6,
	11,
	16
].map((e) => u(`M3 ${e}c2.25 0 2.25 2 4.5 2S9.75 ${e} 12 ${e}s2.25 2 4.5 2S18.75 ${e} 21 ${e}`)).join("") }), $t = (e, t) => e.name.localeCompare(t.name), $ = (e, t) => ({
	name: e,
	icons: Object.values(t).sort($t)
}), Dn = [
	/* @__PURE__ */ $("Basics", xn),
	/* @__PURE__ */ $("Arrows", it),
	/* @__PURE__ */ $("Chevrons", lr),
	/* @__PURE__ */ $("History and order", es),
	/* @__PURE__ */ $("Status", xd),
	/* @__PURE__ */ $("Marks", vs),
	/* @__PURE__ */ $("Controls", ii),
	/* @__PURE__ */ $("Security", oZ),
	/* @__PURE__ */ $("Files", mg),
	/* @__PURE__ */ $("Folders and storage", l0),
	/* @__PURE__ */ $("Editing", sa),
	/* @__PURE__ */ $("Text and code", _P),
	/* @__PURE__ */ $("Media", ol),
	/* @__PURE__ */ $("Layout", wm),
	/* @__PURE__ */ $("Structure", rp),
	/* @__PURE__ */ $("Shapes", rQ),
	/* @__PURE__ */ $("Math", yK),
	/* @__PURE__ */ $("AI", my),
	/* @__PURE__ */ $("People", iJ),
	/* @__PURE__ */ $("Faces", aB),
	/* @__PURE__ */ $("Hands", aW),
	/* @__PURE__ */ $("Communication", mI),
	/* @__PURE__ */ $("Devices", aR),
	/* @__PURE__ */ $("Charts", fN),
	/* @__PURE__ */ $("Time", f1),
	/* @__PURE__ */ $("Places", cY),
	/* @__PURE__ */ $("Transport", x$),
	/* @__PURE__ */ $("Weather", Ye),
	/* @__PURE__ */ $("Nature", uq),
	/* @__PURE__ */ $("Animals", o2),
	/* @__PURE__ */ $("Food and drink", CB),
	/* @__PURE__ */ $("Shopping and money", xQ),
	/* @__PURE__ */ $("Health", nG),
	/* @__PURE__ */ $("Science and learning", _X),
	/* @__PURE__ */ $("Sports and games", hH),
	/* @__PURE__ */ $("Tools", bp),
	/* @__PURE__ */ $("Household", yG),
	/* @__PURE__ */ $("Clothing", nP),
	/* @__PURE__ */ $("Social and media brands", sE),
	/* @__PURE__ */ $("Languages and frameworks", u5),
	/* @__PURE__ */ $("Developer and cloud brands", _b),
	/* @__PURE__ */ $("AI brands", t4),
	/* @__PURE__ */ $("Systems, browsers and editors", gk),
	/* @__PURE__ */ $("Game brands", fC),
	/* @__PURE__ */ $("Work and design brands", S4),
	/* @__PURE__ */ $("Money and shop brands", bw),
	/* @__PURE__ */ $("Travel and car brands", pM)
].flatMap(({ icons: e }) => e).sort($t);
export { i$ as $, uu as $C, lt as $D, ui as $E, um as $S, no as $T, g6 as $_, TV as $a, S1 as $b, xF as $c, fk as $d, gO as $f, g8 as $g, b7 as $h, lU as $i, nA as $l, S9 as $m, oY as $n, hz as $o, iw as $p, fK as $r, wL as $s, EZ as $t, aA as $u, ib as $v, ru as $w, lh as $x, iy as $y, We as A, Ef as AC, Tn as AD, ba as AE, ah as AS, Cc as AT, s8 as A_, sH as Aa, cv as Ab, bF as Ac, pk as Ad, ik as Af, r5 as Ag, l7 as Ah, sG as Ai, _M as Al, y5 as Am, hY as An, oz as Ao, yT as Ap, gq as Ar, sL as As, pQ as At, EA as Au, tb as Av, dd as Aw, Tg as Ax, y2 as Ay, Je as B, tf as BC, Ct as BD, Si as BE, sm as BS, us as BT, ax as B_, iV as Ba, sy as Bb, iI as Bc, dO as Bd, vO as Bf, dx as Bg, p5 as Bh, eG as Bi, oN as Bl, bS as Bm, uY as Bn, eB as Bo, rT as Bp, rq as Br, bL as Bs, SZ as Bt, wA as Bu, fb as Bv, fd as Bw, s1 as Bx, S2 as By, Vt as C, af as CC, gr as CD, ya as CE, hn as CO, rh as CS, Ec as CT, lx as C_, eW as Ca, mv as Cb, nF as Cc, lO as Cd, vE as Cf, v8 as Cg, eC as Ch, vG as Ci, gN as Cl, T7 as Cm, mX as Cn, yB as Co, dT as Cp, hq as Cr, nL as Cs, lQ as Ct, cA as Cu, eb as Cv, vu as Cw, f_ as Cx, n4 as Cy, Ne as D, ep as DC, sr as DD, so as DE, ee as DO, sh as DS, pc as DT, t8 as D_, nV as Da, C0 as Db, fF as Dc, SO as Dd, vD as Df, rx as Dg, tS as Dh, hG as Di, gM as Dl, pS as Dm, hX as Dn, sz as Do, Sw as Dp, rJ as Dr, tL as Ds, cQ as Dt, cj as Du, r3 as Dv, Sl as Dw, C_ as Dx, x4 as Dy, Bt as E, uf as EC, ar as ED, yo as EE, c as EO, hh as ES, Ts as ET, c8 as E_, nU as Ea, S0 as Eb, iF as Ec, sO as Ed, cD as Ef, tx as Eg, T9 as Eh, oG as Ei, EN as El, uS as Em, TY as En, cz as Eo, ET as Ep, vq as Er, eL as Es, fQ as Et, lj as Eu, sb as Ev, nd as Ew, Eg as Ex, m4 as Ey, ke as F, bf as FC, rr as FD, ra as FE, vm as FS, is as FT, i8 as F_, bV as Fa, T0 as Fb, pF as Fc, lE as Fd, mE as Ff, Tb as Fg, nS as Fh, CW as Fi, hM as Fl, y7 as Fm, pX as Fn, Ez as Fo, ST as Fp, eJ as Fr, cL as Fs, tQ as Ft, rA as Fu, y6 as Fv, Cu as Fw, wg as Fx, e4 as Fy, ze as G, lf as GC, st as GD, Ci as GE, nm as GS, ss as GT, t3 as G_, _V as Ga, r0 as Gb, tF as Gc, rD as Gd, CE as Gf, ux as Gg, C7 as Gh, EH as Gi, vM as Gl, t7 as Gm, cX as Gn, mR as Go, ow as Gp, tq as Gr, vL as Gs, vZ as Gt, eA as Gu, ab as Gv, yd as Gw, o1 as Gx, i2 as Gy, Me as H, Sf as HC, tn as HD, ta as HE, Tp as HS, gs as HT, _3 as H_, rH as Ha, py as Hb, TF as Hc, hk as Hd, fO as Hf, l5 as Hg, uC as Hh, xH as Hi, uN as Hl, vS as Hm, nX as Hn, yR as Ho, bC as Hp, TK as Hr, hL as Hs, xZ as Ht, fj as Hu, b3 as Hv, wl as Hw, i1 as Hx, x2 as Hy, Ie as I, xf as IC, Cn as ID, oa as IE, tm as IS, os as IT, _8 as I_, CV as Ia, dy as Ib, eI as Ic, oO as Id, ok as If, Eb as Ig, _7 as Ih, wW as Ii, aN as Il, hS as Im, aX as In, hR as Io, pT as Ip, sq as Ir, lL as Is, nQ as It, fA as Iu, d3 as Iv, hd as Iw, c_ as Ix, b2 as Iy, Ve as J, Cf as JC, un as JD, na as JE, fm as JS, ls as JT, e6 as J_, mV as Ja, a0 as Jb, gF as Jc, ek as Jd, aD as Jf, u8 as Jg, a9 as Jh, hU as Ji, nN as Jl, w9 as Jm, rY as Jn, lz as Jo, lw as Jp, wK as Jr, tR as Js, mZ as Jt, dM as Ju, E4 as Jv, su as Jw, tg as Jx, a2 as Jy, Oe as K, yf as KC, Tt as KD, hi as KE, _m as KS, _s as KT, i6 as K_, iH as Ka, o0 as Kb, CP as Kc, iO as Kd, dD as Kf, yb as Kg, o9 as Kh, tW as Ki, SM as Kl, cS as Km, EJ as Kn, SR as Ko, cw as Kp, CK as Kr, _L as Ks, hZ as Kt, uM as Ku, _6 as Kv, rd as Kw, c1 as Kx, t2 as Ky, qe as L, sf as LC, En as LD, _i as LE, mm as LS, fs as LT, ex as L_, uV as La, E0 as Lb, rI as Lc, bD as Ld, hE as Lf, s5 as Lg, t9 as Lh, xW as Li, eN as Ll, m9 as Lm, _Y as Ln, ER as Lo, oT as Lp, oq as Lr, fL as Ls, TZ as Lt, yA as Lu, r6 as Lv, Su as Lw, d_ as Lx, C2 as Ly, T$ as M, hf as MC, ir as MD, xo as ME, lg as MS, el as MT, wb as M_, gV as Ma, bv as Mb, dF as Mc, xO as Md, nD as Mf, c5 as Mg, oC as Mh, mG as Mi, yM as Ml, x5 as Mm, gY as Mn, bz as Mo, nT as Mp, yq as Mr, uL as Ms, _Q as Mt, pA as Mu, b6 as Mv, td as Mw, b_ as Mx, w2 as My, Be as N, of as NC, tr as ND, wa as NE, gm as NS, rc as NT, e8 as N_, pV as Na, sv as Nb, uF as Nc, nO as Nd, wD as Nf, ix as Ng, c7 as Nh, _G as Ni, rN as Nl, u7 as Nm, mY as Nn, vR as No, rE as Np, xq as Nr, dL as Ns, aQ as Nt, Tj as Nu, v6 as Nv, xl as Nw, __ as Nx, _2 as Ny, Fe as O, ff as OC, cr as OD, mo as OE, mh as OS, fc as OT, o8 as O_, lV as Oa, fv as Ob, EP as Oc, eO as Od, mD as Of, xb as Og, aC as Oh, pG as Oi, tN as Ol, S7 as Om, rX as On, iz as Oo, tE as Op, tJ as Or, rL as Os, gQ as Ot, uA as Ou, t6 as Ov, _d as Ow, S_ as Ox, y4 as Oy, w$ as P, gf as PC, nr as PD, aa as PE, im as PS, sc as PT, gx as P_, yV as Pa, uv as Pb, sI as Pc, cO as Pd, oD as Pf, Cb as Pg, C5 as Ph, TW as Pi, iN as Pl, m7 as Pm, yY as Pn, _R as Po, xw as Pp, Eq as Pr, bI as Ps, oQ as Pt, wj as Pu, x6 as Pv, bu as Pw, p_ as Px, g2 as Py, a$ as Q, nu as QC, dt as QD, li as QE, Ep as QS, vo as QT, ob as Q_, aV as Qa, c0 as Qb, aI as Qc, yO as Qd, hO as Qf, x8 as Qg, m5 as Qh, vU as Qi, CA as Ql, xS as Qm, aY as Qn, tz as Qo, aw as Qp, cq as Qr, SI as Qs, fZ as Qt, oj as Qu, db as Qv, eu as Qw, rg as Qx, nv as Qy, Ge as R, _f as RC, er as RD, vi as RE, ym as RS, ds as RT, p8 as R_, vV as Ra, cy as Rb, hF as Rc, fE as Rd, nk as Rf, S8 as Rg, fS as Rh, SW as Ri, sN as Rl, E5 as Rm, EY as Rn, Tz as Ro, Cw as Rp, SK as Rr, iR as Rs, eQ as Rt, yk as Ru, pb as Rv, wu as Rw, g_ as Rx, m2 as Ry, jt as S, up as SC, br as SD, Sa as SE, St as SO, gh as SS, il as ST, n5 as S_, SH as Sa, gv as Sb, uI as Sc, lk as Sd, TE as Sf, o7 as Sg, T5 as Sh, lG as Si, TN as Sl, l9 as Sm, CY as Sn, uB as So, TT as Sp, bq as Sr, iL as Ss, sQ as St, uj as Su, p3 as Sv, mu as Sw, x_ as Sx, _4 as Sy, Qt as T, rf as TC, vr as TD, lo as TE, yt as TO, dh as TS, dc as TT, cx as T_, CH as Ta, w0 as Tb, aF as Tc, ak as Td, uk as Tf, vx as Tg, s7 as Th, fG as Ti, eP as Tl, n9 as Tm, lY as Tn, mB as To, iE as Tp, wq as Tr, yI as Ts, uQ as Tt, dA as Tu, h3 as Tv, au as Tw, v_ as Tx, h4 as Ty, Le as U, cf as UC, nn as UD, Ti as UE, hm as US, ps as UT, T4 as U_, xV as Ua, fy as Ub, EF as Uc, mO as Ud, lD as Uf, e5 as Ug, c9 as Uh, CU as Ui, wM as Ul, b9 as Um, gX as Un, uz as Uo, sw as Up, iq as Ur, mL as Us, dZ as Ut, nj as Uu, mb as Uv, Tl as Uw, a1 as Ux, Ey as Uy, Re as V, df as VC, ut as VD, xi as VE, xm as VS, hs as VT, hx as V_, cH as Va, ly as Vb, SF as Vc, ED as Vd, dE as Vf, m8 as Vg, sC as Vh, EW as Vi, cN as Vl, yS as Vm, uX as Vn, tB as Vo, bT as Vp, aq as Vr, eR as Vs, CZ as Vt, Ek as Vu, y3 as Vv, pd as Vw, r1 as Vx, T2 as Vy, Ue as W, vf as WC, wt as WD, gi as WE, dm as WS, ms as WT, a3 as W_, pH as Wa, w1 as Wb, CF as Wc, _D as Wd, bO as Wf, _x as Wg, a7 as Wh, xU as Wi, TM as Wl, e7 as Wm, wY as Wn, gz as Wo, gw as Wp, xK as Wr, gL as Ws, wZ as Wt, nM as Wu, h6 as Wv, _u as Ww, n_ as Wx, e2 as Wy, De as X, np as XC, cn as XD, bi as XE, am as XS, po as XT, v3 as X_, mH as Xa, n0 as Xb, yP as Xc, TO as Xd, uE as Xf, bb as Xg, S5 as Xh, mU as Xi, bM as Xl, SS as Xm, fJ as Xn, Cz as Xo, mC as Xp, nq as Xr, SL as Xs, gZ as Xt, oA as Xu, lb as Xv, El as Xw, ig as Xx, Ty as Xy, E$ as Y, Tf as YC, sn as YD, yi as YE, lm as YS, as as YT, hb as Y_, hV as Ya, C1 as Yb, _F as Yc, pE as Yd, TD as Yf, vb as Yg, sS as Yh, gU as Yi, lN as Yl, ES as Ym, iY as Yn, fR as Yo, vC as Yp, EK as Yr, xL as Ys, bZ as Yt, tj as Yu, n3 as Yv, cu as Yw, eg as Yx, r2 as Yy, Ke as Z, sd as ZC, ln as ZD, fi as ZE, wp as ZS, To as ZT, a6 as Z_, aH as Za, t0 as Zb, eF as Zc, pD as Zd, EE as Zf, nx as Zg, wS as Zh, EU as Zi, CM as Zl, tC as Zm, dJ as Zn, wz as Zo, fw as Zp, lq as Zr, xI as Zs, yZ as Zt, pj as Zu, ub as Zv, id as Zw, ng as Zx, ev as Zy, Ht as _, pp as _C, pr as _D, Ta as _E, ht as _O, oh as _S, gc as _T, bx as __, bH as _a, ov as _b, bP as _c, sM as _d, _E as _f, aS as _g, iC as _h, gK as _i, wN as _l, yC as _m, tX as _n, xB as _o, wT as _p, lJ as _r, wR as _s, g$ as _t, vj as _u, d6 as _v, ad as _w, o_ as _x, g4 as _y, Lt as a, Cm as aC, _r as aD, oo as aE, fn as aO, bh as aS, ec as aT, t5 as a_, fU as aa, ny as ab, sF as ac, dj as ad, bE as af, y9 as ag, g9 as ah, iK as ai, oP as al, vw as am, eZ as an, eH as ao, Ew as ap, hJ as ar, yz as as, v$ as at, wk as au, cb as av, fu as aw, l1 as ax, nb as ay, Gt as b, sp as bC, yr as bD, ho as bE, pt as bO, nh as bS, Sc as bT, n8 as b_, bU as ba, x0 as bb, fI as bc, oM as bd, aO as bf, oS as bg, d9 as bh, uK as bi, vN as bl, dw as bm, sX as bn, bB as bo, tT as bp, Sq as br, EL as bs, bQ as bt, iM as bu, e3 as bv, tu as bw, e_ as bx, v4 as by, It as c, gp as cC, ri as cD, bo as cE, bt as cO, dg as cS, nc as cT, wx as c_, rW as ca, tv as cb, cF as cc, _j as cd, CD as cf, v5 as cg, nC as ch, vK as ci, cP as cl, mw as cm, nZ as cn, nH as co, aE as cp, vJ as cr, rz as cs, s$ as ct, SA as cu, x3 as cv, ed as cw, e1 as cx, E6 as cy, Mt as d, ap as dC, ur as dD, Ca as dE, bn as dO, vh as dS, tc as dT, i5 as d_, TH as da, Cv as db, SP as dc, Cj as dd, hD as df, x9 as dg, C9 as dh, aK as di, pP as dl, xC as dm, fX as dn, cV as do, hT as dp, mJ as dr, pR as ds, m$ as dt, yj as du, m3 as dv, du as dw, t1 as dx, b4 as dy, rm as eC, wi as eD, _o as eE, Et as eO, cg as eS, wc as eT, sx as e_, oU as ea, ay as eb, TL as ec, eM as ed, sk as ef, r7 as eg, d7 as eh, TG as ei, dP as el, hC as em, SX as en, oV as eo, _O as ep, nY as er, Sz as es, d$ as et, mA as eu, o6 as ev, bl as ew, s0 as ex, T6 as ey, Xt as f, cp as fC, xr as fD, io as fE, yn as fO, th as fS, ic as fT, ox as f_, SU as fa, uy as fb, nI as fc, gj as fd, CO as ff, cC as fg, g5 as fh, lK as fi, mN as fl, ew as fm, eX as fn, oH as fo, uT as fp, uJ as fr, CR as fs, b$ as ft, mj as fu, c6 as fv, vd as fw, n1 as fx, p4 as fy, Wt as g, vp as gC, Er as gD, ha as gE, on as gO, Th as gS, Es as gT, px as g_, rU as ga, dv as gb, xP as gc, _k as gd, pO as gf, iS as gg, i7 as gh, rK as gi, yN as gl, pC as gm, SY as gn, dB as go, eT as gp, _J as gr, rB as gs, c$ as gt, bA as gu, s6 as gv, od as gw, m_ as gx, u4 as gy, Jt as h, op as hC, fr as hD, to as hE, _n as hO, wh as hS, mc as hT, a8 as h_, wU as ha, av as hb, tI as hc, Ej as hd, dk as hf, f5 as hg, f9 as hh, wG as hi, CN as hl, CC as hm, xY as hn, _B as ho, vT as hp, CJ as hr, _z as hs, y$ as ht, Sk as hu, u6 as hv, vl as hw, h_ as hx, o4 as hy, Ft as i, cm as iC, mi as iD, ga as iE, dn as iO, ch as iS, vc as iT, f8 as i_, dU as ia, ry as ib, TI as ic, tM as id, iD as if, TS as ig, h5 as ih, EG as ii, gP as il, hw as im, iZ as in, fV as io, Tw as ip, wJ as ir, ez as is, n$ as it, hj as iu, E3 as iv, md as iw, r_ as ix, C3 as iy, Ae as j, tp as jC, wn as jD, xa as jE, ug as jS, al as jT, Tx as j_, lH as ja, _v as jb, yF as jc, EO as jd, cE as jf, d8 as jg, lC as jh, uG as ji, xM as jl, b5 as jm, fY as jn, fz as jo, lT as jp, _q as jr, rR as js, vQ as jt, aj as ju, S6 as jv, ou as jw, u_ as jx, h2 as jy, Pe as k, pf as kC, or as kD, wo as kE, ph as kS, lc as kT, o5 as k_, rV as ka, vv as kb, wF as kc, xE as kd, gE as kf, E8 as kg, i9 as kh, cG as ki, EM as kl, eS as km, pY as kn, az as ko, iT as kp, mq as kr, aL as ks, dQ as kt, xA as ku, rb as kv, gd as kw, i_ as kx, E2 as ky, zt as l, lp as lC, ei as lD, ao as lE, mt as lO, xh as lS, nl as lT, xx as l_, nW as la, wv as lb, oI as lc, xk as ld, tD as lf, rC as lg, v7 as lh, sK as li, lP as ll, wC as lm, EX as ln, sV as lo, fT as lp, cJ as lr, gR as ls, _$ as lt, xj as lu, C4 as lv, cd as lw, E_ as lx, r4 as ly, kt as m, hp as mC, Tr as mD, eo as mE, vt as mO, fh as mS, uc as mT, w8 as m_, tU as ma, hv as mb, pI as mc, Sj as md, mk as mf, lS as mg, mS as mh, mK as mi, SN as ml, SC as mm, dX as mn, hB as mo, cT as mp, yJ as mr, dz as ms, h$ as mt, TA as mu, l6 as mv, gu as mw, l_ as mx, f4 as my, Rt as n, pm as nC, ea as nD, co as nE, rn as nO, ih as nS, ac as nT, a5 as n_, cU as na, ey as nb, EI as nc, lA as nd, uD as nf, e9 as ng, p7 as nh, tK as ni, hP as nl, gC as nm, rZ as nn, uH as no, eE as np, pJ as nr, pz as ns, r$ as nt, cM as nu, gb as nv, ld as nw, T1 as nx, u3 as ny, Nt as o, Sm as oC, ti as oD, So as oE, pn as oO, og as oS, _c as oT, h8 as o_, eU as oa, Tv as ob, lF as oc, sj as od, yD as of, E7 as og, dC as oh, pK as oi, mP as ol, yw as om, TX as on, EV as oo, mT as op, SJ as or, bR as os, l$ as ot, vA as ou, g3 as ov, iu as ow, u1 as ox, c3 as oy, Yt as p, yp as pC, Sr as pD, ro as pE, _t as pO, yh as pS, tl as pT, C8 as p_, pU as pa, iv as pb, wP as pc, fM as pd, eD as pf, p9 as pg, d5 as ph, nK as pi, bN as pl, tw as pm, iX as pn, SB as po, _T as pp, bJ as pr, TR as ps, f$ as pt, ij as pu, p6 as pv, hu as pw, T_ as px, a4 as py, He as q, wf as qC, ct as qD, ia as qE, bm as qS, cs as qT, w3 as q_, SV as qa, i0 as qb, vF as qc, rO as qd, wE as qf, Sb as qg, h9 as qh, _U as qi, mM as ql, dS as qm, TJ as qn, iB as qo, _w as qp, eq as qr, nR as qs, _Z as qt, hA as qu, f3 as qv, Cl as qw, ag as qx, n2 as qy, At as r, Cp as rC, pi as rD, va as rE, an as rO, fg as rS, xc as rT, r8 as r_, sU as ra, Ev as rb, wI as rc, tA as rd, yE as rf, h7 as rg, g7 as rh, eK as ri, uP as rl, uw as rm, aZ as rn, dV as ro, gT as rp, sY as rr, mz as rs, t$ as rt, vk as ru, n6 as rv, ud as rw, E1 as rx, S3 as ry, Pt as s, Sp as sC, ni as sD, Co as sE, mn as sO, sg as sS, yc as sT, mx as s_, aU as sa, Sv as sb, oF as sc, aM as sd, SD as sf, gS as sg, n7 as sh, cK as si, aP as sl, EC as sm, tZ as sn, tH as so, sT as sp, gJ as sr, xz as ss, u$ as st, gA as su, m6 as sv, xu as sw, d1 as sx, l3 as sy, Dn as t, om as tC, Ei as tD, _a as tE, en as tO, uh as tS, rl as tT, fx as t_, uU as ta, ty as tb, yL as tc, _A as td, tk as tf, v9 as tg, s9 as th, _K as ti, sP as tl, _C as tm, CX as tn, wV as to, gD as tp, tY as tr, xR as ts, o$ as tt, bk as tu, o3 as tv, lu as tw, e0 as tx, w4 as ty, Zt as u, _p as uC, Cr as uD, fo as uE, gt as uO, Sh as uS, bc as uT, Cx as u_, wH as ua, xv as ub, TP as uc, rM as ud, sD as uf, x7 as ug, u9 as uh, oK as ui, fP as ul, pw as um, wX as un, dH as uo, aT as up, xJ as ur, nB as us, p$ as ut, rj as uu, s3 as uv, Tu as uw, t_ as ux, i4 as uy, qt as v, fp as vC, wr as vD, Ea as vE, vn as vO, Ch as vS, hc as vT, yx as v_, iW as va, pv as vb, cI as vc, ej as vd, uO as vf, w7 as vg, _5 as vh, hK as vi, hN as vl, nw as vm, vY as vn, pB as vo, CT as vp, eY as vr, nz as vs, iQ as vt, lM as vu, f6 as vv, yl as vw, y_ as vx, s4 as vy, Ut as w, mf as wC, mr as wD, uo as wE, gn as wO, pg as wS, oc as wT, Ex as w_, TU as wa, rv as wb, rF as wc, ck as wd, xD as wf, T8 as wg, r9 as wh, gG as wi, tP as wl, _9 as wm, dY as wn, gB as wo, ww as wp, Tq as wr, oL as ws, yQ as wt, iA as wu, T3 as wv, yu as ww, Cg as wx, l4 as wy, Kt as x, dp as xC, hr as xD, go as xE, xt as xO, _h as xS, Tc as xT, b8 as x_, iU as xa, yv as xb, lI as xc, rk as xd, fD as xf, rS as xg, w5 as xh, dG as xi, xN as xl, TC as xm, lX as xn, vB as xo, nE as xp, nJ as xr, CI as xs, mQ as xt, Ck as xu, i3 as xv, pu as xw, s_ as xx, d4 as xy, Ot as y, mp as yC, dr as yD, Eo as yE, ft as yO, Eh as yS, cc as yT, Sx as y_, yU as ya, lv as yb, dI as yc, bj as yd, wO as yf, f7 as yg, CS as yh, dK as yi, _N as yl, rw as ym, oX as yn, fB as yo, oE as yp, Cq as yr, CL as ys, hQ as yt, sA as yu, w6 as yv, bd as yw, a_ as yx, c4 as yy, je as z, nf as zC, Sn as zD, di as zE, em as zS, rs as zT, y8 as z_, fH as za, oy as zb, mF as zc, tO as zd, SE as zf, l8 as zg, _S as zh, tG as zi, dN as zl, E9 as zm, bY as zn, vz as zo, xT as zp, bK as zr, pL as zs, pZ as zt, Tk as zu, C6 as zv, Eu as zw, w_ as zx, v2 as zy };
