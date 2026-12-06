// \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
}, n = 2.5, r = 1.75, i = 1.75, ee = 4.75, te = 5.5, a = "__ID__", ne = (e, t) => `<mask id="${e}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32"><rect x="-4" y="-4" width="32" height="32" fill="white"/>${t}</mask>`;
function o(e, { body: t = "", hole: o = "", cut: s = "", bold: c = "", slash: l = "" }) {
	let u = o || s, d = u ? ne(a, (s ? `<g color="black" stroke="black" stroke-width="${r}">${s}</g>` : "") + (o ? `<g fill="black" stroke="none">${o}</g>` : "")) : "", f = t ? `<g fill="currentColor" stroke-width="${i}"${u ? ` mask="url(#${a})"` : ""}>${t}</g>` : "", p = c ? `<g stroke-width="${n}">${c}</g>` : "";
	if (!l) return {
		name: e,
		line: `${t}${o}${s}${c}`,
		solid: `${d}${f}${p}`
	};
	let m = (e, t) => ne(e, `<g stroke="black" stroke-width="${t}">${l}</g>`);
	return {
		name: e,
		line: `${m(`${a}-line`, ee)}<g mask="url(#${a}-line)">${t}${o}${s}${c}</g>${l}`,
		solid: `${d}${m(`${a}-slash`, te)}<g mask="url(#${a}-slash)">${f}${p}</g><g stroke-width="${n}">${l}</g>`
	};
}
function s({ line: e, solid: t }, n) {
	return {
		line: e.replaceAll(a, n),
		solid: t.replaceAll(a, n)
	};
}
var c = (e) => `<path d="${e}"/>`, l = (e, t, n) => `<circle cx="${e}" cy="${t}" r="${n}"/>`, u = (e, t, n, r, i = 0) => `<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${i}"/>`, d = (e, t, n, r) => `<ellipse cx="${e}" cy="${t}" rx="${n}" ry="${r}"/>`, f = (e, t, n = 1.1) => `<circle cx="${e}" cy="${t}" r="${n}" fill="currentColor" stroke="none"/>`, p = /* @__PURE__ */ t({
	ArrowDownIcon: () => ae,
	ArrowLeftIcon: () => m,
	ArrowRightIcon: () => re,
	ArrowUpCircleIcon: () => oe,
	ArrowUpIcon: () => ie,
	DownloadIcon: () => C,
	ExpandIcon: () => _,
	ExternalLinkIcon: () => y,
	LogInIcon: () => b,
	LogOutIcon: () => x,
	ShrinkIcon: () => v,
	SwapHorizontalIcon: () => h,
	SwapVerticalIcon: () => g,
	TrayInIcon: () => w,
	TrayOutIcon: () => T,
	UploadIcon: () => S
}), m = /* @__PURE__ */ o("arrow-left", { bold: c("M19 12H5M11 6l-6 6 6 6") }), re = /* @__PURE__ */ o("arrow-right", { bold: c("M5 12h14M13 6l6 6-6 6") }), ie = /* @__PURE__ */ o("arrow-up", { bold: c("M12 19V5M6 11l6-6 6 6") }), ae = /* @__PURE__ */ o("arrow-down", { bold: c("M12 5v14M6 13l6 6 6-6") }), oe = /* @__PURE__ */ o("arrow-up-circle", {
	body: l(12, 12, 8.5),
	cut: c("M12 16.5v-9M8.5 11 12 7.5l3.5 3.5")
}), h = /* @__PURE__ */ o("swap-horizontal", { bold: c("M4 8h14m-3-3 3 3-3 3M20 16H6m3-3-3 3 3 3") }), g = /* @__PURE__ */ o("swap-vertical", { bold: c("M7.5 4v14m-3-3 3 3 3-3M16.5 20V6m-3 3 3-3 3 3") }), _ = /* @__PURE__ */ o("expand", { bold: c("M14.5 3.5h6v6M9.5 20.5h-6v-6M20.5 3.5 14 10M3.5 20.5 10 14") }), v = /* @__PURE__ */ o("shrink", { bold: c("M20.5 3.5 14 10m0-5.5V10h5.5M3.5 20.5 10 14m0 5.5V14H4.5") }), y = /* @__PURE__ */ o("external-link", { bold: c("M13.5 4.5h6v6m0-6-8 8M18 14v3.5a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2H10") }), b = /* @__PURE__ */ o("log-in", { bold: c("M14.5 4.5h3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3M10 7.5l4.5 4.5-4.5 4.5M14.5 12h-10") }), x = /* @__PURE__ */ o("log-out", { bold: c("M14.5 4.5h3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3M10 16.5 5.5 12 10 7.5M5.5 12h10") }), S = /* @__PURE__ */ o("upload", { bold: c("M12 15.5V4M7.5 8.5 12 4l4.5 4.5M4 15v2.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V15") }), C = /* @__PURE__ */ o("download", { bold: c("M12 4v11.5M7.5 11l4.5 4.5 4.5-4.5M4 15v2.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V15") }), w = /* @__PURE__ */ o("tray-in", { bold: c("M12 3.5v11M7.5 10l4.5 4.5 4.5-4.5M3.5 13.5v4a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-4") }), T = /* @__PURE__ */ o("tray-out", { bold: c("M12 14.5v-11M7.5 8 12 3.5 16.5 8M3.5 13.5v4a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-4") }), se = /* @__PURE__ */ t({
	CheckIcon: () => k,
	CloseIcon: () => O,
	GripIcon: () => M,
	MenuIcon: () => N,
	MinusIcon: () => D,
	MoreHorizontalIcon: () => A,
	MoreVerticalIcon: () => j,
	PlusIcon: () => E
}), E = /* @__PURE__ */ o("plus", { bold: c("M12 5v14M5 12h14") }), D = /* @__PURE__ */ o("minus", { bold: c("M5 12h14") }), O = /* @__PURE__ */ o("close", { bold: c("M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5") }), k = /* @__PURE__ */ o("check", { bold: c("m5 12.5 4.5 4.5L19 7.5") }), A = /* @__PURE__ */ o("more-horizontal", { bold: `${f(6, 12, 1.4)}${f(12, 12, 1.4)}${f(18, 12, 1.4)}` }), j = /* @__PURE__ */ o("more-vertical", { bold: `${f(12, 6, 1.4)}${f(12, 12, 1.4)}${f(12, 18, 1.4)}` }), M = /* @__PURE__ */ o("grip", { bold: `${f(9, 6, 1.25)}${f(15, 6, 1.25)}${f(9, 12, 1.25)}${f(15, 12, 1.25)}${f(9, 18, 1.25)}${f(15, 18, 1.25)}` }), N = /* @__PURE__ */ o("menu", { bold: c("M4 6.5h16M4 12h16M4 17.5h16") }), ce = /* @__PURE__ */ t({
	CaretDownIcon: () => V,
	ChevronDownIcon: () => P,
	ChevronLeftIcon: () => I,
	ChevronRightIcon: () => L,
	ChevronUpIcon: () => F,
	ChevronsLeftIcon: () => z,
	ChevronsRightIcon: () => B,
	ChevronsUpDownIcon: () => R
}), P = /* @__PURE__ */ o("chevron-down", { bold: c("m6.5 9.5 5.5 5.5 5.5-5.5") }), F = /* @__PURE__ */ o("chevron-up", { bold: c("m6.5 14.5 5.5-5.5 5.5 5.5") }), I = /* @__PURE__ */ o("chevron-left", { bold: c("m14.5 6.5-5.5 5.5 5.5 5.5") }), L = /* @__PURE__ */ o("chevron-right", { bold: c("m9.5 6.5 5.5 5.5-5.5 5.5") }), R = /* @__PURE__ */ o("chevrons-up-down", { bold: c("m8 9.5 4-4 4 4M8 14.5l4 4 4-4") }), z = /* @__PURE__ */ o("chevrons-left", { bold: c("m11.5 6.5-5.5 5.5 5.5 5.5M18 6.5 12.5 12l5.5 5.5") }), B = /* @__PURE__ */ o("chevrons-right", { bold: c("m12.5 6.5 5.5 5.5-5.5 5.5M6 6.5l5.5 5.5L6 17.5") }), V = /* @__PURE__ */ o("caret-down", { body: c("M6.5 9.5h11L12 15.5z") }), le = /* @__PURE__ */ t({
	EyeIcon: () => pe,
	EyeOffIcon: () => me,
	FilterIcon: () => G,
	PinIcon: () => fe,
	PowerIcon: () => de,
	SearchIcon: () => K,
	SettingsIcon: () => U,
	SlidersIcon: () => W,
	ZoomInIcon: () => q,
	ZoomOutIcon: () => ue
}), H = c("M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"), U = /* @__PURE__ */ o("settings", {
	body: c("M10.33 5.3 10.64 2.9h2.72l.31 2.4 1.88.79 1.92-1.49 1.93 1.93-1.49 1.92.79 1.88 2.4.31v2.72l-2.4.31-.79 1.88 1.49 1.92-1.93 1.93-1.92-1.49-1.88.79-.31 2.4h-2.72l-.31-2.4-1.88-.79-1.92 1.49-1.93-1.93 1.49-1.92-.79-1.88-2.4-.31v-2.72l2.4-.31.79-1.88-1.49-1.92 1.93-1.93 1.92 1.49z"),
	hole: l(12, 12, 3)
}), W = /* @__PURE__ */ o("sliders", {
	body: `${l(15, 6.5, 2)}${l(9, 12, 2)}${l(17, 17.5, 2)}`,
	bold: c("M4 6.5h9M17 6.5h3M4 12h3M11 12h9M4 17.5h11M19 17.5h1")
}), G = /* @__PURE__ */ o("filter", { body: c("M4 5h16l-6 7.5V18l-4 2v-7.5z") }), K = /* @__PURE__ */ o("search", {
	body: l(10.5, 10.5, 6.5),
	bold: c("m20 20-4.6-4.6")
}), q = /* @__PURE__ */ o("zoom-in", {
	body: l(10.5, 10.5, 6.5),
	cut: c("M10.5 8v5M8 10.5h5"),
	bold: c("m20 20-4.6-4.6")
}), ue = /* @__PURE__ */ o("zoom-out", {
	body: l(10.5, 10.5, 6.5),
	cut: c("M8 10.5h5"),
	bold: c("m20 20-4.6-4.6")
}), de = /* @__PURE__ */ o("power", { bold: c("M12 3.5v8M7.1 6.6a7.5 7.5 0 1 0 9.8 0") }), fe = /* @__PURE__ */ o("pin", {
	body: c("M10 3.5h4v5l3.5 4.5h-11L10 8.5z"),
	bold: c("M9 3.5h6M12 13v7.5")
}), pe = /* @__PURE__ */ o("eye", {
	body: H,
	hole: l(12, 12, 3)
}), me = /* @__PURE__ */ o("eye-off", {
	body: H,
	hole: l(12, 12, 3),
	slash: c("m3.5 3.5 17 17")
}), he = /* @__PURE__ */ t({
	CopyIcon: () => xe,
	DuplicateIcon: () => Se,
	EraserIcon: () => be,
	LinkIcon: () => De,
	PencilIcon: () => ye,
	SaveIcon: () => Ee,
	ScissorsIcon: () => Ce,
	TrashIcon: () => we,
	TrashRestoreIcon: () => Te,
	UnlinkIcon: () => Oe
}), ge = c("m6 6.5.9 12a2 2 0 0 0 2 1.9h6.2a2 2 0 0 0 2-1.9l.9-12z"), _e = c("M4 6.5h16M9.5 6.5V4.8a1.3 1.3 0 0 1 1.3-1.3h2.4a1.3 1.3 0 0 1 1.3 1.3v1.7"), ve = c("M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"), ye = /* @__PURE__ */ o("pencil", {
	body: c("M15.5 4.5 19.5 8.5 9 19l-5 1 1-5z"),
	cut: c("m13.5 6.5 4 4")
}), be = /* @__PURE__ */ o("eraser", {
	body: c("m14 4.5 6 6-8.5 8.5H7.5L4 15.5z"),
	cut: c("m9.5 9 6 6"),
	bold: c("M11.5 19H20")
}), xe = /* @__PURE__ */ o("copy", {
	body: u(8.5, 8.5, 12, 12, 2.5),
	bold: ve
}), Se = /* @__PURE__ */ o("duplicate", {
	body: u(8.5, 8.5, 12, 12, 2.5),
	cut: c("M14.5 11.75v5.5M11.75 14.5h5.5"),
	bold: ve
}), Ce = /* @__PURE__ */ o("scissors", {
	body: `${l(6.5, 6.5, 3)}${l(6.5, 17.5, 3)}`,
	bold: c("M8.6 8.6 20 20M8.6 15.4 20 4")
}), we = /* @__PURE__ */ o("trash", {
	body: ge,
	cut: c("M10 10.5v6M14 10.5v6"),
	bold: _e
}), Te = /* @__PURE__ */ o("trash-restore", {
	body: ge,
	cut: c("M12 17.5v-6.25M9.5 13.5 12 11l2.5 2.5"),
	bold: _e
}), Ee = /* @__PURE__ */ o("save", {
	body: c("M5.5 3.5h10l4 4v11a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2z"),
	cut: c("M8 3.5V8h7V3.5M7.5 20.5v-6h9v6")
}), De = /* @__PURE__ */ o("link", { bold: c("M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3A4 4 0 0 0 11 18.66l1-1") }), Oe = /* @__PURE__ */ o("unlink", { bold: c("m15.5 13.5 3.2-3.2a4 4 0 0 0-5.7-5.7L10 7.6m-1.5 2.9-3.2 3.2a4 4 0 0 0 5.7 5.7l3-3M4 7l2 .5M7 4l.5 2M20 17l-2-.5M17 20l-.5-2") }), ke = /* @__PURE__ */ t({
	HistoryIcon: () => je,
	RedoIcon: () => Ne,
	RefreshIcon: () => Ae,
	ShuffleIcon: () => Pe,
	SortAscIcon: () => Fe,
	SortDescIcon: () => Ie,
	UndoIcon: () => Me
}), Ae = /* @__PURE__ */ o("refresh", { bold: c("M20 11.5A8 8 0 0 0 5.6 6.8L4 8.5m0-4v4h4M4 12.5a8 8 0 0 0 14.4 4.7l1.6-1.7m0 4v-4h-4") }), je = /* @__PURE__ */ o("history", { bold: c("M3.5 12A8.5 8.5 0 1 0 12 3.5a9 9 0 0 0-6.4 2.7L3.5 8.5m0-5v5h5M12 7.5V12l3.2 2") }), Me = /* @__PURE__ */ o("undo", { bold: c("M9 14 4.5 9.5 9 5M4.5 9.5H15a4.5 4.5 0 0 1 0 9h-3") }), Ne = /* @__PURE__ */ o("redo", { bold: c("m15 14 4.5-4.5L15 5m4.5 4.5H9a4.5 4.5 0 0 0 0 9h3") }), Pe = /* @__PURE__ */ o("shuffle", { bold: c("M3.5 7h3c4.5 0 6.5 10 11 10h3M3.5 17h3c1.6 0 2.8-1.3 3.8-3m3.4-4c1-1.7 2.2-3 3.8-3h3M18 4.5 20.5 7 18 9.5m0 5 2.5 2.5-2.5 2.5") }), Fe = /* @__PURE__ */ o("sort-asc", { bold: c("M7 20V4M4 7l3-3 3 3m3.5-1h3m-3 6h5m-5 6h7") }), Ie = /* @__PURE__ */ o("sort-desc", { bold: c("M7 4v16m-3-3 3 3 3-3m3.5-11h7m-7 6h5m-5 6h3") }), Le = /* @__PURE__ */ t({
	BoltIcon: () => Ge,
	BookmarkIcon: () => Be,
	CrownIcon: () => He,
	FlagIcon: () => Ve,
	GemIcon: () => We,
	HashIcon: () => Xe,
	HeartIcon: () => ze,
	LightbulbIcon: () => Je,
	SparkleIcon: () => Ke,
	StarIcon: () => Re,
	TagIcon: () => Ye,
	TrophyIcon: () => Ue,
	WandIcon: () => qe
}), Re = /* @__PURE__ */ o("star", { body: c("M12 3.8 14.29 9.44 20.37 9.88 15.71 13.81 17.17 19.72 12 16.5 6.83 19.72 8.29 13.81 3.63 9.88 9.71 9.44z") }), ze = /* @__PURE__ */ o("heart", { body: c("M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z") }), Be = /* @__PURE__ */ o("bookmark", { body: c("M6.5 5.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v15l-5.5-4-5.5 4z") }), Ve = /* @__PURE__ */ o("flag", {
	body: c("M5.5 4.5h12.5l-2.75 4.75L18 14H5.5z"),
	bold: c("M5.5 3.5v17")
}), He = /* @__PURE__ */ o("crown", { body: c("M5 18.5 3.5 8l5 3.5L12 5l3.5 6.5 5-3.5L19 18.5z") }), Ue = /* @__PURE__ */ o("trophy", {
	body: c("M6.5 3.5h11V9a5.5 5.5 0 0 1-11 0z"),
	bold: c("M6.5 9H5a2.25 2.25 0 0 1 0-4.5h1.5M17.5 9H19a2.25 2.25 0 0 0 0-4.5h-1.5M12 14.5v6M8 20.5h8")
}), We = /* @__PURE__ */ o("gem", {
	body: c("M12 2.5 18.5 6.5v11L12 21.5 5.5 17.5v-11z"),
	cut: c("M12 6.8 15.6 9v6L12 17.2 8.4 15V9z")
}), Ge = /* @__PURE__ */ o("bolt", { body: c("M13 3 5 13.5h6L10.5 21 19 10.5h-6z") }), Ke = /* @__PURE__ */ o("sparkle", { body: c("M12 3c.8 5.4 3.6 8.2 9 9-5.4.8-8.2 3.6-9 9-.8-5.4-3.6-8.2-9-9 5.4-.8 8.2-3.6 9-9z") }), qe = /* @__PURE__ */ o("wand", { bold: c("m4.5 19.5 10-10m-1 -1 2 2M18.5 3v3.5m-1.75-1.75h3.5M8.5 4v2.5M7.25 5.25h2.5M19.5 13.5V16m-1.25-1.25h2.5") }), Je = /* @__PURE__ */ o("lightbulb", {
	body: c("M9 15.5c0-1.4-.7-2.1-1.7-3A6 6 0 1 1 16.7 12.5c-1 .9-1.7 1.6-1.7 3z"),
	bold: c("M9 18.5h6M10.5 21.25h3")
}), Ye = /* @__PURE__ */ o("tag", {
	body: c("M3.5 12.6V5.5a2 2 0 0 1 2-2h7.1l8 8a2 2 0 0 1 0 2.8l-7 7a2 2 0 0 1-2.8 0z"),
	hole: l(8, 8, 1.4)
}), Xe = /* @__PURE__ */ o("hash", { bold: c("M5 9h15M4 15h15M10 4 8 20M16 4l-2 16") }), Ze = /* @__PURE__ */ t({
	AudioBarsIcon: () => ut,
	CameraIcon: () => tt,
	ContrastIcon: () => ft,
	ImageIcon: () => $e,
	ImagesIcon: () => et,
	MicIcon: () => lt,
	PaletteIcon: () => pt,
	PauseIcon: () => rt,
	PixelIcon: () => mt,
	PlayIcon: () => nt,
	SkipBackIcon: () => at,
	SkipForwardIcon: () => ot,
	StopIcon: () => it,
	VolumeIcon: () => st,
	VolumeOffIcon: () => ct,
	WaveIcon: () => dt
}), Qe = c("M4 9.5h3l4.5-4v13l-4.5-4H4z"), $e = /* @__PURE__ */ o("image", {
	body: u(3.5, 4.5, 17, 15, 2.5),
	hole: l(9, 9.5, 1.6),
	cut: c("m3.5 17 5-5 4 4 2.5-2.5 5.5 5.5")
}), et = /* @__PURE__ */ o("images", {
	body: u(3.5, 6.5, 14, 13, 2.5),
	hole: l(13, 10.25, 1.25),
	cut: c("m3.5 16 4-4 3.5 3.5 2-2 4.5 4.5"),
	bold: c("M7 3.5h11a2.5 2.5 0 0 1 2.5 2.5v10")
}), tt = /* @__PURE__ */ o("camera", {
	body: c("M4 8.5a2 2 0 0 1 2-2h1.8l1.4-2h5.6l1.4 2H18a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"),
	hole: l(12, 12.5, 3.3)
}), nt = /* @__PURE__ */ o("play", { body: c("M7.5 5.2v13.6a1 1 0 0 0 1.5.9l10.5-6.8a1 1 0 0 0 0-1.7L9 4.4a1 1 0 0 0-1.5.8z") }), rt = /* @__PURE__ */ o("pause", { body: `${u(6.5, 5, 3.5, 14, 1.25)}${u(14, 5, 3.5, 14, 1.25)}` }), it = /* @__PURE__ */ o("stop", { body: u(6, 6, 12, 12, 2.5) }), at = /* @__PURE__ */ o("skip-back", {
	body: c("M18.5 5.6v12.8a.8.8 0 0 1-1.2.7l-9.3-6.4a.8.8 0 0 1 0-1.4l9.3-6.4a.8.8 0 0 1 1.2.7z"),
	bold: c("M5 5v14")
}), ot = /* @__PURE__ */ o("skip-forward", {
	body: c("M5.5 5.6v12.8a.8.8 0 0 0 1.2.7l9.3-6.4a.8.8 0 0 0 0-1.4L6.7 4.9a.8.8 0 0 0-1.2.7z"),
	bold: c("M19 5v14")
}), st = /* @__PURE__ */ o("volume", {
	body: Qe,
	bold: c("M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11")
}), ct = /* @__PURE__ */ o("volume-off", {
	body: Qe,
	bold: c("m15.5 9.5 5 5M20.5 9.5l-5 5")
}), lt = /* @__PURE__ */ o("mic", {
	body: u(9, 3, 6, 11, 3),
	bold: c("M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21")
}), ut = /* @__PURE__ */ o("audio-bars", { bold: c("M4 10v4M8 7v10M12 4v16M16 8v8M20 10.5v3") }), dt = /* @__PURE__ */ o("wave", { bold: c("M3 12c2-4.5 4-4.5 6 0s4 4.5 6 0 4-4.5 6 0") }), ft = /* @__PURE__ */ o("contrast", { bold: `${l(12, 12, 8.5)}<path fill="currentColor" stroke="none" d="M12 3.5a8.5 8.5 0 0 1 0 17z"/>` }), pt = /* @__PURE__ */ o("palette", {
	body: c("M12 3.5a8.5 8.5 0 0 0 0 17c1.2 0 1.8-.9 1.4-1.9l-.5-1.2a1.6 1.6 0 0 1 1.5-2.2H17a3.5 3.5 0 0 0 3.5-3.5c0-4.5-3.8-8.2-8.5-8.2z"),
	hole: `${l(7.8, 11.5, 1.1)}${l(10, 7.6, 1.1)}${l(14.5, 7.6, 1.1)}`
}), mt = /* @__PURE__ */ o("pixel", {
	body: c("M7 3.5h10v3.5h3.5v10H17v3.5H7V17H3.5V7H7z"),
	hole: `${u(7, 9.5, 2.5, 5)}${u(14.5, 9.5, 2.5, 5)}`
}), ht = /* @__PURE__ */ t({
	AlertCircleIcon: () => xt,
	AlertTriangleIcon: () => bt,
	BanIcon: () => Et,
	BellIcon: () => Ot,
	BellOffIcon: () => kt,
	CheckCircleIcon: () => St,
	CloseCircleIcon: () => Ct,
	HelpIcon: () => yt,
	InfoIcon: () => vt,
	LoaderIcon: () => Dt,
	MinusCircleIcon: () => wt,
	PlusCircleIcon: () => Tt
}), gt = c("M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"), _t = c("M10 20.5a2.2 2.2 0 0 0 4 0"), vt = /* @__PURE__ */ o("info", {
	body: l(12, 12, 8.5),
	cut: `${c("M12 11v5.5")}${f(12, 7.9, .95)}`
}), yt = /* @__PURE__ */ o("help", {
	body: l(12, 12, 8.5),
	cut: `${c("M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7")}${f(12, 16.8, .95)}`
}), bt = /* @__PURE__ */ o("alert-triangle", {
	body: c("M10.3 4.3 2.9 17.2A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.8L13.7 4.3a2 2 0 0 0-3.4 0z"),
	cut: `${c("M12 9.5v4")}${f(12, 16.75, .95)}`
}), xt = /* @__PURE__ */ o("alert-circle", {
	body: l(12, 12, 8.5),
	cut: `${c("M12 7.5V13")}${f(12, 16.25, .95)}`
}), St = /* @__PURE__ */ o("check-circle", {
	body: l(12, 12, 8.5),
	cut: c("m8.5 12.3 2.4 2.4 4.6-4.9")
}), Ct = /* @__PURE__ */ o("close-circle", {
	body: l(12, 12, 8.5),
	cut: c("m9 9 6 6M15 9l-6 6")
}), wt = /* @__PURE__ */ o("minus-circle", {
	body: l(12, 12, 8.5),
	cut: c("M8 12h8")
}), Tt = /* @__PURE__ */ o("plus-circle", {
	body: l(12, 12, 8.5),
	cut: c("M12 8v8M8 12h8")
}), Et = /* @__PURE__ */ o("ban", { bold: `${l(12, 12, 8.5)}${c("m6 6 12 12")}` }), Dt = /* @__PURE__ */ o("loader", { bold: c("M12 3.5a8.5 8.5 0 1 0 8.5 8.5") }), Ot = /* @__PURE__ */ o("bell", {
	body: gt,
	bold: _t
}), kt = /* @__PURE__ */ o("bell-off", {
	body: gt,
	bold: _t,
	slash: c("m3.5 3.5 17 17")
}), At = /* @__PURE__ */ t({
	BranchIcon: () => Ft,
	CubeIcon: () => jt,
	FlowIcon: () => Pt,
	LayersIcon: () => Mt,
	PuzzleIcon: () => Rt,
	StackIcon: () => Nt,
	StairsIcon: () => Lt,
	TargetIcon: () => It
}), jt = /* @__PURE__ */ o("cube", {
	body: c("M12 3 20 7.5v9L12 21l-8-4.5v-9z"),
	cut: c("M4 7.5 12 12l8-4.5M12 12v9")
}), Mt = /* @__PURE__ */ o("layers", {
	body: c("m12 3.5 8.5 4.5L12 12.5 3.5 8z"),
	bold: c("m3.5 12 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5")
}), Nt = /* @__PURE__ */ o("stack", {
	body: u(10, 10, 10.5, 10.5, 2.5),
	bold: c("M6.5 17V8.5a2 2 0 0 1 2-2H17M3 13.5V5a2 2 0 0 1 2-2h8.5")
}), Pt = /* @__PURE__ */ o("flow", {
	body: `${u(3, 4, 7, 5, 1.5)}${u(14, 9.5, 7, 5, 1.5)}${u(3, 15, 7, 5, 1.5)}`,
	bold: c("M10 6.5c2.5 0 1.5 5.5 4 5.5M10 17.5c2.5 0 1.5-5.5 4-5.5")
}), Ft = /* @__PURE__ */ o("branch", {
	body: `${l(7, 5.5, 2.25)}${l(7, 18.5, 2.25)}${l(17, 7.5, 2.25)}`,
	bold: c("M7 7.75v8.5M17 9.75c0 4.5-10 2-10 6.5")
}), It = /* @__PURE__ */ o("target", {
	body: l(12, 12, 8.5),
	cut: `${l(12, 12, 4)}${c("M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3")}`
}), Lt = /* @__PURE__ */ o("stairs", { bold: c("M3.5 19.5h5v-5h5v-5h5v-5h2") }), Rt = /* @__PURE__ */ o("puzzle", { body: c("M5 7.5h3.25a2.25 2.25 0 1 1 4.5 0H16a1 1 0 0 1 1 1v3.25a2.25 2.25 0 1 1 0 4.5V19.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1z") }), zt = /* @__PURE__ */ t({
	BroomIcon: () => Kt,
	DiceIcon: () => Gt,
	FlaskIcon: () => Ut,
	RocketIcon: () => Ht,
	ScaleIcon: () => Wt,
	ToolboxIcon: () => Vt,
	WrenchIcon: () => Bt
}), Bt = /* @__PURE__ */ o("wrench", { body: c("M14.7 3.6a4.8 4.8 0 0 0-5.3 6.6l-6 6a1.9 1.9 0 0 0 2.7 2.7l6-6a4.8 4.8 0 0 0 6.6-5.3l-2.8 2.8-2.4-.6-.6-2.4z") }), Vt = /* @__PURE__ */ o("toolbox", {
	body: u(3, 8, 18, 11.5, 2.5),
	cut: c("M3 13h18M8 11.5v3M16 11.5v3"),
	bold: c("M9 8V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2")
}), Ht = /* @__PURE__ */ o("rocket", {
	body: c("M12 2.8c3 2.2 4.5 5.7 4.5 9.7v4h-9v-4c0-4 1.5-7.5 4.5-9.7z"),
	hole: l(12, 10, 1.6),
	bold: c("M7.5 13.5 5 16v3h2.5M16.5 13.5 19 16v3h-2.5M10.5 19.5v1.5M13.5 19.5v1.5")
}), Ut = /* @__PURE__ */ o("flask", {
	body: c("M10 3.5v5.2L4.6 17.6A2 2 0 0 0 6.3 20.5h11.4a2 2 0 0 0 1.7-2.9L14 8.7V3.5z"),
	cut: c("M7.2 14.5h9.6"),
	bold: c("M9.5 3.5h5")
}), Wt = /* @__PURE__ */ o("scale", {
	body: c("m5 7-2.5 6a2.8 2.8 0 0 0 5 0zM19 7l-2.5 6a2.8 2.8 0 0 0 5 0z"),
	bold: c("M12 4v16M7.5 20h9M5 7h14")
}), Gt = /* @__PURE__ */ o("dice", {
	body: u(4, 4, 16, 16, 3.5),
	cut: `${f(8.5, 8.5)}${f(15.5, 8.5)}${f(12, 12)}${f(8.5, 15.5)}${f(15.5, 15.5)}`
}), Kt = /* @__PURE__ */ o("broom", {
	body: c("M9.75 10.75 13.25 14.25 9.75 21.25 2.75 14.25z"),
	cut: c("M7.37 11.91 12.09 16.63M9.21 17.28 7.15 19.33M6.73 14.8 4.67 16.85"),
	bold: c("M20 4 11.5 12.5")
}), qt = /* @__PURE__ */ t({
	AppWindowIcon: () => nn,
	AspectRatioIcon: () => rn,
	ColumnsIcon: () => Zt,
	CompareIcon: () => tn,
	GridIcon: () => Jt,
	LayoutEditIcon: () => on,
	ListIcon: () => $t,
	MosaicIcon: () => Yt,
	RowsIcon: () => Xt,
	ScaleUpIcon: () => an,
	SidebarIcon: () => en,
	TableIcon: () => Qt
}), J = u(3.5, 4.5, 17, 15, 2.5), Jt = /* @__PURE__ */ o("grid", { body: `${u(3.5, 3.5, 7, 7, 1.75)}${u(13.5, 3.5, 7, 7, 1.75)}${u(3.5, 13.5, 7, 7, 1.75)}${u(13.5, 13.5, 7, 7, 1.75)}` }), Yt = /* @__PURE__ */ o("mosaic", { body: `${u(3.5, 3.5, 8, 7, 1.75)}${u(14.5, 3.5, 6, 7, 1.75)}${u(3.5, 13.5, 5, 7, 1.75)}${u(11.5, 13.5, 9, 7, 1.75)}` }), Xt = /* @__PURE__ */ o("rows", {
	body: J,
	cut: c("M3.5 9.5h17M3.5 14.5h17")
}), Zt = /* @__PURE__ */ o("columns", {
	body: J,
	cut: c("M9.17 4.5v15M14.83 4.5v15")
}), Qt = /* @__PURE__ */ o("table", {
	body: J,
	cut: c("M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10")
}), $t = /* @__PURE__ */ o("list", { bold: `${c("M9 6.5h11.5M9 12h11.5M9 17.5h11.5")}${f(4.75, 6.5)}${f(4.75, 12)}${f(4.75, 17.5)}` }), en = /* @__PURE__ */ o("sidebar", {
	body: J,
	cut: c("M9.5 4.5v15M6 8.5h1M6 11.5h1")
}), tn = /* @__PURE__ */ o("compare", {
	body: J,
	cut: c("m8.5 10.5-2 1.5 2 1.5M15.5 10.5l2 1.5-2 1.5"),
	slash: c("M12 2.5v19")
}), nn = /* @__PURE__ */ o("app-window", {
	body: u(3, 4.5, 18, 15, 2.5),
	cut: `${c("M3 9h18")}${f(6.25, 6.75, .8)}${f(8.75, 6.75, .8)}`
}), rn = /* @__PURE__ */ o("aspect-ratio", {
	body: u(3.5, 6, 17, 12, 2),
	cut: c("M7 11V9h2.5M17 13v2h-2.5")
}), an = /* @__PURE__ */ o("scale-up", {
	body: u(3.5, 12.5, 8, 8, 1.75),
	bold: c("M14 3.5h6.5V10m0-6.5-8 8M3.5 9V5.5a2 2 0 0 1 2-2H9M15 20.5h3.5a2 2 0 0 0 2-2V15")
}), on = /* @__PURE__ */ o("layout-edit", { body: `${u(3.5, 3.5, 7, 7, 1.75)}${u(3.5, 13.5, 7, 7, 1.75)}${u(13.5, 3.5, 7, 7, 1.75)}${c("m14 20.5.6-2.6 4.5-4.5a1.4 1.4 0 0 1 2 2l-4.5 4.5z")}` }), sn = /* @__PURE__ */ t({
	BookIcon: () => gn,
	ClipboardIcon: () => mn,
	FileCodeIcon: () => pn,
	FileIcon: () => ln,
	FileInfoIcon: () => fn,
	FilePlusIcon: () => dn,
	FileTextIcon: () => un,
	PaperclipIcon: () => hn
}), Y = c("M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z"), X = c("M14 3.5V8h4.5"), cn = u(8, 2.5, 8, 4.5, 1.75), ln = /* @__PURE__ */ o("file", {
	body: Y,
	cut: X
}), un = /* @__PURE__ */ o("file-text", {
	body: Y,
	cut: `${X}${c("M9 12.5h6M9 16h4")}`
}), dn = /* @__PURE__ */ o("file-plus", {
	body: Y,
	cut: `${X}${c("M12 11v6M9 14h6")}`
}), fn = /* @__PURE__ */ o("file-info", {
	body: Y,
	cut: `${X}${c("M12 12.5v4.5")}${f(12, 9.9, .95)}`
}), pn = /* @__PURE__ */ o("file-code", {
	body: Y,
	cut: `${X}${c("m10 12-2 2.25 2 2.25m4-4.5 2 2.25-2 2.25")}`
}), mn = /* @__PURE__ */ o("clipboard", {
	body: `${c("M8 5H7a2.5 2.5 0 0 0-2.5 2.5V19A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V7.5A2.5 2.5 0 0 0 17 5h-1")}${cn}`,
	cut: c("M8 5v.25a1.75 1.75 0 0 0 1.75 1.75h4.5A1.75 1.75 0 0 0 16 5.25V5")
}), hn = /* @__PURE__ */ o("paperclip", { bold: `<g transform="rotate(45 12 12)">${c("M10 8.5V14a2 2 0 0 0 4 0V6.5a4 4 0 0 0-8 0v9a6 6 0 0 0 12 0V8")}</g>` }), gn = /* @__PURE__ */ o("book", {
	body: c("M5 4.5A1.5 1.5 0 0 1 6.5 3h12v14.5h-12A1.5 1.5 0 0 0 5 19z"),
	cut: c("M9 7.5h6"),
	bold: c("M5 19a1.5 1.5 0 0 0 1.5 1.5h12v-3")
}), _n = /* @__PURE__ */ t({
	CalendarIcon: () => yn,
	ClockIcon: () => vn,
	GlobeIcon: () => Sn,
	HomeIcon: () => bn,
	MapPinIcon: () => Cn,
	StoreIcon: () => xn
}), vn = /* @__PURE__ */ o("clock", {
	body: l(12, 12, 8.5),
	cut: c("M12 7.5V12l3 2")
}), yn = /* @__PURE__ */ o("calendar", {
	body: u(3.5, 5, 17, 15.5, 2.5),
	cut: c("M3.5 10h17"),
	bold: c("M8 3v4M16 3v4")
}), bn = /* @__PURE__ */ o("home", {
	body: c("M6 9v9.5A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V9"),
	cut: c("M10 20v-5.5h4V20"),
	bold: c("M4 10.5 12 4l8 6.5")
}), xn = /* @__PURE__ */ o("store", {
	body: `${c("M5.5 4h13L20 9.5a2.67 2.67 0 0 1-5.33 0 2.67 2.67 0 0 1-5.34 0A2.67 2.67 0 0 1 4 9.5z")}${c("M5.5 12v8.5h13V12")}`,
	cut: `${c("M4 9.5a2.67 2.67 0 0 0 5.33 0 2.67 2.67 0 0 0 5.34 0 2.67 2.67 0 0 0 5.33 0")}${c("M10 20.5v-5h4v5")}`
}), Sn = /* @__PURE__ */ o("globe", {
	body: l(12, 12, 8.5),
	cut: c("M3.5 12h17M12 3.5a13 13 0 0 1 0 17 13 13 0 0 1 0-17z")
}), Cn = /* @__PURE__ */ o("map-pin", {
	body: c("M12 21.5s-6.5-5.6-6.5-11.25a6.5 6.5 0 0 1 13 0C18.5 15.9 12 21.5 12 21.5z"),
	hole: l(12, 10.25, 2.25)
}), wn = /* @__PURE__ */ t({
	ArchiveIcon: () => jn,
	DatabaseIcon: () => Mn,
	FolderIcon: () => Tn,
	FolderMoveIcon: () => On,
	FolderOpenIcon: () => En,
	FolderPlusIcon: () => Dn,
	FoldersIcon: () => kn,
	InboxIcon: () => An
}), Z = c("M3.5 7.5a2 2 0 0 1 2-2h3.6l2 2.2h7.4a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"), Tn = /* @__PURE__ */ o("folder", { body: Z }), En = /* @__PURE__ */ o("folder-open", {
	body: c("M3.6 18.1 6 12a1.5 1.5 0 0 1 1.4-1h12.4a1 1 0 0 1 .9 1.4l-2.4 6a1.5 1.5 0 0 1-1.4 1H4.5a1 1 0 0 1-.9-1.3z"),
	bold: c("M3.5 17V7.5a2 2 0 0 1 2-2h3.6l2 2.2h6.4a2 2 0 0 1 2 2V11")
}), Dn = /* @__PURE__ */ o("folder-plus", {
	body: Z,
	cut: c("M12 11v5.5M9.25 13.75h5.5")
}), On = /* @__PURE__ */ o("folder-move", {
	body: Z,
	cut: c("M8.75 13.75h6.5m-2.5-2.5 2.5 2.5-2.5 2.5")
}), kn = /* @__PURE__ */ o("folders", {
	body: c("M3 10a2 2 0 0 1 2-2h3l1.8 2H16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"),
	bold: c("M6.5 6V5.5A2 2 0 0 1 8.5 3.5h2.7l1.8 2h6a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2")
}), An = /* @__PURE__ */ o("inbox", {
	body: u(3.5, 4.5, 17, 15, 2.5),
	cut: c("M3.5 13.5h4.25l1.5 2.5h5.5l1.5-2.5h4.25")
}), jn = /* @__PURE__ */ o("archive", {
	body: `${u(3, 4, 18, 4.5, 1.5)}${c("M4.5 8.5v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-10")}`,
	cut: c("M3 8.5h18M10 12.5h4")
}), Mn = /* @__PURE__ */ o("database", {
	body: `${d(12, 6, 7.5, 2.75)}${c("M4.5 6v12c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75V6")}`,
	cut: c("M4.5 12c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75M4.5 6c0 1.5 3.4 2.75 7.5 2.75S19.5 7.5 19.5 6")
}), Nn = /* @__PURE__ */ t({ GithubIcon: () => Pn }), Pn = /* @__PURE__ */ o("github", { bold: "<path fill=\"currentColor\" stroke=\"none\" fill-rule=\"evenodd\" transform=\"translate(12 12) scale(.8) translate(-12 -12)\" d=\"M12-.5a12.5 12.5 0 1 0 0 25 12.5 12.5 0 1 0 0-25ZM15 23.6v-5.8a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.3-1.3 5.3-5.8a4.5 4.5 0 0 0-1.2-3.1 4.2 4.2 0 0 0-.1-3.1s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.6 3.3 5.6 3.6 5.6 3.6a4.2 4.2 0 0 0-.1 3.1 4.5 4.5 0 0 0-1.2 3.1c0 4.5 2.6 5.5 5.3 5.8a2.8 2.8 0 0 0-.8 2.2v5.8Z\"/>" }), Fn = /* @__PURE__ */ t({
	ActivityIcon: () => In,
	ChartIcon: () => Ln,
	GaugeIcon: () => Rn
}), In = /* @__PURE__ */ o("activity", { bold: c("M3 12h2.5l2-6 3 12 3-9 2 6 1.5-3H21") }), Ln = /* @__PURE__ */ o("chart", { bold: c("M4.5 20.5v-7M10 20.5v-16M15.5 20.5v-10M3.5 20.5h17") }), Rn = /* @__PURE__ */ o("gauge", {
	body: l(12, 14.2, 1.3),
	bold: c("M4.6 17.5a8.5 8.5 0 1 1 14.8 0M12 14l3.6-4.2")
}), zn = /* @__PURE__ */ t({
	BracesIcon: () => Un,
	BugIcon: () => Gn,
	CodeIcon: () => Hn,
	FontIcon: () => Vn,
	TerminalIcon: () => Wn,
	TypeIcon: () => Bn
}), Bn = /* @__PURE__ */ o("type", { bold: c("M5 7.5V5h14v2.5M12 5v14M9 19h6") }), Vn = /* @__PURE__ */ o("font", { bold: `${c("M3.5 18.5 8.5 5.5l5 13M5.4 14h6.2M20.4 12.5v6")}${l(17.6, 15.7, 2.8)}` }), Hn = /* @__PURE__ */ o("code", { bold: c("m8.5 7.5-4.5 4.5 4.5 4.5M15.5 7.5l4.5 4.5-4.5 4.5M13.25 5.5l-2.5 13") }), Un = /* @__PURE__ */ o("braces", {
	body: c("M12 8.25c.35 1.9 1.35 2.9 3.25 3.25-1.9.35-2.9 1.35-3.25 3.25-.35-1.9-1.35-2.9-3.25-3.25 1.9-.35 2.9-1.35 3.25-3.25z"),
	bold: c("M8 4H7a2 2 0 0 0-2 2v3.5A2.5 2.5 0 0 1 3 12a2.5 2.5 0 0 1 2 2.5V18a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3.5a2.5 2.5 0 0 0 2 2.5 2.5 2.5 0 0 0-2 2.5V18a2 2 0 0 1-2 2h-1")
}), Wn = /* @__PURE__ */ o("terminal", {
	body: u(3, 4.5, 18, 15, 2.5),
	cut: c("m7 9.5 3 2.5-3 2.5M12.5 15h4.5")
}), Gn = /* @__PURE__ */ o("bug", {
	body: c("M12 20.5a5 5 0 0 1-5-5V12a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v3.5a5 5 0 0 1-5 5z"),
	cut: c("M12 12.5V18"),
	bold: c("M9.5 9V7.5a2.5 2.5 0 0 1 5 0V9M7 13H3.5M17 13h3.5M7 17l-3 1.5M17 17l3 1.5")
}), Kn = /* @__PURE__ */ t({
	BroadcastIcon: () => Qn,
	ChatIcon: () => Jn,
	MailIcon: () => Yn,
	SendIcon: () => Xn,
	ShareIcon: () => Zn,
	WifiIcon: () => $n,
	WifiOffIcon: () => er
}), qn = `${c("M2.8 8.3a13 13 0 0 1 18.4 0M5.65 11.15a9 9 0 0 1 12.7 0M8.45 13.95a5 5 0 0 1 7.1 0")}${f(12, 17.5, 1.4)}`, Jn = /* @__PURE__ */ o("chat", {
	body: c("M12 4.5c4.7 0 8.5 3.1 8.5 7s-3.8 7-8.5 7c-1.1 0-2.2-.2-3.2-.5l-4.3 1.5 1.2-3.5a6.6 6.6 0 0 1-2.2-4.5c0-3.9 3.8-7 8.5-7z"),
	cut: `${f(8.5, 11.5)}${f(12, 11.5)}${f(15.5, 11.5)}`
}), Yn = /* @__PURE__ */ o("mail", {
	body: u(3, 5, 18, 14, 2.5),
	cut: c("m3.5 7.5 8.5 6 8.5-6")
}), Xn = /* @__PURE__ */ o("send", {
	body: c("M20.5 3.5 3.5 10.2l6.8 3.5 3.5 6.8z"),
	cut: c("m10.3 13.7 5.2-5.2")
}), Zn = /* @__PURE__ */ o("share", {
	body: `${l(18, 5.5, 2.5)}${l(6, 12, 2.5)}${l(18, 18.5, 2.5)}`,
	bold: c("m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1")
}), Qn = /* @__PURE__ */ o("broadcast", {
	body: l(12, 12, 2),
	bold: c("M8.3 8.3a5.2 5.2 0 0 0 0 7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13")
}), $n = /* @__PURE__ */ o("wifi", { bold: qn }), er = /* @__PURE__ */ o("wifi-off", {
	bold: qn,
	slash: c("m3.5 3.5 17 17")
}), tr = /* @__PURE__ */ t({
	ChipDownIcon: () => cr,
	ChipIcon: () => sr,
	CursorIcon: () => ar,
	GamepadIcon: () => lr,
	KeyboardIcon: () => ir,
	MonitorIcon: () => nr,
	PlugIcon: () => dr,
	RobotIcon: () => ur,
	ServerIcon: () => or,
	SmartphoneIcon: () => rr
}), nr = /* @__PURE__ */ o("monitor", {
	body: u(3, 4, 18, 12.5, 2.5),
	bold: c("M12 16.5v4M8.5 20.5h7")
}), rr = /* @__PURE__ */ o("smartphone", {
	body: u(6.5, 2.5, 11, 19, 2.5),
	cut: c("M10.5 18h3")
}), ir = /* @__PURE__ */ o("keyboard", {
	body: u(2.5, 6, 19, 12, 2.5),
	cut: c("M6.5 10h.01M9.8 10h.01M13.1 10h.01M16.4 10h.01M7.5 14h9")
}), ar = /* @__PURE__ */ o("cursor", {
	body: c("M5.5 4.5 18.5 9.5l-5.6 2.4-2.4 5.6z"),
	bold: c("m13.5 13.5 5 5")
}), or = /* @__PURE__ */ o("server", {
	body: `${u(4, 4, 16, 7, 2)}${u(4, 13, 16, 7, 2)}`,
	cut: `${f(16.5, 7.5)}${f(16.5, 16.5)}${c("M7.5 7.5h4M7.5 16.5h4")}`
}), sr = /* @__PURE__ */ o("chip", {
	body: u(6, 6, 12, 12, 2),
	cut: u(9.5, 9.5, 5, 5, 1),
	bold: c("M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3")
}), cr = /* @__PURE__ */ o("chip-down", {
	body: u(5.5, 4.5, 13, 10, 2),
	cut: c("M12 8v6.5"),
	bold: c("M9 2v2.5M15 2v2.5M3 8h2.5M18.5 8H21M12 14.5V20m-3.5-3.5 3.5 3.5 3.5-3.5")
}), lr = /* @__PURE__ */ o("gamepad", {
	body: c("M7.5 6.5h9a4.5 4.5 0 0 1 4.4 3.6l1 5.2a2.6 2.6 0 0 1-4.5 2.2L15 15H9l-2.4 2.5a2.6 2.6 0 0 1-4.5-2.2l1-5.2A4.5 4.5 0 0 1 7.5 6.5z"),
	cut: `${c("M8 9v3.5M6.25 10.75h3.5")}${f(15, 10.75, 1)}${f(17.5, 10.75, 1)}`
}), ur = /* @__PURE__ */ o("robot", {
	body: u(5, 7.5, 14, 11.5, 3),
	cut: `${f(9.5, 12, 1.25)}${f(14.5, 12, 1.25)}${c("M9.5 15.5h5")}`,
	bold: `${c("M12 7.5V4.5M3 11.5v3.5M21 11.5v3.5")}${f(12, 3.75, 1.25)}`
}), dr = /* @__PURE__ */ o("plug", {
	body: c("M7.5 8.5h9v3a4.5 4.5 0 0 1-9 0z"),
	bold: c("M10 4v4.5M14 4v4.5M12 16v4.5")
}), fr = /* @__PURE__ */ t({
	CloudIcon: () => hr,
	DropletIcon: () => gr,
	MoonIcon: () => mr,
	SproutIcon: () => _r,
	SunIcon: () => pr,
	ThermometerIcon: () => Q
}), pr = /* @__PURE__ */ o("sun", {
	body: l(12, 12, 4),
	bold: c("M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4")
}), mr = /* @__PURE__ */ o("moon", { body: c("M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z") }), hr = /* @__PURE__ */ o("cloud", { body: c("M6.5 19h11a4 4 0 0 0 .6-7.95 6 6 0 0 0-11.6-.5A4.25 4.25 0 0 0 6.5 19z") }), Q = /* @__PURE__ */ o("thermometer", {
	body: c("M10 13.6V5a2 2 0 1 1 4 0v8.6a4 4 0 1 1-4 0z"),
	cut: c("M12 9.5v5.5")
}), gr = /* @__PURE__ */ o("droplet", {
	body: c("M12 3.5c3.5 4 6 7.2 6 10.5a6 6 0 0 1-12 0c0-3.3 2.5-6.5 6-10.5z"),
	cut: c("M14.75 14a2.75 2.75 0 0 1-2.25 2.6")
}), _r = /* @__PURE__ */ o("sprout", {
	body: c("M12 12.5C12 8.6 9.4 6 4.5 6c0 4 2.8 6.5 7.5 6.5zM12 10c0-3.5 2.6-6 7.5-6 0 3.7-2.7 6-7.5 6z"),
	bold: c("M12 20.5v-8")
}), vr = /* @__PURE__ */ t({
	FaceScanIcon: () => Cr,
	FigureIcon: () => Sr,
	SignatureIcon: () => wr,
	UserIcon: () => yr,
	UserPlusIcon: () => xr,
	UsersIcon: () => br
}), yr = /* @__PURE__ */ o("user", { body: `${l(12, 8.5, 3.75)}${c("M4.5 20a7.5 7.5 0 0 1 15 0z")}` }), br = /* @__PURE__ */ o("users", {
	body: `${l(9, 8.5, 3.25)}${c("M3 19.5a6 6 0 0 1 12 0z")}`,
	bold: c("M16 5.4a3.25 3.25 0 0 1 0 6.2M18 14.3a6 6 0 0 1 3 5.2")
}), xr = /* @__PURE__ */ o("user-plus", {
	body: `${l(9, 8.5, 3.25)}${c("M3 19.5a6 6 0 0 1 12 0z")}`,
	bold: c("M18.5 8v6M15.5 11h6")
}), Sr = /* @__PURE__ */ o("figure", {
	body: l(12, 4.75, 1.75),
	bold: c("M12 7.5V13M6.5 9.5l5.5 1 5.5-1M12 13l-3.5 7M12 13l3.5 7")
}), Cr = /* @__PURE__ */ o("face-scan", {
	body: l(12, 10.5, 3),
	bold: c("M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M7.8 17.2a4.6 4.6 0 0 1 8.4 0")
}), wr = /* @__PURE__ */ o("signature", { bold: c("M4 16.5c2.5-1.5 4-9 6.5-9 2 0 0 7.5 1.5 7.5s2.5-3 4-3c1.2 0 1 2.5 2.5 2.5.8 0 1.5-.5 2-1M4 20.5h16") }), Tr = /* @__PURE__ */ t({
	KeyIcon: () => kr,
	LockIcon: () => Dr,
	ShieldCheckIcon: () => jr,
	ShieldIcon: () => Ar,
	UnlockIcon: () => Or
}), Er = c("M12 3 19 5.75v5.5c0 4.4-3 8-7 9.75-4-1.75-7-5.35-7-9.75v-5.5z"), Dr = /* @__PURE__ */ o("lock", {
	body: u(5, 10.5, 14, 10, 2.5),
	bold: c("M8 10.5v-3a4 4 0 0 1 8 0v3")
}), Or = /* @__PURE__ */ o("unlock", {
	body: u(5, 10.5, 14, 10, 2.5),
	bold: c("M8 10.5v-3a4 4 0 0 1 7.7-1.5")
}), kr = /* @__PURE__ */ o("key", {
	body: l(8, 16, 4.5),
	hole: l(8, 16, 1.5),
	bold: c("M11.2 12.8 20 4M17 7l2.5 2.5M14.5 9.5l2 2")
}), Ar = /* @__PURE__ */ o("shield", { body: Er }), jr = /* @__PURE__ */ o("shield-check", {
	body: Er,
	cut: c("m9 12 2.25 2.25L15.5 10")
}), Mr = (e, t) => e.name.localeCompare(t.name), $ = (e, t) => ({
	name: e,
	icons: Object.values(t).sort(Mr)
}), Nr = [
	/* @__PURE__ */ $("Basics", se),
	/* @__PURE__ */ $("Arrows", p),
	/* @__PURE__ */ $("Chevrons", ce),
	/* @__PURE__ */ $("History and order", ke),
	/* @__PURE__ */ $("Status", ht),
	/* @__PURE__ */ $("Marks", Le),
	/* @__PURE__ */ $("Controls", le),
	/* @__PURE__ */ $("Security", Tr),
	/* @__PURE__ */ $("Files", sn),
	/* @__PURE__ */ $("Folders and storage", wn),
	/* @__PURE__ */ $("Editing", he),
	/* @__PURE__ */ $("Text and code", zn),
	/* @__PURE__ */ $("Media", Ze),
	/* @__PURE__ */ $("Layout", qt),
	/* @__PURE__ */ $("Structure", At),
	/* @__PURE__ */ $("People", vr),
	/* @__PURE__ */ $("Communication", Kn),
	/* @__PURE__ */ $("Devices", tr),
	/* @__PURE__ */ $("Charts", Fn),
	/* @__PURE__ */ $("Time and places", _n),
	/* @__PURE__ */ $("Weather and nature", fr),
	/* @__PURE__ */ $("Tools", zt),
	/* @__PURE__ */ $("Brands", Nn)
].flatMap(({ icons: e }) => e).sort(Mr);
export { An as $, q as $n, ut as $t, Jn as A, Ae as An, w as Ar, Wt as At, Wn as B, Ee as Bn, It as Bt, ir as C, Ke as Cn, _ as Cr, an as Ct, or as D, qe as Dn, v as Dr, Gt as Dt, ur as E, Ue as En, x as Er, Kt as Et, er as F, xe as Fn, Pt as Ft, Pn as G, pe as Gn, kt as Gt, In as H, we as Hn, bt as Ht, Un as I, Se as In, Mt as It, Tn as J, fe as Jn, yt as Jt, jn as K, me as Kn, St as Kt, Gn as L, be as Ln, Rt as Lt, Xn as M, Fe as Mn, S as Mr, Bt as Mt, Zn as N, Ie as Nn, o as Nr, Ft as Nt, rr as O, je as On, h as Or, Ut as Ot, $n as P, Me as Pn, s as Pr, jt as Pt, kn as Q, W as Qn, Tt as Qt, Hn as R, De as Rn, Nt as Rt, lr as S, Je as Sn, C as Sr, Xt as St, dr as T, Ye as Tn, b as Tr, Qt as Tt, Ln as U, Te as Un, Et as Ut, Bn as V, Ce as Vn, xt as Vt, Rn as W, Oe as Wn, Ot as Wt, En as X, K as Xn, Dt as Xt, On as Y, de as Yn, vt as Yt, Dn as Z, U as Zn, wt as Zt, pr as _, He as _n, ae as _r, tn as _t, Ar as a, pt as an, F as ar, xn as at, sr as b, Xe as bn, oe as br, $t as bt, Sr as c, nt as cn, R as cr, pn as ct, xr as d, it as dn, M as dr, dn as dt, tt as en, ue as er, yn as et, br as f, st as fn, N as fr, un as ft, _r as g, Be as gn, E as gr, Zt as gt, mr as h, Ge as hn, j as hr, rn as ht, jr as i, lt as in, L as ir, Cn as it, Yn as j, Pe as jn, T as jr, Vt as jt, Qn as k, Ne as kn, g as kr, Ht as kt, wr as l, at as ln, k as lr, ln as lt, gr as m, dt as mn, A as mr, nn as mt, kr as n, $e as nn, P as nr, Sn as nt, Or as o, rt as on, z as or, gn as ot, hr as p, ct as pn, D as pr, hn as pt, Mn as q, G as qn, Ct as qt, Dr as r, et as rn, I as rr, bn as rt, Cr as s, mt as sn, B as sr, mn as st, Nr as t, ft as tn, V as tr, vn as tt, yr as u, ot as un, O as ur, fn as ut, Q as v, Ve as vn, m as vr, Jt as vt, nr as w, Re as wn, y as wr, en as wt, ar as x, ze as xn, ie as xr, Yt as xt, cr as y, We as yn, re as yr, on as yt, Vn as z, ye as zn, Lt as zt };
