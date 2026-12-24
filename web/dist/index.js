import { Accordion as e } from "@base-ui/react/accordion";
import { i as t, n, r, t as i } from "./tokenize-zJKrmxGa.js";
import { $D as a, $b as o, AD as s, AE as c, BC as l, CC as u, DO as d, DS as f, Dw as p, ET as m, Eb as h, GD as g, ID as _, LC as v, LD as y, LE as b, NC as x, NE as S, Nw as C, Qw as w, RE as T, TC as E, TO as D, Tw as O, VD as k, Xw as A, YT as j, Yb as M, ZE as N, _D as ee, bC as P, bb as te, bw as ne, dD as re, dE as ie, dO as ae, fO as oe, gE as se, gT as ce, hD as le, hw as ue, iE as de, jD as fe, ow as pe, qD as me, qw as he, sC as ge, tE as _e, tS as et, uO as tt, wD as nt, wx as rt, yD as it, yO as at, yT as ot, zD as st, zT as ct } from "./icons-By2mDXMo.js";
import { Children as lt, createContext as ut, memo as dt, useCallback as ft, useContext as pt, useEffect as F, useId as mt, useImperativeHandle as ht, useLayoutEffect as gt, useMemo as _t, useRef as I, useState as L } from "react";
import { Fragment as R, jsx as z, jsxs as B } from "react/jsx-runtime";
import { AlertDialog as en } from "@base-ui/react/alert-dialog";
import { Tooltip as tn } from "@base-ui/react/tooltip";
import { Slider as nn } from "@base-ui/react/slider";
import { NumberField as rn } from "@base-ui/react/number-field";
import { Field as an } from "@base-ui/react/field";
import { Autocomplete as V } from "@base-ui/react/autocomplete";
import { Avatar as on } from "@base-ui/react/avatar";
import { n as sn, o as cn, t as ln } from "./backdrop-BcF6iIIq.js";
import { Menu as un } from "@base-ui/react/menu";
import { Checkbox as dn } from "@base-ui/react/checkbox";
import { PreviewCard as fn } from "@base-ui/react/preview-card";
import { Collapsible as H } from "@base-ui/react/collapsible";
import { Switch as pn } from "@base-ui/react/switch";
import { Popover as mn } from "@base-ui/react/popover";
import { Input as hn } from "@base-ui/react/input";
import { Dialog as U } from "@base-ui/react/dialog";
import { ContextMenu as gn } from "@base-ui/react/context-menu";
import { Separator as _n } from "@base-ui/react/separator";
import { Drawer as er } from "@base-ui/react/drawer";
import { createPortal as tr } from "react-dom";
import { Radio as nr } from "@base-ui/react/radio";
import { RadioGroup as rr } from "@base-ui/react/radio-group";
import { Menubar as ir } from "@base-ui/react/menubar";
import { Meter as ar } from "@base-ui/react/meter";
import { Combobox as W } from "@base-ui/react/combobox";
import { NavigationMenu as or } from "@base-ui/react/navigation-menu";
import { OTPField as sr } from "@base-ui/react/otp-field";
import { Progress as cr } from "@base-ui/react/progress";
import { ScrollArea as lr } from "@base-ui/react/scroll-area";
import { Select as ur } from "@base-ui/react/select";
import { Tabs as dr } from "@base-ui/react/tabs";
import { Toast as fr } from "@base-ui/react/toast";
import { Toolbar as pr } from "@base-ui/react/toolbar";
// src/components/icon/Icon.tsx
function G({ icon: e, size: n = 16, variant: r, label: i, className: a, ...o }) {
	let { line: s, solid: c } = d(e, `iro-icon-${mt().replace(/:/g, "")}`);
	return /* @__PURE__ */ B("svg", {
		viewBox: "0 0 24 24",
		width: n,
		height: n,
		fill: "none",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		focusable: "false",
		role: i ? "img" : void 0,
		"aria-label": i,
		"aria-hidden": !i || void 0,
		className: t("iro-icon", a),
		"data-icon": e.name,
		"data-variant": r,
		...o,
		children: [/* @__PURE__ */ z("g", {
			className: "iro-icon-line",
			dangerouslySetInnerHTML: { __html: s }
		}), /* @__PURE__ */ z("g", {
			className: "iro-icon-solid",
			dangerouslySetInnerHTML: { __html: c }
		})]
	});
}
// src/components/shared/glyphs.tsx
var K = (e) => () => /* @__PURE__ */ z(G, {
	icon: e,
	size: "1em",
	className: "iro-glyph"
}), mr = K(s), hr = K(_), gr = K(st), q = K(re), _r = K(ee), ei = K(le), ti = K(it), ni = K(nt), ri = K(_e), ii = K(c), ai = K(fe), oi = K(l), si = K(x), ci = K(v), li = K(E), ui = K(u), di = K(D), fi = K(N), pi = K(a), mi = K(k), hi = K(g), gi = K(me), _i = K(y), ea = K(ot), ta = K(ge), na = K(tt), ra = K(b), ia = K(T), aa = K(ct), oa = K(ue), sa = K(ie), ca = K(S), la = K(ne), ua = K(P), da = K(p), fa = K(C), pa = K(A), ma = K(w), ha = K(m);
// src/components/accordion/Accordion.tsx
function ga({ items: n, multiple: r = !1, value: i, defaultValue: a, onValueChange: o, className: s }) {
	return /* @__PURE__ */ z(e.Root, {
		multiple: r,
		value: i,
		defaultValue: a,
		onValueChange: o ? (e) => o(e) : void 0,
		className: t("iro-accordion", s),
		children: n.map((t) => /* @__PURE__ */ B(e.Item, {
			value: t.value,
			disabled: t.disabled,
			className: "iro-accordion-item",
			children: [/* @__PURE__ */ z(e.Header, {
				className: "iro-accordion-header",
				children: /* @__PURE__ */ B(e.Trigger, {
					className: "iro-accordion-trigger",
					children: [/* @__PURE__ */ z("span", {
						className: "iro-accordion-title",
						children: t.title
					}), /* @__PURE__ */ z(q, {})]
				})
			}), /* @__PURE__ */ z(e.Panel, {
				className: "iro-accordion-panel",
				children: /* @__PURE__ */ z("div", {
					className: "iro-accordion-body",
					children: t.content
				})
			})]
		}, t.value))
	});
}
// src/root/IroRoot.tsx
var _a = ut(null);
function J() {
	return pt(_a);
}
function eo({ styleName: e, theme: t, accent: n, motion: r, contrast: i, font: a, className: o, style: s, children: c, ...l }) {
	let [u, d] = L(null), f = [
		e,
		t,
		n,
		i
	].join(), p = I(f);
	return gt(() => {
		p.current !== f && (p.current = f, u?.parentElement && function(e) {
			e.setAttribute("data-iro-switching", ""), e.getBoundingClientRect(), e.removeAttribute("data-iro-switching");
		}(u.parentElement));
	}, [f, u]), /* @__PURE__ */ B("div", {
		"data-iro-style": e,
		"data-iro-theme": t,
		"data-iro-accent": n,
		"data-iro-motion": r,
		"data-iro-contrast": i,
		className: ["iro-root", o].filter(Boolean).join(" "),
		style: a ? {
			"--iro-font-ui": a,
			...s
		} : s,
		...l,
		children: [/* @__PURE__ */ z(_a, {
			value: u,
			children: c
		}), /* @__PURE__ */ z("div", {
			ref: d,
			className: "iro-root-layer"
		})]
	});
}
// src/components/spinner/Spinner.tsx
var to = /* @__PURE__ */ B("svg", {
	viewBox: "0 0 24 24",
	fill: "none",
	"aria-hidden": "true",
	children: [/* @__PURE__ */ z("circle", {
		cx: "12",
		cy: "12",
		r: "9",
		stroke: "currentColor",
		strokeOpacity: "0.25",
		strokeWidth: "2.5"
	}), /* @__PURE__ */ z("path", {
		d: "M21 12a9 9 0 0 0-9-9",
		stroke: "currentColor",
		strokeWidth: "2.5",
		strokeLinecap: "round"
	})]
});
function no({ label: e, className: n, ...r }) {
	return e ? /* @__PURE__ */ z("span", {
		className: t("iro-spinner", n),
		role: "status",
		"aria-label": e,
		...r,
		children: to
	}) : /* @__PURE__ */ z("span", {
		className: t("iro-spinner", n),
		"aria-hidden": "true",
		...r,
		children: to
	});
}
// src/components/button/Button.tsx
function Y({ variant: e = "secondary", fill: n, ink: r = "var(--iro-on-accent)", size: i = "md", icon: a, iconEnd: o, loading: s = !1, pressed: c, tone: l = "accent", invalid: u, disabled: d, type: f = "button", className: p, style: m, children: h, ...g }) {
	return /* @__PURE__ */ B("button", {
		type: f,
		disabled: d || s,
		"aria-pressed": c,
		"aria-invalid": u || void 0,
		"aria-busy": s || void 0,
		"data-variant": n ? "fill" : e,
		"data-size": i,
		"data-tone": l === "accent" ? void 0 : l,
		className: t("iro-button", p),
		style: n ? {
			"--button-fill": n,
			"--button-ink": r,
			...m
		} : m,
		...g,
		children: [
			s ? /* @__PURE__ */ z(no, {}) : a,
			h,
			o ? /* @__PURE__ */ z("span", {
				className: "iro-button-end",
				children: o
			}) : null
		]
	});
}
// src/components/alert-dialog/AlertDialog.tsx
function ro({ title: e, description: n, confirmLabel: r, cancelLabel: i = "Cancel", onConfirm: a, tone: o = "danger", trigger: s, open: c, onOpenChange: l, className: u }) {
	let d = J(), [f, p] = L(!1), [m, h] = L(!1), g = (e) => {
		p(e), l?.(e);
	};
	return /* @__PURE__ */ B(en.Root, {
		open: c ?? f,
		onOpenChange: (e) => m || g(e),
		children: [s ? /* @__PURE__ */ z(en.Trigger, { render: s }) : null, /* @__PURE__ */ B(en.Portal, {
			container: d,
			children: [/* @__PURE__ */ z(en.Backdrop, { className: "iro-dialog-backdrop" }), /* @__PURE__ */ B(en.Popup, {
				className: t("iro-dialog", "iro-alert-dialog", u),
				"data-size": "sm",
				children: [
					/* @__PURE__ */ z(en.Title, {
						className: "iro-dialog-title iro-alert-dialog-title",
						children: e
					}),
					n ? /* @__PURE__ */ z(en.Description, {
						className: "iro-alert-dialog-description",
						children: n
					}) : null,
					/* @__PURE__ */ B("footer", {
						className: "iro-alert-dialog-actions",
						children: [/* @__PURE__ */ z(en.Close, { render: /* @__PURE__ */ z(Y, {
							disabled: m,
							children: i
						}) }), /* @__PURE__ */ z(Y, {
							variant: o === "danger" ? "danger" : "primary",
							loading: m,
							onClick: () => {
								let e = a();
								if (!(e instanceof Promise)) return g(!1);
								h(!0), e.then(() => {
									h(!1), g(!1);
								}, (e) => {
									h(!1), reportError(e);
								});
							},
							children: r
						})]
					})
				]
			})]
		})]
	});
}
// src/components/kbd/Kbd.tsx
function io({ onFill: e, className: n, ...r }) {
	return /* @__PURE__ */ z("kbd", {
		className: t("iro-kbd", n),
		"data-on-fill": e || void 0,
		...r
	});
}
// src/components/tooltip/Tooltip.tsx
var ao = 6;
function oo({ content: e, children: n, side: r = "top", delay: i = 500, disabled: a, className: o }) {
	let s = J();
	return /* @__PURE__ */ B(tn.Root, {
		disabled: a,
		onOpenChange: (e, t) => t.reason === "escape-key" && t.allowPropagation(),
		children: [/* @__PURE__ */ z(tn.Trigger, {
			delay: i,
			render: n
		}), /* @__PURE__ */ z(tn.Portal, {
			container: s,
			children: /* @__PURE__ */ z(tn.Positioner, {
				side: r,
				sideOffset: ao,
				className: "iro-positioner iro-positioner-gap",
				children: /* @__PURE__ */ z(tn.Popup, {
					className: t("iro-popup", "iro-tooltip", o),
					children: e
				})
			})
		})]
	});
}
// src/components/icon-button/IconButton.tsx
function X({ icon: e, label: n, shortcut: r, tooltip: i = !0, variant: a = "ghost", size: o = "md", active: s, loading: c = !1, badge: l, disabled: u, type: d = "button", className: f, ...p }) {
	let m = /* @__PURE__ */ B("button", {
		type: d,
		"aria-label": n,
		"aria-pressed": s,
		"aria-busy": c || void 0,
		disabled: u || c,
		"data-variant": a,
		"data-size": o,
		"data-badge": l ? "" : void 0,
		className: t("iro-icon-button", f),
		...p,
		children: [c ? /* @__PURE__ */ z(no, {}) : e, l]
	});
	return i ? /* @__PURE__ */ z(oo, {
		content: /* @__PURE__ */ B(R, { children: [n, r ? /* @__PURE__ */ z(io, { children: r }) : null] }),
		children: m
	}) : m;
}
// src/components/app-sidebar/AppSidebar.tsx
function so({ item: e, current: t, collapsed: n }) {
	let r = /* @__PURE__ */ B(R, { children: [
		/* @__PURE__ */ z("span", {
			className: "iro-app-sidebar-icon",
			children: e.icon
		}),
		/* @__PURE__ */ z("span", {
			className: "iro-app-sidebar-label",
			children: e.label
		}),
		e.badge === void 0 ? null : /* @__PURE__ */ z("span", {
			className: "iro-app-sidebar-badge",
			children: e.badge
		})
	] }), i = {
		className: "iro-app-sidebar-item",
		"aria-current": t ? "page" : void 0
	}, a = e.href ? /* @__PURE__ */ z("a", {
		...i,
		href: e.href,
		onClick: e.onClick ? (t) => {
			t.preventDefault(), e.onClick?.();
		} : void 0,
		children: r
	}) : /* @__PURE__ */ z("button", {
		type: "button",
		...i,
		onClick: e.onClick,
		children: r
	});
	return n ? /* @__PURE__ */ z(oo, {
		content: e.label,
		side: "right",
		delay: 0,
		children: a
	}) : a;
}
function co({ sections: e, current: n, header: r, footer: i, collapsed: a = !1, onCollapsedChange: o, collapseLabel: s = "Fold the sidebar", className: c, "aria-label": l = "Main", ...u }) {
	return /* @__PURE__ */ B("nav", {
		"aria-label": l,
		"data-collapsed": a || void 0,
		className: t("iro-app-sidebar", c),
		...u,
		children: [
			r ? /* @__PURE__ */ z("div", {
				className: "iro-app-sidebar-header",
				children: r
			}) : null,
			/* @__PURE__ */ z("div", {
				className: "iro-app-sidebar-sections",
				children: e.map((e, t) => /* @__PURE__ */ B("div", {
					className: "iro-app-sidebar-section",
					children: [e.title ? /* @__PURE__ */ z("span", {
						className: "iro-app-sidebar-title",
						children: e.title
					}) : null, /* @__PURE__ */ z("ul", { children: e.items.map((e) => /* @__PURE__ */ z("li", { children: /* @__PURE__ */ z(so, {
						item: e,
						current: e.id === n,
						collapsed: a
					}) }, e.id)) })]
				}, e.title ?? t))
			}),
			i || o ? /* @__PURE__ */ B("div", {
				className: "iro-app-sidebar-footer",
				children: [i, o ? /* @__PURE__ */ z(X, {
					size: "sm",
					icon: /* @__PURE__ */ z(G, { icon: f }),
					label: s,
					active: a,
					onClick: () => o(!a),
					className: "iro-app-sidebar-fold"
				}) : null]
			}) : null
		]
	});
}
// src/components/progress-ring/ProgressRing.tsx
var lo = 8, uo = 2 * Math.PI * lo;
function fo({ value: e, size: n = 20, label: r, className: i }) {
	let a = Math.min(Math.max(e, 0), 1), o = r ? {
		role: "progressbar",
		"aria-label": r,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": Math.round(a * 100)
	} : { "aria-hidden": !0 };
	return /* @__PURE__ */ z("span", {
		...o,
		className: t("iro-progress-ring", i),
		style: { "--ring-gap": uo * (1 - a) },
		children: /* @__PURE__ */ B("svg", {
			viewBox: "0 0 20 20",
			width: n,
			height: n,
			"aria-hidden": "true",
			children: [/* @__PURE__ */ z("circle", {
				className: "iro-progress-ring-track",
				cx: "10",
				cy: "10",
				r: lo
			}), /* @__PURE__ */ z("circle", {
				className: "iro-progress-ring-fill",
				cx: "10",
				cy: "10",
				r: lo,
				strokeDasharray: uo
			})]
		})
	});
}
// src/components/attachment/bytes.ts
var po = [
	"B",
	"KB",
	"MB",
	"GB",
	"TB"
];
function mo(e) {
	let t = Math.max(0, e), n = 0;
	for (; t >= 1e3 && n < po.length - 1;) t /= 1e3, n += 1;
	return `${n === 0 || t >= 10 ? Math.round(t) : Math.round(t * 10) / 10} ${po[n]}`;
}
// src/components/attachment/Attachment.tsx
function ho({ name: e, size: n, kind: r, preview: i, icon: a, status: o, progress: s = 0, onRemove: c, removeLabel: l, className: u }) {
	let d = o === "error" ? "Upload failed" : [r, n === void 0 ? "" : mo(n)].filter(Boolean).join(" · ");
	return /* @__PURE__ */ B("div", {
		"data-status": o,
		className: t("iro-attachment", u),
		children: [
			/* @__PURE__ */ B("span", {
				className: "iro-attachment-thumb",
				children: [i ? /* @__PURE__ */ z("img", {
					src: i,
					alt: ""
				}) : a ?? /* @__PURE__ */ z(G, { icon: rt }), o === "uploading" ? /* @__PURE__ */ z("span", {
					className: "iro-attachment-progress",
					children: /* @__PURE__ */ z(fo, {
						value: s,
						size: 22,
						label: `Uploading ${e}`
					})
				}) : null]
			}),
			/* @__PURE__ */ B("span", {
				className: "iro-attachment-text",
				children: [/* @__PURE__ */ z("span", {
					className: "iro-attachment-name",
					title: e,
					children: e
				}), d ? /* @__PURE__ */ z("span", {
					className: "iro-attachment-meta",
					children: d
				}) : null]
			}),
			c ? /* @__PURE__ */ z(X, {
				size: "sm",
				icon: /* @__PURE__ */ z(ai, {}),
				label: l ?? `Remove ${e}`,
				tooltip: !1,
				onClick: c,
				className: "iro-attachment-remove"
			}) : null
		]
	});
}
// src/components/number-field/exp.ts
var go = (e, t, n) => Math.min(Math.max(e, t), n);
function _o(e) {
	let t = e.trim().replace(",", ".");
	if (!/^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)) return null;
	let n = Number(t);
	return Number.isFinite(n) ? n : null;
}
function es(e) {
	return Number(e.toPrecision(6)).toLocaleString("en-US", {
		useGrouping: !1,
		maximumFractionDigits: 20
	});
}
function ts(e, t) {
	let n = "";
	for (let r of e.replace(/,/g, ".").replace(/E/g, "e")) {
		let e = !n.includes("e");
		(r >= "0" && r <= "9" || r === "." && e && !n.includes(".") || r === "-" && t < 0 && n === "" || r === "e" && e && /\d\.?$/.test(n) || (r === "-" || r === "+") && n.endsWith("e")) && (n += r);
	}
	return n;
}
function ns(e) {
	let t = Number(e.toPrecision(4));
	return t === 0 || Math.abs(t) >= 1 ? null : t.toExponential();
}
function rs(e, t, n, r, i = !1) {
	if (i) return go(Number((e * (t > 0 ? 10 : .1)).toPrecision(4)), n, r);
	if (e <= 0) return go(t > 0 ? Math.max(n, 1e-6) : 0, n, r);
	let a = Math.floor(Math.log10(e) + 1e-9), o = e / 10 ** a, s = t > 0 ? Math.floor(o + 1e-9) + 1 : Math.ceil(o - 1e-9) - 1;
	return s >= 10 ? (s = 1, a += 1) : s < 1 && (s = 9, --a), go(Number((s * 10 ** a).toPrecision(4)), n, r);
}
// src/components/number-field/ExpField.tsx
function is({ value: e, onChange: n, min: r, max: i, size: a, disabled: o, invalid: s, unit: c, id: l, name: u, className: d, "aria-label": f, decrementLabel: p, incrementLabel: m, stepIcons: h }) {
	let g = e ?? r, [_, v] = L(es(g)), [y, b] = L(!1), x = I(null), S = I(!1), C = I(!1), w = (e, t) => {
		let a = rs(g, e, r, i, t);
		v(es(a)), n(a);
	}, T = I(w);
	T.current = w, F(() => {
		y || v(es(g));
	}, [g, y]), F(() => {
		let e = x.current;
		if (!e) return;
		let t = (t) => {
			document.activeElement === e && (t.preventDefault(), T.current(t.deltaY < 0 ? 1 : -1, t.shiftKey));
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, []);
	let E = () => {
		let e = _o(_);
		e === null ? v(es(g)) : n(Math.min(Math.max(Number(e.toPrecision(6)), r), i));
	}, D = (e) => {
		e.key === "Enter" && e.currentTarget.blur(), e.key === "Escape" && (C.current = !0, e.currentTarget.blur()), (e.key === "ArrowUp" || e.key === "ArrowDown") && (e.preventDefault(), w(e.key === "ArrowUp" ? 1 : -1, e.shiftKey));
	}, O = (e) => /* @__PURE__ */ z("button", {
		type: "button",
		tabIndex: -1,
		className: "iro-number-field-step",
		"data-step": e ? "inc" : "dec",
		"aria-label": e ? m : p,
		disabled: o || (e ? g >= i : g <= r),
		onClick: (t) => w(e ? 1 : -1, t.shiftKey),
		children: h(e)
	});
	return /* @__PURE__ */ B("span", {
		className: t("iro-number-field", d),
		"data-size": a,
		"data-invalid": s || void 0,
		"data-disabled": o || void 0,
		children: [/* @__PURE__ */ z("span", {
			className: "iro-number-field-exp",
			"aria-hidden": "true",
			children: ns(g)
		}), /* @__PURE__ */ B("span", {
			className: "iro-number-field-group",
			children: [
				O(!1),
				/* @__PURE__ */ z(an.Control, { render: /* @__PURE__ */ z("input", {
					ref: x,
					id: l,
					name: u,
					role: "spinbutton",
					inputMode: "decimal",
					autoComplete: "off",
					"aria-label": f,
					"aria-invalid": s || void 0,
					"aria-valuemin": r,
					"aria-valuemax": i,
					"aria-valuenow": g,
					"aria-valuetext": ns(g) ?? es(g),
					className: "iro-number-field-input",
					value: y ? _ : es(g),
					disabled: o,
					onChange: (e) => v(ts(e.target.value, r)),
					onPointerDown: () => {
						S.current = !0;
					},
					onFocus: (e) => {
						b(!0), v(es(g)), S.current || e.currentTarget.select(), S.current = !1;
					},
					onBlur: () => {
						b(!1), C.current ? v(es(g)) : E(), C.current = !1;
					},
					onKeyDown: D
				}) }),
				c ? /* @__PURE__ */ z("span", {
					className: "iro-number-field-unit",
					children: c
				}) : null,
				O(!0)
			]
		})]
	});
}
// src/components/number-field/NumberField.tsx
var as = { useGrouping: !1 };
function os({ up: e }) {
	return /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("span", {
		className: "iro-number-field-sign",
		children: z(e ? gr : hr, {})
	}), /* @__PURE__ */ z("span", {
		className: "iro-number-field-arrow",
		children: z(e ? ti : q, {})
	})] });
}
function ss({ value: e, defaultValue: n, onValueChange: r, min: i, max: a, step: o, largeStep: s, format: c, size: l = "md", disabled: u, required: d, invalid: f, name: p, id: m, className: h, "aria-label": g, decrementLabel: _ = "Decrease", incrementLabel: v = "Increase", unit: y, exp: b = !1 }) {
	let [x, S] = L(n ?? null), C = e === void 0 ? x : e, w = (t) => {
		e === void 0 && S(t), r?.(t);
	};
	return b ? /* @__PURE__ */ z(is, {
		value: C,
		onChange: w,
		min: i ?? 0,
		max: a ?? 1e400,
		size: l,
		disabled: u,
		invalid: f,
		unit: y,
		id: m,
		name: p,
		className: h,
		"aria-label": g,
		decrementLabel: _,
		incrementLabel: v,
		stepIcons: (e) => /* @__PURE__ */ z(os, { up: e })
	}) : /* @__PURE__ */ z(rn.Root, {
		value: C,
		onValueChange: (e) => w(e),
		min: i,
		max: a,
		step: o,
		largeStep: s,
		format: c ?? as,
		disabled: u,
		required: d,
		name: p,
		id: m,
		allowWheelScrub: !0,
		"data-size": l,
		"data-invalid": f || void 0,
		className: t("iro-number-field", h),
		children: /* @__PURE__ */ B(rn.Group, {
			className: "iro-number-field-group",
			children: [
				/* @__PURE__ */ z(rn.Decrement, {
					className: "iro-number-field-step",
					"data-step": "dec",
					"aria-label": _,
					children: /* @__PURE__ */ z(os, { up: !1 })
				}),
				/* @__PURE__ */ z(rn.Input, {
					className: "iro-number-field-input",
					"aria-label": g,
					"aria-invalid": f || void 0
				}),
				y ? /* @__PURE__ */ z("span", {
					className: "iro-number-field-unit",
					children: y
				}) : null,
				/* @__PURE__ */ z(rn.Increment, {
					className: "iro-number-field-step",
					"data-step": "inc",
					"aria-label": v,
					children: /* @__PURE__ */ z(os, { up: !0 })
				})
			]
		})
	});
}
// src/components/shared/number.ts
function cs(e, { min: t, max: n, step: r }) {
	let i = t + Math.round((e - t) / r) * r, a = Math.min(Math.max(i, t), n), o = (String(r).split(".")[1] ?? "").length;
	return Number(a.toFixed(o));
}
function ls(e, t) {
	let n = Number.parseFloat(e.trim().replace(",", "."));
	return Number.isFinite(n) ? cs(n, t) : null;
}
// src/components/slider/Slider.tsx
var us = ut({});
function ds({ children: e, ...t }) {
	return /* @__PURE__ */ z(us.Provider, {
		value: t,
		children: e
	});
}
function fs({ value: e, defaultValue: n, onValueChange: r, onValueCommit: i, min: a = 0, max: o = 100, step: s = 1, largeStep: c, label: l, format: u = String, resetValue: d, marks: f, unit: p, tone: m = "accent", size: h, field: g, disabled: _, className: v, "aria-label": y }) {
	let b = pt(us), x = h ?? b.size ?? "md", S = g ?? b.field ?? !1, [C, w] = L(n ?? a), [T, E] = L(!1), D = e ?? C, O = (t) => {
		e === void 0 && w(t), r?.(t);
	}, k = (e) => {
		O(e), i?.(e);
	}, A = (e) => {
		E(!1);
		let t = ls(e, {
			min: a,
			max: o,
			step: s
		});
		t !== null && k(t);
	}, j = (e) => {
		e.key === "Enter" && A(e.currentTarget.value), e.key === "Escape" && E(!1);
	}, M = (e) => (e - a) / (o - a) * 100;
	return /* @__PURE__ */ B(nn.Root, {
		value: D,
		onValueChange: (e) => O(e),
		onValueCommitted: (e) => i?.(e),
		min: a,
		max: o,
		step: s,
		largeStep: c,
		disabled: _,
		"data-size": x,
		"data-tone": m === "accent" ? void 0 : m,
		className: t("iro-slider", v),
		children: [l ? /* @__PURE__ */ B("div", {
			className: "iro-slider-header",
			children: [/* @__PURE__ */ z(nn.Label, {
				className: "iro-slider-label",
				children: l
			}), S ? /* @__PURE__ */ z(ss, {
				value: D,
				onValueChange: (e) => e !== null && k(e),
				min: a,
				max: o,
				step: s,
				unit: p,
				size: "sm",
				disabled: _,
				"aria-label": typeof l == "string" ? `${l} value` : "Value",
				className: "iro-slider-field"
			}) : T ? /* @__PURE__ */ z("input", {
				ref: (e) => {
					e?.focus(), e?.select();
				},
				className: "iro-slider-input",
				defaultValue: String(D),
				inputMode: "decimal",
				"aria-label": "Type a value",
				onBlur: (e) => A(e.currentTarget.value),
				onKeyDown: j
			}) : /* @__PURE__ */ B("button", {
				type: "button",
				className: "iro-slider-value",
				disabled: _,
				onClick: () => E(!0),
				"aria-label": `${u(D)}${p ?? ""}, click to type a value`,
				children: [u(D), p ? /* @__PURE__ */ z("span", {
					className: "iro-slider-unit",
					children: p
				}) : null]
			})]
		}) : null, /* @__PURE__ */ z(nn.Control, {
			className: "iro-slider-control",
			onDoubleClick: d === void 0 || _ ? void 0 : () => k(d),
			children: /* @__PURE__ */ B(nn.Track, {
				className: "iro-slider-track",
				children: [
					f?.map((e) => /* @__PURE__ */ z("span", {
						className: "iro-slider-mark",
						style: { left: `${M(e)}%` },
						"aria-hidden": "true"
					}, e)),
					/* @__PURE__ */ z(nn.Indicator, { className: "iro-slider-indicator" }),
					/* @__PURE__ */ z(nn.Thumb, {
						className: "iro-slider-thumb",
						"aria-label": l ? void 0 : y
					})
				]
			})
		})]
	});
}
// src/components/audio-player/clock.ts
function ps(e) {
	let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0, n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = String(t % 60).padStart(2, "0");
	return n > 0 ? `${n}:${String(r).padStart(2, "0")}:${i}` : `${r}:${i}`;
}
// src/components/audio-player/AudioPlayer.tsx
function ms({ src: e, title: n, subtitle: r, onTimeUpdate: i, audioRef: a, className: o }) {
	let s = I(null), [c, l] = L(!1), [u, d] = L(0), [f, p] = L(0), [m, h] = L(!1);
	return ht(a, () => s.current, []), /* @__PURE__ */ B("div", {
		"data-playing": c || void 0,
		className: t("iro-audio-player", o),
		children: [
			/* @__PURE__ */ z("audio", {
				ref: s,
				src: e,
				preload: "metadata",
				onPlay: () => l(!0),
				onPause: () => l(!1),
				onLoadedMetadata: (e) => p(e.currentTarget.duration),
				onDurationChange: (e) => p(e.currentTarget.duration),
				onVolumeChange: (e) => h(e.currentTarget.muted),
				onTimeUpdate: (e) => {
					d(e.currentTarget.currentTime), i?.(e.currentTarget.currentTime);
				}
			}),
			/* @__PURE__ */ z(X, {
				variant: "primary",
				icon: z(c ? da : fa, {}),
				label: c ? "Pause" : "Play",
				tooltip: !1,
				onClick: () => s.current?.paused ? s.current.play() : s.current?.pause()
			}),
			/* @__PURE__ */ B("div", {
				className: "iro-audio-player-main",
				children: [n ? /* @__PURE__ */ B("div", {
					className: "iro-audio-player-head",
					children: [/* @__PURE__ */ z("span", {
						className: "iro-audio-player-title",
						children: n
					}), r ? /* @__PURE__ */ z("span", {
						className: "iro-audio-player-subtitle",
						children: r
					}) : null]
				}) : null, /* @__PURE__ */ B("div", {
					className: "iro-audio-player-track",
					children: [
						/* @__PURE__ */ z("span", {
							className: "iro-audio-player-time",
							children: ps(u)
						}),
						/* @__PURE__ */ z(fs, {
							"aria-label": "Seek",
							min: 0,
							max: Number.isFinite(f) && f > 0 ? f : 1,
							step: .1,
							value: Math.min(u, f || 0),
							disabled: !f,
							onValueChange: (e) => {
								s.current && (s.current.currentTime = e), d(e);
							}
						}),
						/* @__PURE__ */ z("span", {
							className: "iro-audio-player-time",
							children: ps(f)
						})
					]
				})]
			}),
			/* @__PURE__ */ z(X, {
				icon: z(m ? ma : pa, {}),
				label: m ? "Unmute" : "Mute",
				size: "sm",
				onClick: () => {
					s.current && (s.current.muted = !s.current.muted);
				}
			})
		]
	});
}
// src/components/select/options.ts
function hs(e) {
	if (!e.some((e) => e.group)) return null;
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = n.group ?? "";
		t.set(e, [...t.get(e) ?? [], n]);
	}
	return [...t].map(([e, t]) => ({
		value: e,
		items: t
	}));
}
function gs(e, t) {
	let { data: n, inputType: r } = t;
	return r?.startsWith("delete") ? "" : n ?? e;
}
function _s(e, t) {
	let n = e.toLowerCase();
	return t.toLowerCase().split(/\s+/).filter(Boolean).every((e) => n.includes(e));
}
// src/components/autocomplete/Autocomplete.tsx
var ec = 4;
function tc({ value: e, onValueChange: n, suggestions: r, placeholder: i, start: a, emptyText: o, size: s = "md", disabled: c, invalid: l, id: u, className: d, "aria-label": f }) {
	let p = J();
	return /* @__PURE__ */ B(V.Root, {
		items: r,
		value: e,
		onValueChange: (e) => n(e),
		filter: (e, t) => _s(e, t),
		disabled: c,
		children: [/* @__PURE__ */ B(V.InputGroup, {
			className: t("iro-text-field", "iro-autocomplete", d),
			"data-size": s,
			"data-invalid": l || void 0,
			children: [a ? /* @__PURE__ */ z("span", {
				className: "iro-text-field-slot",
				children: a
			}) : null, /* @__PURE__ */ z(V.Input, {
				className: "iro-text-field-input",
				placeholder: i,
				id: u,
				"aria-label": f,
				"aria-invalid": l || void 0
			})]
		}), /* @__PURE__ */ z(V.Portal, {
			container: p,
			children: /* @__PURE__ */ z(V.Positioner, {
				sideOffset: ec,
				align: "start",
				className: "iro-positioner",
				children: /* @__PURE__ */ B(V.Popup, {
					className: "iro-popup iro-autocomplete-popup",
					children: [o ? /* @__PURE__ */ z(V.Empty, { children: /* @__PURE__ */ z("div", {
						className: "iro-popup-empty",
						children: o
					}) }) : null, /* @__PURE__ */ z(V.List, {
						className: "iro-popup-list",
						children: (e) => /* @__PURE__ */ z(V.Item, {
							value: e,
							className: "iro-option",
							children: /* @__PURE__ */ z("span", {
								className: "iro-option-label",
								children: e
							})
						}, e)
					})]
				})
			})
		})]
	});
}
function nc({ name: e, src: n, color: r = "blue", size: i = 32, ring: a, shape: o = "circle", className: s }) {
	return /* @__PURE__ */ B(on.Root, {
		role: "img",
		"aria-label": e,
		"data-ring": a && o === "circle" || void 0,
		"data-shape": o,
		className: t("iro-avatar", s),
		style: {
			"--avatar-size": `${i}px`,
			"--avatar-color": `var(--iro-${r})`,
			"--avatar-ink": `var(--iro-${r}-ink)`
		},
		children: [n ? /* @__PURE__ */ z(on.Image, {
			src: n,
			alt: "",
			className: "iro-avatar-image"
		}) : null, /* @__PURE__ */ z(on.Fallback, {
			className: "iro-avatar-initials",
			"aria-hidden": "true",
			children: e.trim().split(/\s+/).slice(0, 2).map((e) => e[0]?.toUpperCase() ?? "").join("") || "?"
		})]
	});
}
// src/components/avatar-group/AvatarGroup.tsx
function rc({ people: e, max: n = 4, size: r = 28, label: i, className: a, style: o, ...s }) {
	let c = e.length > n + 1 ? e.slice(0, n) : e, l = e.slice(c.length), u = e.map(({ name: e }) => e).join(", ");
	return /* @__PURE__ */ B("div", {
		role: "group",
		"aria-label": i ?? u,
		className: t("iro-avatar-group", a),
		style: {
			"--avatar-size": `${r}px`,
			...o
		},
		...s,
		children: [c.map((e) => /* @__PURE__ */ z(nc, {
			name: e.name,
			src: e.src,
			color: e.color,
			size: r
		}, e.name)), l.length > 0 ? /* @__PURE__ */ z(oo, {
			content: l.map(({ name: e }) => e).join(", "),
			children: /* @__PURE__ */ B("span", {
				className: "iro-avatar-group-more",
				role: "img",
				"aria-label": `${l.length} more`,
				children: ["+", l.length]
			})
		}) : null]
	});
}
// src/components/backdrop/Backdrop.tsx
function ic({ liquid: e, aurora: n, mesh: r, spotlight: i, grid: a, paper: o, dust: s, rain: c, contours: l, ink: u, className: d, ...f }) {
	let p = I(null), m = JSON.stringify({
		liquid: e,
		aurora: n,
		mesh: r,
		spotlight: i,
		grid: a,
		paper: o,
		dust: s,
		rain: c,
		contours: l,
		ink: u
	}), h = I(m);
	return gt(() => {
		let e = p.current;
		return e ? ln(e, JSON.parse(h.current)) : void 0;
	}, []), gt(() => {
		p.current && sn(p.current, JSON.parse(m));
	}, [m]), /* @__PURE__ */ z("div", {
		ref: p,
		className: t("iro-backdrop", d),
		...f
	});
}
// src/components/badge/Badge.tsx
function ac({ tone: e = "neutral", icon: n, className: r, children: i, ...a }) {
	return /* @__PURE__ */ B("span", {
		className: t("iro-badge", r),
		"data-tone": e,
		...a,
		children: [n, i]
	});
}
// src/components/banner/Banner.tsx
var oc = {
	accent: null,
	info: /* @__PURE__ */ z(oi, {}),
	success: /* @__PURE__ */ z(si, {}),
	warning: /* @__PURE__ */ z(li, {}),
	danger: /* @__PURE__ */ z(ui, {})
};
function sc({ tone: e = "accent", icon: n, actions: r, onDismiss: i, dismissLabel: a = "Dismiss", className: o, children: s, ...c }) {
	let l = n ?? oc[e];
	return /* @__PURE__ */ B("div", {
		role: e === "danger" ? "alert" : "status",
		"data-tone": e,
		className: t("iro-banner", o),
		...c,
		children: [/* @__PURE__ */ B("div", {
			className: "iro-banner-content",
			children: [
				l ? /* @__PURE__ */ z("span", {
					className: "iro-banner-icon",
					children: l
				}) : null,
				/* @__PURE__ */ z("span", {
					className: "iro-banner-text",
					children: s
				}),
				r ? /* @__PURE__ */ z("span", {
					className: "iro-banner-actions",
					children: r
				}) : null
			]
		}), i ? /* @__PURE__ */ z(X, {
			size: "sm",
			icon: /* @__PURE__ */ z(ai, {}),
			label: a,
			tooltip: !1,
			onClick: i
		}) : null]
	});
}
// src/components/chart/Legend.tsx
function cc({ items: e, layout: t = "inline" }) {
	return /* @__PURE__ */ z("ul", {
		className: "iro-chart-legend",
		"data-layout": t,
		children: e.map(({ name: e, color: t, kind: n, value: r, share: i }) => /* @__PURE__ */ B("li", { children: [
			/* @__PURE__ */ z("span", {
				className: "iro-chart-key",
				"data-kind": n,
				style: { "--key": t }
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-chart-legend-name",
				children: e
			}),
			r === void 0 ? null : /* @__PURE__ */ z("span", {
				className: "iro-chart-legend-value",
				children: r
			}),
			i === void 0 ? null : /* @__PURE__ */ z("span", {
				className: "iro-chart-legend-share",
				children: i
			})
		] }, e))
	});
}
// src/components/chart/ChartFrame.tsx
var lc = dt(function({ label: e, table: t }) {
	return /* @__PURE__ */ z("div", {
		className: "iro-chart-table",
		children: /* @__PURE__ */ B("table", { children: [
			/* @__PURE__ */ z("caption", { children: e }),
			/* @__PURE__ */ z("thead", { children: /* @__PURE__ */ z("tr", { children: t.columns.map((e, t) => /* @__PURE__ */ z("th", {
				scope: "col",
				children: e
			}, e || t)) }) }),
			/* @__PURE__ */ z("tbody", { children: t.rows.map(([e, ...t], n) => /* @__PURE__ */ B("tr", { children: [/* @__PURE__ */ z("th", {
				scope: "row",
				children: e
			}), t.map((e, t) => /* @__PURE__ */ z("td", { children: e }, t))] }, n)) })
		] })
	});
});
function uc({ name: e, label: n, legend: r, legendLayout: i, table: a, className: o, children: s, ...c }) {
	return /* @__PURE__ */ B("figure", {
		className: t("iro-chart", `iro-${e}`, o),
		"aria-label": n,
		...c,
		children: [
			s,
			r && r.length > 0 ? /* @__PURE__ */ z(cc, {
				items: r,
				layout: i
			}) : null,
			/* @__PURE__ */ z(lc, {
				label: n,
				table: a
			})
		]
	});
}
// src/components/chart/Grid.tsx
function dc({ ticks: e, y: t, gutter: n, width: r, format: i }) {
	return e.map((e) => /* @__PURE__ */ B("g", { children: [/* @__PURE__ */ z("line", {
		className: "iro-chart-grid",
		x1: n,
		x2: r,
		y1: t(e),
		y2: t(e)
	}), /* @__PURE__ */ z("text", {
		className: "iro-chart-axis",
		x: n - 8,
		y: t(e),
		textAnchor: "end",
		dominantBaseline: "central",
		children: i(e)
	})] }, e));
}
// src/components/chart/paths.ts
var Z = (e) => Math.round(e * 100) / 100;
function fc(e) {
	let t = e.slice(1).map(([t, n], r) => (n - e[r][1]) / (t - e[r][0])), n = e.map((n, r) => r === 0 ? t[0] : r === e.length - 1 ? t[r - 1] : t[r - 1] * t[r] <= 0 ? 0 : (t[r - 1] + t[r]) / 2);
	return t.forEach((e, t) => {
		if (e === 0) {
			n[t] = 0, n[t + 1] = 0;
			return;
		}
		let r = n[t] / e, i = n[t + 1] / e, a = r * r + i * i;
		if (a > 9) {
			let o = 3 / Math.sqrt(a);
			n[t] = o * r * e, n[t + 1] = o * i * e;
		}
	}), n;
}
function pc(e, t = !1) {
	if (e.length === 0) return "";
	let [[n, r]] = e;
	if (!t || e.length < 3) return `M${Z(n)},${Z(r)}${e.slice(1).map(([e, t]) => `L${Z(e)},${Z(t)}`).join("")}`;
	let i = fc(e), a = e.slice(1).map(([t, n], r) => {
		let [a, o] = e[r], s = (t - a) / 3;
		return `C${Z(a + s)},${Z(o + i[r] * s)} ${Z(t - s)},${Z(n - i[r + 1] * s)} ${Z(t)},${Z(n)}`;
	});
	return `M${Z(n)},${Z(r)}${a.join("")}`;
}
function mc(e, t, n = !1) {
	if (e.length === 0) return "";
	let r = e[0][0], i = e[e.length - 1][0];
	return `${pc(e, n)}L${Z(i)},${Z(t)}L${Z(r)},${Z(t)}Z`;
}
function hc(e) {
	let t = [[]];
	for (let n of e) n ? t[t.length - 1].push(n) : t[t.length - 1].length > 0 && t.push([]);
	return t.filter((e) => e.length > 0);
}
function gc(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(i, n / 2, r / 2)), [s, c] = [e + n, t + r], l = `A${Z(o)},${Z(o)} 0 0 1`;
	return a === "top" ? `M${Z(e)},${Z(c)}V${Z(t + o)}${l} ${Z(e + o)},${Z(t)}H${Z(s - o)}${l} ${Z(s)},${Z(t + o)}V${Z(c)}Z` : a === "bottom" ? `M${Z(e)},${Z(t)}H${Z(s)}V${Z(c - o)}${l} ${Z(s - o)},${Z(c)}H${Z(e + o)}${l} ${Z(e)},${Z(c - o)}Z` : `M${Z(e)},${Z(t)}H${Z(s - o)}${l} ${Z(s)},${Z(t + o)}V${Z(c - o)}${l} ${Z(s - o)},${Z(c)}H${Z(e)}Z`;
}
function _c(e, t, n, r, i) {
	let a = (r) => [e + n * Math.sin(r * 2 * Math.PI), t - n * Math.cos(r * 2 * Math.PI)], [o, s] = a(r), [c, l] = a(Math.min(i, r + .9999)), u = +(i - r > .5);
	return `M${Z(o)},${Z(s)}A${Z(n)},${Z(n)} 0 ${u} 1 ${Z(c)},${Z(l)}`;
}
// src/components/chart/Readout.tsx
var el = 12;
function tl({ open: e, x: t, y: n = 0, width: r, title: i, rows: a }) {
	let o = t <= r / 2 ? {
		left: t + el,
		top: n
	} : {
		right: r - t + el,
		top: n
	};
	return /* @__PURE__ */ z("div", {
		className: "iro-chart-readout",
		role: "status",
		"data-open": e || void 0,
		style: o,
		children: e ? /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("span", {
			className: "iro-chart-readout-title",
			children: i
		}), a.map(({ name: e, value: t, color: n, kind: r }) => /* @__PURE__ */ B("span", {
			className: "iro-chart-readout-row",
			children: [
				/* @__PURE__ */ z("span", {
					className: "iro-chart-key",
					"data-kind": r,
					style: { "--key": n }
				}),
				/* @__PURE__ */ z("strong", { children: t }),
				/* @__PURE__ */ z("span", { children: e })
			]
		}, e))] }) : null
	});
}
// src/components/chart/scale.ts
var nl = [
	1,
	2,
	2.5,
	5,
	10
], rl = 50, il = 8, al = 7, ol = new Intl.NumberFormat(), sl = new Intl.NumberFormat(void 0, {
	notation: "compact",
	maximumFractionDigits: 1
});
function cl(e, t) {
	let n = 10 ** Math.floor(Math.log10(e)), r = nl.map((e) => e * n).filter((e) => !t || Number.isInteger(e)).find((t) => t >= e) ?? 10 * n;
	return t ? Math.max(1, r) : r;
}
function ll(e, t, { count: n = 4, whole: r = !1, step: i } = {}) {
	let a = t > e ? t : e + 1, o = i !== void 0 && i > 0 && (a - e) / i <= rl ? i : cl((a - e) / Math.max(1, n), r), s = Math.floor(e / o) * o, c = Math.ceil(a / o) * o, l = Math.max(0, -Math.floor(Math.log10(o)) + 1), u = [];
	for (let e = s; e <= c + o / 2; e += o) u.push(Number(e.toFixed(l)));
	return {
		min: s,
		max: u.at(-1) ?? c,
		ticks: u
	};
}
function ul(e, t, n, r = {}) {
	let i = r.ticks === "whole" || r.ticks !== "decimal" && n.every(Number.isInteger), a = ll(r.min ?? e, r.max ?? t, {
		count: r.count,
		whole: i,
		step: r.step
	});
	return {
		scale: a,
		tick: r.format ?? function(e) {
			let t = Math.max(Math.abs(e.min), Math.abs(e.max)) >= 1e4;
			return (e) => (t ? sl : ol).format(e);
		}(a)
	};
}
var dl = (e) => e.length * al, fl = (e) => Math.max(0, ...e.map(dl)) + 10, pl = (e, t) => Math.max(1, Math.ceil((Math.max(0, ...e.map(dl)) + 12) / (t || 1))), ml = (e) => ol.format(e), hl = (e, t) => t ?? (e < il ? `var(--iro-chart-${e + 1})` : "var(--iro-fg-4)"), gl = (e) => e > 0 && e < .005 ? "<1%" : `${Math.round(e * 100)}%`, _l = (e, t) => e === null ? "–" : t(e), eu = {
	ArrowRight: 1,
	ArrowDown: 1,
	ArrowLeft: -1,
	ArrowUp: -1
};
function tu(e, t = 0) {
	let [n, r] = L(null), i = (t) => Math.min(Math.max(t, 0), e - 1), a = t < 0 ? e + t : t;
	return {
		active: n === null || n >= e ? null : n,
		setActive: r,
		keys: {
			onKeyDown(t) {
				if (e === 0) return;
				let o = eu[t.key], s;
				o ? s = i(n === null ? a : n + o * (t.shiftKey ? 10 : 1)) : t.key === "Home" ? s = 0 : t.key === "End" ? s = e - 1 : t.key === "Escape" && (s = null), s !== void 0 && (t.preventDefault(), r(s));
			},
			onFocus: () => r((t) => t ?? (e > 0 ? i(a) : null)),
			onBlur: () => r(null),
			onPointerLeave: () => r(null)
		}
	};
}
// src/components/chart/useWidth.ts
function nu() {
	let e = I(null), [t, n] = L(0);
	return gt(() => {
		let t = e.current;
		if (!t) return;
		n(t.clientWidth);
		let r = new ResizeObserver(([e]) => n(Math.round(e.contentRect.width)));
		return r.observe(t), () => r.disconnect();
	}, []), [e, t];
}
// src/components/bar-chart/BarChart.tsx
var ru = 10, iu = 24, au = 24, ou = 4, su = 2, cu = .7, lu = 18, uu = 14, du = 14, fu = 7;
function pu(e, t, n, r, i, a) {
	let o = i(0);
	if (t) {
		let t = 0, o = e.reduce((e, t, n) => t > 0 ? n : e, -1);
		return e.flatMap((e, s) => {
			let c = Math.max(e, 0);
			if (c === 0) return [];
			let [l, u] = [i(t), i(t + c)];
			t += c;
			let d = Math.abs(u - l) - (s === o ? 0 : su);
			if (d <= 0) return [];
			let f = a ? "right" : "top", p = s === o ? ou : 0;
			return [{
				series: s,
				d: a ? gc(l, r, d, n, p, f) : gc(r, l - d, n, d, p, f)
			}];
		});
	}
	return e.flatMap((e, t) => {
		if (e === 0) return [];
		let s = r + t * (n + su), c = i(e);
		return a ? [{
			series: t,
			d: gc(o, s, c - o, n, ou, "right")
		}] : [{
			series: t,
			below: e < 0,
			d: e > 0 ? gc(s, c, n, o - c, ou, "top") : gc(s, o, n, c - o, ou, "bottom")
		}];
	});
}
function mu({ label: e, labels: t, series: n, stacked: r = !1, horizontal: i = !1, height: a = 200, format: o = ml, axis: s, ...c }) {
	let [l, u] = nu(), { active: d, setActive: f, keys: p } = tu(t.length), m = (e) => n.map((t) => t.values[e] ?? 0), h = t.map((e, t) => m(t).reduce((e, t) => e + Math.max(t, 0), 0)), g = n.flatMap((e) => e.values).filter((e) => e !== null), { scale: _, tick: v } = r ? ul(0, Math.max(0, ...h), h, s) : ul(Math.min(0, ...g), Math.max(0, ...g), g, s), y = n.map((e, t) => hl(t, e.color)), b = Math.max(t.length, 1), x = (e) => _l(e, o), S = _t(() => ({
		columns: ["", ...n.map(({ name: e }) => e)],
		rows: t.map((e, t) => [e, ...n.map((e) => _l(e.values[t] ?? null, o))])
	}), [
		t,
		n,
		o
	]), C = (e) => o(r ? h[e] : Math.max(...m(e))), w = i ? 0 : fl(_.ticks.map(v)), T = (u - w) / b, E = (e) => w + T * e, D = r ? 1 : n.length, O = i ? uu : Math.max(2, Math.min(au, (T * cu - su * (D - 1)) / D)), k = r ? O : D * O + su * (D - 1), A = r ? uu : n.length * 16 - su, j = lu + A + du, M = i ? b * j - du : a, N = M - iu, ee = Math.max(0, ...t.map((e, t) => C(t).length)) * fu + 8, P = (e) => ru + (1 - (e - _.min) / (_.max - _.min)) * (N - ru), te = (e) => (e - _.min) / (_.max - _.min) * Math.max(0, u - ee), ne = pl(t, T);
	function re(e) {
		let n = e.currentTarget.getBoundingClientRect(), r = Math.floor(i ? (e.clientY - n.top) / j : (e.clientX - n.left - w) / (T || 1));
		f(Math.min(Math.max(r, 0), t.length - 1));
	}
	let ie = d === null ? 0 : i ? te(h[d]) : E(d) + T / 2, ae = d === null || !i ? ru : d * j;
	return /* @__PURE__ */ z(uc, {
		name: "bar-chart",
		label: e,
		legend: n.length > 1 ? n.map(({ name: e }, t) => ({
			name: e,
			color: y[t],
			kind: "box"
		})) : void 0,
		table: S,
		...c,
		children: /* @__PURE__ */ B("div", {
			ref: l,
			className: "iro-chart-plot",
			"data-horizontal": i || void 0,
			style: { height: M },
			children: [
				u > 0 ? /* @__PURE__ */ B("svg", {
					width: u,
					height: M,
					"aria-hidden": "true",
					children: [
						i ? null : /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z(dc, {
							ticks: _.ticks,
							y: P,
							gutter: w,
							width: u,
							format: v
						}), t.map((e, t) => t % ne === 0 ? /* @__PURE__ */ z("text", {
							className: "iro-chart-axis",
							x: E(t) + T / 2,
							y: M - 6,
							textAnchor: "middle",
							children: e
						}, t) : null)] }),
						d === null ? null : i ? /* @__PURE__ */ z("rect", {
							className: "iro-bar-chart-band",
							x: 0,
							y: d * j - du / 2,
							width: u,
							height: j
						}) : /* @__PURE__ */ z("rect", {
							className: "iro-bar-chart-band",
							x: E(d),
							y: ru,
							width: T,
							height: N - ru
						}),
						t.map((e, t) => {
							let n = t * j, a = i ? pu(m(t), r, O, n + lu, te, !0) : pu(m(t), r, O, E(t) + (T - k) / 2, P, !1);
							return /* @__PURE__ */ B("g", { children: [i ? /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("text", {
								className: "iro-bar-chart-row",
								x: 0,
								y: n + lu - 6,
								children: e
							}), /* @__PURE__ */ z("text", {
								className: "iro-bar-chart-tip",
								x: te(r ? h[t] : Math.max(0, ...m(t))) + 6,
								y: n + lu + A / 2,
								children: C(t)
							})] }) : null, a.map((e) => /* @__PURE__ */ z("path", {
								className: "iro-bar-chart-bar",
								"data-below": e.below || void 0,
								style: { color: y[e.series] },
								d: e.d
							}, e.series))] }, t);
						})
					]
				}) : null,
				/* @__PURE__ */ z("div", {
					className: "iro-chart-hit",
					role: "img",
					"aria-label": `${e}. Arrow keys read each ${i ? "row" : "bar"}.`,
					tabIndex: 0,
					onPointerMove: re,
					onPointerDown: re,
					...p
				}),
				/* @__PURE__ */ z(tl, {
					open: d !== null,
					x: ie,
					y: ae,
					width: u,
					title: d === null ? "" : t[d],
					rows: [...n.map((e, t) => ({
						name: e.name,
						value: x(d === null ? null : e.values[d] ?? null),
						color: y[t],
						kind: "box"
					}))]
				})
			]
		})
	});
}
// src/components/branch-picker/BranchPicker.tsx
function hu({ count: e, index: n, defaultIndex: r, onIndexChange: i, label: a = "Versions", previousLabel: o = "Previous version", nextLabel: s = "Next version", className: c }) {
	let [l, u] = L(r ?? e - 1), d = Math.max(0, Math.min(n ?? l, e - 1));
	if (e < 2) return null;
	let f = (e) => {
		u(e), i?.(e);
	};
	return /* @__PURE__ */ B("div", {
		role: "group",
		"aria-label": a,
		className: t("iro-branch-picker", c),
		children: [
			/* @__PURE__ */ z(X, {
				size: "sm",
				icon: /* @__PURE__ */ z(ei, {}),
				label: o,
				disabled: d === 0,
				onClick: () => f(d - 1)
			}),
			/* @__PURE__ */ B("span", {
				className: "iro-branch-picker-count",
				"aria-live": "polite",
				children: [
					d + 1,
					" / ",
					e
				]
			}),
			/* @__PURE__ */ z(X, {
				size: "sm",
				icon: /* @__PURE__ */ z(_r, {}),
				label: s,
				disabled: d === e - 1,
				onClick: () => f(d + 1)
			})
		]
	});
}
// src/components/menu/MenuEntries.tsx
function gu({ items: e }) {
	let t = e.every((e) => e === "separator" || "heading" in e || e.icon), n = "";
	return e.map((e) => {
		if (e === "separator") return /* @__PURE__ */ z(un.Separator, { className: "iro-popup-separator" }, `separator-after-${n}`);
		if ("heading" in e) return n = e.heading, /* @__PURE__ */ z("div", {
			className: "iro-popup-label",
			role: "presentation",
			children: e.heading
		}, `heading-${e.heading}`);
		n = e.label;
		let r = e.checked !== void 0;
		return /* @__PURE__ */ B(un.Item, {
			label: e.label,
			onClick: e.onSelect,
			disabled: e.disabled,
			...r ? {
				role: "menuitemradio",
				"aria-checked": e.checked
			} : {},
			"data-danger": e.danger || void 0,
			className: "iro-option",
			children: [
				t ? /* @__PURE__ */ z("span", {
					className: "iro-option-slot iro-option-lead",
					children: e.icon
				}) : null,
				/* @__PURE__ */ z("span", {
					className: "iro-option-label",
					children: e.label
				}),
				e.hint,
				e.shortcut ? /* @__PURE__ */ B("span", {
					className: "iro-option-end",
					children: [/* @__PURE__ */ z("span", {
						className: "iro-shortcut-text",
						children: e.shortcut
					}), /* @__PURE__ */ z(io, { children: e.shortcut })]
				}) : null,
				e.checked ? /* @__PURE__ */ z("span", {
					className: "iro-option-check",
					children: /* @__PURE__ */ z(mr, {})
				}) : null
			]
		}, e.label);
	});
}
// src/components/menu/Menu.tsx
var _u = 4;
function ed({ trigger: e, items: n, header: r, width: i, side: a = "bottom", align: o = "start", className: s }) {
	let c = J();
	return /* @__PURE__ */ B(un.Root, { children: [/* @__PURE__ */ z(un.Trigger, { render: e }), /* @__PURE__ */ z(un.Portal, {
		container: c,
		children: /* @__PURE__ */ z(un.Positioner, {
			side: a,
			align: o,
			sideOffset: _u,
			className: "iro-positioner iro-positioner-gap",
			children: /* @__PURE__ */ B(un.Popup, {
				className: t("iro-popup", "iro-popup-list", "iro-menu", s),
				style: {
					width: i,
					maxWidth: i
				},
				children: [r, /* @__PURE__ */ z(gu, { items: n })]
			})
		})
	})] });
}
// src/components/breadcrumbs/Breadcrumbs.tsx
function td({ item: e, current: t }) {
	let n = /* @__PURE__ */ B(R, { children: [e.icon, e.label] });
	if (t) return /* @__PURE__ */ z("span", {
		className: "iro-breadcrumbs-current",
		"aria-current": "page",
		children: n
	});
	if (e.href) {
		let { onClick: t } = e;
		return /* @__PURE__ */ z("a", {
			className: "iro-breadcrumbs-link",
			href: e.href,
			onClick: t ? (e) => {
				e.preventDefault(), t();
			} : void 0,
			children: n
		});
	}
	return e.onClick ? /* @__PURE__ */ z("button", {
		type: "button",
		className: "iro-breadcrumbs-link",
		onClick: e.onClick,
		children: n
	}) : /* @__PURE__ */ z("span", {
		className: "iro-breadcrumbs-text",
		children: n
	});
}
function nd({ items: e, max: n = 4, moreLabel: r = "Show the hidden steps", className: i, "aria-label": a = "Breadcrumbs", ...o }) {
	let { start: s, folded: c, end: l } = function(e, t) {
		let n = Math.max(2, t);
		return e.length <= n ? {
			start: e,
			folded: [],
			end: []
		} : {
			start: e.slice(0, 1),
			folded: e.slice(1, e.length - n + 1),
			end: e.slice(-(n - 1))
		};
	}(e, n), u = e.at(-1), d = [
		...s.map((e) => ({
			key: e.label,
			node: /* @__PURE__ */ z(td, {
				item: e,
				current: e === u
			})
		})),
		...c.length > 0 ? [{
			key: "…",
			node: /* @__PURE__ */ z(ed, {
				trigger: /* @__PURE__ */ z(X, {
					size: "sm",
					icon: /* @__PURE__ */ z(_i, {}),
					label: r,
					tooltip: !1
				}),
				items: c.map((e) => ({
					label: e.label,
					icon: e.icon,
					onSelect: () => e.onClick ? e.onClick() : e.href && window.location.assign(e.href)
				}))
			})
		}] : [],
		...l.map((e) => ({
			key: e.label,
			node: /* @__PURE__ */ z(td, {
				item: e,
				current: e === u
			})
		}))
	];
	return /* @__PURE__ */ z("nav", {
		className: t("iro-breadcrumbs", i),
		"aria-label": a,
		...o,
		children: /* @__PURE__ */ z("ol", { children: d.map(({ key: e, node: t }, n) => /* @__PURE__ */ B("li", { children: [n > 0 ? /* @__PURE__ */ z("span", {
			className: "iro-breadcrumbs-separator",
			"aria-hidden": "true",
			children: /* @__PURE__ */ z(_r, {})
		}) : null, t] }, e)) })
	});
}
// src/components/button-group/ButtonGroup.tsx
function rd({ orientation: e = "horizontal", className: n, ...r }) {
	return /* @__PURE__ */ z("div", {
		role: "group",
		"data-orientation": e,
		className: t("iro-button-group", n),
		...r
	});
}
// src/components/range-calendar/calendar.ts
var id = 864e5, ad = Array.from({ length: 7 }, (e, t) => new Date(Date.UTC(2024, 0, 1 + t)).toLocaleDateString(void 0, {
	weekday: "short",
	timeZone: "UTC"
})), od = (e) => Date.parse(`${e}T00:00:00Z`), sd = (e) => new Date(e).toISOString().slice(0, 10), cd = (e, t) => sd(od(e) + t * id), ld = (e, t) => Math.round((od(t) - od(e)) / id);
function ud(e = /* @__PURE__ */ new Date()) {
	let t = (e) => String(e).padStart(2, "0");
	return `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())}`;
}
var Q = (e) => ({
	year: Number(e.slice(0, 4)),
	month: Number(e.slice(5, 7)) - 1
}), dd = (e, t) => e.year === t.year && e.month === t.month;
function fd(e, t) {
	let n = new Date(Date.UTC(e.year, e.month + t, 1));
	return {
		year: n.getUTCFullYear(),
		month: n.getUTCMonth()
	};
}
function pd(e) {
	let t = Date.UTC(e.year, e.month, 1), n = (new Date(t).getUTCDay() + 6) % 7;
	return Array.from({ length: 42 }, (e, r) => sd(t + (r - n) * id));
}
var md = (e, t) => (/* @__PURE__ */ new Date(`${e}T00:00:00Z`)).toLocaleDateString(void 0, {
	...t,
	timeZone: "UTC"
}), hd = (e) => md(e, {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric"
}), gd = (e) => md(`${e.year}-${String(e.month + 1).padStart(2, "0")}-01`, {
	month: "long",
	year: "numeric"
});
function _d(e, t) {
	let n = ((/* @__PURE__ */ new Date(`${t}T00:00:00Z`)).getUTCDay() + 6) % 7;
	return e === "ArrowLeft" ? cd(t, -1) : e === "ArrowRight" ? cd(t, 1) : e === "ArrowUp" ? cd(t, -7) : e === "ArrowDown" ? cd(t, 7) : e === "Home" ? cd(t, -n) : e === "End" ? cd(t, 6 - n) : e === "PageUp" || e === "PageDown" ? function(e, t) {
		let n = fd(Q(e), t), r = new Date(Date.UTC(n.year, n.month + 1, 0)).getUTCDate();
		return sd(Date.UTC(n.year, n.month, Math.min(Number(e.slice(8)), r)));
	}(t, e === "PageUp" ? -1 : 1) : null;
}
function ef(e, t, { earliest: n, latest: r, disabled: i }) {
	let a = _d(e, t);
	if (!a) return null;
	let o = {
		ArrowLeft: -1,
		ArrowRight: 1,
		ArrowUp: -7,
		ArrowDown: 7,
		Home: 1,
		End: -1,
		PageUp: 1
	}[e] ?? -1, s = n && a < n ? n : r && a > r ? r : a;
	for (let e = 0; e < 366; e++) {
		if (s === t || !i(s)) return s;
		if (s = cd(s, o), n && s < n || r && s > r) break;
	}
	return t;
}
function tf(e, t, n) {
	let r = pd(e);
	return r.includes(t) && !n(t) ? t : r.find((t) => dd(Q(t), e) && !n(t));
}
// src/components/calendar/Calendar.tsx
function nf({ value: e, onValueChange: n, earliest: r = "", latest: i = "", isDayDisabled: a, today: o = ud(), className: s }) {
	let [c, l] = L(() => Q(e || o)), [u, d] = L(e || o), f = I(null), p = I(!1);
	F(() => {
		e && (l(Q(e)), d(e));
	}, [e]), F(() => {
		p.current && (p.current = !1, f.current?.querySelector(`[data-day="${u}"]`)?.focus());
	});
	let m = (e) => !!(r && e < r || i && e > i || a?.(e)), h = (e, t) => {
		let n = ef(e.key, t, {
			earliest: r,
			latest: i,
			disabled: m
		});
		n && (e.preventDefault(), p.current = !0, d(n), dd(Q(n), c) || l(Q(n)));
	}, g = gd(c), _ = tf(c, u, m), v = r ? Q(r) : null, y = i ? Q(i) : null;
	return /* @__PURE__ */ B("div", {
		className: t("iro-calendar", s),
		children: [/* @__PURE__ */ B("div", {
			className: "iro-calendar-head",
			children: [
				/* @__PURE__ */ z(X, {
					icon: /* @__PURE__ */ z(ei, {}),
					size: "sm",
					label: "Previous month",
					tooltip: !1,
					disabled: !!(v && dd(c, v)),
					onClick: () => l(fd(c, -1))
				}),
				/* @__PURE__ */ z("span", {
					className: "iro-calendar-title",
					"aria-live": "polite",
					children: g
				}),
				/* @__PURE__ */ z(X, {
					icon: /* @__PURE__ */ z(_r, {}),
					size: "sm",
					label: "Next month",
					tooltip: !1,
					disabled: !!(y && dd(c, y)),
					onClick: () => l(fd(c, 1))
				})
			]
		}), /* @__PURE__ */ B("div", {
			ref: f,
			role: "group",
			"aria-label": g,
			className: "iro-calendar-grid",
			children: [ad.map((e) => /* @__PURE__ */ z("span", {
				"aria-hidden": "true",
				className: "iro-calendar-weekday",
				children: e
			}, e)), pd(c).map((t) => /* @__PURE__ */ z("div", {
				className: "iro-calendar-cell",
				children: /* @__PURE__ */ z("button", {
					type: "button",
					"data-day": t,
					"data-edge": t === e || void 0,
					"data-outside": !dd(Q(t), c) || void 0,
					"data-today": t === o || void 0,
					tabIndex: t === _ ? 0 : -1,
					disabled: m(t),
					"aria-label": hd(t),
					"aria-pressed": t === e,
					"aria-current": t === o ? "date" : void 0,
					className: "iro-calendar-day",
					onClick: () => n(t),
					onFocus: () => d(t),
					onKeyDown: (e) => h(e, t),
					children: Number(t.slice(8))
				})
			}, t))]
		})]
	});
}
// src/components/carousel/Carousel.tsx
function rf({ children: e, label: n, perView: r = 1, dots: i = !0, previousLabel: a = "Previous slide", nextLabel: o = "Next slide", className: s, style: c, ...l }) {
	let u = lt.toArray(e), d = I(null), [f, p] = L(0), m = Math.max(0, u.length - r), h = () => {
		let e = d.current, t = e?.firstElementChild;
		return t ? t.offsetWidth + Number.parseFloat(getComputedStyle(e).columnGap || "0") : 1;
	}, g = (e) => {
		let t = d.current;
		if (!t) return;
		let n = ["full", "smooth"].includes(cn(t));
		t.scrollTo({
			left: Math.min(Math.max(e, 0), m) * h(),
			behavior: n ? "smooth" : "auto"
		});
	};
	return /* @__PURE__ */ B("section", {
		"aria-roledescription": "carousel",
		"aria-label": n,
		className: t("iro-carousel", s),
		style: {
			"--carousel-per-view": r,
			...c
		},
		...l,
		children: [/* @__PURE__ */ z("div", {
			ref: d,
			tabIndex: 0,
			className: "iro-carousel-track",
			onScroll: (e) => p(Math.round(e.currentTarget.scrollLeft / h())),
			children: u.map((e, t) => /* @__PURE__ */ z("div", {
				role: "group",
				"aria-roledescription": "slide",
				"aria-label": `${t + 1} of ${u.length}`,
				className: "iro-carousel-slide",
				children: e
			}, t))
		}), /* @__PURE__ */ B("div", {
			className: "iro-carousel-controls",
			children: [
				/* @__PURE__ */ z(X, {
					size: "sm",
					variant: "secondary",
					icon: /* @__PURE__ */ z(ei, {}),
					label: a,
					tooltip: !1,
					disabled: f <= 0,
					onClick: () => g(f - 1)
				}),
				i ? /* @__PURE__ */ z("div", {
					className: "iro-carousel-dots",
					children: Array.from({ length: m + 1 }, (e, t) => /* @__PURE__ */ z("button", {
						type: "button",
						className: "iro-carousel-dot",
						"aria-label": `Go to slide ${t + 1}`,
						"aria-current": t === f || void 0,
						onClick: () => g(t)
					}, t))
				}) : null,
				/* @__PURE__ */ z(X, {
					size: "sm",
					variant: "secondary",
					icon: /* @__PURE__ */ z(_r, {}),
					label: o,
					tooltip: !1,
					disabled: f >= m,
					onClick: () => g(f + 1)
				})
			]
		})]
	});
}
// src/components/checkbox/Checkbox.tsx
function af({ checked: e, defaultChecked: n, onCheckedChange: r, indeterminate: i, label: a, description: o, disabled: s, name: c, id: l, className: u, "aria-label": d }) {
	let f = /* @__PURE__ */ z(dn.Root, {
		checked: e,
		defaultChecked: n,
		onCheckedChange: r ? (e) => r(e) : void 0,
		indeterminate: i,
		disabled: s,
		name: c,
		id: l,
		"aria-label": d,
		className: t("iro-checkbox", !a && u),
		children: /* @__PURE__ */ z(dn.Indicator, {
			className: "iro-checkbox-indicator",
			children: z(i ? hr : mr, {})
		})
	});
	return a ? /* @__PURE__ */ B("label", {
		className: t("iro-checkbox-label", u),
		"data-disabled": s || void 0,
		children: [f, /* @__PURE__ */ B("span", {
			className: "iro-checkbox-text",
			children: [/* @__PURE__ */ z("span", { children: a }), o ? /* @__PURE__ */ z("span", {
				className: "iro-checkbox-description",
				children: o
			}) : null]
		})]
	}) : f;
}
// src/components/chip/Chip.tsx
function of({ icon: e, count: n, selected: r, onClick: i, onRemove: a, removeLabel: o = "Remove", size: s = "md", className: c, children: l, ...u }) {
	let d = /* @__PURE__ */ B(R, { children: [
		e,
		l,
		n == null ? null : /* @__PURE__ */ z("span", {
			className: "iro-chip-count",
			children: n
		})
	] });
	return /* @__PURE__ */ B("span", {
		className: t("iro-chip", c),
		"data-size": s,
		"data-selected": r || void 0,
		...u,
		children: [i ? /* @__PURE__ */ z("button", {
			type: "button",
			className: "iro-chip-main",
			"aria-pressed": r,
			onClick: i,
			children: d
		}) : /* @__PURE__ */ z("span", {
			className: "iro-chip-main",
			children: d
		}), a ? /* @__PURE__ */ z("button", {
			type: "button",
			className: "iro-chip-remove",
			"aria-label": o,
			onClick: a,
			children: /* @__PURE__ */ z(ai, {})
		}) : null]
	});
}
// src/components/hover-card/HoverCard.tsx
var sf = 8;
function cf({ trigger: e, children: n, side: r = "bottom", align: i = "center", delay: a = 600, closeDelay: o = 300, className: s }) {
	let c = J();
	return /* @__PURE__ */ B(fn.Root, { children: [/* @__PURE__ */ z(fn.Trigger, {
		render: e,
		delay: a,
		closeDelay: o
	}), /* @__PURE__ */ z(fn.Portal, {
		container: c,
		children: /* @__PURE__ */ z(fn.Positioner, {
			side: r,
			align: i,
			sideOffset: sf,
			className: "iro-positioner",
			children: /* @__PURE__ */ z(fn.Popup, {
				className: t("iro-popup", "iro-hover-card", s),
				children: n
			})
		})
	})] });
}
// src/components/citation/Citation.tsx
function lf({ index: e, source: n, className: r }) {
	return /* @__PURE__ */ B(cf, {
		delay: 300,
		className: "iro-citation-card",
		trigger: /* @__PURE__ */ z("a", {
			href: n.href,
			target: "_blank",
			rel: "noreferrer",
			"aria-label": `Source ${e}: ${n.title}`,
			className: t("iro-citation", r),
			children: e
		}),
		children: [
			n.site ? /* @__PURE__ */ z("span", {
				className: "iro-citation-site",
				children: n.site
			}) : null,
			/* @__PURE__ */ z("strong", {
				className: "iro-citation-title",
				children: n.title
			}),
			n.description ? /* @__PURE__ */ z("span", {
				className: "iro-citation-description",
				children: n.description
			}) : null
		]
	});
}
// src/components/copy-button/CopyButton.tsx
var uf = 1200;
function df({ text: e, label: n = "Copy", size: r = "sm", className: i }) {
	let [a, o] = L(!1);
	return F(() => {
		if (!a) return;
		let e = setTimeout(() => o(!1), uf);
		return () => clearTimeout(e);
	}, [a]), /* @__PURE__ */ z(X, {
		icon: z(a ? mr : ri, {}),
		label: a ? "Copied" : n,
		size: r,
		"data-copied": a || void 0,
		className: t("iro-copy-button", i),
		onClick: (t) => {
			t.stopPropagation(), navigator.clipboard.writeText(e).then(() => o(!0), () => {});
		}
	});
}
// src/components/code-block/CodeBlock.tsx
function ff({ code: e, language: n, title: r, lineNumbers: i = !1, highlight: a = [], lines: o, maxHeight: s, wrap: c = !1, copyLabel: l = "Copy code", className: u, style: d, ...f }) {
	let p = o ?? function(e) {
		let t = e.replace(/\r\n?/g, "\n").split("\n");
		return t.length > 1 && t.at(-1) === "" && t.pop(), t;
	}(e), m = new Set(a), h = r || n;
	return /* @__PURE__ */ B("figure", {
		"data-numbers": i || void 0,
		"data-wrap": c || void 0,
		className: t("iro-code-block", u),
		style: {
			"--code-digits": String(p.length).length,
			...d
		},
		...f,
		children: [h ? /* @__PURE__ */ B("figcaption", {
			className: "iro-code-block-head",
			children: [
				r ? /* @__PURE__ */ z("span", {
					className: "iro-code-block-title",
					children: r
				}) : null,
				n ? /* @__PURE__ */ z("span", {
					className: "iro-code-block-language",
					children: n
				}) : null,
				/* @__PURE__ */ z(df, {
					text: e,
					label: l
				})
			]
		}) : /* @__PURE__ */ z(df, {
			className: "iro-code-block-copy",
			text: e,
			label: l
		}), /* @__PURE__ */ z("pre", {
			className: "iro-code-block-pre",
			style: { maxHeight: s },
			tabIndex: 0,
			children: /* @__PURE__ */ z("code", { children: p.map((e, t) => /* @__PURE__ */ z("span", {
				className: "iro-code-block-line",
				"data-line": t + 1,
				"data-marked": m.has(t + 1) || void 0,
				children: e === "" ? "​" : e
			}, t)) })
		})]
	});
}
// src/components/switch/Switch.tsx
function pf({ checked: e, defaultChecked: n, onCheckedChange: r, label: i, size: a = "md", tone: o = "accent", disabled: s, name: c, id: l, className: u, "aria-label": d }) {
	let f = /* @__PURE__ */ z(pn.Root, {
		checked: e,
		defaultChecked: n,
		onCheckedChange: r ? (e) => r(e) : void 0,
		disabled: s,
		name: c,
		id: l,
		"aria-label": d,
		"data-size": a,
		"data-tone": o,
		className: t("iro-switch", !i && u),
		children: /* @__PURE__ */ z(pn.Thumb, { className: "iro-switch-thumb" })
	});
	return i ? /* @__PURE__ */ B("label", {
		className: t("iro-switch-label", u),
		"data-disabled": s || void 0,
		children: [f, /* @__PURE__ */ z("span", { children: i })]
	}) : f;
}
// src/components/collapsible/Collapsible.tsx
function mf({ title: e, summary: n, icon: r, actions: i, children: a, open: o, defaultOpen: s, onOpenChange: c, enabled: l, onEnabledChange: u, enabledLabel: d = "Enabled", tone: f = "surface", className: p }) {
	return /* @__PURE__ */ B(H.Root, {
		open: o,
		defaultOpen: s,
		onOpenChange: c ? (e) => c(e) : void 0,
		"data-tone": f,
		"data-on": l || void 0,
		"data-off": l === !1 || void 0,
		className: t("iro-collapsible", p),
		children: [/* @__PURE__ */ B("div", {
			className: "iro-collapsible-header",
			children: [
				/* @__PURE__ */ B(H.Trigger, {
					className: "iro-collapsible-trigger",
					children: [
						r ? /* @__PURE__ */ z("span", {
							className: "iro-collapsible-icon",
							children: r
						}) : null,
						/* @__PURE__ */ B("span", {
							className: "iro-collapsible-text",
							children: [/* @__PURE__ */ z("span", {
								className: "iro-collapsible-title",
								children: e
							}), n ? /* @__PURE__ */ z("span", {
								className: "iro-collapsible-summary",
								children: n
							}) : null]
						}),
						/* @__PURE__ */ z(q, {})
					]
				}),
				i,
				l === void 0 ? null : /* @__PURE__ */ z(pf, {
					size: "sm",
					checked: l,
					onCheckedChange: u,
					"aria-label": d
				})
			]
		}), /* @__PURE__ */ z(H.Panel, {
			className: "iro-collapsible-panel",
			children: /* @__PURE__ */ z("div", {
				className: "iro-collapsible-body",
				children: a
			})
		})]
	});
}
// src/components/popover/Popover.tsx
var hf = 6;
function gf({ trigger: e, title: n, children: r, side: i = "bottom", align: a = "center", open: o, onOpenChange: s, className: c }) {
	let l = J();
	return /* @__PURE__ */ B(mn.Root, {
		open: o,
		onOpenChange: s ? (e) => s(e) : void 0,
		children: [/* @__PURE__ */ z(mn.Trigger, { render: e }), /* @__PURE__ */ z(mn.Portal, {
			container: l,
			children: /* @__PURE__ */ z(mn.Positioner, {
				side: i,
				align: a,
				sideOffset: hf,
				className: "iro-positioner iro-positioner-gap",
				children: /* @__PURE__ */ B(mn.Popup, {
					className: t("iro-popup", "iro-popover", c),
					children: [n ? /* @__PURE__ */ z(mn.Title, {
						className: "iro-popover-title",
						children: n
					}) : null, r]
				})
			})
		})]
	});
}
// src/components/text-field/TextField.tsx
function _f({ size: e = "md", start: n, end: r, invalid: i, valid: a, mono: o, onClear: s, clearLabel: c = "Clear", className: l, style: u, ...d }) {
	let f = d.value !== void 0 && String(d.value) !== "";
	return /* @__PURE__ */ B("span", {
		className: t("iro-text-field", l),
		style: u,
		"data-size": e,
		"data-invalid": i || void 0,
		"data-valid": a && !i || void 0,
		"data-mono": o || void 0,
		children: [
			n ? /* @__PURE__ */ z("span", {
				className: "iro-text-field-slot",
				children: n
			}) : null,
			/* @__PURE__ */ z(hn, {
				className: "iro-text-field-input",
				"aria-invalid": i || void 0,
				...d
			}),
			s && f && !d.disabled ? /* @__PURE__ */ z("span", {
				className: "iro-text-field-slot",
				children: /* @__PURE__ */ z(X, {
					size: "xs",
					label: c,
					icon: /* @__PURE__ */ z(ai, {}),
					tooltip: !1,
					onClick: (e) => {
						e.currentTarget.closest(".iro-text-field")?.querySelector("input")?.focus(), s();
					}
				})
			}) : null,
			r ? /* @__PURE__ */ z("span", {
				className: "iro-text-field-slot",
				children: r
			}) : null
		]
	});
}
// src/components/color-picker/color.ts
function ep(e) {
	let t = e.trim().replace(/^#/, "").toLowerCase();
	return /^[0-9a-f]{3}$/.test(t) ? `#${[...t].map((e) => e + e).join("")}` : /^[0-9a-f]{6}$/.test(t) ? `#${t}` : null;
}
function tp(e) {
	let t = ep(e);
	if (!t) return null;
	let [n, r, i] = [
		1,
		3,
		5
	].map((e) => Number.parseInt(t.slice(e, e + 2), 16) / 255), a = Math.max(n, r, i), o = a - Math.min(n, r, i), s = 0;
	return o && (s = a === n ? ((r - i) / o + 6) % 6 : a === r ? (i - n) / o + 2 : (n - r) / o + 4), {
		h: s * 60,
		s: a ? o / a : 0,
		v: a
	};
}
function np({ h: e, s: t, v: n }) {
	let r = (r) => {
		let i = (r + e / 60) % 6, a = n - n * t * Math.max(0, Math.min(i, 4 - i, 1));
		return Math.round(a * 255).toString(16).padStart(2, "0");
	};
	return `#${r(5)}${r(3)}${r(1)}`;
}
// src/components/color-picker/ColorPicker.tsx
var rp = `linear-gradient(to right, ${[
	0,
	60,
	120,
	180,
	240,
	300,
	360
].map((e) => `hsl(${e} 100% 50%)`).join(", ")})`, ip = (e) => Math.min(1, Math.max(0, e)), ap = (e) => `${Math.round(e * 100)}%`;
function op(e) {
	let t = e.currentTarget.getBoundingClientRect();
	return {
		x: ip((e.clientX - t.left) / t.width),
		y: ip((e.clientY - t.top) / t.height)
	};
}
function sp(e) {
	return {
		onPointerDown: (t) => {
			t.currentTarget.setPointerCapture(t.pointerId);
			let { x: n, y: r } = op(t);
			e(n, r);
		},
		onPointerMove: (t) => {
			if (!t.currentTarget.hasPointerCapture(t.pointerId)) return;
			let { x: n, y: r } = op(t);
			e(n, r);
		}
	};
}
function cp(e) {
	let t = e.shiftKey ? .1 : .01;
	return e.key === "ArrowLeft" ? {
		x: -t,
		y: 0
	} : e.key === "ArrowRight" ? {
		x: t,
		y: 0
	} : e.key === "ArrowUp" ? {
		x: 0,
		y: t
	} : e.key === "ArrowDown" ? {
		x: 0,
		y: -t
	} : null;
}
function lp({ value: e, onValueChange: n, swatches: r = [], size: i = "md", disabled: a, id: o, className: s, "aria-label": c }) {
	let [l, u] = L(() => tp(e) ?? {
		h: 0,
		s: 0,
		v: 0
	}), [d, f] = L(e), p = mt();
	F(() => {
		f(e), u((t) => {
			let n = np(t) === e ? null : tp(e);
			return n ? n.s === 0 ? {
				...n,
				h: t.h
			} : n : t;
		});
	}, [e]);
	let m = (e) => {
		u(e), n(np(e));
	}, h = sp((e, t) => m({
		...l,
		s: e,
		v: 1 - t
	})), g = sp((e) => m({
		...l,
		h: e * 360
	})), _ = () => {
		let t = ep(d);
		t ? n(t) : f(e);
	};
	return /* @__PURE__ */ z(gf, {
		align: "start",
		className: "iro-color-picker-popup",
		trigger: /* @__PURE__ */ B("button", {
			type: "button",
			id: o,
			disabled: a,
			"aria-label": c ? `${c}: ${e}` : void 0,
			"aria-describedby": c ? void 0 : p,
			"data-size": i,
			className: t("iro-select", "iro-color-picker", s),
			children: [/* @__PURE__ */ z("span", {
				className: "iro-color-picker-swatch",
				style: { background: e }
			}), /* @__PURE__ */ z("span", {
				id: p,
				className: "iro-select-value",
				children: e
			})]
		}),
		children: /* @__PURE__ */ B("div", {
			className: "iro-color-picker-panel",
			style: { "--picker-hue": `hsl(${l.h} 100% 50%)` },
			children: [
				/* @__PURE__ */ z("div", {
					role: "slider",
					tabIndex: 0,
					"aria-label": "Saturation and brightness",
					"aria-valuenow": Math.round(l.s * 100),
					"aria-valuetext": `Saturation ${ap(l.s)}, brightness ${ap(l.v)}`,
					className: "iro-color-picker-square",
					style: { background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${l.h} 100% 50%)` },
					...h,
					onKeyDown: (e) => {
						let t = cp(e);
						t && (e.preventDefault(), m({
							...l,
							s: ip(l.s + t.x),
							v: ip(l.v + t.y)
						}));
					},
					children: /* @__PURE__ */ z("span", {
						className: "iro-color-picker-thumb",
						style: {
							left: ap(l.s),
							top: ap(1 - l.v),
							background: e
						}
					})
				}),
				/* @__PURE__ */ z("div", {
					role: "slider",
					tabIndex: 0,
					"aria-label": "Hue",
					"aria-valuemin": 0,
					"aria-valuemax": 360,
					"aria-valuenow": Math.round(l.h),
					className: "iro-color-picker-strip",
					style: { background: rp },
					...g,
					onKeyDown: (e) => {
						let t = cp(e);
						t && (e.preventDefault(), m({
							...l,
							h: Math.min(360, Math.max(0, l.h + (t.x + t.y) * 360))
						}));
					},
					children: /* @__PURE__ */ z("span", {
						className: "iro-color-picker-thumb",
						style: {
							left: `${l.h / 360 * 100}%`,
							top: "50%"
						}
					})
				}),
				/* @__PURE__ */ z(_f, {
					size: "sm",
					"aria-label": "Hex code",
					value: d,
					spellCheck: !1,
					onChange: (e) => f(e.currentTarget.value),
					onBlur: _,
					onKeyDown: (e) => e.key === "Enter" && _(),
					className: "iro-color-picker-hex"
				}),
				r.length > 0 ? /* @__PURE__ */ z("div", {
					className: "iro-color-picker-swatches",
					children: r.map((t) => /* @__PURE__ */ z("button", {
						type: "button",
						"aria-label": t,
						"aria-pressed": t.toLowerCase() === e.toLowerCase(),
						className: "iro-color-picker-preset",
						style: { background: t },
						onClick: () => n(ep(t) ?? t)
					}, t))
				}) : null
			]
		})
	});
}
// src/components/command-palette/CommandPalette.tsx
var up = 6, dp = 60;
function fp(e, t) {
	let n = /* @__PURE__ */ new Map(), r = t.trim() ? e.filter((e) => _s([
		e.label,
		e.keywords,
		e.group,
		typeof e.hint == "string" ? e.hint : ""
	].join(" "), t)).slice(0, dp) : e.filter((e) => {
		let t = n.get(e.group) ?? 0;
		return n.set(e.group, t + 1), t < up;
	}), i = /* @__PURE__ */ new Map();
	for (let e of r) i.set(e.group, [...i.get(e.group) ?? [], e]);
	return [...i].map(([e, t]) => ({
		value: e,
		items: t
	}));
}
function pp({ open: e, onOpenChange: n, items: r, onPick: i, placeholder: a = "Type a command or search…", emptyText: o = "Nothing matches. Try fewer letters.", label: s = "Command palette", className: c }) {
	let l = J(), [u, d] = L(""), f = _t(() => fp(r, u), [r, u]), p = f.reduce((e, t) => e + t.items.length, 0);
	F(() => {
		e && d("");
	}, [e]);
	let m = (e) => {
		n(!1), i(e);
	};
	return /* @__PURE__ */ z(U.Root, {
		open: e,
		onOpenChange: (e) => n(e),
		children: /* @__PURE__ */ B(U.Portal, {
			container: l,
			children: [/* @__PURE__ */ z(U.Backdrop, { className: "iro-dialog-backdrop" }), /* @__PURE__ */ z(U.Popup, {
				"aria-label": s,
				className: t("iro-palette", c),
				children: /* @__PURE__ */ B(V.Root, {
					inline: !0,
					open: !0,
					items: f,
					filteredItems: f,
					value: u,
					onValueChange: d,
					autoHighlight: "always",
					keepHighlight: !0,
					itemToStringValue: (e) => e.label,
					children: [
						/* @__PURE__ */ B("div", {
							className: "iro-palette-search",
							children: [
								/* @__PURE__ */ z(fi, {}),
								/* @__PURE__ */ z(V.Input, {
									className: "iro-palette-input",
									placeholder: a
								}),
								/* @__PURE__ */ z(io, { children: "Esc" })
							]
						}),
						/* @__PURE__ */ z(V.Empty, { children: /* @__PURE__ */ z("p", {
							className: "iro-palette-empty",
							children: o
						}) }),
						/* @__PURE__ */ z(V.List, {
							className: "iro-palette-list",
							children: (e) => /* @__PURE__ */ B(V.Group, {
								items: e.items,
								className: "iro-palette-group",
								children: [/* @__PURE__ */ z(V.GroupLabel, {
									className: "iro-palette-label",
									children: e.value
								}), /* @__PURE__ */ z(V.Collection, { children: (e) => /* @__PURE__ */ B(V.Item, {
									value: e,
									className: "iro-palette-item",
									onClick: () => m(e),
									children: [
										e.thumb ? /* @__PURE__ */ z("img", {
											className: "iro-palette-thumb",
											src: e.thumb,
											alt: "",
											loading: "lazy"
										}) : /* @__PURE__ */ z("span", {
											className: "iro-palette-icon",
											children: e.icon ?? /* @__PURE__ */ z(_r, {})
										}),
										/* @__PURE__ */ z("span", {
											className: "iro-palette-text",
											children: e.label
										}),
										e.hint ? /* @__PURE__ */ z("span", {
											className: "iro-palette-hint",
											children: e.hint
										}) : null,
										/* @__PURE__ */ B("span", {
											className: "iro-palette-keys",
											children: [e.keys?.map((e) => /* @__PURE__ */ z(io, { children: e }, e)), /* @__PURE__ */ z("span", {
												className: "iro-palette-go",
												"aria-hidden": "true",
												children: /* @__PURE__ */ z(gi, {})
											})]
										})
									]
								}, e.id) })]
							}, e.value)
						}),
						/* @__PURE__ */ B("footer", {
							className: "iro-palette-footer",
							children: [
								/* @__PURE__ */ B("span", { children: [
									/* @__PURE__ */ z(io, { children: "↑" }),
									" ",
									/* @__PURE__ */ z(io, { children: "↓" }),
									" to move"
								] }),
								/* @__PURE__ */ B("span", { children: [/* @__PURE__ */ z(io, { children: "Enter" }), " to open"] }),
								/* @__PURE__ */ z("span", {
									className: "iro-palette-count",
									children: p ? `${p} shown` : ""
								})
							]
						})
					]
				})
			})]
		})
	});
}
// src/components/commit/Commit.tsx
var mp = 5, hp = 7, gp = {
	added: "A",
	modified: "M",
	deleted: "D",
	renamed: "R"
};
function _p(e, t) {
	let n = e + t;
	if (n === 0) return {
		added: 0,
		deleted: 0
	};
	let r = Math.min(mp, Math.max(1, Math.ceil(Math.log10(n + 1) * 2))), i = Math.round(e / n * r);
	return {
		added: i,
		deleted: r - i
	};
}
function em({ hash: e, message: n, author: r, date: i, files: a, defaultOpen: o = !1, className: s }) {
	let [c, ...l] = n.trim().split("\n"), u = l.join("\n").trim(), d = a?.reduce((e, t) => e + t.additions, 0) ?? 0, f = a?.reduce((e, t) => e + t.deletions, 0) ?? 0, p = _p(d, f);
	return /* @__PURE__ */ B("article", {
		className: t("iro-commit", s),
		children: [/* @__PURE__ */ B("div", {
			className: "iro-commit-main",
			children: [
				/* @__PURE__ */ z("p", {
					className: "iro-commit-subject",
					children: c
				}),
				u ? /* @__PURE__ */ z("p", {
					className: "iro-commit-body",
					children: u
				}) : null,
				/* @__PURE__ */ B("div", {
					className: "iro-commit-meta",
					children: [
						/* @__PURE__ */ z(nc, {
							name: r.name,
							src: r.avatar,
							size: 20
						}),
						/* @__PURE__ */ z("span", {
							className: "iro-commit-author",
							children: r.name
						}),
						i ? /* @__PURE__ */ z("span", {
							className: "iro-commit-date",
							children: i
						}) : null,
						/* @__PURE__ */ B("span", {
							className: "iro-commit-hash",
							children: [/* @__PURE__ */ z("code", { children: e.slice(0, hp) }), /* @__PURE__ */ z(df, {
								text: e,
								label: "Copy commit hash"
							})]
						})
					]
				})
			]
		}), a && a.length > 0 ? /* @__PURE__ */ B(H.Root, {
			defaultOpen: o,
			className: "iro-commit-files",
			children: [/* @__PURE__ */ B(H.Trigger, {
				className: "iro-commit-files-trigger",
				children: [
					/* @__PURE__ */ z(q, {}),
					/* @__PURE__ */ B("span", { children: [
						a.length,
						" ",
						a.length === 1 ? "file" : "files",
						" changed"
					] }),
					/* @__PURE__ */ B("span", {
						className: "iro-commit-stat",
						children: [
							/* @__PURE__ */ B("span", {
								"data-kind": "added",
								children: ["+", d]
							}),
							/* @__PURE__ */ B("span", {
								"data-kind": "deleted",
								children: ["−", f]
							}),
							/* @__PURE__ */ z("span", {
								className: "iro-commit-blocks",
								role: "img",
								"aria-label": `${d} added, ${f} removed`,
								children: Array.from({ length: mp }, (e, t) => /* @__PURE__ */ z("span", { "data-kind": t < p.added ? "added" : t < p.added + p.deleted ? "deleted" : void 0 }, t))
							})
						]
					})
				]
			}), /* @__PURE__ */ z(H.Panel, {
				className: "iro-commit-files-panel",
				children: /* @__PURE__ */ z("ul", {
					className: "iro-commit-file-list",
					children: a.map((e) => /* @__PURE__ */ B("li", {
						className: "iro-commit-file",
						children: [
							e.status ? /* @__PURE__ */ z("span", {
								"data-status": e.status,
								className: "iro-commit-file-status",
								title: e.status,
								children: gp[e.status]
							}) : null,
							/* @__PURE__ */ z("span", {
								className: "iro-commit-file-path",
								children: e.path
							}),
							/* @__PURE__ */ B("span", {
								className: "iro-commit-stat",
								children: [/* @__PURE__ */ B("span", {
									"data-kind": "added",
									children: ["+", e.additions]
								}), /* @__PURE__ */ B("span", {
									"data-kind": "deleted",
									children: ["−", e.deletions]
								})]
							})
						]
					}, e.path))
				})
			})]
		}) : null]
	});
}
// src/components/confirmation/Confirmation.tsx
function tm({ title: e, children: n, state: r = "pending", onAllow: i, onDeny: a, allowLabel: o = "Allow", denyLabel: s = "Deny", allowedText: c = "Allowed", deniedText: l = "Denied", className: u }) {
	return /* @__PURE__ */ B("section", {
		"data-state": r,
		className: t("iro-confirmation", u),
		children: [
			/* @__PURE__ */ B("header", {
				className: "iro-confirmation-head",
				children: [/* @__PURE__ */ z("span", {
					className: "iro-confirmation-icon",
					children: /* @__PURE__ */ z(li, {})
				}), /* @__PURE__ */ z("span", {
					className: "iro-confirmation-title",
					children: e
				})]
			}),
			n ? /* @__PURE__ */ z("div", {
				className: "iro-confirmation-body",
				children: n
			}) : null,
			r === "pending" ? /* @__PURE__ */ B("div", {
				className: "iro-confirmation-actions",
				children: [/* @__PURE__ */ z(Y, {
					size: "sm",
					onClick: a,
					children: s
				}), /* @__PURE__ */ z(Y, {
					size: "sm",
					variant: "primary",
					onClick: i,
					children: o
				})]
			}) : /* @__PURE__ */ B("div", {
				className: "iro-confirmation-answer",
				role: "status",
				children: [z(r === "allowed" ? si : ai, {}), r === "allowed" ? c : l]
			})
		]
	});
}
// src/components/context-menu/ContextMenu.tsx
function nm({ items: e, children: n, className: r }) {
	let i = J();
	return /* @__PURE__ */ B(gn.Root, { children: [/* @__PURE__ */ z(gn.Trigger, { render: n }), /* @__PURE__ */ z(gn.Portal, {
		container: i,
		children: /* @__PURE__ */ z(gn.Positioner, {
			className: "iro-positioner iro-positioner-context",
			children: /* @__PURE__ */ z(gn.Popup, {
				className: t("iro-popup", "iro-popup-list", "iro-menu", r),
				children: /* @__PURE__ */ z(gu, { items: e })
			})
		})
	})] });
}
// src/components/conversation/Conversation.tsx
var rm = 48;
function im(e, t) {
	e?.scrollTo({
		top: e.scrollHeight,
		behavior: t ? "smooth" : "auto"
	});
}
function am({ busy: e = !1, latestLabel: n = "Latest", className: r, children: i, "aria-label": a = "Conversation", ...o }) {
	let s = I(null), c = I(null), l = I(!0), u = I(0), [d, f] = L(!1);
	return F(() => {
		if (!c.current || !s.current) return;
		let e = new ResizeObserver(() => {
			l.current && im(s.current, !1);
		});
		return e.observe(c.current), e.observe(s.current), im(s.current, !1), () => e.disconnect();
	}, []), /* @__PURE__ */ B("div", {
		className: t("iro-conversation", r),
		children: [/* @__PURE__ */ z("div", {
			ref: s,
			role: "log",
			"aria-label": a,
			"aria-busy": e || void 0,
			tabIndex: 0,
			className: "iro-conversation-scroller",
			onScroll: (e) => {
				let t = e.currentTarget;
				t.scrollHeight - t.scrollTop - t.clientHeight <= rm ? l.current = !0 : t.scrollTop < u.current && (l.current = !1), u.current = t.scrollTop, f(!l.current);
			},
			...o,
			children: /* @__PURE__ */ z("div", {
				ref: c,
				className: "iro-conversation-content",
				children: i
			})
		}), d ? /* @__PURE__ */ z(Y, {
			size: "sm",
			icon: /* @__PURE__ */ z(mi, {}),
			className: "iro-conversation-latest",
			onClick: () => {
				l.current = !0, im(s.current, ["full", "smooth"].includes(cn(s.current)));
			},
			children: n
		}) : null]
	});
}
// src/components/count-bubble/CountBubble.tsx
function om({ count: e, max: n = 99, tone: r = "danger", corner: i, className: a, ...o }) {
	return e <= 0 ? null : /* @__PURE__ */ z("span", {
		"data-tone": r,
		"data-corner": i || void 0,
		className: t("iro-count-bubble", a),
		...o,
		children: e > n ? `${n}+` : e
	});
}
// src/components/counter/Counter.tsx
var sm = 700, cm = (e) => 1 - (1 - e) ** 4, lm = (e) => Math.round(e).toLocaleString();
function um({ value: e, format: n = lm, className: r, ...i }) {
	let a = I(null), [o, s] = L(e), c = I(e), [l, u] = L(0);
	return F(() => {
		let t = c.current;
		if (e === t) return;
		let n = cn(a.current);
		if (n === "reduced" || n === "off") {
			c.current = e, s(e);
			return;
		}
		u((e) => e + 1);
		let r = performance.now(), i = 0, o = (n) => {
			let a = Math.min((n - r) / sm, 1);
			c.current = t + (e - t) * cm(a), s(c.current), a < 1 && (i = requestAnimationFrame(o));
		};
		return i = requestAnimationFrame(o), () => cancelAnimationFrame(i);
	}, [e]), /* @__PURE__ */ z("span", {
		ref: a,
		"data-bump": l > 0 || void 0,
		className: t("iro-counter", r),
		...i,
		children: n(o)
	}, l);
}
// src/components/crop-box/geometry.ts
var dm = [
	"nw",
	"n",
	"ne",
	"e",
	"se",
	"s",
	"sw",
	"w"
], $ = (e, t, n) => Math.min(n, Math.max(t, e));
function fm(e, t, n, r) {
	return {
		...e,
		x: $(e.x + t, 0, r.width - e.w),
		y: $(e.y + n, 0, r.height - e.h)
	};
}
function pm(e, t, n, r, i = 16) {
	let a = $(t.x, 0, n.width), o = $(t.y, 0, n.height), s = a < e.x ? e.x >= i || n.width - e.x < i : n.width - e.x < i && e.x >= i, c = o < e.y ? e.y >= i || n.height - e.y < i : n.height - e.y < i && e.y >= i, l = s ? e.x : n.width - e.x, u = c ? e.y : n.height - e.y, d = Math.abs(a - e.x), f = Math.abs(o - e.y);
	return r ? (d / r > f ? d = f * r : f = d / r, d < 1e-6 && (d = i * Math.max(1, r)), d = Math.max(d, i, i * r), d = Math.min(d, l, u * r), f = d / r) : (d = Math.min(Math.max(d, i), l), f = Math.min(Math.max(f, i), u)), {
		x: s ? e.x - d : e.x,
		y: c ? e.y - f : e.y,
		w: d,
		h: f
	};
}
function mm(e, t, n, r, i, a, o = 16) {
	if (t.length === 2) {
		let s = t.includes("e"), c = t.includes("s");
		return pm({
			x: s ? e.x : e.x + e.w,
			y: c ? e.y : e.y + e.h
		}, {
			x: (s ? e.x + e.w : e.x) + n,
			y: (c ? e.y + e.h : e.y) + r
		}, i, a, o);
	}
	let s = t === "e" || t === "w", { x: c, y: l, w: u, h: d } = e, f = a ? Math.max(o, o * a) : o, p = a ? Math.max(o, o / a) : o;
	if (t === "e" && (u = $(u + n, f, i.width - c)), t === "w") {
		let e = $(c + n, 0, c + u - f);
		u += c - e, c = e;
	}
	if (t === "s" && (d = $(d + r, p, i.height - l)), t === "n") {
		let e = $(l + r, 0, l + d - p);
		d += l - e, l = e;
	}
	if (!a) return {
		x: c,
		y: l,
		w: u,
		h: d
	};
	if (s) {
		let n = u / a;
		if (n > i.height) {
			n = i.height;
			let e = n * a;
			t === "w" && (c += u - e), u = e;
		}
		return {
			x: c,
			y: $(e.y + e.h / 2 - n / 2, 0, i.height - n),
			w: u,
			h: n
		};
	}
	let m = d * a;
	if (m > i.width) {
		m = i.width;
		let e = m / a;
		t === "n" && (l += d - e), d = e;
	}
	return {
		x: $(e.x + e.w / 2 - m / 2, 0, i.width - m),
		y: l,
		w: m,
		h: d
	};
}
function hm(e, t) {
	let n = $(Math.round(e.w), 1, t.width), r = $(Math.round(e.h), 1, t.height);
	return {
		x: $(Math.round(e.x), 0, t.width - n),
		y: $(Math.round(e.y), 0, t.height - r),
		w: n,
		h: r
	};
}
// src/components/crop-box/CropBox.tsx
var gm = {
	nw: [0, 0],
	n: [50, 0],
	ne: [100, 0],
	e: [100, 50],
	se: [100, 100],
	s: [50, 100],
	sw: [0, 100],
	w: [0, 50]
}, _m = 1500, eh = (e, t) => `${e / t * 100}%`, th = (e, t) => e.x === t.x && e.y === t.y && e.w === t.w && e.h === t.h;
function nh({ src: e, alt: n, placeholder: r, size: i, value: a, onChange: o, ratio: s = null, min: c = null, readOnly: l = !1, className: u, ...d }) {
	let f = I(null), p = I(null), m = I(null), [h, g] = L(null), [_, v] = L({
		width: 0,
		height: 0
	}), [y, b] = L(null), x = h ?? (y && th(y.over, a) ? y.rect : a);
	F(() => {
		if (!y) return;
		if (!th(y.over, a)) return b(null);
		let e = setTimeout(() => b(null), _m);
		return () => clearTimeout(e);
	}, [
		y,
		a.x,
		a.y,
		a.w,
		a.h
	]), gt(() => {
		let e = f.current;
		if (!e) return;
		let t = new ResizeObserver(([e]) => {
			e && v({
				width: e.contentRect.width,
				height: e.contentRect.height
			});
		});
		return t.observe(e), () => t.disconnect();
	}, []);
	let S = l ? 0 : 12, C = _.width > S && _.height > S ? Math.min((_.width - S) / i.width, (_.height - S) / i.height) : 0, w = i.width * C, T = i.height * C, E = (e) => {
		let t = p.current?.getBoundingClientRect();
		return !t || !C ? {
			x: 0,
			y: 0
		} : {
			x: (e.clientX - t.left) / C,
			y: (e.clientY - t.top) / C
		};
	}, D = (e) => {
		if (l || e.button !== 0 || !C) return;
		e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId);
		let t = e.target, n = t.dataset.handle, r = E(e);
		n ? m.current = {
			kind: "handle",
			handle: n,
			...r,
			from: x
		} : t.dataset.crop ? m.current = {
			kind: "move",
			...r,
			from: x
		} : m.current = {
			kind: "draw",
			at: r
		};
	}, O = (e) => {
		let t = m.current;
		if (!t) return;
		let n = E(e);
		t.kind === "draw" ? g(pm(t.at, n, i, s)) : t.kind === "move" ? g(fm(t.from, n.x - t.x, n.y - t.y, i)) : g(mm(t.from, t.handle, n.x - t.x, n.y - t.y, i, s));
	}, k = () => {
		if (m.current = null, !h) return;
		let e = hm(h, i);
		o?.(e), b({
			rect: e,
			over: a
		}), g(null);
	}, A = (e) => {
		let t = Math.max(1, Math.round(Math.max(i.width, i.height) / 200)) * (e.shiftKey ? 10 : 1), n = {
			ArrowLeft: [-t, 0],
			ArrowRight: [t, 0],
			ArrowUp: [0, -t],
			ArrowDown: [0, t]
		}[e.key];
		n && !l && (e.preventDefault(), e.stopPropagation(), o?.(hm(fm(a, n[0], n[1], i), i)));
	}, j = Math.round(x.w), M = Math.round(x.h), N = c !== null && (typeof c == "number" ? Math.min(j, M) < c : j < c.width || M < c.height), ee = c === null ? "" : typeof c == "number" ? `${c}` : `${c.width}×${c.height}`, P = h !== null, te = {
		left: eh(x.x, i.width),
		top: eh(x.y, i.height),
		width: eh(x.w, i.width),
		height: eh(x.h, i.height)
	}, ne = x.w * C < 120 || x.h * C < 44, re = (x.y + x.h) * C > T - 24, ie = x.x * C > w - 110;
	return /* @__PURE__ */ z("div", {
		ref: f,
		role: "group",
		tabIndex: l ? void 0 : 0,
		"aria-label": l ? `Cropped to ${j} × ${M} px` : `Crop box, ${j} × ${M} px${N ? `, under ${ee} px` : ""}. Drag to move or resize it, or draw a new one; arrow keys move it.`,
		"data-readonly": l || void 0,
		"data-dragging": P || void 0,
		"data-under": N || void 0,
		onPointerDown: D,
		onPointerMove: O,
		onPointerUp: k,
		onPointerCancel: k,
		onKeyDown: A,
		className: t("iro-crop-box", u),
		...d,
		children: /* @__PURE__ */ B("div", {
			ref: p,
			className: "iro-crop-box-picture",
			style: {
				width: w,
				height: T
			},
			children: [
				r ? /* @__PURE__ */ z("img", {
					src: r,
					alt: "",
					draggable: !1,
					className: "iro-crop-box-placeholder"
				}) : null,
				/* @__PURE__ */ z("img", {
					src: e,
					alt: n,
					draggable: !1
				}),
				/* @__PURE__ */ z("div", {
					"aria-hidden": "true",
					className: "iro-crop-box-dim",
					children: /* @__PURE__ */ z("div", { style: te })
				}),
				/* @__PURE__ */ z("div", {
					"data-crop": "1",
					className: "iro-crop-box-rect",
					style: te,
					children: l ? null : /* @__PURE__ */ B(R, { children: [
						P ? [1, 2].flatMap((e) => [/* @__PURE__ */ z("span", {
							"aria-hidden": "true",
							className: "iro-crop-box-grid",
							"data-axis": "x",
							style: { left: `${e * 100 / 3}%` }
						}, `v${e}`), /* @__PURE__ */ z("span", {
							"aria-hidden": "true",
							className: "iro-crop-box-grid",
							"data-axis": "y",
							style: { top: `${e * 100 / 3}%` }
						}, `h${e}`)]) : null,
						dm.map((e) => /* @__PURE__ */ z("span", {
							"data-handle": e,
							"aria-hidden": "true",
							className: "iro-crop-box-handle",
							style: {
								left: `${gm[e][0]}%`,
								top: `${gm[e][1]}%`
							}
						}, e)),
						/* @__PURE__ */ B("span", {
							className: "iro-crop-box-size",
							"data-place": ne ? re ? "above" : "below" : "inside",
							"data-end": ie || void 0,
							children: [
								j,
								" × ",
								M,
								N ? ` < ${ee}` : ""
							]
						})
					] })
				})
			]
		})
	});
}
// src/components/curve-chart/curve.ts
var rh = new Intl.NumberFormat("en"), ih = new Intl.NumberFormat("en", { notation: "compact" }), ah = (e) => Number(e.toPrecision(12));
function oh(e, t) {
	if (t <= 0) return e;
	let n = 0;
	return e.map((e, r) => (n = n * t + (1 - t) * e) / (1 - t ** (r + 1)));
}
function sh(e, t, n = 5) {
	if (!(t > e)) return [ah(e)];
	let r = Math.max(1, n), i = 10 ** Math.floor(Math.log10((t - e) / r)), a = (n) => Math.abs((t - e) / n - r), o = [
		1,
		2,
		5,
		10
	].map((e) => e * i).reduce((e, t) => a(t) < a(e) ? t : e), s = [];
	for (let n = Math.ceil(e / o) * o; n <= t + o * 1e-9; n += o) s.push(ah(n));
	return s;
}
function ch(e, t) {
	let n = [];
	for (let r = Math.ceil(Math.log10(e)); r <= Math.floor(Math.log10(t)); r++) n.push(ah(10 ** r));
	if (n.length >= 2) return n;
	let r = [];
	for (let n = Math.floor(Math.log10(e)); n <= Math.ceil(Math.log10(t)); n++) for (let i of [
		1,
		2,
		5
	]) {
		let a = ah(i * 10 ** n);
		a >= e && a <= t && r.push(a);
	}
	return r.length >= 2 ? r : [ah(e), ah(t)];
}
function lh(e) {
	if (e === 0) return "0";
	let t = Math.abs(e);
	return t < .001 || t >= 1e6 ? e.toExponential(1).replace("e+", "e") : String(Number(e.toPrecision(3)));
}
var uh = (e) => (e < 1e4 ? rh : ih).format(e);
function dh(e, t) {
	if (!e.length) return -1;
	let n = 0, r = e.length - 1;
	for (; r - n > 1;) {
		let i = n + r >> 1;
		e[i] <= t ? n = i : r = i;
	}
	return Math.abs(e[r] - t) < Math.abs(e[n] - t) ? r : n;
}
// src/components/curve-chart/CurveChart.tsx
var fh = 10, ph = 16, mh = 26, hh = 54, gh = .06, _h = 200;
function eg({ label: e, points: t, smoothing: n = 0, log: r = !1, height: i = 200, color: a = "var(--iro-accent)", format: o = lh, ...s }) {
	let [c, l] = nu(), { xs: u, raw: d, smoothed: f } = _t(() => {
		let e = r ? t.filter((e) => e[1] > 0) : t, i = e.map((e) => e[1]);
		return {
			xs: e.map((e) => e[0]),
			raw: i,
			smoothed: oh(i, n)
		};
	}, [
		t,
		n,
		r
	]), p = u.length, m = p - 1, { active: h, setActive: g, keys: _ } = tu(p, -1), v = n > 0, y = `color-mix(in oklab, ${a} 25%, transparent)`, b = _t(() => {
		let t = Math.ceil(p / _h), n = u.flatMap((e, n) => n % t === 0 || n === p - 1 ? [[
			uh(e),
			o(f[n]),
			...v ? [o(d[n])] : []
		]] : []);
		return {
			columns: [
				"Step",
				e,
				...v ? ["Raw"] : []
			],
			rows: n
		};
	}, [
		u,
		d,
		f,
		v,
		p,
		e,
		o
	]), x = Math.max(0, l - hh - ph), S = i - fh - mh, C = u[0] ?? 0, w = u[m] ?? 1, T = r ? Math.log10 : (e) => e, E = p ? Math.min(...d) : 0, D = p ? Math.max(...d) : 1, O = T(E), k = T(D);
	if (k === O) {
		let e = r ? .5 : Math.abs(O) * .1 || 1;
		O -= e, k += e;
	}
	let A = (k - O) * gh;
	O = !r && E >= 0 ? Math.max(0, O - A) : O - A, k += A;
	let j = (e) => hh + (w > C ? (e - C) / (w - C) * x : x / 2), M = (e) => fh + S - (T(e) - O) / (k - O) * S, N = (r ? ch(10 ** O, 10 ** k) : sh(O, k, Math.max(2, Math.round(S / 45)))).filter((e) => T(e) >= O && T(e) <= k), ee = sh(C, w, Math.max(2, Math.round(x / 110))).filter((e) => Number.isInteger(e) && e >= C && e <= w), P = (e) => pc(e.map((e, t) => [j(u[t]), M(e)]));
	function te(e) {
		if (!p || !x) return;
		let t = e.clientX - e.currentTarget.getBoundingClientRect().left;
		g(dh(u, C + (t - hh) / x * (w - C)));
	}
	return /* @__PURE__ */ B(uc, {
		name: "curve-chart",
		label: e,
		table: b,
		...s,
		children: [/* @__PURE__ */ B("figcaption", {
			className: "iro-curve-chart-head",
			children: [/* @__PURE__ */ z("span", {
				className: "iro-curve-chart-title",
				children: e
			}), p ? /* @__PURE__ */ B("span", {
				className: "iro-curve-chart-latest",
				children: [
					o(f[m]),
					" at step ",
					uh(u[m])
				]
			}) : null]
		}), /* @__PURE__ */ B("div", {
			ref: c,
			className: "iro-chart-plot",
			style: { height: i },
			children: [
				p === 0 ? /* @__PURE__ */ z("div", {
					className: "iro-curve-chart-empty",
					children: "No values yet"
				}) : null,
				p > 0 && l > 0 ? /* @__PURE__ */ B("svg", {
					width: l,
					height: i,
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ z(dc, {
							ticks: N,
							y: M,
							gutter: hh,
							width: hh + x,
							format: o
						}),
						ee.map((e) => /* @__PURE__ */ z("text", {
							className: "iro-chart-axis",
							x: j(e),
							y: fh + S + 17,
							textAnchor: "middle",
							children: uh(e)
						}, e)),
						/* @__PURE__ */ B("g", {
							className: "iro-chart-series",
							style: { color: a },
							children: [v ? /* @__PURE__ */ z("path", {
								className: "iro-chart-line iro-curve-chart-raw",
								d: P(d)
							}) : null, /* @__PURE__ */ z("path", {
								className: "iro-chart-line",
								d: P(f)
							})]
						}),
						h === null ? null : /* @__PURE__ */ B("g", {
							style: { color: a },
							children: [/* @__PURE__ */ z("line", {
								className: "iro-chart-crosshair",
								x1: j(u[h]),
								x2: j(u[h]),
								y1: fh,
								y2: fh + S
							}), /* @__PURE__ */ z("circle", {
								className: "iro-chart-dot",
								cx: j(u[h]),
								cy: M(f[h]),
								r: 4
							})]
						})
					]
				}) : null,
				p > 0 ? /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("div", {
					className: "iro-chart-hit",
					role: "img",
					"aria-label": `${e}, step ${uh(C)} to ${uh(w)}. Arrow keys read each step.`,
					tabIndex: 0,
					onPointerMove: te,
					onPointerDown: te,
					..._
				}), /* @__PURE__ */ z(tl, {
					open: h !== null,
					x: h === null ? 0 : j(u[h]),
					y: fh,
					width: l,
					title: h === null ? "" : `Step ${uh(u[h])}`,
					rows: h === null ? [] : [{
						name: e,
						value: o(f[h]),
						color: a,
						kind: "line"
					}, ...v ? [{
						name: "raw",
						value: o(d[h]),
						color: y,
						kind: "line"
					}] : []]
				})] }) : null
			]
		})]
	});
}
// src/components/skeleton/Skeleton.tsx
function tg({ width: e, height: n, shape: r = "block", className: i, style: a, ...o }) {
	return /* @__PURE__ */ z("span", {
		"aria-hidden": "true",
		"data-iro-animate": "pulse",
		"data-shape": r,
		className: t("iro-skeleton", i),
		style: {
			width: e,
			height: n,
			...a
		},
		...o
	});
}
// src/components/data-table/rows.ts
var ng = new Intl.Collator(void 0, {
	numeric: !0,
	sensitivity: "base"
}), rg = (e, t) => typeof e == "number" && typeof t == "number" ? e - t : ng.compare(String(e), String(t));
function ig(e, t, n) {
	let r = n === "asc" ? 1 : -1;
	return e.map((e, n) => ({
		row: e,
		index: n,
		key: t(e)
	})).sort((e, t) => rg(e.key, t.key) * r || e.index - t.index).map(({ row: e }) => e);
}
function ag(e, t, n, r, i = (e) => e) {
	let a = (e, o) => i(e).flatMap((e) => {
		let i = t(e), s = r?.(e) ?? [], c = s.length > 0 && n.has(i);
		return [{
			row: e,
			key: i,
			depth: o,
			hasChildren: s.length > 0,
			open: c
		}, ...c ? a(s, o + 1) : []];
	});
	return a(e, 0);
}
// src/components/data-table/DataTable.tsx
var og = 5, sg = {
	asc: "ascending",
	desc: "descending"
};
function cg(e, t, n) {
	let [r, i] = L(t);
	return [e === void 0 ? r : e, (e) => {
		i(e), n?.(e);
	}];
}
function lg({ label: e, columns: n, rows: r, rowKey: i, rowLabel: a = i, sort: o, defaultSort: s = null, onSortChange: c, selectable: l = !1, selected: u, onSelectedChange: d, subRows: f, defaultExpanded: p = [], empty: m = "Nothing to show.", loading: h = !1, maxHeight: g, size: _ = "md", className: v, style: y, ...b }) {
	let [x, S] = cg(o, s, c), [C, w] = cg(u, [], d), [T, E] = L(() => new Set(p)), D = n.find(({ id: e }) => e === x?.column), O = ag(r, i, T, f, (e) => x && D?.sortValue ? ig(e, D.sortValue, x.direction) : e), k = r.map(i), A = new Set(C), j = k.filter((e) => A.has(e)).length, M = n.length + +!!l, N = n.some(({ footer: e }) => e !== void 0), ee;
	return ee = h ? Array.from({ length: og }, (e, t) => /* @__PURE__ */ B("tr", { children: [l ? /* @__PURE__ */ z("td", { className: "iro-data-table-check" }) : null, n.map((e) => /* @__PURE__ */ z("td", {
		"data-align": e.align,
		children: /* @__PURE__ */ z(tg, { width: e.align === "end" ? "50%" : "70%" })
	}, e.id))] }, t)) : O.length === 0 ? /* @__PURE__ */ z("tr", { children: /* @__PURE__ */ z("td", {
		className: "iro-data-table-empty",
		colSpan: M,
		children: m
	}) }) : O.map(({ row: e, key: t, depth: r, hasChildren: i, open: o }) => /* @__PURE__ */ B("tr", {
		"data-selected": A.has(t) || void 0,
		"data-depth": r || void 0,
		children: [l ? /* @__PURE__ */ z("td", {
			className: "iro-data-table-check",
			children: r === 0 ? /* @__PURE__ */ z(af, {
				"aria-label": `Select ${a(e)}`,
				checked: A.has(t),
				onCheckedChange: (e) => function(e, t) {
					w(t ? [...C, e] : C.filter((t) => t !== e));
				}(t, e)
			}) : null
		}) : null, n.map((n, s) => /* @__PURE__ */ z("td", {
			"data-align": n.align,
			children: s === 0 && f ? /* @__PURE__ */ B("span", {
				className: "iro-data-table-tree",
				style: { "--depth": r },
				children: [i ? /* @__PURE__ */ z("button", {
					type: "button",
					className: "iro-data-table-toggle",
					"aria-expanded": o,
					"aria-label": `${o ? "Close" : "Open"} ${a(e)}`,
					onClick: () => function(e) {
						let t = new Set(T);
						t.delete(e) || t.add(e), E(t);
					}(t),
					children: /* @__PURE__ */ z(_r, {})
				}) : /* @__PURE__ */ z("span", { className: "iro-data-table-toggle" }), n.cell(e)]
			}) : n.cell(e)
		}, n.id))]
	}, t)), /* @__PURE__ */ z("div", {
		className: t("iro-data-table", v),
		"data-size": _,
		"data-scroll": g !== void 0 || void 0,
		style: {
			maxHeight: g,
			...y
		},
		...b,
		children: /* @__PURE__ */ B("table", {
			"aria-label": e,
			"aria-busy": h || void 0,
			children: [
				/* @__PURE__ */ z("thead", { children: /* @__PURE__ */ B("tr", { children: [l ? /* @__PURE__ */ z("th", {
					className: "iro-data-table-check",
					scope: "col",
					children: /* @__PURE__ */ z(af, {
						"aria-label": "Select all rows",
						checked: k.length > 0 && j === k.length,
						indeterminate: j > 0 && j < k.length,
						onCheckedChange: function(e) {
							let t = C.filter((e) => !k.includes(e));
							w(e ? [...t, ...k] : t);
						}
					})
				}) : null, n.map((e) => {
					let t = x?.column === e.id ? x.direction : null;
					return /* @__PURE__ */ z("th", {
						scope: "col",
						"data-align": e.align,
						style: { width: e.width },
						"aria-sort": e.sortValue ? t ? sg[t] : "none" : void 0,
						children: e.sortValue ? /* @__PURE__ */ B("button", {
							type: "button",
							className: "iro-data-table-sort",
							"data-sorted": t ?? void 0,
							onClick: () => S(function(e, t) {
								return e?.column === t ? e.direction === "asc" ? {
									column: t,
									direction: "desc"
								} : null : {
									column: t,
									direction: "asc"
								};
							}(x, e.id)),
							children: [e.header, /* @__PURE__ */ z("span", {
								className: "iro-data-table-sort-icon",
								children: z(t === "asc" ? ti : t === "desc" ? q : ni, {})
							})]
						}) : e.header
					}, e.id);
				})] }) }),
				/* @__PURE__ */ z("tbody", { children: ee }),
				N && !h ? /* @__PURE__ */ z("tfoot", { children: /* @__PURE__ */ B("tr", { children: [l ? /* @__PURE__ */ z("td", { className: "iro-data-table-check" }) : null, n.map((e) => /* @__PURE__ */ z("td", {
					"data-align": e.align,
					children: e.footer
				}, e.id))] }) }) : null
			]
		})
	});
}
// src/components/date-picker/DatePicker.tsx
var ug = (e) => md(e, {
	day: "numeric",
	month: "short",
	year: "numeric"
});
function dg({ value: e, onValueChange: n, placeholder: r = "Pick a day", format: i = ug, size: a = "md", disabled: o, invalid: s, id: c, className: l, "aria-label": u, ...d }) {
	let [f, p] = L(!1), m = mt();
	return /* @__PURE__ */ z(gf, {
		open: f,
		onOpenChange: p,
		align: "start",
		trigger: /* @__PURE__ */ B("button", {
			type: "button",
			id: c,
			disabled: o,
			"aria-label": u ? `${u}: ${e ? i(e) : r ?? ""}` : void 0,
			"aria-describedby": u ? void 0 : m,
			"aria-invalid": s || void 0,
			"data-size": a,
			"data-invalid": s || void 0,
			className: t("iro-select", "iro-date-picker", l),
			children: [/* @__PURE__ */ z("span", {
				className: "iro-select-lead",
				children: /* @__PURE__ */ z(G, { icon: M })
			}), /* @__PURE__ */ z("span", {
				id: m,
				className: e ? "iro-select-value" : "iro-select-value iro-select-placeholder",
				children: e ? i(e) : r
			})]
		}),
		children: /* @__PURE__ */ z(nf, {
			...d,
			value: e,
			onValueChange: (e) => {
				n(e), p(!1);
			}
		})
	});
}
// src/components/shared/firstFocus.ts
var fg = [
	"a[href]",
	"button",
	"input",
	"select",
	"textarea",
	"[tabindex]"
].map((e) => `${e}:not([tabindex="-1"], [aria-hidden="true"], :disabled)`).join(", "), pg = [
	"input:not([type=\"file\"], [type=\"button\"], [type=\"submit\"])",
	"select",
	"textarea",
	...[
		"combobox",
		"checkbox",
		"radio",
		"switch"
	].map((e) => `[role="${e}"]`)
].join(", ");
function mg(e, t) {
	return (n) => {
		if (n === "touch") return e.current ?? !0;
		let r = t.current?.querySelector(fg);
		return !r?.matches(pg) || r;
	};
}
// src/components/dialog/Dialog.tsx
function hg({ title: e, description: n, children: r, footer: i, trigger: a, open: o, onOpenChange: s, size: c = "md", width: l, bare: u, "aria-label": d, closeLabel: f = "Close", className: p }) {
	let m = J(), h = I(null), g = I(null), _ = l === void 0 ? void 0 : { "--dialog-width": typeof l == "number" ? `${l}px` : l };
	return /* @__PURE__ */ B(U.Root, {
		open: o,
		onOpenChange: s ? (e) => s(e) : void 0,
		children: [a ? /* @__PURE__ */ z(U.Trigger, { render: a }) : null, /* @__PURE__ */ B(U.Portal, {
			container: m,
			children: [/* @__PURE__ */ z(U.Backdrop, { className: "iro-dialog-backdrop" }), /* @__PURE__ */ B(U.Popup, {
				ref: h,
				initialFocus: mg(h, g),
				className: t("iro-dialog", p),
				"data-size": c,
				style: _,
				"aria-label": e ? void 0 : d,
				children: [
					e ? /* @__PURE__ */ B("header", {
						className: "iro-dialog-header",
						children: [
							/* @__PURE__ */ z(U.Title, {
								className: "iro-dialog-title",
								children: e
							}),
							/* @__PURE__ */ z(U.Close, { render: /* @__PURE__ */ z(X, {
								icon: /* @__PURE__ */ z(ai, {}),
								label: f,
								size: "sm",
								tooltip: !1
							}) }),
							n ? /* @__PURE__ */ z(U.Description, {
								className: "iro-dialog-description",
								children: n
							}) : null
						]
					}) : null,
					r ? /* @__PURE__ */ z("div", {
						ref: g,
						className: "iro-dialog-body",
						"data-bare": u || void 0,
						children: r
					}) : null,
					i ? /* @__PURE__ */ z("footer", {
						className: "iro-dialog-footer",
						children: i
					}) : null
				]
			})]
		})]
	});
}
// src/components/divider/Divider.tsx
function gg({ orientation: e = "horizontal", className: n }) {
	return /* @__PURE__ */ z(_n, {
		orientation: e,
		className: t("iro-divider", n)
	});
}
// src/components/donut-chart/DonutChart.tsx
var _g = 2, e_ = .12, t_ = 6;
function n_({ label: e, parts: t, centerLabel: n, centerValue: r, size: i = 160, legend: a = !0, format: o = ml, ...s }) {
	let { active: c, setActive: l, keys: u } = tu(t.length), d = t.reduce((e, t) => e + Math.max(t.value, 0), 0), f = t.map((e) => d > 0 ? Math.max(e.value, 0) / d : 0), p = t.map((e, t) => hl(t, e.color)), m = Math.round(i * e_), h = i / 2, g = (i - m) / 2, _ = f.filter((e) => e > 0).length > 1 ? _g / (2 * Math.PI * g) : 0, v = f.map((e, t) => f.slice(0, t).reduce((e, t) => e + t, 0));
	function y(e) {
		let t = e.currentTarget.getBoundingClientRect(), n = e.clientX - t.left - h, r = e.clientY - t.top - h;
		if (Math.abs(Math.hypot(n, r) - g) > m / 2 + t_) return l(null);
		let i = (Math.atan2(n, -r) / (2 * Math.PI) + 1) % 1, a = v.findIndex((e, t) => f[t] > 0 && i >= e && i < e + f[t]);
		l(a === -1 ? null : a);
	}
	return /* @__PURE__ */ z(uc, {
		name: "donut-chart",
		label: e,
		legend: a ? t.map((e, t) => ({
			name: e.name,
			color: p[t],
			kind: "box",
			value: o(e.value),
			share: gl(f[t])
		})) : void 0,
		legendLayout: "rows",
		table: {
			columns: [
				"",
				"Value",
				"Share"
			],
			rows: t.map((e, t) => [
				e.name,
				o(e.value),
				gl(f[t])
			])
		},
		...s,
		children: /* @__PURE__ */ B("div", {
			className: "iro-donut-chart-ring",
			"data-active": c !== null || void 0,
			style: {
				width: i,
				height: i
			},
			children: [
				/* @__PURE__ */ z("svg", {
					width: i,
					height: i,
					"aria-hidden": "true",
					children: /* @__PURE__ */ z("g", {
						className: "iro-donut-chart-parts",
						children: t.map((e, t) => f[t] > _ ? /* @__PURE__ */ z("path", {
							className: "iro-donut-chart-part",
							"data-active": t === c || void 0,
							style: { color: p[t] },
							strokeWidth: m,
							d: _c(h, h, g, v[t] + _ / 2, v[t] + f[t] - _ / 2)
						}, t) : null)
					})
				}),
				/* @__PURE__ */ B("div", {
					className: "iro-donut-chart-center",
					role: "status",
					children: [/* @__PURE__ */ z("strong", { children: c === null ? r ?? o(d) : o(t[c].value) }), /* @__PURE__ */ z("span", { children: c === null ? n : `${t[c].name} · ${gl(f[c])}` })]
				}),
				/* @__PURE__ */ z("div", {
					className: "iro-chart-hit",
					role: "img",
					"aria-label": `${e}. Arrow keys read each part.`,
					tabIndex: 0,
					onPointerMove: y,
					onPointerDown: y,
					...u
				})
			]
		})
	});
}
// src/components/drawer/Drawer.tsx
function r_({ title: e, description: n, children: r, footer: i, trigger: a, open: o, onOpenChange: s, className: c }) {
	let l = J();
	return /* @__PURE__ */ B(er.Root, {
		swipeDirection: "down",
		open: o,
		onOpenChange: s ? (e) => s(e) : void 0,
		children: [a ? /* @__PURE__ */ z(er.Trigger, { render: a }) : null, /* @__PURE__ */ B(er.Portal, {
			container: l,
			children: [/* @__PURE__ */ z(er.Backdrop, { className: "iro-dialog-backdrop" }), /* @__PURE__ */ z(er.Viewport, {
				className: "iro-drawer-viewport",
				children: /* @__PURE__ */ B(er.Popup, {
					className: t("iro-drawer", c),
					children: [/* @__PURE__ */ z("span", {
						className: "iro-drawer-handle",
						"aria-hidden": "true"
					}), /* @__PURE__ */ B(er.Content, {
						className: "iro-drawer-content",
						children: [
							/* @__PURE__ */ z(er.Title, {
								className: "iro-drawer-title",
								children: e
							}),
							n ? /* @__PURE__ */ z(er.Description, {
								className: "iro-drawer-description",
								children: n
							}) : null,
							r ? /* @__PURE__ */ z("div", {
								className: "iro-drawer-body",
								children: r
							}) : null,
							i ? /* @__PURE__ */ z("footer", {
								className: "iro-drawer-footer",
								children: i
							}) : null
						]
					})]
				})
			})]
		})]
	});
}
// src/components/drop-zone/DropZone.tsx
function i_(e) {
	return Array.from(e.dataTransfer.types).includes("Files");
}
function a_({ onFiles: e, title: n, hint: r, icon: i = /* @__PURE__ */ z(di, {}), multiple: a, accept: o, disabled: s, compact: c, iconOnly: l, className: u }) {
	let d = l && typeof n == "string" ? n : void 0, [f, p] = L(!1), m = I(null), h = (t) => {
		let n = Array.from(t ?? []);
		n.length && e(a ? n : n.slice(0, 1));
	};
	return /* @__PURE__ */ B("button", {
		type: "button",
		disabled: s,
		"data-over": f || void 0,
		"data-compact": c || void 0,
		"data-icon-only": l || void 0,
		"aria-label": d,
		title: d,
		className: t("iro-drop-zone", u),
		onClick: () => m.current?.click(),
		onDragOver: (e) => {
			!s && i_(e) && (e.preventDefault(), p(!0));
		},
		onDragLeave: (e) => {
			e.currentTarget.contains(e.relatedTarget) || p(!1);
		},
		onDrop: (e) => {
			!s && i_(e) && (e.preventDefault(), p(!1), h(e.dataTransfer.files));
		},
		children: [
			/* @__PURE__ */ z("input", {
				ref: m,
				type: "file",
				accept: o,
				multiple: a,
				hidden: !0,
				tabIndex: -1,
				onChange: (e) => {
					h(e.target.files), e.target.value = "";
				}
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-drop-zone-icon",
				children: i
			}),
			l ? null : /* @__PURE__ */ z("span", {
				className: "iro-drop-zone-title",
				children: n
			}),
			r && !l ? /* @__PURE__ */ z("span", {
				className: "iro-drop-zone-hint",
				children: r
			}) : null
		]
	});
}
// src/components/empty-state/EmptyState.tsx
function o_({ title: e, icon: n, action: r, tone: i = "neutral", className: a, children: o, ...s }) {
	return /* @__PURE__ */ B("div", {
		className: t("iro-empty", a),
		"data-tone": i,
		...s,
		children: [
			n ? /* @__PURE__ */ z("span", {
				className: "iro-empty-icon",
				children: n
			}) : null,
			/* @__PURE__ */ z("strong", {
				className: "iro-empty-title",
				children: e
			}),
			o ? /* @__PURE__ */ z("p", {
				className: "iro-empty-text",
				children: o
			}) : null,
			r ? /* @__PURE__ */ z("div", {
				className: "iro-empty-action",
				children: r
			}) : null
		]
	});
}
// src/components/environment-variables/names.ts
var s_ = /^[A-Za-z_][A-Za-z0-9_]*$/, c_ = "•".repeat(12);
function l_({ taken: e, onAdd: t }) {
	let [n, r] = L(""), [i, a] = L(""), [o, s] = L(!1), [c, l] = L(null), u = () => {
		let c = function(e, t) {
			return e ? s_.test(e) ? t.includes(e) ? `${e} is already set.` : null : "Use letters, digits and _, not starting with a digit." : "Enter a name.";
		}(n.trim(), e);
		l(c), c || (t({
			name: n.trim(),
			value: i,
			secret: o
		}), r(""), a(""), s(!1));
	}, d = (e) => {
		e.key === "Enter" && u();
	};
	return /* @__PURE__ */ B("div", {
		className: "iro-env-vars-add",
		children: [
			/* @__PURE__ */ z(_f, {
				size: "sm",
				"aria-label": "New variable name",
				placeholder: "NAME",
				value: n,
				invalid: !!c,
				spellCheck: !1,
				onChange: (e) => r(e.currentTarget.value),
				onKeyDown: d
			}),
			/* @__PURE__ */ z(_f, {
				size: "sm",
				"aria-label": "New variable value",
				placeholder: "value",
				type: o ? "password" : "text",
				autoComplete: "off",
				value: i,
				onChange: (e) => a(e.currentTarget.value),
				onKeyDown: d
			}),
			/* @__PURE__ */ z(af, {
				label: "Secret",
				checked: o,
				onCheckedChange: s
			}),
			/* @__PURE__ */ z(Y, {
				size: "sm",
				onClick: u,
				children: "Add"
			}),
			c ? /* @__PURE__ */ z("p", {
				className: "iro-env-vars-problem",
				role: "alert",
				children: c
			}) : null
		]
	});
}
function u_({ variables: e, onChange: n, title: r, revealLabel: i = "Show values", className: a }) {
	let [o, s] = L(!1), [c, l] = L([]), u = e.some((e) => e.secret), d = (t, r) => n?.(e.map((e) => e.name === t ? {
		...e,
		value: r
	} : e));
	return /* @__PURE__ */ B("section", {
		"data-editable": n ? !0 : void 0,
		className: t("iro-env-vars", a),
		children: [
			r || u ? /* @__PURE__ */ B("header", {
				className: "iro-env-vars-head",
				children: [r ? /* @__PURE__ */ z("span", {
					className: "iro-env-vars-title",
					children: r
				}) : null, u ? /* @__PURE__ */ z(pf, {
					size: "sm",
					label: i,
					checked: o,
					onCheckedChange: s
				}) : null]
			}) : null,
			/* @__PURE__ */ z("dl", {
				className: "iro-env-vars-list",
				children: e.map(({ name: t, value: r, secret: i }) => {
					let a = i && !o && !c.includes(t), s = i && !o ? /* @__PURE__ */ z(X, {
						size: "sm",
						icon: z(a ? ra : ia, {}),
						label: `${a ? "Show" : "Hide"} ${t}`,
						onClick: () => l(a ? [...c, t] : c.filter((e) => e !== t))
					}) : null;
					return /* @__PURE__ */ B("div", {
						className: "iro-env-var",
						children: [/* @__PURE__ */ z("dt", {
							className: "iro-env-var-name",
							children: t
						}), /* @__PURE__ */ B("dd", {
							className: "iro-env-var-value",
							"data-hidden": a || void 0,
							children: [
								n ? /* @__PURE__ */ z(_f, {
									size: "sm",
									"aria-label": `Value of ${t}`,
									type: a ? "password" : "text",
									autoComplete: "off",
									spellCheck: !1,
									value: r,
									end: s,
									onChange: (e) => d(t, e.currentTarget.value)
								}) : /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("span", { children: a ? c_ : r }), s] }),
								/* @__PURE__ */ z(df, {
									text: r,
									label: `Copy ${t}`
								}),
								n ? /* @__PURE__ */ z(X, {
									size: "sm",
									icon: /* @__PURE__ */ z(ii, {}),
									label: `Remove ${t}`,
									onClick: () => n(e.filter((e) => e.name !== t))
								}) : null
							]
						})]
					}, t);
				})
			}),
			n ? /* @__PURE__ */ z(l_, {
				taken: e.map((e) => e.name),
				onAdd: (t) => n([...e, t])
			}) : null
		]
	});
}
// src/components/fallback-face/FallbackFace.tsx
function d_({ icon: e, color: n = "blue", className: r, style: i, ...a }) {
	return /* @__PURE__ */ z("div", {
		"aria-hidden": "true",
		className: t("iro-fallback-face", r),
		style: {
			"--face-color": `var(--iro-${n})`,
			"--face-ink": `var(--iro-${n}-ink)`,
			...i
		},
		...a,
		children: /* @__PURE__ */ z("span", {
			className: "iro-fallback-face-tile",
			children: e
		})
	});
}
// src/components/field/Field.tsx
function f_({ label: e, hint: n, error: r, layout: i = "top", labelWidth: a, action: o, disabled: s, className: c, style: l, children: u, ...d }) {
	let f = typeof a == "number" ? `${a}px` : a, p = /* @__PURE__ */ z(an.Label, {
		className: "iro-field-label",
		children: e
	});
	return /* @__PURE__ */ B(an.Root, {
		disabled: s,
		invalid: r ? !0 : void 0,
		"data-layout": i,
		className: t("iro-field", c),
		style: f ? {
			...l,
			"--field-label-width": f
		} : l,
		...d,
		children: [o ? /* @__PURE__ */ B("div", {
			className: "iro-field-head",
			children: [p, o]
		}) : p, /* @__PURE__ */ B("div", {
			className: "iro-field-body",
			children: [u, r ? /* @__PURE__ */ B(an.Error, {
				match: !0,
				className: "iro-field-error",
				children: [/* @__PURE__ */ z(ui, {}), r]
			}) : n ? /* @__PURE__ */ z(an.Description, {
				className: "iro-field-hint",
				children: n
			}) : null]
		})]
	});
}
// src/components/tree-row/TreeRow.tsx
function p_({ label: e, depth: n = 0, icon: r, open: i, selected: a, dirty: o, meta: s, actions: c, onClick: l, onToggle: u, onContextMenu: d, size: f = "md", buttonProps: p, className: m }) {
	let h = i !== void 0;
	return /* @__PURE__ */ B("div", {
		"data-size": f,
		"data-selected": a || void 0,
		className: t("iro-tree-row", m),
		style: { "--tree-depth": n },
		children: [/* @__PURE__ */ B("button", {
			type: "button",
			className: "iro-tree-row-main",
			"aria-expanded": h ? i : void 0,
			"aria-current": a || void 0,
			onClick: h ? u ?? l : l,
			onContextMenu: d,
			...p,
			children: [
				/* @__PURE__ */ z("span", {
					className: "iro-tree-row-chevron",
					"data-open": i || void 0,
					children: h ? /* @__PURE__ */ z(_r, {}) : null
				}),
				r ? /* @__PURE__ */ z("span", {
					className: "iro-tree-row-icon",
					children: r
				}) : null,
				/* @__PURE__ */ z("span", {
					className: "iro-tree-row-label",
					children: e
				}),
				o ? /* @__PURE__ */ z("span", {
					className: "iro-tree-row-dirty",
					role: "img",
					title: "Unsaved changes",
					"aria-label": "Unsaved changes"
				}) : null,
				s ? /* @__PURE__ */ z("span", {
					className: "iro-tree-row-meta",
					children: s
				}) : null
			]
		}), c ? /* @__PURE__ */ z("span", {
			className: "iro-tree-row-actions",
			children: c
		}) : null]
	});
}
// src/components/file-tree/keys.ts
function m_(e, t, n) {
	let r = e[t];
	if (!r) return null;
	let i = e.length - 1, a = r.open !== void 0;
	switch (n) {
		case "ArrowDown": return {
			type: "focus",
			index: Math.min(t + 1, i)
		};
		case "ArrowUp": return {
			type: "focus",
			index: Math.max(t - 1, 0)
		};
		case "Home": return {
			type: "focus",
			index: 0
		};
		case "End": return {
			type: "focus",
			index: i
		};
		case "ArrowRight": return a && !r.open ? {
			type: "open",
			index: t
		} : a && e[t + 1]?.depth > r.depth ? {
			type: "focus",
			index: t + 1
		} : null;
		case "ArrowLeft":
			if (a && r.open) return {
				type: "close",
				index: t
			};
			for (let n = t - 1; n >= 0; n--) if (e[n].depth < r.depth) return {
				type: "focus",
				index: n
			};
			return null;
	}
	if (n.length !== 1 || n === " ") return null;
	let o = n.toLowerCase();
	for (let n = 1; n <= e.length; n++) {
		let r = (t + n) % e.length;
		if (e[r].label.toLowerCase().startsWith(o)) return {
			type: "focus",
			index: r
		};
	}
	return null;
}
// src/components/file-tree/FileTree.tsx
var h_ = (e) => [...e].sort((e, t) => Number(!e.children) - Number(!t.children) || e.name.localeCompare(t.name));
function g_(e, t, n = "", r = 0) {
	return h_(e).flatMap((e) => {
		let i = n ? `${n}/${e.name}` : e.name, a = e.children ? t.has(i) : void 0, o = {
			node: e,
			path: i,
			depth: r,
			open: a
		};
		return a && e.children ? [o, ...g_(e.children, t, i, r + 1)] : [o];
	});
}
function __({ nodes: e, selected: n, onSelect: r, open: i, onOpenChange: a, defaultOpen: o = [], label: s = "Files", className: c }) {
	let [l, u] = L(o), [d, f] = L(), p = I(/* @__PURE__ */ new Map()), m = new Set(i ?? l), g = g_(e, m), _ = g.map((e) => e.path), v = [d, n].find((e) => e && _.includes(e)) ?? _[0], y = (e, t) => {
		if (m.has(e) === t) return;
		let n = t ? [...m, e] : [...m].filter((t) => t !== e);
		u(n), a?.(n);
	}, b = (e, t) => {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		let n = m_(g.map((e) => ({
			depth: e.depth,
			open: e.open,
			label: e.node.name
		})), t, e.key);
		if (!n) return;
		e.preventDefault();
		let r = g[n.index].path;
		n.type === "focus" ? p.current.get(r)?.focus() : y(r, n.type === "open");
	};
	return /* @__PURE__ */ z("div", {
		role: "tree",
		"aria-label": s,
		className: t("iro-file-tree", c),
		children: g.map((e, t) => {
			let i = e.open !== void 0;
			return /* @__PURE__ */ z(p_, {
				label: e.node.name,
				depth: e.depth,
				icon: e.node.icon ?? /* @__PURE__ */ z(G, {
					icon: i ? e.open ? h : te : rt,
					size: "1em"
				}),
				open: e.open,
				selected: !i && e.path === n,
				dirty: e.node.dirty,
				meta: e.node.meta,
				onClick: () => i ? y(e.path, !e.open) : r?.(e.path, e.node),
				buttonProps: {
					ref: (t) => {
						t ? p.current.set(e.path, t) : p.current.delete(e.path);
					},
					role: "treeitem",
					"aria-level": e.depth + 1,
					"aria-selected": i ? void 0 : e.path === n,
					"aria-current": void 0,
					tabIndex: e.path === v ? 0 : -1,
					onFocus: () => f(e.path),
					onKeyDown: (e) => b(e, t)
				}
			}, e.path);
		})
	});
}
// src/components/floating-bar/FloatingBar.tsx
function e1({ inline: e = !1, className: n, ...r }) {
	let i = J(), a = /* @__PURE__ */ z("div", {
		"data-inline": e || void 0,
		className: t("iro-floating-bar", n),
		...r
	});
	return e || !i ? a : tr(a, i);
}
// src/components/icon-well/IconWell.tsx
function t1({ size: e = 42, lit: n, className: r, style: i, ...a }) {
	return /* @__PURE__ */ z("span", {
		"data-lit": n || void 0,
		className: t("iro-icon-well", r),
		style: {
			"--well-size": `${e}px`,
			...i
		},
		...a
	});
}
function n1(e, t, n) {
	let [r, i] = L(null), a = n?.width ?? null, o = n?.height ?? null;
	return F(() => {
		let n = t.current;
		if (!n || !e || a === null || o === null || !function(e, t, n) {
			return e.width * t > n.width || e.height * t > n.height;
		}({
			width: n.clientWidth,
			height: n.clientHeight
		}, window.devicePixelRatio, {
			width: a,
			height: o
		})) return;
		let r = null, s = !0, c = new IntersectionObserver((t) => {
			t.some((e) => e.isIntersecting) && !r && (c.disconnect(), r = new Image(), r.decoding = "async", r.src = e, r.decode().then(() => s && i(e)).catch(() => void 0));
		}, { rootMargin: "200px" });
		return c.observe(n), () => {
			s = !1, c.disconnect(), r && !r.complete && (r.src = "");
		};
	}, [
		e,
		t,
		a,
		o
	]), r === e;
}
// src/components/image/Image.tsx
function r1({ src: e, alt: n, ratio: r, fit: i = "cover", caption: a, fallback: o, preview: s, onLoad: c, onError: l, className: u, style: d, ...f }) {
	let [p, m] = L("loading"), h = s ?? e, [g, _] = L(h);
	h !== g && (_(h), m("loading"));
	let v = I(null), [y, b] = L(null), x = n1(s ? e : void 0, v, y?.src === s ? y : null);
	return /* @__PURE__ */ B("figure", {
		"data-state": p,
		"data-fit": i,
		"data-ratio": r !== void 0 || void 0,
		"data-preview": s ? "" : void 0,
		className: t("iro-image", u),
		style: {
			"--image-ratio": r,
			...d
		},
		children: [/* @__PURE__ */ B("div", {
			ref: v,
			className: "iro-image-frame",
			children: [
				p === "loading" && !s ? /* @__PURE__ */ z(tg, { className: "iro-image-placeholder" }) : null,
				p === "failed" ? /* @__PURE__ */ z("div", {
					className: "iro-image-failed",
					role: "img",
					"aria-label": n,
					children: o ?? /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z(oa, {}), /* @__PURE__ */ z("span", { children: n })] })
				}) : /* @__PURE__ */ z("img", {
					src: h,
					alt: n,
					className: "iro-image-img",
					...f,
					onLoad: (e) => {
						let { naturalWidth: t, naturalHeight: n } = e.currentTarget;
						s && b({
							src: s,
							width: t,
							height: n
						}), m("loaded"), c?.(e);
					},
					onError: (e) => {
						m("failed"), l?.(e);
					}
				}),
				x && p === "loaded" ? /* @__PURE__ */ z("img", {
					src: e,
					alt: "",
					"aria-hidden": "true",
					draggable: !1,
					className: "iro-image-sharp"
				}) : null
			]
		}), a ? /* @__PURE__ */ z("figcaption", {
			className: "iro-image-caption",
			children: a
		}) : null]
	});
}
function i1(e, t, n, r) {
	if (e <= 0) return null;
	let i = Math.min(Math.max(Math.floor(t / r), 0), e - 1), a = Math.min(Math.max(Math.ceil((t + n) / r) - 1, i), e - 1);
	return [Math.max(i - 8, 0), Math.min(a + 8, e - 1)];
}
// src/components/image-strip/ImageStrip.tsx
var a1 = (e) => e instanceof HTMLElement && (e.isContentEditable || e.tagName === "INPUT" || e.tagName === "TEXTAREA");
function o1({ count: e, index: n, onIndexChange: r, renderTile: i, tileLabel: a, tileTitle: o, onTileAuxClick: s, tileClassName: c, tile: l = {
	width: 64,
	height: 64
}, keys: u = !1, previousLabel: d = "Previous image", nextLabel: f = "Next image", className: p, style: m, ...h }) {
	let g = I(null), [_, v] = L({
		scroll: 0,
		width: 0
	}), y = l.width + 6;
	gt(() => {
		let e = g.current;
		if (!e) return;
		let t = () => v({
			scroll: e.scrollLeft,
			width: e.clientWidth
		});
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.addEventListener("scroll", t, { passive: !0 }), () => {
			n.disconnect(), e.removeEventListener("scroll", t);
		};
	}, []), F(() => {
		let t = g.current;
		if (!t || n < 0 || n >= e) return;
		let r = function(e, t, n, r, i, a) {
			let o = e * i, s = o + i, c = (e) => Math.min(Math.max(e, 0), Math.max(a, 0));
			return s >= n + r ? e === t - 1 ? c(a) : c(s - r) : o <= n ? c(o) : null;
		}(n, e, t.scrollLeft, t.clientWidth, y, t.scrollWidth - t.clientWidth);
		r !== null && (t.scrollLeft = r);
	}, [
		n,
		e,
		y
	]);
	let b = (t) => {
		e > 0 && r((n + t + e) % e);
	}, x = I(b);
	x.current = b, F(() => {
		let e = g.current;
		if (!e) return;
		let t = (t) => {
			Math.abs(t.deltaY) <= Math.abs(t.deltaX) || e.scrollWidth <= e.clientWidth || (t.preventDefault(), e.scrollLeft += t.deltaMode === 1 ? t.deltaY * 16 : t.deltaY);
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, []), F(() => {
		if (!u) return;
		let e = (e) => {
			e.key !== "ArrowLeft" && e.key !== "ArrowRight" || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || a1(e.target) || document.querySelector("[role=dialog], [role=menu], [role=listbox]") || g.current?.checkVisibility() && (e.preventDefault(), x.current(e.key === "ArrowLeft" ? -1 : 1));
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [u]);
	let S = i1(e, _.scroll, _.width, y), C = S ? Array.from({ length: S[1] - S[0] + 1 }, (e, t) => S[0] + t) : [];
	return /* @__PURE__ */ B("div", {
		className: t("iro-image-strip", p),
		style: {
			height: l.height,
			...m
		},
		...h,
		children: [
			/* @__PURE__ */ z(X, {
				icon: /* @__PURE__ */ z(ei, {}),
				label: d,
				size: "tall",
				variant: "secondary",
				disabled: e < 2,
				onClick: () => b(-1)
			}),
			/* @__PURE__ */ z("div", {
				ref: g,
				className: "iro-image-strip-scroller",
				children: /* @__PURE__ */ z("div", {
					className: "iro-image-strip-track",
					style: {
						width: Math.max(0, e * y - 6),
						height: l.height
					},
					children: C.map((e) => {
						let u = e === n;
						return /* @__PURE__ */ z("button", {
							type: "button",
							tabIndex: -1,
							onMouseDown: (e) => e.preventDefault(),
							onClick: () => r(e),
							onAuxClick: s ? (t) => s(e, t) : void 0,
							"aria-label": a(e),
							"aria-pressed": u,
							title: o?.(e),
							className: t("iro-image-strip-tile", c?.(e) || void 0),
							style: {
								left: e * y,
								width: l.width,
								height: l.height
							},
							children: i(e, u)
						}, e);
					})
				})
			}),
			/* @__PURE__ */ z(X, {
				icon: /* @__PURE__ */ z(_r, {}),
				label: f,
				size: "tall",
				variant: "secondary",
				disabled: e < 2,
				onClick: () => b(1)
			})
		]
	});
}
// src/components/veil/Veil.tsx
function s1({ active: e, children: n, label: r = "NSFW", compact: i, onReveal: a, className: o }) {
	let [s, c] = L(!1), [l, u] = L(e);
	l !== e && (u(e), c(!1));
	let d = e && !s;
	return /* @__PURE__ */ B("div", {
		"data-veiled": d || void 0,
		className: t("iro-veil", o),
		children: [/* @__PURE__ */ z("div", {
			className: "iro-veil-content",
			"aria-hidden": d || void 0,
			children: n
		}), d ? /* @__PURE__ */ B("button", {
			type: "button",
			className: "iro-veil-cover",
			"aria-label": i ? `${r}: click to reveal` : void 0,
			onClick: (e) => {
				e.stopPropagation(), e.preventDefault(), c(!0), a?.();
			},
			children: [/* @__PURE__ */ B("span", {
				className: "iro-veil-tag",
				children: [/* @__PURE__ */ z(ia, {}), r]
			}), i ? null : /* @__PURE__ */ z("span", {
				className: "iro-veil-hint",
				children: " Click to reveal"
			})]
		}) : null]
	});
}
// src/components/image-carousel/ImageCarousel.tsx
function c1({ image: e, fade: t }) {
	let n = I(null), [r, i] = L(null), a = n1(e.full, n, r?.src === e.thumb ? r : null);
	return /* @__PURE__ */ B("span", {
		ref: n,
		className: "iro-image-carousel-picture",
		"data-fade": t || void 0,
		children: [/* @__PURE__ */ z("img", {
			src: e.thumb,
			alt: "",
			decoding: "async",
			draggable: !1,
			onLoad: (t) => i({
				src: e.thumb,
				width: t.currentTarget.naturalWidth,
				height: t.currentTarget.naturalHeight
			})
		}), a ? /* @__PURE__ */ z("img", {
			src: e.full,
			alt: "",
			"aria-hidden": "true",
			draggable: !1
		}) : null]
	});
}
function l1({ images: e, label: n, blurNsfw: r = !0, ratio: i = .8, empty: a, onIndexChange: o, previousLabel: s = "Previous image", nextLabel: c = "Next image", className: l, style: u, ...d }) {
	let [f, p] = L(0), [m, h] = L(() => /* @__PURE__ */ new Set()), [g, _] = L(r);
	g !== r && (_(r), h(/* @__PURE__ */ new Set()));
	let [v, y] = L(e);
	v !== e && (y(e), p(0), h(/* @__PURE__ */ new Set()));
	let b = e.length, x = Math.max(0, Math.min(f, b - 1)), S = e[x], [C] = L(S?.full);
	F(() => o?.(x), [x, o]);
	let w = (e) => {
		b > 0 && p((t) => (t + e + b) % b);
	}, T = (t) => !!(e[t]?.nsfw && r && !m.has(t)), E = { "--image-carousel-ratio": i };
	return S ? /* @__PURE__ */ B("div", {
		className: t("iro-image-carousel", l),
		style: {
			...E,
			...u
		},
		...d,
		children: [/* @__PURE__ */ B("section", {
			"aria-roledescription": "carousel",
			"aria-label": n,
			tabIndex: 0,
			onKeyDown: (e) => {
				if (e.key === "ArrowRight") w(1);
				else if (e.key === "ArrowLeft") w(-1);
				else return;
				e.preventDefault();
			},
			className: "iro-image-carousel-stage",
			children: [
				/* @__PURE__ */ z(s1, {
					active: T(x),
					onReveal: () => h((e) => new Set(e).add(x)),
					children: /* @__PURE__ */ z(c1, {
						image: S,
						fade: S.full !== C
					}, S.full)
				}, x),
				b > 1 ? /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z(X, {
					icon: /* @__PURE__ */ z(ei, {}),
					label: s,
					variant: "secondary",
					size: "sm",
					className: "iro-image-carousel-step",
					"data-side": "previous",
					onClick: () => w(-1)
				}), /* @__PURE__ */ z(X, {
					icon: /* @__PURE__ */ z(_r, {}),
					label: c,
					variant: "secondary",
					size: "sm",
					className: "iro-image-carousel-step",
					"data-side": "next",
					onClick: () => w(1)
				})] }) : null,
				/* @__PURE__ */ B("div", {
					className: "iro-image-carousel-bar",
					children: [S.video ? /* @__PURE__ */ B("span", {
						className: "iro-image-carousel-video",
						children: [/* @__PURE__ */ z(fa, {}), "Video · first frame"]
					}) : null, /* @__PURE__ */ B("span", {
						className: "iro-image-carousel-count",
						children: [
							x + 1,
							" / ",
							b
						]
					})]
				})
			]
		}), b > 1 ? /* @__PURE__ */ z(o1, {
			count: b,
			index: x,
			onIndexChange: p,
			tile: {
				width: 44,
				height: 56
			},
			tileLabel: (t) => `Image ${t + 1}${e[t]?.nsfw ? " (NSFW)" : ""}`,
			renderTile: (t) => {
				let n = e[t];
				return n ? /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("img", {
					src: n.thumb,
					alt: "",
					loading: "lazy",
					decoding: "async",
					"data-veiled": T(t) || void 0
				}), n.video ? /* @__PURE__ */ z("span", {
					className: "iro-image-carousel-tile-play",
					children: /* @__PURE__ */ z(fa, {})
				}) : null] }) : null;
			}
		}) : null]
	}) : /* @__PURE__ */ z("div", {
		className: t("iro-image-carousel-empty", l),
		style: {
			...E,
			...u
		},
		...d,
		children: a
	});
}
// src/components/image-compare/ImageCompare.tsx
var u1 = (e) => Math.min(Math.max(e, 0), 100);
function d1({ a: e, b: t }) {
	let [n, r] = L(!1), i = n ? t : e;
	return /* @__PURE__ */ B("button", {
		type: "button",
		className: "iro-image-compare-flip",
		onClick: () => r((e) => !e),
		children: [
			/* @__PURE__ */ z("img", {
				src: e.src,
				alt: "",
				draggable: !1,
				"data-hidden": n || void 0
			}),
			/* @__PURE__ */ z("img", {
				src: t.src,
				alt: "",
				draggable: !1,
				"data-hidden": !n || void 0
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-image-compare-tag",
				children: i.label
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-image-compare-tag",
				"data-end": "",
				children: "Click to switch"
			})
		]
	});
}
function f1({ a: e, b: t, handleLabel: n }) {
	let r = I(null), [i, a] = L(50), [o, s] = L(!1), c = (e) => {
		let t = r.current?.getBoundingClientRect();
		t && a(u1((e.clientX - t.left) / t.width * 100));
	};
	return /* @__PURE__ */ B("div", {
		ref: r,
		className: "iro-image-compare-slider",
		"data-dragging": o || void 0,
		onPointerDown: (e) => {
			e.currentTarget.setPointerCapture(e.pointerId), s(!0), c(e);
		},
		onPointerMove: (e) => {
			e.currentTarget.hasPointerCapture(e.pointerId) && c(e);
		},
		onLostPointerCapture: () => s(!1),
		children: [
			/* @__PURE__ */ z("img", {
				src: t.src,
				alt: t.label,
				draggable: !1
			}),
			/* @__PURE__ */ z("img", {
				src: e.src,
				alt: e.label,
				draggable: !1,
				style: { clipPath: `inset(0 ${100 - i}% 0 0)` }
			}),
			/* @__PURE__ */ B("div", {
				role: "slider",
				tabIndex: 0,
				"aria-label": n,
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				"aria-valuenow": Math.round(i),
				onKeyDown: (e) => {
					let t = e.shiftKey ? 10 : 2;
					if (e.key === "ArrowLeft") a((e) => u1(e - t));
					else if (e.key === "ArrowRight") a((e) => u1(e + t));
					else if (e.key === "Home") a(0);
					else if (e.key === "End") a(100);
					else return;
					e.preventDefault();
				},
				className: "iro-image-compare-handle",
				style: { left: `${i}%` },
				children: [/* @__PURE__ */ z("span", { className: "iro-image-compare-line" }), /* @__PURE__ */ z("span", {
					className: "iro-image-compare-grip",
					children: /* @__PURE__ */ z(G, {
						icon: at,
						size: 12
					})
				})]
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-image-compare-tag",
				children: e.label
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-image-compare-tag",
				"data-end": "",
				children: t.label
			})
		]
	});
}
function p1({ a: e, b: n, mode: r, handleLabel: i = "Where the images meet", className: a, ...o }) {
	return /* @__PURE__ */ z("div", {
		"data-mode": r,
		className: t("iro-image-compare", a),
		...o,
		children: r === "side" ? /* @__PURE__ */ z("div", {
			className: "iro-image-compare-side",
			children: [e, n].map((e) => /* @__PURE__ */ B("div", {
				className: "iro-image-compare-cell",
				children: [/* @__PURE__ */ z("img", {
					src: e.src,
					alt: e.label,
					draggable: !1
				}), /* @__PURE__ */ z("span", {
					className: "iro-image-compare-tag",
					children: e.label
				})]
			}, e.src))
		}) : r === "flip" ? /* @__PURE__ */ z(d1, {
			a: e,
			b: n
		}) : /* @__PURE__ */ z(f1, {
			a: e,
			b: n,
			handleLabel: i
		})
	});
}
// src/components/segmented/Segmented.tsx
function m1({ options: e, value: n, onValueChange: r, size: i = "md", full: a = !1, disabled: o, className: s, "aria-label": c }) {
	let l = I(null), [u, d] = L(null);
	return gt(() => {
		let e = l.current;
		if (!e) return;
		let t = () => {
			let t = e.querySelector(".iro-segmented-option[data-checked]");
			if (!t) return d(null);
			let n = Number.parseFloat(getComputedStyle(e).width) - 2 * e.clientLeft, r = t.offsetLeft, i = n - r - t.offsetWidth;
			d((e) => ({
				left: r,
				right: i,
				toward: e && e.left !== r ? r > e.left ? "end" : "start" : e?.toward
			}));
		};
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [n]), /* @__PURE__ */ B(rr, {
		ref: l,
		value: n,
		onValueChange: (e) => r(e),
		disabled: o,
		"aria-label": c,
		"data-size": i,
		"data-full": a || void 0,
		className: t("iro-segmented", s),
		children: [u ? /* @__PURE__ */ z("span", {
			className: "iro-segmented-thumb",
			"data-toward": u.toward,
			style: {
				left: u.left,
				right: u.right
			},
			"aria-hidden": "true"
		}) : null, e.map((e) => /* @__PURE__ */ B(nr.Root, {
			value: e.value,
			disabled: e.disabled,
			title: e.title,
			"aria-label": e.label == null ? e.title : void 0,
			"data-icon-only": e.label == null || void 0,
			className: "iro-segmented-option",
			children: [e.icon, e.label]
		}, e.value))]
	});
}
// src/components/image-compare/ImageCompareDialog.tsx
var h1 = [
	{
		value: "flip",
		label: "Flip"
	},
	{
		value: "slider",
		label: "Slider"
	},
	{
		value: "side",
		label: "Side by side"
	}
], g1 = {
	flip: "Click the image (or press Space) to switch between them and see what changes.",
	slider: "Drag the line, or move it with ← →.",
	side: "A on the left, B on the right."
};
function _1({ a: e, b: t, trigger: n, open: r, onOpenChange: i, title: a = "Compare two images" }) {
	let [o, s] = L("flip");
	return /* @__PURE__ */ z(hg, {
		trigger: n,
		open: r,
		onOpenChange: i,
		title: a,
		width: 1200,
		children: /* @__PURE__ */ B("div", {
			className: "iro-image-compare-dialog",
			children: [
				/* @__PURE__ */ z(m1, {
					size: "sm",
					"aria-label": "How to compare",
					options: h1,
					value: o,
					onValueChange: s
				}),
				/* @__PURE__ */ z(p1, {
					mode: o,
					a: e,
					b: t,
					className: "iro-image-compare-dialog-box"
				}),
				/* @__PURE__ */ z("p", {
					className: "iro-image-compare-hint",
					children: g1[o]
				})
			]
		})
	});
}
// src/components/image-framer/frame.ts
function e0(e, t, n) {
	if (n.resize === "stretch") return {
		left: 0,
		top: 0,
		...t
	};
	let r = (n.resize === "fit" ? Math.min : Math.max)(t.width / e.width, t.height / e.height) * n.zoom, i = e.width * r, a = e.height * r;
	return {
		left: (t.width - i) / 2 + n.x * Math.abs(t.width - i) / 2,
		top: (t.height - a) / 2 + n.y * Math.abs(t.height - a) / 2,
		width: i,
		height: a
	};
}
function t0(e, t, n) {
	let r = e0(e, t, n);
	return {
		width: Math.abs(t.width - r.width) / 2,
		height: Math.abs(t.height - r.height) / 2
	};
}
// src/components/image-framer/ImageFramer.tsx
var n0 = (e, t, n) => Math.min(n, Math.max(t, e)), r0 = (e, t) => `${e / t * 100}%`;
function i0({ src: e, alt: n, image: r, canvas: i, frame: a, onChange: o, overlay: s, fill: c, maxHeight: l = 300, className: u, style: d, ...f }) {
	let p = I(null), m = I(null), [h, g] = L(null), _ = h ?? a, v = e0(r, i, _), y = t0(r, i, _), b = _.resize !== "stretch" && (y.width > .5 || y.height > .5), x = (e, t, n) => {
		let a = t0(r, i, e);
		return {
			...e,
			x: a.width > .5 ? n0(e.x + t / a.width, -1, 1) : e.x,
			y: a.height > .5 ? n0(e.y + n / a.height, -1, 1) : e.y
		};
	}, S = (e) => {
		b && e.button === 0 && (e.currentTarget.setPointerCapture(e.pointerId), m.current = {
			x: e.clientX,
			y: e.clientY,
			from: a
		});
	}, C = (e) => {
		let t = m.current, n = p.current;
		if (!t || !n) return;
		let r = i.width / n.clientWidth;
		g(x(t.from, (e.clientX - t.x) * r, (e.clientY - t.y) * r));
	}, w = () => {
		h && o(h), m.current = null, g(null);
	};
	return /* @__PURE__ */ B("div", {
		ref: p,
		role: "group",
		tabIndex: 0,
		"aria-label": `${n} on the ${i.width}×${i.height} canvas. Arrow keys move it, plus and minus zoom, 0 centers it.`,
		"data-movable": b || void 0,
		onPointerDown: S,
		onPointerMove: C,
		onPointerUp: w,
		onPointerCancel: w,
		onKeyDown: (e) => {
			let t = (e.shiftKey ? .25 : .05) * Math.max(i.width, i.height), n = {
				ArrowLeft: [-t, 0],
				ArrowRight: [t, 0],
				ArrowUp: [0, -t],
				ArrowDown: [0, t]
			}[e.key];
			if (n && b) o(x(a, n[0], n[1]));
			else if ((e.key === "+" || e.key === "=") && a.resize !== "stretch") o({
				...a,
				zoom: n0(a.zoom + .1, 1, 4)
			});
			else if (e.key === "-" && a.resize !== "stretch") o({
				...a,
				zoom: n0(a.zoom - .1, 1, 4)
			});
			else if (e.key === "0") o({
				...a,
				zoom: 1,
				x: 0,
				y: 0
			});
			else return;
			e.preventDefault();
		},
		className: t("iro-image-framer", u),
		style: {
			aspectRatio: `${i.width} / ${i.height}`,
			width: `min(100%, ${l * i.width / i.height}px)`,
			...c ? { background: c } : null,
			...d
		},
		...f,
		children: [/* @__PURE__ */ B("div", {
			className: "iro-image-framer-picture",
			style: {
				left: r0(v.left, i.width),
				top: r0(v.top, i.height),
				width: r0(v.width, i.width),
				height: r0(v.height, i.height)
			},
			children: [/* @__PURE__ */ z("img", {
				src: e,
				alt: n,
				draggable: !1
			}), s]
		}), /* @__PURE__ */ B("div", {
			"aria-hidden": "true",
			className: "iro-image-framer-grid",
			children: [[1, 2].map((e) => /* @__PURE__ */ z("span", {
				"data-axis": "x",
				style: { left: `${e * 100 / 3}%` }
			}, `v${e}`)), [1, 2].map((e) => /* @__PURE__ */ z("span", {
				"data-axis": "y",
				style: { top: `${e * 100 / 3}%` }
			}, `h${e}`))]
		})]
	});
}
// src/components/inherit-field/InheritField.tsx
function a0({ inherited: e, overridden: n, onOverriddenChange: r, baseLabel: i = "Base", customLabel: a = "Custom", className: o, children: s, ...c }) {
	return /* @__PURE__ */ z(f_, {
		className: t("iro-inherit-field", o),
		action: /* @__PURE__ */ B("button", {
			type: "button",
			className: "iro-inherit-field-link",
			"data-overridden": n || void 0,
			title: n ? "Use the base value again" : "Set a value of its own",
			onClick: () => r(!n),
			children: [z(n ? ca : sa, {}), n ? a : i]
		}),
		...c,
		children: n ? s : /* @__PURE__ */ z("div", {
			className: "iro-inherit-field-value",
			children: e
		})
	});
}
// src/components/inline-input/InlineInput.tsx
function o0({ muted: e, mono: n, size: r = "md", variant: i = "inline", className: a, ...o }) {
	return /* @__PURE__ */ z("input", {
		spellCheck: !1,
		"data-muted": e || void 0,
		"data-mono": n || void 0,
		"data-size": r,
		"data-variant": i,
		className: t("iro-inline-input", a),
		...o
	});
}
// src/components/lightbox/LightboxVideo.tsx
var s0 = 2500;
function c0({ src: e, poster: t, label: n, sizeOf: r, width: i, height: a, onAuxClick: o }) {
	let s = I(null), c = I(null), [l, u] = L(!1), [d, f] = L(0), [p, m] = L(0), [h, g] = L(!1), [_, v] = L(!1), [y, b] = L(null), [x, S] = L(!1), C = I(0), w = I(!1), T = ft(() => {
		S(!1), clearTimeout(C.current), C.current = window.setTimeout(() => S(!0), s0);
	}, []);
	F(() => (T(), () => clearTimeout(C.current)), [T]), F(() => {
		let e = () => v(document.fullscreenElement !== null && document.fullscreenElement === s.current);
		return document.addEventListener("fullscreenchange", e), () => document.removeEventListener("fullscreenchange", e);
	}, []);
	let E = l && x;
	F(() => {
		if (!l || E) return;
		let e = requestAnimationFrame(function t() {
			c.current && f(c.current.currentTime), e = requestAnimationFrame(t);
		});
		return () => cancelAnimationFrame(e);
	}, [l, E]);
	let D = () => {
		let e = c.current;
		e && (e.paused ? e.play().catch(() => void 0) : e.pause());
	}, O = i && a ? {
		width: i,
		height: a
	} : y;
	return /* @__PURE__ */ B("div", {
		ref: s,
		className: "iro-lightbox-video",
		"data-resting": E || void 0,
		style: O && !_ ? r(O.width, O.height) : void 0,
		onPointerMove: T,
		onPointerDown: () => {
			w.current = E, T();
		},
		onFocus: T,
		onKeyDown: (e) => {
			T(), function(e) {
				e.target.closest(".iro-slider") && e.stopPropagation();
			}(e);
		},
		children: [/* @__PURE__ */ z("video", {
			ref: c,
			src: e,
			poster: t,
			"aria-label": n,
			autoPlay: !0,
			loop: !0,
			playsInline: !0,
			onAuxClick: o,
			onClick: (e) => {
				e.nativeEvent.pointerType === "touch" && w.current || D();
			},
			onPlay: () => u(!0),
			onPause: () => u(!1),
			onLoadedMetadata: (e) => b({
				width: e.currentTarget.videoWidth,
				height: e.currentTarget.videoHeight
			}),
			onDurationChange: (e) => m(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0),
			onTimeUpdate: (e) => f(e.currentTarget.currentTime),
			onVolumeChange: (e) => g(e.currentTarget.muted)
		}), /* @__PURE__ */ z("div", {
			className: "iro-lightbox-controls",
			children: /* @__PURE__ */ B("div", {
				className: "iro-lightbox-controls-bar",
				children: [
					/* @__PURE__ */ z(X, {
						size: "sm",
						icon: z(l ? da : fa, {}),
						label: l ? "Pause" : "Play",
						tooltip: !1,
						onClick: D
					}),
					/* @__PURE__ */ z("span", {
						className: "iro-lightbox-time",
						children: ps(d)
					}),
					/* @__PURE__ */ z(fs, {
						size: "sm",
						"aria-label": "Seek",
						min: 0,
						max: p || 1,
						step: .1,
						largeStep: 5,
						value: Math.min(d, p),
						disabled: !p,
						onValueChange: (e) => {
							c.current && (c.current.currentTime = e), f(e);
						}
					}),
					/* @__PURE__ */ z("span", {
						className: "iro-lightbox-time",
						"data-end": "",
						children: ps(p)
					}),
					/* @__PURE__ */ z(X, {
						size: "sm",
						icon: z(h ? ma : pa, {}),
						label: h ? "Unmute" : "Mute",
						tooltip: !1,
						onClick: () => {
							c.current && (c.current.muted = !c.current.muted);
						}
					}),
					document.fullscreenEnabled ? /* @__PURE__ */ z(X, {
						size: "sm",
						icon: /* @__PURE__ */ z(G, { icon: _ ? ae : oe }),
						label: _ ? "Exit full screen" : "Full screen",
						tooltip: !1,
						onClick: () => {
							(_ ? document.exitFullscreen() : s.current?.requestFullscreen())?.catch(() => void 0);
						}
					}) : null
				]
			})
		})]
	});
}
// src/components/lightbox/zoom.ts
var l0 = {
	scale: 1,
	x: 0,
	y: 0
};
function u0(e, t, n) {
	if (e === 0) return {
		dir: 0,
		carry: n
	};
	let r = t || Math.abs(e) >= 50;
	return !r && Math.abs(n + e) < 100 ? {
		dir: 0,
		carry: n + e
	} : {
		dir: (r ? e : n + e) > 0 ? 1 : -1,
		carry: 0
	};
}
// src/components/lightbox/useZoom.ts
function d0(e, t) {
	let [n, r] = L(l0), [i, a] = L(!1), o = I({
		view: n,
		elsewhere: t
	});
	o.current = {
		view: n,
		elsewhere: t
	};
	let s = I(null), c = ft((t) => {
		if (!t) return;
		let n = (t) => {
			t.preventDefault();
			let n = e.current, i = o.current.view, a = !!(n && t.target instanceof Node && n.contains(t.target));
			if (!n || !(a || i.scale > 1)) {
				o.current.elsewhere(t);
				return;
			}
			let s = n.offsetParent?.getBoundingClientRect();
			if (!s) return;
			let c = s.left + n.offsetLeft + n.offsetWidth / 2, l = s.top + n.offsetTop + n.offsetHeight / 2;
			r(function(e, t, n, r) {
				let i = Math.min(Math.max(e.scale * Math.exp(-t * .002), 1), 8);
				return i === 1 ? l0 : {
					scale: i,
					x: n - (n - e.x) * i / e.scale,
					y: r - (r - e.y) * i / e.scale
				};
			}(i, t.deltaY, t.clientX - c, t.clientY - l));
		};
		return t.addEventListener("wheel", n, { passive: !1 }), () => t.removeEventListener("wheel", n);
	}, [e]), l = n.scale > 1, u = () => {
		s.current = null, a(!1);
	};
	return {
		view: n,
		setView: r,
		zoomed: l,
		dragging: i,
		root: c,
		handlers: {
			onPointerDown: (e) => {
				l && e.button === 0 && (e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), s.current = {
					id: e.pointerId,
					x: e.clientX,
					y: e.clientY,
					from: n
				}, a(!0));
			},
			onPointerMove: (e) => {
				let t = s.current;
				t && t.id === e.pointerId && r({
					...t.from,
					x: t.from.x + e.clientX - t.x,
					y: t.from.y + e.clientY - t.y
				});
			},
			onPointerUp: u,
			onPointerCancel: u,
			onDoubleClick: () => r(l0)
		},
		style: { transform: `translate(${n.x}px, ${n.y}px) scale(${n.scale})` }
	};
}
// src/components/lightbox/Lightbox.tsx
function f0(e, t) {
	let n = e.width ?? 1, r = e.height ?? 1, i = Math.min(1, t.width / n, t.height / r);
	return {
		width: n * i,
		height: r * i
	};
}
function p0({ images: e, trigger: n, open: r, onOpenChange: i, index: a, onIndexChange: o, defaultIndex: s = 0, actions: c, onOpenTab: l, closeLabel: u = "Close", previousLabel: d = "Previous", nextLabel: f = "Next", className: p }) {
	let m = J(), [h, g] = L(!1), _ = r ?? h, [v, y] = L(s), b = e.length, x = Math.min(a ?? v, b - 1), S = e[x], C = I({
		current: x,
		carry: 0
	});
	C.current.current = x;
	let w = (e) => {
		let t = (C.current.current + e + b) % b;
		C.current.current = t, y(t), o?.(t);
	}, T = I(null), E = d0(T, (e) => {
		if (b < 2) return;
		let t = u0(e.deltaY || e.deltaX, e.deltaMode !== 0, C.current.carry);
		C.current.carry = t.carry, t.dir && w(t.dir);
	}), [D, O] = L(x);
	D !== x && (O(x), E.setView(l0));
	let [k, A] = L({
		width: 0,
		height: 0
	}), j = ft((e) => {
		if (!e) return;
		let t = () => A({
			width: e.clientWidth,
			height: e.clientHeight
		});
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []), M = !!(S?.preview && S.width && S.height && !S.video), N = _ && M ? S?.src : void 0, [ee, P] = L(null);
	F(() => {
		if (!N) return;
		let e = !0, t = new window.Image();
		t.decoding = "async", t.src = N;
		let n = () => e && P(N);
		return t.decode().then(n, n), () => {
			e = !1, t.complete || (t.src = "");
		};
	}, [N]);
	let te = (e) => {
		e.button === 1 && l && S && (e.preventDefault(), l(S));
	};
	return /* @__PURE__ */ B(U.Root, {
		open: r,
		onOpenChange: (e) => {
			g(e), i?.(e);
		},
		children: [n ? /* @__PURE__ */ z(U.Trigger, { render: n }) : null, /* @__PURE__ */ B(U.Portal, {
			container: m,
			children: [/* @__PURE__ */ z(U.Backdrop, {
				ref: E.root,
				className: "iro-lightbox-backdrop"
			}), /* @__PURE__ */ B(U.Popup, {
				ref: E.root,
				className: t("iro-lightbox", p),
				onKeyDown: (e) => {
					b < 2 || (e.key === "ArrowLeft" && w(-1), e.key === "ArrowRight" && w(1));
				},
				children: [
					/* @__PURE__ */ B("header", {
						className: "iro-lightbox-bar",
						children: [
							/* @__PURE__ */ z("span", {
								className: "iro-lightbox-count",
								"aria-hidden": "true",
								children: b > 1 ? `${x + 1} / ${b}` : null
							}),
							/* @__PURE__ */ z(U.Title, {
								className: "iro-lightbox-title",
								children: S?.alt
							}),
							/* @__PURE__ */ B("div", {
								className: "iro-lightbox-tools",
								children: [S ? c?.(x) : null, /* @__PURE__ */ z(U.Close, { render: /* @__PURE__ */ z(X, {
									icon: /* @__PURE__ */ z(ai, {}),
									label: u,
									shortcut: "Esc",
									className: "iro-lightbox-close"
								}) })]
							})
						]
					}),
					S ? /* @__PURE__ */ B("figure", {
						className: "iro-lightbox-stage",
						children: [/* @__PURE__ */ z("div", {
							ref: j,
							className: "iro-lightbox-frame",
							children: S.video ? /* @__PURE__ */ z(c0, {
								src: S.video,
								poster: S.preview ?? S.src,
								label: S.alt,
								width: S.width,
								height: S.height,
								sizeOf: (e, t) => f0({
									width: e,
									height: t
								}, k),
								onAuxClick: te
							}, S.video) : /* @__PURE__ */ z("img", {
								ref: T,
								src: M && ee !== S.src ? S.preview : S.src,
								alt: S.alt,
								draggable: !1,
								onMouseDown: (e) => {
									e.button === 1 && e.preventDefault();
								},
								onAuxClick: te,
								...E.handlers,
								"data-dragging": E.dragging || void 0,
								className: "iro-lightbox-img",
								style: {
									...M ? f0(S, k) : null,
									...E.style
								}
							}, x)
						}), S.caption ? /* @__PURE__ */ z("figcaption", {
							className: "iro-lightbox-caption",
							children: S.caption
						}) : null]
					}) : null,
					b > 1 ? /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z(X, {
						icon: /* @__PURE__ */ z(ei, {}),
						label: d,
						shortcut: "←",
						size: "lg",
						className: "iro-lightbox-step",
						"data-side": "previous",
						onClick: () => w(-1)
					}), /* @__PURE__ */ z(X, {
						icon: /* @__PURE__ */ z(_r, {}),
						label: f,
						shortcut: "→",
						size: "lg",
						className: "iro-lightbox-step",
						"data-side": "next",
						onClick: () => w(1)
					})] }) : null
				]
			})]
		})]
	});
}
// src/components/line-chart/LineChart.tsx
var m0 = 10, h0 = 24, g0 = 6;
function _0({ label: e, labels: t, series: n, area: r = !1, smooth: i = !1, points: a = !1, height: o = 200, min: s, max: c, format: l = ml, axis: u, ...d }) {
	let [f, p] = nu(), { active: m, setActive: h, keys: g } = tu(t.length), _ = n.flatMap((e) => e.values).filter((e) => e !== null), { scale: v, tick: y } = ul(s ?? Math.min(0, ..._), c ?? Math.max(0, ..._), _, u), b = o - h0, x = fl(v.ticks.map(y)), S = x + g0, C = t.length > 1 ? (p - S - g0) / (t.length - 1) : 0, w = (e) => t.length > 1 ? S + e * C : (x + p) / 2, T = (e) => m0 + (1 - (e - v.min) / (v.max - v.min)) * (b - m0), E = T(Math.min(Math.max(0, v.min), v.max)), D = pl(t, C || p), O = n.map((e, t) => hl(t, e.color)), k = n.map((e) => e.dashed ? "dash" : r ? "box" : "line"), A = (e) => r && !e.dashed, j = (e) => _l(e, l), M = _t(() => ({
		columns: ["", ...n.map(({ name: e }) => e)],
		rows: t.map((e, t) => [e, ...n.map((e) => _l(e.values[t] ?? null, l))])
	}), [
		t,
		n,
		l
	]);
	function N(e) {
		let n = e.currentTarget.getBoundingClientRect(), r = C ? Math.round((e.clientX - n.left - S) / C) : 0;
		h(Math.min(Math.max(r, 0), t.length - 1));
	}
	let ee = (e) => {
		let n = dl(t[e]) / 2;
		return w(e) < n ? "start" : w(e) + n > p ? "end" : "middle";
	}, P = (e) => (a ? e.map((e, t) => t) : m === null ? [] : [m]).filter((t) => e[t] != null);
	return /* @__PURE__ */ z(uc, {
		name: "line-chart",
		label: e,
		legend: n.length > 1 ? n.map(({ name: e }, t) => ({
			name: e,
			color: O[t],
			kind: k[t]
		})) : void 0,
		table: M,
		...d,
		children: /* @__PURE__ */ B("div", {
			ref: f,
			className: "iro-chart-plot",
			style: { height: o },
			children: [
				p > 0 ? /* @__PURE__ */ B("svg", {
					width: p,
					height: o,
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ z(dc, {
							ticks: v.ticks,
							y: T,
							gutter: x,
							width: p,
							format: y
						}),
						t.map((e, t) => t % D === 0 ? /* @__PURE__ */ z("text", {
							className: "iro-chart-axis",
							x: w(t),
							y: o - 6,
							textAnchor: ee(t),
							children: e
						}, t) : null),
						m === null ? null : /* @__PURE__ */ z("line", {
							className: "iro-chart-crosshair",
							x1: w(m),
							x2: w(m),
							y1: m0,
							y2: b
						}),
						n.map((e, t) => {
							let n = hc(e.values.map((e, t) => e === null ? null : [w(t), T(e)]));
							return /* @__PURE__ */ B("g", {
								className: "iro-chart-series",
								style: { color: O[t] },
								children: [
									A(e) ? n.map((e) => /* @__PURE__ */ z("path", {
										className: "iro-chart-area",
										d: mc(e, E, i)
									}, e[0][0])) : null,
									n.map((t) => /* @__PURE__ */ z("path", {
										className: "iro-chart-line",
										strokeDasharray: e.dashed ? "6 5" : void 0,
										d: pc(t, i)
									}, t[0][0])),
									P(e.values).map((t) => /* @__PURE__ */ z("circle", {
										className: "iro-chart-dot",
										cx: w(t),
										cy: T(e.values[t] ?? 0),
										r: 4
									}, t))
								]
							}, e.name);
						})
					]
				}) : null,
				/* @__PURE__ */ z("div", {
					className: "iro-chart-hit",
					role: "img",
					"aria-label": `${e}. Arrow keys read each point.`,
					tabIndex: 0,
					onPointerMove: N,
					onPointerDown: N,
					...g
				}),
				/* @__PURE__ */ z(tl, {
					open: m !== null,
					x: m === null ? 0 : w(m),
					y: m0,
					width: p,
					title: m === null ? "" : t[m],
					rows: n.map((e, t) => ({
						name: e.name,
						value: j(m === null ? null : e.values[m] ?? null),
						color: O[t],
						kind: k[t]
					}))
				})
			]
		})
	});
}
// src/components/list-item/ListItem.tsx
function ev({ title: e, description: n, start: r, meta: i, actions: a, onClick: o, selected: s, stretched: c, expanded: l, wrap: u, disabled: d, as: f = "div", className: p, ...m }) {
	let h = mt(), g = /* @__PURE__ */ B(R, { children: [
		l === void 0 ? null : /* @__PURE__ */ z("span", {
			className: "iro-list-item-chevron",
			"data-open": l || void 0,
			children: /* @__PURE__ */ z(_r, {})
		}),
		r ? /* @__PURE__ */ z("span", {
			className: "iro-list-item-start",
			children: r
		}) : null,
		/* @__PURE__ */ B("span", {
			className: "iro-list-item-text",
			children: [/* @__PURE__ */ z("span", {
				id: h,
				className: "iro-list-item-title",
				children: e
			}), n ? /* @__PURE__ */ z("span", {
				className: "iro-list-item-description",
				children: n
			}) : null]
		}),
		i ? /* @__PURE__ */ z("span", {
			className: "iro-list-item-meta",
			children: i
		}) : null
	] }), _ = !!(o && c), v = (e, t) => /* @__PURE__ */ z("button", {
		type: "button",
		className: e,
		"aria-pressed": s,
		"aria-expanded": l,
		"aria-labelledby": t ? void 0 : h,
		disabled: d,
		onClick: o,
		children: t
	});
	return /* @__PURE__ */ B(f, {
		"data-selected": s || void 0,
		"data-disabled": d || void 0,
		"data-stretched": _ || void 0,
		"data-wrap": u || void 0,
		className: t("iro-list-item", p),
		...m,
		children: [
			_ ? v("iro-list-item-hit") : null,
			o && !_ ? v("iro-list-item-main", g) : /* @__PURE__ */ z("div", {
				className: "iro-list-item-main",
				children: g
			}),
			a ? /* @__PURE__ */ z("div", {
				className: "iro-list-item-actions",
				children: a
			}) : null
		]
	});
}
// src/components/marker/Marker.tsx
function tv({ icon: e, action: n, className: r, children: i, ...a }) {
	return /* @__PURE__ */ z("div", {
		className: t("iro-marker", r),
		...a,
		children: /* @__PURE__ */ B("span", {
			className: "iro-marker-label",
			children: [
				e,
				i,
				n
			]
		})
	});
}
// src/components/mask-painter/mask.ts
function nv(e) {
	for (let t = 0; t < e.length; t += 4) {
		let n = e[t] ?? 0;
		e[t] = 255, e[t + 1] = 255, e[t + 2] = 255, e[t + 3] = n;
	}
	return e;
}
function rv(e) {
	for (let t = 0; t < e.length; t += 4) {
		let n = e[t + 3] ?? 0;
		e[t] = n, e[t + 1] = n, e[t + 2] = n, e[t + 3] = 255;
	}
	return e;
}
function iv(e) {
	for (let t = 0; t < e.length; t += 4) e[t] = 255, e[t + 1] = 255, e[t + 2] = 255, e[t + 3] = 255 - (e[t + 3] ?? 0);
	return e;
}
function av(e) {
	for (let t = 3; t < e.length; t += 4) if ((e[t] ?? 0) > 0) return !0;
	return !1;
}
function ov(e, t) {
	return Math.max(4, Math.round(Math.min(e, t) * .04));
}
// src/components/mask-painter/MaskPainter.tsx
var sv = "rgb(255 255 255)", cv = 16, lv = [
	"accent",
	"blue",
	"purple",
	"pink",
	"red",
	"orange",
	"yellow",
	"green",
	"cyan"
], uv = (e, t, n) => Math.min(n, Math.max(t, e)), dv = (e) => `var(--iro-${e})`, fv = (e) => e?.getContext("2d", { willReadFrequently: !0 }) ?? null, pv = (e) => e instanceof Element && !!e.closest("input, textarea, [contenteditable=true]");
function mv({ src: e, width: n, height: r, initialMask: i, maxHeight: a = "60vh", painterRef: o, onChange: s, display: l = {
	color: "accent",
	opacity: .55
}, onDisplayChange: u, maskLabel: d = "The mask: painted parts are redrawn", className: f, ...p }) {
	let m = I(null), h = I(null), g = I(null), _ = I([]), v = I(null), y = I(0), [b, x] = L("brush"), [S, C] = L(() => ov(n, r)), [w, T] = L(null), [E, D] = L(!1), [k, A] = L(!1), M = I({
		bw: k,
		color: l.color
	});
	M.current = {
		bw: k,
		color: l.color
	};
	let N = I(null), ee = I(null), [P, te] = L(1), [ne, re] = L({
		x: 0,
		y: 0
	}), ie = I(null), ae = Math.max(16, Math.round(Math.min(n, r) / 4)), oe = ft(() => {
		cancelAnimationFrame(y.current), y.current = requestAnimationFrame(() => {
			let e = h.current, t = e?.getContext("2d");
			if (!e || !t || !g.current) return;
			let { bw: i, color: a } = M.current;
			e.style.color = i ? "" : dv(a), t.globalCompositeOperation = "source-over", t.clearRect(0, 0, n, r), t.drawImage(g.current, 0, 0), t.globalCompositeOperation = "source-in", t.fillStyle = i ? sv : getComputedStyle(e).color || sv, t.fillRect(0, 0, n, r), i && (t.globalCompositeOperation = "destination-over", t.fillStyle = "rgb(0 0 0)", t.fillRect(0, 0, n, r)), t.globalCompositeOperation = "source-over";
		});
	}, [n, r]);
	F(() => oe(), [
		k,
		l.color,
		oe
	]);
	let ce = ft(() => {
		oe();
		let e = fv(g.current);
		e && s && s(av(e.getImageData(0, 0, n, r).data));
	}, [
		oe,
		s,
		n,
		r
	]);
	F(() => {
		let e = document.createElement("canvas");
		if (e.width = n, e.height = r, g.current = e, _.current = [], D(!1), te(1), re({
			x: 0,
			y: 0
		}), C(ov(n, r)), oe(), !i) return;
		let t = !0, a = new Image();
		return a.onload = () => {
			let i = e.getContext("2d", { willReadFrequently: !0 });
			if (!t || !i) return;
			i.drawImage(a, 0, 0, n, r);
			let o = i.getImageData(0, 0, n, r);
			nv(o.data), i.putImageData(o, 0, 0), oe();
		}, a.src = i, () => {
			t = !1;
		};
	}, [
		n,
		r,
		i,
		oe
	]), ht(o, () => ({
		toBlob: async () => {
			let e = fv(g.current);
			if (!e) return null;
			let t = document.createElement("canvas");
			t.width = n, t.height = r;
			let i = t.getContext("2d");
			if (!i) return null;
			let a = e.getImageData(0, 0, n, r);
			return rv(a.data), i.putImageData(a, 0, 0), new Promise((e) => t.toBlob((t) => e(t), "image/png"));
		},
		isEmpty: () => {
			let e = fv(g.current);
			return !e || !av(e.getImageData(0, 0, n, r).data);
		}
	}));
	let le = () => {
		let e = fv(g.current);
		e && (_.current = [..._.current, e.getImageData(0, 0, n, r)].slice(-12), D(!0));
	}, ue = (e, t) => {
		let n = fv(g.current);
		n && (n.globalCompositeOperation = b === "eraser" ? "destination-out" : "source-over", n.strokeStyle = sv, n.fillStyle = sv, n.lineCap = "round", n.lineJoin = "round", n.lineWidth = S, n.beginPath(), n.moveTo(e.x, e.y), n.lineTo(t.x, t.y), n.stroke(), n.globalCompositeOperation = "source-over", oe());
	}, fe = (e) => {
		let t = h.current?.getBoundingClientRect();
		return t ? function(e, t, n, r, i) {
			return {
				x: (e - n.left) / Math.max(1, n.width) * r,
				y: (t - n.top) / Math.max(1, n.height) * i
			};
		}(e.clientX, e.clientY, t, n, r) : null;
	}, me = (e) => {
		let t = h.current?.getBoundingClientRect(), r = N.current?.getBoundingClientRect();
		t && r && T({
			x: e.clientX - r.left,
			y: e.clientY - r.top,
			scale: t.width / n
		});
	}, he = (e, t) => {
		let n = ee.current;
		if (!n || t <= 1) return {
			x: 0,
			y: 0
		};
		let r = n.offsetWidth * t / 2, i = n.offsetHeight * t / 2;
		return {
			x: uv(e.x, -r, r),
			y: uv(e.y, -i, i)
		};
	}, ge = I({
		zoom: P,
		pan: ne,
		bounded: he
	});
	ge.current = {
		zoom: P,
		pan: ne,
		bounded: he
	}, F(() => {
		let e = N.current;
		if (!e) return;
		let t = (t) => {
			t.preventDefault();
			let n = e.getBoundingClientRect(), { zoom: r, pan: i, bounded: a } = ge.current, o = uv(r * Math.exp(-t.deltaY * .0015), 1, cv), s = t.clientX - n.left - n.width / 2, c = t.clientY - n.top - n.height / 2, l = (s - i.x) / r, u = (c - i.y) / r;
			te(o), re(a({
				x: s - l * o,
				y: c - u * o
			}, o));
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, []);
	let _e = (e) => {
		(e.button === 1 || e.button === 2) && (e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), ie.current = {
			x: e.clientX,
			y: e.clientY,
			from: ne
		}, T(null));
	}, tt = (e) => {
		let t = ie.current;
		t && re(he({
			x: t.from.x + e.clientX - t.x,
			y: t.from.y + e.clientY - t.y
		}, P));
	}, nt = () => {
		ie.current = null;
	}, rt = () => {
		te(1), re({
			x: 0,
			y: 0
		});
	}, it = (e) => {
		if (e.button !== 0) return;
		let t = fe(e);
		t && (e.currentTarget.setPointerCapture(e.pointerId), le(), v.current = t, ue(t, t));
	}, ot = (e) => {
		if (ie.current || (me(e), !v.current)) return;
		let t = fe(e);
		t && (ue(v.current, t), v.current = t);
	}, st = () => {
		v.current && (v.current = null, ce());
	}, ct = () => {
		let e = fv(g.current), t = _.current.at(-1);
		e && t && (_.current = _.current.slice(0, -1), e.putImageData(t, 0, 0), D(_.current.length > 0), ce());
	}, lt = (e) => {
		let t = fv(g.current);
		if (!t) return;
		le();
		let i = t.getImageData(0, 0, n, r);
		e(i.data), t.putImageData(i, 0, 0), ce();
	}, ut = () => lt((e) => {
		for (let t = 3; t < e.length; t += 4) e[t] = 0;
	}), dt = I(() => {});
	return dt.current = (e) => {
		let t = m.current;
		if (!t || pv(e.target) || !t.checkVisibility() || [...document.querySelectorAll("[role=dialog], [role=alertdialog], [role=menu], [role=listbox]")].some((e) => !e.contains(t))) return;
		let n = !e.ctrlKey && !e.metaKey && !e.altKey, r = e.key.toLowerCase();
		if ((e.ctrlKey || e.metaKey) && r === "z") e.preventDefault(), ct();
		else if (e.key === "[" || e.key === "]") {
			e.preventDefault();
			let t = Math.max(1, Math.round(S * .15));
			C((n) => Math.min(ae, Math.max(1, n + (e.key === "]" ? t : -t))));
		} else r === "x" && n ? x((e) => e === "brush" ? "eraser" : "brush") : r === "b" && n ? A((e) => !e) : e.key === "0" && !e.ctrlKey && !e.metaKey && rt();
	}, F(() => {
		let e = (e) => dt.current(e);
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, []), /* @__PURE__ */ B("div", {
		ref: m,
		className: t("iro-mask-painter", f),
		...p,
		children: [/* @__PURE__ */ B("div", {
			className: "iro-mask-painter-tools",
			children: [
				/* @__PURE__ */ z(m1, {
					size: "sm",
					"aria-label": "Tool",
					value: b,
					onValueChange: x,
					options: [{
						value: "brush",
						label: "Brush",
						icon: /* @__PURE__ */ z(G, { icon: se }),
						title: "Brush (X swaps)"
					}, {
						value: "eraser",
						label: "Eraser",
						icon: /* @__PURE__ */ z(G, { icon: de }),
						title: "Eraser (X swaps)"
					}]
				}),
				/* @__PURE__ */ z(fs, {
					"aria-label": "Brush size",
					size: "sm",
					value: S,
					onValueChange: C,
					min: 1,
					max: ae,
					unit: "px",
					className: "iro-mask-painter-brush"
				}),
				/* @__PURE__ */ B("span", {
					className: "iro-mask-painter-actions",
					children: [
						P > 1 ? /* @__PURE__ */ B(Y, {
							size: "sm",
							variant: "ghost",
							icon: /* @__PURE__ */ z(G, { icon: et }),
							onClick: rt,
							children: [
								"Fit · ",
								Math.round(P * 100),
								"%"
							]
						}) : null,
						/* @__PURE__ */ z(X, {
							icon: /* @__PURE__ */ z(G, { icon: pe }),
							label: "Mask only",
							shortcut: "B",
							active: k,
							onClick: () => A((e) => !e)
						}),
						u ? /* @__PURE__ */ z(gf, {
							side: "bottom",
							align: "end",
							trigger: /* @__PURE__ */ z(X, {
								icon: /* @__PURE__ */ z(G, { icon: O }),
								label: "Mask color"
							}),
							children: /* @__PURE__ */ B("div", {
								className: "iro-mask-painter-display",
								children: [/* @__PURE__ */ z("div", {
									className: "iro-mask-painter-colors",
									children: lv.map((e) => /* @__PURE__ */ z("button", {
										type: "button",
										"aria-label": e === "accent" ? "The accent" : e,
										"aria-pressed": e === l.color,
										title: e === "accent" ? "The accent" : e,
										onClick: () => u({
											...l,
											color: e
										}),
										className: "iro-mask-painter-color",
										style: { background: dv(e) }
									}, e))
								}), /* @__PURE__ */ z(fs, {
									label: "Opacity",
									size: "sm",
									value: Math.round(l.opacity * 100),
									onValueChange: (e) => u({
										...l,
										opacity: e / 100
									}),
									min: 10,
									max: 100,
									unit: "%"
								})]
							})
						}) : null,
						/* @__PURE__ */ z(X, {
							icon: /* @__PURE__ */ z(G, { icon: j }),
							label: "Undo",
							shortcut: "Ctrl+Z",
							disabled: !E,
							onClick: ct
						}),
						/* @__PURE__ */ z(X, {
							icon: /* @__PURE__ */ z(G, { icon: at }),
							label: "Invert the mask",
							onClick: () => lt(iv)
						}),
						/* @__PURE__ */ z(X, {
							icon: /* @__PURE__ */ z(G, { icon: c }),
							label: "Clear the mask",
							onClick: ut
						})
					]
				})
			]
		}), /* @__PURE__ */ B("div", {
			ref: N,
			className: "iro-mask-painter-box",
			style: { height: a },
			onPointerDown: _e,
			onPointerMove: tt,
			onPointerUp: nt,
			onPointerCancel: nt,
			onContextMenu: (e) => e.preventDefault(),
			children: [/* @__PURE__ */ B("div", {
				ref: ee,
				className: "iro-mask-painter-sheet",
				style: {
					width: `min(100%, calc(${a} * ${n / r}))`,
					aspectRatio: `${n} / ${r}`,
					transform: `translate(${ne.x}px, ${ne.y}px) scale(${P})`
				},
				children: [k ? null : /* @__PURE__ */ z("img", {
					src: e,
					alt: "",
					draggable: !1
				}), /* @__PURE__ */ z("canvas", {
					ref: h,
					width: n,
					height: r,
					role: "img",
					"aria-label": d,
					style: { opacity: k ? 1 : l.opacity },
					onPointerDown: it,
					onPointerMove: ot,
					onPointerUp: st,
					onPointerCancel: st,
					onPointerLeave: () => T(null)
				})]
			}), w ? /* @__PURE__ */ z("span", {
				"aria-hidden": "true",
				className: "iro-mask-painter-cursor",
				style: {
					left: w.x,
					top: w.y,
					width: S * w.scale,
					height: S * w.scale
				}
			}) : null]
		})]
	});
}
// src/components/media-card/MediaCard.tsx
function hv({ title: e, typeLabel: n, icon: r, color: i, src: a, picture: o, tag: s, meta: c, mark: u, selected: d, nsfw: f, blurNsfw: p, ratio: m = .75, footer: h, onClick: g, onDoubleClick: _, onMiddleClick: v, favorite: y, onFavorite: b, onInfo: x, infoLabel: S = "Info", className: C, style: w, ...T }) {
	let [E, D] = L(!1), [O, k] = L(p);
	O !== p && (k(p), D(!1));
	let A = !!((a || o) && f && p && !E);
	return /* @__PURE__ */ B("div", {
		"data-selected": d || void 0,
		"data-mark": u?.tone,
		className: t("iro-media-card", C),
		style: {
			"--card-ratio": String(m),
			...w
		},
		onMouseDown: v ? (e) => e.button === 1 && e.preventDefault() : void 0,
		onAuxClick: v ? (e) => {
			e.button === 1 && (e.preventDefault(), v());
		} : void 0,
		...T,
		children: [
			/* @__PURE__ */ B("button", {
				type: "button",
				className: "iro-media-card-main",
				"aria-pressed": d,
				onClick: g,
				onDoubleClick: _,
				children: [
					/* @__PURE__ */ z("span", {
						className: "iro-media-card-picture",
						"data-veiled": A || void 0,
						children: o ?? (a ? /* @__PURE__ */ z("img", {
							src: a,
							alt: "",
							loading: "lazy",
							decoding: "async",
							draggable: !1
						}) : /* @__PURE__ */ z(d_, {
							icon: r,
							color: i
						}))
					}),
					/* @__PURE__ */ z("span", { className: "iro-media-card-shade" }),
					/* @__PURE__ */ B("span", {
						className: "iro-media-card-text",
						children: [/* @__PURE__ */ z("span", {
							className: "iro-media-card-title",
							children: e
						}), /* @__PURE__ */ B("span", {
							className: "iro-media-card-type",
							children: [
								r,
								n,
								c ? /* @__PURE__ */ z("span", {
									className: "iro-media-card-meta",
									children: c
								}) : null
							]
						})]
					}),
					s ? /* @__PURE__ */ z("span", {
						className: "iro-media-card-tag",
						children: s
					}) : null,
					u ? /* @__PURE__ */ B("span", {
						className: "iro-media-card-mark",
						children: [u.icon, u.label]
					}) : null
				]
			}),
			d || u ? /* @__PURE__ */ z("span", {
				className: "iro-media-card-ring",
				"aria-hidden": "true"
			}) : null,
			A ? /* @__PURE__ */ B("button", {
				type: "button",
				className: "iro-media-card-reveal",
				onClick: () => D(!0),
				children: [/* @__PURE__ */ B("span", {
					className: "iro-media-card-reveal-tag",
					children: [/* @__PURE__ */ z(ia, {}), "NSFW"]
				}), /* @__PURE__ */ z("span", {
					className: "iro-media-card-reveal-hint",
					children: "Click to reveal"
				})]
			}) : null,
			b || x ? /* @__PURE__ */ B("div", {
				className: "iro-media-card-corner",
				children: [x ? /* @__PURE__ */ z(X, {
					variant: "overlay",
					size: "sm",
					icon: /* @__PURE__ */ z(G, { icon: l }),
					label: S,
					"aria-label": `${S}: ${e}`,
					onClick: x
				}) : null, b ? /* @__PURE__ */ z(X, {
					variant: "overlay",
					size: "sm",
					className: "iro-media-card-heart",
					icon: /* @__PURE__ */ z(G, { icon: ce }),
					label: "Favorite",
					"aria-label": `Favorite: ${e}`,
					active: !!y,
					onClick: b
				}) : null]
			}) : null,
			h ? /* @__PURE__ */ z("div", {
				className: "iro-media-card-footer",
				children: h
			}) : null
		]
	});
}
// src/components/menubar/Menubar.tsx
var gv = 4;
function _v({ menus: e, className: n, "aria-label": r = "Menu bar" }) {
	let i = J();
	return /* @__PURE__ */ z(ir, {
		className: t("iro-menubar", n),
		"aria-label": r,
		children: e.map((e) => /* @__PURE__ */ B(un.Root, { children: [/* @__PURE__ */ z(un.Trigger, {
			className: "iro-menubar-trigger",
			children: e.label
		}), /* @__PURE__ */ z(un.Portal, {
			container: i,
			children: /* @__PURE__ */ z(un.Positioner, {
				align: "start",
				sideOffset: gv,
				className: "iro-positioner",
				children: /* @__PURE__ */ z(un.Popup, {
					className: "iro-popup iro-popup-list",
					children: /* @__PURE__ */ z(gu, { items: e.items })
				})
			})
		})] }, e.label))
	});
}
// src/components/message/Message.tsx
function ey({ from: e = "assistant", children: n, avatar: r, name: i, time: a, attachments: o, actions: s, streaming: c = !1, className: l, ...u }) {
	return /* @__PURE__ */ B("article", {
		"data-from": e,
		"data-streaming": c || void 0,
		className: t("iro-message", l),
		...u,
		children: [r && e === "assistant" ? /* @__PURE__ */ z("div", {
			className: "iro-message-avatar",
			children: r
		}) : null, /* @__PURE__ */ B("div", {
			className: "iro-message-main",
			children: [
				i || a ? /* @__PURE__ */ B("header", {
					className: "iro-message-head",
					children: [i ? /* @__PURE__ */ z("span", {
						className: "iro-message-name",
						children: i
					}) : null, a ? /* @__PURE__ */ z("span", {
						className: "iro-message-time",
						children: a
					}) : null]
				}) : null,
				o ? /* @__PURE__ */ z("div", {
					className: "iro-message-attachments",
					children: o
				}) : null,
				/* @__PURE__ */ z("div", {
					className: "iro-message-content",
					children: n
				}),
				s ? /* @__PURE__ */ z("div", {
					className: "iro-message-actions",
					children: s
				}) : null
			]
		})]
	});
}
// src/components/meter/Meter.tsx
var ty = .75, ny = .9;
function ry({ value: e, min: n = 0, max: r = 100, label: i, valueText: a, tone: o = !0, width: s, className: c }) {
	let l = r > n ? Math.min(Math.max((e - n) / (r - n), 0), 1) : 0, u = a ?? `${Math.round(l * 100)}%`, d = o ? l > ny ? "danger" : l > ty ? "warning" : void 0 : void 0;
	return /* @__PURE__ */ B(ar.Root, {
		value: e,
		min: n,
		max: r,
		getAriaValueText: () => u,
		"data-level": d,
		className: t("iro-meter", c),
		style: s === void 0 ? void 0 : { "--meter-width": `${s}px` },
		children: [
			/* @__PURE__ */ z(ar.Label, {
				className: "iro-meter-label",
				children: i
			}),
			/* @__PURE__ */ z(ar.Track, {
				className: "iro-meter-track",
				children: /* @__PURE__ */ z(ar.Indicator, { className: "iro-meter-fill" })
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-meter-value",
				children: u
			})
		]
	});
}
// src/components/multi-segmented/MultiSegmented.tsx
function iy({ options: e, value: n, onValueChange: r, allLabel: i, size: a = "md", disabled: o, className: s, "aria-label": c }) {
	let l = (e) => r(n.includes(e) ? n.filter((t) => t !== e) : [...n, e]);
	return /* @__PURE__ */ B("div", {
		role: "group",
		"aria-label": c,
		"data-size": a,
		className: t("iro-segmented", "iro-multi-segmented", s),
		children: [i ? /* @__PURE__ */ z("button", {
			type: "button",
			"aria-pressed": n.length === 0,
			disabled: o,
			className: "iro-segmented-option",
			onClick: () => r([]),
			children: i
		}) : null, e.map((e) => /* @__PURE__ */ B("button", {
			type: "button",
			"aria-pressed": n.includes(e.value),
			disabled: o || e.disabled,
			title: e.title,
			"aria-label": e.label == null ? e.title : void 0,
			"data-icon-only": e.label == null || void 0,
			className: "iro-segmented-option",
			onClick: () => l(e.value),
			children: [e.icon, e.label]
		}, e.value))]
	});
}
// src/components/shared/keepHighlight.ts
var ay = { keepHighlight: !0 }, oy = 4, sy = "\0clear";
function cy({ option: e }) {
	return /* @__PURE__ */ B(W.Item, {
		value: e,
		disabled: e.disabled,
		className: "iro-option",
		"data-clear": e.value === sy || void 0,
		children: [
			/* @__PURE__ */ z("span", {
				className: "iro-option-slot",
				children: /* @__PURE__ */ z(W.ItemIndicator, {
					className: "iro-option-check",
					children: /* @__PURE__ */ z(mr, {})
				})
			}),
			e.icon ? /* @__PURE__ */ z("span", {
				className: "iro-option-icon",
				children: e.icon
			}) : null,
			/* @__PURE__ */ z("span", {
				className: "iro-option-label",
				children: e.label
			}),
			e.hint ? /* @__PURE__ */ z("span", {
				className: "iro-option-end",
				children: e.hint
			}) : null
		]
	});
}
function ly({ options: e, value: n, onValueChange: r, placeholder: i = "None", clearLabel: a, emptyText: o = "No matches", size: s = "md", disabled: c, invalid: l, id: u, className: d, "aria-label": f, openLabel: p = "Show options" }) {
	let m = J(), h = a ? {
		value: sy,
		label: a
	} : null, g = h ? [h, ...e] : e, _ = hs(g), v = e.filter((e) => n.includes(e.value)), y = v.length ? v.map((e) => e.label).join(", ") : a ?? "", [b, x] = L(!1), [S, C] = L(""), w = I(null), T = (e) => {
		x(e), e || C("");
	}, E = (e) => {
		c || e.button !== 0 || e.target.closest(".iro-select-icon") || (e.target !== w.current && e.preventDefault(), w.current?.focus(), T(!b));
	};
	return /* @__PURE__ */ B(W.Root, {
		multiple: !0,
		items: _ ?? g,
		value: v.length || !h ? v : [h],
		onValueChange: (e) => {
			let t = e.map((e) => e.value);
			r(v.length > 0 && t.includes(sy) ? [] : t.filter((e) => e !== sy));
		},
		itemToStringLabel: (e) => e.label,
		isItemEqualToValue: (e, t) => e.value === t.value,
		filter: (e, t) => _s(e.label, t),
		autoHighlight: !0,
		...ay,
		disabled: c,
		open: b,
		onOpenChange: (e, t) => t.reason !== "item-press" && t.reason !== "input-clear" && T(e),
		openOnInputClick: !1,
		inputValue: b ? S : y,
		onInputValueChange: (e, t) => {
			t.reason === "input-change" && (C(b ? e : gs(e, t.event)), x(!0));
		},
		children: [/* @__PURE__ */ B(W.InputGroup, {
			className: t("iro-select", d),
			"data-size": s,
			"data-invalid": l || void 0,
			onMouseDown: E,
			title: b ? void 0 : y || void 0,
			children: [
				b ? /* @__PURE__ */ z("span", {
					className: "iro-select-search",
					children: /* @__PURE__ */ z(fi, {})
				}) : null,
				/* @__PURE__ */ z(W.Input, {
					ref: w,
					className: "iro-select-input",
					placeholder: b && y || i,
					id: u,
					"aria-label": f,
					"aria-invalid": l || void 0
				}),
				/* @__PURE__ */ z(W.Trigger, {
					className: "iro-select-icon",
					"aria-label": p,
					children: /* @__PURE__ */ z(q, {})
				})
			]
		}), /* @__PURE__ */ z(W.Portal, {
			container: m,
			children: /* @__PURE__ */ z(W.Positioner, {
				sideOffset: oy,
				align: "start",
				className: "iro-positioner",
				children: /* @__PURE__ */ B(W.Popup, {
					className: "iro-popup",
					"data-multiple": "",
					children: [/* @__PURE__ */ z(W.Empty, { children: /* @__PURE__ */ z("div", {
						className: "iro-popup-empty",
						children: o
					}) }), /* @__PURE__ */ z(W.List, {
						className: "iro-popup-list",
						children: _ ? (e) => /* @__PURE__ */ B(W.Group, {
							items: e.items,
							className: "iro-popup-group",
							children: [e.value ? /* @__PURE__ */ z(W.GroupLabel, {
								className: "iro-popup-label",
								children: e.value
							}) : null, /* @__PURE__ */ z(W.Collection, { children: (e) => /* @__PURE__ */ z(cy, { option: e }, e.value) })]
						}, e.value) : (e) => /* @__PURE__ */ z(cy, { option: e }, e.value)
					})]
				})
			})
		})]
	});
}
// src/components/native-select/NativeSelect.tsx
function uy({ size: e = "md", invalid: n, className: r, style: i, children: a, ...o }) {
	return /* @__PURE__ */ B("span", {
		"data-size": e,
		"data-invalid": n || void 0,
		className: t("iro-select", "iro-native-select", r),
		style: i,
		children: [/* @__PURE__ */ z(an.Control, {
			render: /* @__PURE__ */ z("select", {}),
			className: "iro-native-select-input",
			"aria-invalid": n || void 0,
			...o,
			children: a
		}), /* @__PURE__ */ z("span", {
			className: "iro-select-icon",
			"aria-hidden": "true",
			children: /* @__PURE__ */ z(q, {})
		})]
	});
}
// src/components/navigation-menu/NavigationMenu.tsx
var dy = 8;
function fy({ links: e }) {
	return /* @__PURE__ */ z("ul", {
		className: "iro-navigation-menu-links",
		"data-columns": e.length > 3 ? 2 : 1,
		children: e.map((e) => /* @__PURE__ */ z("li", { children: /* @__PURE__ */ B(or.Link, {
			href: e.href,
			className: "iro-navigation-menu-link",
			children: [e.icon ? /* @__PURE__ */ z("span", {
				className: "iro-navigation-menu-link-icon",
				children: e.icon
			}) : null, /* @__PURE__ */ B("span", {
				className: "iro-navigation-menu-link-text",
				children: [/* @__PURE__ */ z("span", {
					className: "iro-navigation-menu-link-label",
					children: e.label
				}), e.description ? /* @__PURE__ */ z("span", {
					className: "iro-navigation-menu-link-description",
					children: e.description
				}) : null]
			})]
		}) }, e.href))
	});
}
function py({ items: e, className: n, "aria-label": r = "Main" }) {
	let i = J();
	return /* @__PURE__ */ B(or.Root, {
		className: t("iro-navigation-menu", n),
		"aria-label": r,
		children: [/* @__PURE__ */ z(or.List, {
			className: "iro-navigation-menu-list",
			children: e.map((e) => /* @__PURE__ */ z(or.Item, {
				className: "iro-navigation-menu-item",
				children: e.links || e.content ? /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ B(or.Trigger, {
					className: "iro-navigation-menu-trigger",
					"data-current": e.current || void 0,
					children: [e.label, /* @__PURE__ */ z(or.Icon, {
						className: "iro-navigation-menu-icon",
						children: /* @__PURE__ */ z(q, {})
					})]
				}), /* @__PURE__ */ z(or.Content, {
					className: "iro-navigation-menu-content",
					children: e.content ?? /* @__PURE__ */ z(fy, { links: e.links ?? [] })
				})] }) : /* @__PURE__ */ z(or.Link, {
					href: e.href,
					active: e.current,
					className: "iro-navigation-menu-trigger",
					"aria-current": e.current ? "page" : void 0,
					children: e.label
				})
			}, e.label))
		}), /* @__PURE__ */ z(or.Portal, {
			container: i,
			children: /* @__PURE__ */ z(or.Positioner, {
				sideOffset: dy,
				collisionPadding: 16,
				className: "iro-positioner iro-navigation-menu-positioner",
				children: /* @__PURE__ */ z(or.Popup, {
					className: "iro-popup iro-navigation-menu-popup",
					children: /* @__PURE__ */ z(or.Viewport, { className: "iro-navigation-menu-viewport" })
				})
			})
		})]
	});
}
// src/components/notice/Notice.tsx
var my = {
	info: /* @__PURE__ */ z(oi, {}),
	success: /* @__PURE__ */ z(si, {}),
	warning: /* @__PURE__ */ z(li, {}),
	danger: /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("span", {
		className: "iro-notice-alert",
		children: /* @__PURE__ */ z(ui, {})
	}), /* @__PURE__ */ z("span", {
		className: "iro-notice-cross",
		children: /* @__PURE__ */ z(ci, {})
	})] })
};
function hy({ tone: e = "info", title: n, icon: r, actions: i, className: a, children: o, ...s }) {
	return /* @__PURE__ */ B("div", {
		role: e === "danger" ? "alert" : "status",
		"data-tone": e,
		className: t("iro-notice", a),
		...s,
		children: [/* @__PURE__ */ z("span", {
			className: "iro-notice-icon",
			children: r ?? my[e]
		}), /* @__PURE__ */ B("div", {
			className: "iro-notice-body",
			children: [
				n ? /* @__PURE__ */ z("strong", {
					className: "iro-notice-title",
					children: n
				}) : null,
				o ? /* @__PURE__ */ z("div", {
					className: "iro-notice-text",
					children: o
				}) : null,
				i ? /* @__PURE__ */ z("div", {
					className: "iro-notice-actions",
					children: i
				}) : null
			]
		})]
	});
}
// src/components/otp-field/OtpField.tsx
function gy({ length: e = 6, value: n, defaultValue: r, onValueChange: i, onComplete: a, type: o = "numeric", groupSize: s, mask: c, disabled: l, invalid: u, name: d, className: f, "aria-label": p }) {
	let m = mt();
	return /* @__PURE__ */ B(sr.Root, {
		length: e,
		value: n,
		defaultValue: r,
		onValueChange: i ? (e) => i(e) : void 0,
		onValueComplete: a ? (e) => a(e) : void 0,
		validationType: o,
		mask: c,
		disabled: l,
		name: d,
		"aria-label": p,
		"data-invalid": u || void 0,
		className: t("iro-otp-field", f),
		children: [p ? /* @__PURE__ */ z("span", {
			id: m,
			hidden: !0,
			children: `${p}, 1 of ${e}`
		}) : null, Array.from({ length: e }, (t, n) => /* @__PURE__ */ z(sr.Input, {
			"aria-invalid": u || void 0,
			"data-group-end": s && (n + 1) % s === 0 && n < e - 1 || void 0,
			"aria-labelledby": n === 0 && p ? m : void 0,
			"aria-label": n === 0 ? void 0 : `${p ?? "Code"}, ${n + 1} of ${e}`,
			className: "iro-otp-field-box"
		}, n))]
	});
}
// src/components/property-list/PropertyList.tsx
function _y({ properties: e, copyLabel: n = "Copy", labelWidth: r, className: i, style: a, ...o }) {
	let s = e.filter(({ value: e }) => e != null && e !== "");
	return /* @__PURE__ */ z("dl", {
		className: t("iro-properties", i),
		style: r === void 0 ? a : {
			...a,
			"--props-label-width": typeof r == "number" ? `${r}px` : r
		},
		...o,
		children: s.map((e) => /* @__PURE__ */ B("div", {
			className: "iro-property",
			children: [/* @__PURE__ */ z("dt", {
				className: "iro-property-label",
				children: e.label
			}), /* @__PURE__ */ B("dd", {
				className: "iro-property-value",
				"data-mono": e.mono || void 0,
				children: [/* @__PURE__ */ z("span", { children: e.value }), e.copy ? /* @__PURE__ */ z(df, {
					text: e.copy,
					label: `${n} ${e.label}`,
					className: "iro-property-copy"
				}) : null]
			})]
		}, e.label))
	});
}
// src/components/snippet/Snippet.tsx
function e2({ code: e, prompt: n = !0, copyLabel: r = "Copy command", className: i }) {
	return /* @__PURE__ */ B("div", {
		"data-prompt": n || void 0,
		className: t("iro-snippet", i),
		children: [/* @__PURE__ */ z("code", {
			className: "iro-snippet-code",
			tabIndex: 0,
			children: e
		}), /* @__PURE__ */ z(df, {
			text: e,
			label: r
		})]
	});
}
// src/components/package-info/PackageInfo.tsx
function t2({ name: e, version: n, description: r, install: i, details: a, dependencies: o, links: s, dependenciesLabel: c = "Dependencies", className: l }) {
	let u = Object.entries(o ?? {});
	return /* @__PURE__ */ B("article", {
		className: t("iro-package-info", l),
		children: [
			/* @__PURE__ */ B("header", {
				className: "iro-package-info-head",
				children: [/* @__PURE__ */ z("h3", {
					className: "iro-package-info-name",
					children: e
				}), /* @__PURE__ */ B(ac, { children: ["v", n] })]
			}),
			r ? /* @__PURE__ */ z("p", {
				className: "iro-package-info-description",
				children: r
			}) : null,
			i ? /* @__PURE__ */ z(e2, { code: i }) : null,
			a && a.length > 0 ? /* @__PURE__ */ z(_y, { properties: a }) : null,
			u.length > 0 ? /* @__PURE__ */ B("section", {
				className: "iro-package-info-deps",
				children: [/* @__PURE__ */ B("h4", {
					className: "iro-package-info-label",
					children: [
						c,
						" ",
						/* @__PURE__ */ z("span", { children: u.length })
					]
				}), /* @__PURE__ */ z("ul", {
					className: "iro-package-info-dep-list",
					children: u.map(([e, t]) => /* @__PURE__ */ B("li", {
						className: "iro-package-info-dep",
						children: [
							e,
							" ",
							/* @__PURE__ */ z("span", { children: t })
						]
					}, e))
				})]
			}) : null,
			s && s.length > 0 ? /* @__PURE__ */ z("footer", {
				className: "iro-package-info-links",
				children: s.map((e) => /* @__PURE__ */ B("a", {
					href: e.href,
					target: "_blank",
					rel: "noreferrer",
					className: "iro-package-info-link",
					children: [e.label, /* @__PURE__ */ z(na, {})]
				}, e.href))
			}) : null
		]
	});
}
// src/components/select/Select.tsx
var n2 = 4;
function r2({ option: e }) {
	return /* @__PURE__ */ B(W.Item, {
		value: e,
		disabled: e.disabled,
		className: "iro-option",
		children: [
			/* @__PURE__ */ z("span", {
				className: "iro-option-slot",
				children: /* @__PURE__ */ z(W.ItemIndicator, {
					className: "iro-option-check",
					children: /* @__PURE__ */ z(mr, {})
				})
			}),
			e.icon ? /* @__PURE__ */ z("span", {
				className: "iro-option-icon",
				children: e.icon
			}) : null,
			/* @__PURE__ */ z("span", {
				className: "iro-option-label",
				children: e.label
			}),
			e.hint ? /* @__PURE__ */ z("span", {
				className: "iro-option-end",
				children: e.hint
			}) : null
		]
	});
}
function i2({ options: e, value: n, onValueChange: r, placeholder: i, emptyText: a = "No matches", size: o = "md", disabled: s, invalid: c, id: l, className: u, "aria-label": d, openLabel: f = "Show options" }) {
	let p = J(), m = hs(e), h = e.find((e) => e.value === n) ?? null, [g, _] = L(!1), [v, y] = L(""), b = I(null), x = (e) => {
		_(e), e || y("");
	}, S = (e) => {
		s || e.button !== 0 || e.target.closest(".iro-select-icon") || (e.target !== b.current && e.preventDefault(), b.current?.focus(), x(!g));
	};
	return /* @__PURE__ */ B(W.Root, {
		items: m ?? e,
		value: h,
		onValueChange: (e) => r(e ? e.value : null),
		itemToStringLabel: (e) => e.label,
		isItemEqualToValue: (e, t) => e.value === t.value,
		filter: (e, t) => _s(e.label, t),
		autoHighlight: !0,
		...ay,
		disabled: s,
		open: g,
		onOpenChange: (e, t) => t.reason !== "input-clear" && x(e),
		openOnInputClick: !1,
		inputValue: g ? v : h?.label ?? "",
		onInputValueChange: (e, t) => {
			t.reason === "input-clear" && y(""), t.reason === "input-change" && (y(g ? e : gs(e, t.event)), _(!0));
		},
		children: [/* @__PURE__ */ B(W.InputGroup, {
			className: t("iro-select", u),
			"data-size": o,
			"data-invalid": c || void 0,
			onMouseDown: S,
			children: [
				h?.icon ? /* @__PURE__ */ z("span", {
					className: "iro-select-lead",
					children: h.icon
				}) : null,
				g ? /* @__PURE__ */ z("span", {
					className: "iro-select-search",
					children: /* @__PURE__ */ z(fi, {})
				}) : null,
				/* @__PURE__ */ z(W.Input, {
					ref: b,
					className: "iro-select-input",
					placeholder: g ? h?.label ?? i : i,
					id: l,
					"aria-label": d,
					"aria-invalid": c || void 0
				}),
				/* @__PURE__ */ z(W.Trigger, {
					className: "iro-select-icon",
					"aria-label": f,
					children: /* @__PURE__ */ z(q, {})
				})
			]
		}), /* @__PURE__ */ z(W.Portal, {
			container: p,
			children: /* @__PURE__ */ z(W.Positioner, {
				sideOffset: n2,
				align: "start",
				className: "iro-positioner",
				children: /* @__PURE__ */ B(W.Popup, {
					className: "iro-popup",
					children: [/* @__PURE__ */ z(W.Empty, { children: /* @__PURE__ */ z("div", {
						className: "iro-popup-empty",
						children: a
					}) }), /* @__PURE__ */ z(W.List, {
						className: "iro-popup-list",
						children: m ? (e) => /* @__PURE__ */ B(W.Group, {
							items: e.items,
							className: "iro-popup-group",
							children: [e.value ? /* @__PURE__ */ z(W.GroupLabel, {
								className: "iro-popup-label",
								children: e.value
							}) : null, /* @__PURE__ */ z(W.Collection, { children: (e) => /* @__PURE__ */ z(r2, { option: e }, e.value) })]
						}, e.value) : (e) => /* @__PURE__ */ z(r2, { option: e }, e.value)
					})]
				})
			})
		})]
	});
}
// src/components/pagination/pages.ts
var a2 = 7, o2 = (e, t) => Array.from({ length: t - e + 1 }, (t, n) => e + n);
function s2(e, t) {
	if (t <= a2) return o2(1, t);
	let n = Math.max(2, Math.min(e - 1, t - 4)), r = Math.min(t - 1, Math.max(e + 1, 5));
	return [
		1,
		...n > 2 ? ["gap"] : [],
		...o2(n, r),
		...r < t - 1 ? ["gap"] : [],
		t
	];
}
// src/components/pagination/Pagination.tsx
var c2 = {
	pageSize: "Rows per page",
	previous: "Previous page",
	next: "Next page",
	page: (e) => `Page ${e}`,
	range: (e, t, n) => `${e}–${t} of ${n}`
};
function l2({ page: e, pageSize: n, total: r, onPageChange: i, pageSizes: a, onPageSizeChange: o, labels: s, className: c, "aria-label": l = "Pagination", ...u }) {
	let d = {
		...c2,
		...s
	}, f = Math.max(1, Math.ceil(r / n)), p = Math.min(Math.max(e, 1), f), m = r === 0 ? 0 : (p - 1) * n + 1, h = Math.min(p * n, r);
	return /* @__PURE__ */ B("nav", {
		className: t("iro-pagination", c),
		"aria-label": l,
		...u,
		children: [
			a && o ? /* @__PURE__ */ B("span", {
				className: "iro-pagination-size",
				children: [/* @__PURE__ */ z("span", {
					"aria-hidden": "true",
					children: d.pageSize
				}), /* @__PURE__ */ z(i2, {
					size: "sm",
					className: "iro-pagination-size-select",
					"aria-label": d.pageSize,
					value: String(n),
					options: a.map((e) => ({
						value: String(e),
						label: String(e)
					})),
					onValueChange: (e) => e && o(Number(e))
				})]
			}) : null,
			/* @__PURE__ */ z("span", {
				className: "iro-pagination-range",
				children: d.range(m, h, r)
			}),
			/* @__PURE__ */ B("span", {
				className: "iro-pagination-pages",
				children: [
					/* @__PURE__ */ z(X, {
						size: "sm",
						icon: /* @__PURE__ */ z(ei, {}),
						label: d.previous,
						disabled: p <= 1,
						onClick: () => i(p - 1)
					}),
					s2(p, f).map((e, t) => e === "gap" ? /* @__PURE__ */ z("span", {
						className: "iro-pagination-gap",
						"aria-hidden": "true",
						children: "…"
					}, `gap-${t}`) : /* @__PURE__ */ z(Y, {
						size: "sm",
						variant: "ghost",
						className: "iro-pagination-page",
						"aria-label": d.page(e),
						"aria-current": e === p ? "page" : void 0,
						onClick: () => i(e),
						children: e
					}, e)),
					/* @__PURE__ */ z(X, {
						size: "sm",
						icon: /* @__PURE__ */ z(_r, {}),
						label: d.next,
						disabled: p >= f,
						onClick: () => i(p + 1)
					})
				]
			})
		]
	});
}
// src/components/panel/Panel.tsx
function u2({ as: e = "div", padded: n = !0, tone: r = "default", className: i, ...a }) {
	return /* @__PURE__ */ z(e, {
		"data-padded": n || void 0,
		"data-tone": r === "default" ? void 0 : r,
		className: t("iro-panel", i),
		...a
	});
}
// src/components/picker-field/PickerField.tsx
function d2({ title: e, detail: n, thumb: r, placeholder: i, icon: a, type: o = "button", className: s, ...c }) {
	return /* @__PURE__ */ B("button", {
		type: o,
		className: t("iro-picker-field", s),
		"data-empty": e === null || void 0,
		...c,
		children: [
			/* @__PURE__ */ z("span", {
				className: "iro-picker-field-thumb",
				children: r ? /* @__PURE__ */ z("img", {
					src: r,
					alt: ""
				}) : a ?? /* @__PURE__ */ z(ua, {})
			}),
			/* @__PURE__ */ B("span", {
				className: "iro-picker-field-text",
				children: [/* @__PURE__ */ z("span", {
					className: "iro-picker-field-title",
					children: e ?? i
				}), n ? /* @__PURE__ */ z("span", {
					className: "iro-picker-field-detail",
					children: n
				}) : null]
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-picker-field-chevron",
				children: /* @__PURE__ */ z(q, {})
			})
		]
	});
}
// src/components/placeholder-art/art.ts
var f2 = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")", p2 = [
	[215, 28],
	[265, 330],
	[190, 150],
	[12, 40],
	[230, 200],
	[300, 260],
	[160, 50]
];
function m2(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function h2(e) {
	let t = typeof e == "string" ? m2(e) : e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 | 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return (((e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e) ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function g2(e) {
	let t = h2(e), [n, r] = p2[Math.floor(t() * p2.length)] ?? [215, 28], i = (e, n, r, i) => {
		let a = Math.round(t() * 100), o = Math.round(t() * 100), s = Math.round(35 + t() * 45);
		return `radial-gradient(${s}% ${s}% at ${a}% ${o}%, hsl(${e} ${n}% ${r}% / ${i}), transparent 70%)`;
	}, a = Math.round(t() * 360);
	return {
		backgroundImage: [
			f2,
			i(r, 90, 62, .85),
			i(n, 80, 55, .75),
			i((n + r) / 2, 70, 70, .4),
			i(r + 20, 85, 50, .5),
			`linear-gradient(${a}deg, hsl(${n} 45% 12%), hsl(${r} 40% 18%))`
		].join(","),
		backgroundSize: "160px 160px, cover, cover, cover, cover, cover",
		backgroundBlendMode: "overlay, screen, screen, screen, normal, normal"
	};
}
// src/components/placeholder-art/PlaceholderArt.tsx
function _2({ seed: e, ratio: n, className: r, style: i, ...a }) {
	let o = _t(() => g2(e), [e]);
	return /* @__PURE__ */ z("div", {
		className: t("iro-placeholder-art", r),
		style: {
			...o,
			aspectRatio: n === void 0 ? void 0 : String(n),
			...i
		},
		...a
	});
}
// src/components/progress-bar/ProgressBar.tsx
function e4({ value: e, tone: n = "accent", size: r = "md", label: i, segments: a, className: o }) {
	let s = e === null ? null : Math.min(Math.max(e, 0), 1) * 100, c = a ? Math.round((s ?? 0) / 100 * a) : 0;
	return /* @__PURE__ */ z(cr.Root, {
		value: s,
		"aria-label": i,
		"data-tone": n,
		"data-size": r,
		"data-segments": a ? !0 : void 0,
		className: t("iro-progress", o),
		children: /* @__PURE__ */ z(cr.Track, {
			className: "iro-progress-track",
			children: a ? Array.from({ length: a }, (e, t) => /* @__PURE__ */ z("span", {
				className: "iro-progress-segment",
				"data-filled": t < c || void 0
			}, t)) : /* @__PURE__ */ z(cr.Indicator, { className: "iro-progress-indicator" })
		})
	});
}
// src/components/plan/Plan.tsx
function t4({ status: e }) {
	return e === "running" ? /* @__PURE__ */ z(no, { label: "Working" }) : e === "done" ? /* @__PURE__ */ z(mr, {}) : e === "error" ? /* @__PURE__ */ z(ui, {}) : null;
}
function n4({ steps: e, title: n = "Plan", progressLabel: r = (e, t) => `${e} of ${t} done`, className: i }) {
	let a = e.filter((e) => e.status === "done").length;
	return /* @__PURE__ */ B("section", {
		className: t("iro-plan", i),
		children: [
			/* @__PURE__ */ B("header", {
				className: "iro-plan-head",
				children: [/* @__PURE__ */ z("span", {
					className: "iro-plan-title",
					children: n
				}), /* @__PURE__ */ z("span", {
					className: "iro-plan-count",
					children: r(a, e.length)
				})]
			}),
			/* @__PURE__ */ z(e4, {
				size: "sm",
				value: e.length ? a / e.length : 0,
				label: r(a, e.length)
			}),
			/* @__PURE__ */ z("ol", {
				className: "iro-plan-steps",
				children: e.map((e) => /* @__PURE__ */ B("li", {
					"data-status": e.status,
					children: [/* @__PURE__ */ z("span", {
						className: "iro-plan-mark",
						children: /* @__PURE__ */ z(t4, { status: e.status })
					}), /* @__PURE__ */ B("span", {
						className: "iro-plan-text",
						children: [/* @__PURE__ */ z("span", {
							className: "iro-plan-label",
							children: e.label
						}), e.detail ? /* @__PURE__ */ z("span", {
							className: "iro-plan-detail",
							children: e.detail
						}) : null]
					})]
				}, e.id))
			})
		]
	});
}
// src/components/text-area/TextArea.tsx
function r4(e) {
	return e.offsetHeight - e.clientHeight;
}
function i4({ invalid: e, autoGrow: n = !0, maxRows: i = 12, mono: a, resizable: o = !0, className: s, ref: c, onInput: l, ...u }) {
	let d = I(null), f = I(!1), p = () => {
		let e = d.current;
		if (!e || !n || f.current) return;
		e.style.height = "auto";
		let t = getComputedStyle(e), r = Number.parseFloat(t.lineHeight) || 20, a = Number.parseFloat(t.paddingTop) + Number.parseFloat(t.paddingBottom), o = r * i + a + r4(e);
		e.style.height = `${Math.min(e.scrollHeight + r4(e), o)}px`;
	};
	gt(p, [
		u.value,
		n,
		i
	]), F(() => {
		let e = d.current;
		if (!e || !n) return;
		let t = e.offsetWidth, r = 0, i = new ResizeObserver(() => {
			e.offsetWidth !== t && (t = e.offsetWidth, cancelAnimationFrame(r), r = requestAnimationFrame(p));
		});
		return i.observe(e), () => {
			i.disconnect(), cancelAnimationFrame(r);
		};
	}, [n, i]);
	let m = /* @__PURE__ */ z(an.Control, { render: /* @__PURE__ */ z("textarea", {
		ref: (e) => {
			d.current = e, typeof c == "function" ? c(e) : c && (c.current = e);
		},
		className: t("iro-text-area", s),
		"aria-invalid": e || void 0,
		"data-invalid": e || void 0,
		"data-mono": a || void 0,
		"data-resizable": o || void 0,
		onInput: (e) => {
			p(), l?.(e);
		},
		...u
	}) });
	return o ? /* @__PURE__ */ B("div", {
		className: "iro-text-area-box",
		children: [m, /* @__PURE__ */ z(r, {
			target: d,
			label: "Resize the text box",
			fitSize: () => ({ height: d.current ? d.current.scrollHeight + r4(d.current) : 0 }),
			onResize: (e) => {
				f.current = !e;
			}
		})]
	}) : m;
}
// src/components/prompt-input/PromptInput.tsx
function a4({ value: e, onValueChange: n, onSubmit: r, placeholder: i = "Ask anything", streaming: o = !1, onStop: s, onQueue: c, attachments: l, tools: u, maxRows: d = 8, disabled: f, sendLabel: p = "Send", stopLabel: m = "Stop", className: h, "aria-label": g = "Message" }) {
	let _ = e.trim() !== "" && !f, v = _ && !o, y = (t) => {
		t?.preventDefault(), v ? r(e) : _ && c?.(e);
	};
	return /* @__PURE__ */ B("form", {
		className: t("iro-prompt-input", h),
		"data-disabled": f || void 0,
		onSubmit: y,
		children: [
			l ? /* @__PURE__ */ z("div", {
				className: "iro-prompt-input-attachments",
				children: l
			}) : null,
			/* @__PURE__ */ z(i4, {
				className: "iro-prompt-input-text",
				"aria-label": g,
				placeholder: i,
				value: e,
				rows: 1,
				maxRows: d,
				resizable: !1,
				disabled: f,
				onChange: (e) => n(e.currentTarget.value),
				onKeyDown: (e) => {
					e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && (e.preventDefault(), y());
				}
			}),
			/* @__PURE__ */ B("div", {
				className: "iro-prompt-input-bar",
				children: [/* @__PURE__ */ z("div", {
					className: "iro-prompt-input-tools",
					children: u
				}), o ? /* @__PURE__ */ z(X, {
					variant: "secondary",
					icon: /* @__PURE__ */ z(G, { icon: he }),
					label: m,
					onClick: s
				}) : /* @__PURE__ */ z(X, {
					type: "submit",
					variant: "primary",
					icon: /* @__PURE__ */ z(G, { icon: a }),
					label: p,
					disabled: !v
				})]
			})
		]
	});
}
// src/components/prose/Prose.tsx
function o4({ size: e = "md", className: n, ...r }) {
	return /* @__PURE__ */ z("div", {
		"data-size": e,
		className: t("iro-prose", n),
		...r
	});
}
// src/components/radio-group/RadioGroup.tsx
function s4({ options: e, value: n, defaultValue: r, onValueChange: i, orientation: a = "vertical", disabled: o, name: s, className: c, "aria-label": l }) {
	return /* @__PURE__ */ z(rr, {
		value: n,
		defaultValue: r,
		onValueChange: i ? (e) => i(e) : void 0,
		disabled: o,
		name: s,
		"aria-label": l,
		"data-orientation": a,
		className: t("iro-radio-group", c),
		children: e.map((e) => /* @__PURE__ */ B("label", {
			className: "iro-radio-label",
			"data-disabled": o || e.disabled || void 0,
			children: [/* @__PURE__ */ z(nr.Root, {
				value: e.value,
				disabled: e.disabled,
				className: "iro-radio",
				children: /* @__PURE__ */ z(nr.Indicator, { className: "iro-radio-indicator" })
			}), /* @__PURE__ */ B("span", {
				className: "iro-radio-text",
				children: [/* @__PURE__ */ z("span", { children: e.label }), e.description ? /* @__PURE__ */ z("span", {
					className: "iro-radio-description",
					children: e.description
				}) : null]
			})]
		}, e.value))
	});
}
// src/components/questionnaire/answers.ts
var c4 = "__other__";
// src/components/questionnaire/Questionnaire.tsx
function l4({ questions: e, onSubmit: n, onSkip: r, submitLabel: i = "Send answers", skipLabel: a = "Skip", otherLabel: o = "Other", className: s }) {
	let [c, l] = L({}), [u, d] = L({}), f = function(e, t, n) {
		return e.every((e) => {
			let r = t[e] ?? [];
			return r.length > 0 && (!r.includes("__other__") || (n[e] ?? "").trim() !== "");
		});
	}(e.map(({ id: e }) => e), c, u), p = (e, t) => l({
		...c,
		[e]: t
	});
	return /* @__PURE__ */ B("form", {
		className: t("iro-questionnaire", s),
		onSubmit: (e) => {
			e.preventDefault(), f && n(function(e, t) {
				return Object.fromEntries(Object.entries(e).map(([e, n]) => [e, n.map((n) => n === "__other__" ? (t[e] ?? "").trim() : n)]));
			}(c, u));
		},
		children: [e.map((e) => {
			let t = e.other ? [...e.options, {
				value: c4,
				label: o
			}] : e.options, n = c[e.id] ?? [];
			return /* @__PURE__ */ B("fieldset", {
				className: "iro-questionnaire-question",
				children: [
					/* @__PURE__ */ z("legend", {
						className: "iro-questionnaire-legend",
						children: e.question
					}),
					e.multiple ? /* @__PURE__ */ z("div", {
						className: "iro-questionnaire-choices",
						children: t.map((t) => /* @__PURE__ */ z(af, {
							label: t.label,
							description: "description" in t ? t.description : void 0,
							checked: n.includes(t.value),
							onCheckedChange: (r) => p(e.id, r ? [...n, t.value] : n.filter((e) => e !== t.value))
						}, t.value))
					}) : /* @__PURE__ */ z(s4, {
						value: n[0] ?? "",
						onValueChange: (t) => p(e.id, [t]),
						options: t
					}),
					n.includes("__other__") ? /* @__PURE__ */ z(_f, {
						size: "sm",
						"aria-label": o,
						placeholder: "Your answer",
						value: u[e.id] ?? "",
						onChange: (t) => d({
							...u,
							[e.id]: t.currentTarget.value
						}),
						className: "iro-questionnaire-other"
					}) : null
				]
			}, e.id);
		}), /* @__PURE__ */ B("div", {
			className: "iro-questionnaire-actions",
			children: [r ? /* @__PURE__ */ z(Y, {
				size: "sm",
				variant: "ghost",
				onClick: r,
				children: a
			}) : null, /* @__PURE__ */ z(Y, {
				size: "sm",
				type: "submit",
				variant: "primary",
				disabled: !f,
				children: i
			})]
		})]
	});
}
// src/components/queue/Queue.tsx
function u4({ items: e, onRemove: n, onSendNow: r, label: i = (e) => `${e} queued`, className: o }) {
	return e.length === 0 ? null : /* @__PURE__ */ B("section", {
		className: t("iro-queue", o),
		"aria-label": i(e.length),
		children: [/* @__PURE__ */ z("span", {
			className: "iro-queue-title",
			"aria-hidden": "true",
			children: i(e.length)
		}), /* @__PURE__ */ z("ol", {
			className: "iro-queue-list",
			children: e.map((e) => /* @__PURE__ */ B("li", { children: [
				/* @__PURE__ */ z("span", {
					className: "iro-queue-text",
					title: e.text,
					children: e.text
				}),
				r ? /* @__PURE__ */ z(X, {
					size: "sm",
					icon: /* @__PURE__ */ z(G, { icon: a }),
					label: `Send now: ${e.text}`,
					tooltip: !1,
					onClick: () => r(e.id)
				}) : null,
				/* @__PURE__ */ z(X, {
					size: "sm",
					icon: /* @__PURE__ */ z(ai, {}),
					label: `Remove: ${e.text}`,
					tooltip: !1,
					onClick: () => n(e.id)
				})
			] }, e.id))
		})]
	});
}
// src/components/range-calendar/RangeCalendar.tsx
var d4 = (e) => md(e, {
	day: "numeric",
	month: "short"
});
function f4({ from: e, to: n, onRangeChange: r, maxDays: i, today: a = ud(), latest: o = a, className: s }) {
	let [c, l] = L(null), u = c ?? {
		from: e,
		to: n
	}, [d, f] = L(() => Q(n || e || a)), [p, m] = L(null), [h, g] = L(n || e || a), _ = I(null), v = I(!1);
	F(() => {
		l(null), (n || e) && (f(Q(n || e)), g(n || e));
	}, [e, n]), F(() => {
		v.current && (v.current = !1, _.current?.querySelector(`[data-day="${h}"]`)?.focus());
	});
	let y = (e) => !!(c && i && Math.abs(ld(c.from, e)) > i - 1), b = (e) => !!(o && e > o) || y(e), x = (e) => {
		if (b(e)) return;
		let t = function(e, t) {
			return !e.from || e.to ? {
				from: t,
				to: ""
			} : t < e.from ? {
				from: t,
				to: e.from
			} : {
				from: e.from,
				to: t
			};
		}(u, e);
		t.to ? (l(null), r(t)) : l(t);
	}, S = u.to || (c && p && !b(p) ? p : ""), C = S && S < u.from ? S : u.from, w = S && S < u.from ? u.from : S || u.from, T = (e) => {
		v.current = !0, g(e), dd(Q(e), d) || f(Q(e));
	}, E = (e, t) => {
		let n = ef(e.key, t, {
			latest: o,
			disabled: b
		});
		n ? (e.preventDefault(), T(n)) : e.key === "Escape" && c && (e.preventDefault(), e.stopPropagation(), l(null));
	}, D = u.from && u.to ? ld(u.from, u.to) + 1 : 0, O = o ? Q(o) : null, k = gd(d), A = tf(d, h, b);
	return /* @__PURE__ */ B("div", {
		className: t("iro-calendar", s),
		children: [
			/* @__PURE__ */ B("div", {
				className: "iro-calendar-head",
				children: [
					/* @__PURE__ */ z(X, {
						icon: /* @__PURE__ */ z(ei, {}),
						size: "sm",
						label: "Previous month",
						tooltip: !1,
						onClick: () => f(fd(d, -1))
					}),
					/* @__PURE__ */ z("span", {
						className: "iro-calendar-title",
						"aria-live": "polite",
						children: k
					}),
					/* @__PURE__ */ z(X, {
						icon: /* @__PURE__ */ z(_r, {}),
						size: "sm",
						label: "Next month",
						tooltip: !1,
						disabled: !!(O && dd(d, O)),
						onClick: () => f(fd(d, 1))
					})
				]
			}),
			/* @__PURE__ */ B("div", {
				ref: _,
				role: "group",
				"aria-label": k,
				className: "iro-calendar-grid",
				onPointerLeave: () => m(null),
				children: [ad.map((e) => /* @__PURE__ */ z("span", {
					"aria-hidden": "true",
					className: "iro-calendar-weekday",
					children: e
				}, e)), pd(d).map((e) => {
					let t = C !== "" && e === C, n = w !== "" && e === w, r = C !== "" && e > C && e < w;
					return /* @__PURE__ */ z("div", {
						className: "iro-calendar-cell",
						"data-band": r || (t || n) && w !== C || void 0,
						"data-start": t && w !== C || void 0,
						"data-end": n && w !== C || void 0,
						children: /* @__PURE__ */ z("button", {
							type: "button",
							"data-day": e,
							"data-edge": t || n || void 0,
							"data-inside": r || void 0,
							"data-outside": !dd(Q(e), d) || void 0,
							"data-today": e === a || void 0,
							tabIndex: e === A ? 0 : -1,
							disabled: b(e),
							"aria-label": hd(e),
							"aria-pressed": t || n || r,
							"aria-current": e === a ? "date" : void 0,
							className: "iro-calendar-day",
							onClick: () => x(e),
							onPointerEnter: () => m(e),
							onFocus: () => g(e),
							onKeyDown: (t) => E(t, e),
							children: Number(e.slice(8))
						})
					}, e);
				})]
			}),
			/* @__PURE__ */ z("p", {
				className: "iro-calendar-status",
				"aria-live": "polite",
				children: c ? `From ${d4(c.from)}: now pick the last day${i ? ` (${i} days at most)` : ""}.` : D ? `${d4(u.from)} – ${d4(u.to)} · ${D} ${D === 1 ? "day" : "days"}` : "Pick the first day, then the last."
			})
		]
	});
}
// src/components/shimmer/Shimmer.tsx
function p4({ className: e, ...n }) {
	return /* @__PURE__ */ z("span", {
		className: t("iro-shimmer", e),
		...n
	});
}
// src/components/reasoning/Reasoning.tsx
var m4 = (e, t) => e ? "Thinking…" : t === void 0 ? "Thought" : `Thought for ${Math.round(t)} s`;
function h4({ children: e, streaming: n = !1, duration: r, label: i = m4, className: a }) {
	let [o, s] = L(n), [c, l] = L(!1);
	F(() => {
		c || s(n);
	}, [n, c]);
	let u = i(n, r);
	return /* @__PURE__ */ B(H.Root, {
		open: o,
		onOpenChange: (e) => {
			l(!0), s(e);
		},
		className: t("iro-reasoning", a),
		children: [/* @__PURE__ */ B(H.Trigger, {
			className: "iro-reasoning-trigger",
			children: [
				/* @__PURE__ */ z(ea, {}),
				z(n ? p4 : "span", { children: u }),
				/* @__PURE__ */ z(q, {})
			]
		}), /* @__PURE__ */ z(H.Panel, {
			className: "iro-reasoning-panel",
			children: /* @__PURE__ */ z("div", {
				className: "iro-reasoning-body",
				children: e
			})
		})]
	});
}
// src/components/run-bar/RunBar.tsx
function g4({ value: e, label: n, parts: r, className: i }) {
	return /* @__PURE__ */ B(cr.Root, {
		value: Math.min(Math.max(e, 0), 1) * 100,
		"aria-label": n,
		className: t("iro-run-bar", i),
		children: [/* @__PURE__ */ z(cr.Track, {
			className: "iro-run-bar-track",
			children: /* @__PURE__ */ z(cr.Indicator, {
				className: "iro-run-bar-fill",
				children: /* @__PURE__ */ z("span", {
					className: "iro-run-bar-label",
					children: n
				})
			})
		}), r && r.length > 1 ? /* @__PURE__ */ z("span", {
			className: "iro-run-bar-parts",
			"aria-hidden": "true",
			children: r.map((e, t) => /* @__PURE__ */ z("span", {
				className: "iro-run-bar-part",
				title: e
			}, t))
		}) : null]
	});
}
// src/components/schema-view/SchemaView.tsx
function _4({ fields: e, open: t, required: n }) {
	return /* @__PURE__ */ z("ul", {
		className: "iro-schema-fields",
		children: e.map((e) => {
			let r = /* @__PURE__ */ B(R, { children: [
				/* @__PURE__ */ z("code", {
					className: "iro-schema-name",
					children: e.name
				}),
				/* @__PURE__ */ z("code", {
					className: "iro-schema-type",
					children: e.type
				}),
				e.required ? /* @__PURE__ */ z("span", {
					className: "iro-schema-required",
					children: n
				}) : null,
				e.default === void 0 ? null : /* @__PURE__ */ B("code", {
					className: "iro-schema-default",
					children: ["= ", e.default]
				})
			] }), i = e.description ? /* @__PURE__ */ z("p", {
				className: "iro-schema-description",
				children: e.description
			}) : null;
			return /* @__PURE__ */ z("li", {
				className: "iro-schema-field",
				children: e.children ? /* @__PURE__ */ B(H.Root, {
					defaultOpen: t,
					children: [
						/* @__PURE__ */ B(H.Trigger, {
							className: "iro-schema-head",
							children: [/* @__PURE__ */ z(q, {}), r]
						}),
						i,
						/* @__PURE__ */ z(H.Panel, {
							className: "iro-schema-panel",
							children: /* @__PURE__ */ z(_4, {
								fields: e.children,
								open: t,
								required: n
							})
						})
					]
				}) : /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("div", {
					className: "iro-schema-head",
					children: r
				}), i] })
			}, e.name);
		})
	});
}
function e3({ fields: e, method: n, title: r, description: i, defaultOpen: a = !1, requiredLabel: o = "required", className: s }) {
	return /* @__PURE__ */ B("section", {
		className: t("iro-schema", s),
		children: [n || r || i ? /* @__PURE__ */ B("header", {
			className: "iro-schema-top",
			children: [/* @__PURE__ */ B("div", {
				className: "iro-schema-endpoint",
				children: [n ? /* @__PURE__ */ z("span", {
					className: "iro-schema-method",
					"data-method": n.toLowerCase(),
					children: n.toUpperCase()
				}) : null, r ? /* @__PURE__ */ z("code", {
					className: "iro-schema-title",
					children: r
				}) : null]
			}), i ? /* @__PURE__ */ z("p", {
				className: "iro-schema-description",
				children: i
			}) : null]
		}) : null, /* @__PURE__ */ z(_4, {
			fields: e,
			open: a,
			required: o
		})]
	});
}
// src/components/scroll-area/ScrollArea.tsx
function t3({ children: e, direction: n = "vertical", maxHeight: r, fade: i = !1, className: a, "aria-label": o }) {
	let s = n === "both" ? ["vertical", "horizontal"] : [n];
	return /* @__PURE__ */ B(lr.Root, {
		className: t("iro-scroll-area", a),
		"data-fade": i || void 0,
		style: { "--scroll-area-max": typeof r == "number" ? `${r}px` : r },
		children: [
			/* @__PURE__ */ z(lr.Viewport, {
				className: "iro-scroll-area-viewport",
				"aria-label": o,
				children: /* @__PURE__ */ z(lr.Content, {
					className: "iro-scroll-area-content",
					"data-direction": n,
					children: e
				})
			}),
			s.map((e) => /* @__PURE__ */ z(lr.Scrollbar, {
				orientation: e,
				className: "iro-scroll-area-bar",
				children: /* @__PURE__ */ z(lr.Thumb, { className: "iro-scroll-area-thumb" })
			}, e)),
			n === "both" ? /* @__PURE__ */ z(lr.Corner, {}) : null
		]
	});
}
// src/components/scrub-field/ScrubField.tsx
var n3 = 3, r3 = .1, i3 = 10;
function a3({ value: e, onValueChange: n, min: r, max: i, step: a = 1, label: o, "aria-label": s, unit: c, defaultValue: l, format: u, size: d = "md", disabled: f, className: p }) {
	let m = I(null), h = I(null), [g, _] = L(!1), v = {
		min: r,
		max: i,
		step: a
	}, y = (String(a).split(".")[1] ?? "").length, b = u ? u(e) : e.toFixed(y), x = i > r ? (Math.min(Math.max(e, r), i) - r) / (i - r) : 0, S = (e) => n(cs(e, v));
	return /* @__PURE__ */ B("div", {
		ref: m,
		role: "slider",
		tabIndex: f ? -1 : 0,
		"aria-label": s ?? (typeof o == "string" ? o : void 0),
		"aria-valuemin": r,
		"aria-valuemax": i,
		"aria-valuenow": e,
		"aria-valuetext": c ? `${b} ${c}` : b,
		"aria-disabled": f || void 0,
		"data-size": d,
		"data-typing": g || void 0,
		className: t("iro-scrub", p),
		onPointerDown: (t) => {
			f || g || t.button !== 0 || (t.currentTarget.setPointerCapture(t.pointerId), h.current = {
				x: t.clientX,
				start: e,
				moved: !1
			});
		},
		onPointerMove: (e) => {
			let t = h.current;
			if (!t) return;
			let n = e.clientX - t.x;
			if (!t.moved && Math.abs(n) < n3) return;
			t.moved = !0;
			let a = m.current?.getBoundingClientRect().width || 1;
			S(t.start + n / a * (i - r) * (e.shiftKey ? r3 : 1));
		},
		onPointerUp: () => {
			let e = h.current;
			h.current = null, e && !e.moved && _(!0);
		},
		onPointerCancel: () => {
			h.current = null;
		},
		onKeyDown: (t) => {
			if (g || f) return;
			let n = t.shiftKey ? i3 : 1, o = {
				ArrowRight: a * n,
				ArrowUp: a * n,
				ArrowLeft: -a * n,
				ArrowDown: -a * n,
				PageUp: a * i3,
				PageDown: -a * i3
			};
			t.key === "Enter" ? (t.preventDefault(), _(!0)) : t.key === "Home" || t.key === "End" ? (t.preventDefault(), S(t.key === "Home" ? r : i)) : o[t.key] !== void 0 && (t.preventDefault(), S(e + (o[t.key] ?? 0)));
		},
		onDoubleClick: () => {
			l === void 0 || f || (S(l), _(!1));
		},
		children: [/* @__PURE__ */ z("span", {
			className: "iro-scrub-fill",
			style: { width: `${x * 100}%` }
		}), g ? /* @__PURE__ */ z("input", {
			autoFocus: !0,
			"aria-label": s ?? (typeof o == "string" ? o : "Value"),
			defaultValue: e.toFixed(y),
			className: "iro-scrub-input",
			onFocus: (e) => e.currentTarget.select(),
			onBlur: (e) => {
				let t = ls(e.currentTarget.value, v);
				t !== null && n(t), _(!1), m.current?.focus();
			},
			onKeyDown: (t) => {
				t.key === "Enter" && t.currentTarget.blur(), t.key === "Escape" && (t.currentTarget.value = e.toFixed(y), t.currentTarget.blur());
			}
		}) : /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("span", {
			className: "iro-scrub-label",
			children: o
		}), /* @__PURE__ */ B("span", {
			className: "iro-scrub-value",
			children: [b, c ? /* @__PURE__ */ z("span", {
				className: "iro-scrub-unit",
				children: c
			}) : null]
		})] })]
	});
}
// src/components/section-title/SectionTitle.tsx
function o3({ icon: e, actions: n, level: r = 3, className: i, children: a, ...o }) {
	let s = `h${r}`;
	return /* @__PURE__ */ B("div", {
		className: t("iro-section-title", i),
		...o,
		children: [
			e ? /* @__PURE__ */ z("span", {
				className: "iro-section-title-icon",
				children: e
			}) : null,
			/* @__PURE__ */ z(s, {
				className: "iro-section-title-text",
				children: a
			}),
			n
		]
	});
}
// src/components/share-bar/ShareBar.tsx
function s3({ label: e, parts: t, legend: n = !0, size: r = "md", format: i = ml, ...a }) {
	let o = t.reduce((e, t) => e + Math.max(t.value, 0), 0), s = t.map((e) => o > 0 ? Math.max(e.value, 0) / o : 0), c = t.map((e, t) => hl(t, e.color)), l = t.map((e, t) => `${e.name} ${gl(s[t])}`).join(", ");
	return /* @__PURE__ */ z(uc, {
		name: "share-bar",
		label: e,
		legend: n ? t.map((e, t) => ({
			name: e.name,
			color: c[t],
			kind: "box",
			value: i(e.value),
			share: gl(s[t])
		})) : void 0,
		table: {
			columns: [
				"",
				"Value",
				"Share"
			],
			rows: t.map((e, t) => [
				e.name,
				i(e.value),
				gl(s[t])
			])
		},
		...a,
		children: /* @__PURE__ */ z("div", {
			className: "iro-share-bar-track iro-chart-series",
			"data-size": r,
			role: "img",
			"aria-label": `${e}: ${l}`,
			children: t.map((e, t) => s[t] > 0 ? /* @__PURE__ */ z("span", {
				className: "iro-share-bar-part",
				style: {
					flexGrow: Math.max(e.value, 0),
					background: c[t]
				}
			}, t) : null)
		})
	});
}
// src/components/sheet/Sheet.tsx
function c3({ title: e, children: n, actions: i, side: a = "right", resizable: o = !1, defaultWidth: s, onWidthChange: c, trigger: l, open: u, onOpenChange: d, bare: f, "aria-label": p, closeLabel: m = "Close", className: h }) {
	let g = J(), _ = I(null), v = I(null);
	return /* @__PURE__ */ B(U.Root, {
		open: u,
		onOpenChange: d ? (e) => d(e) : void 0,
		children: [l ? /* @__PURE__ */ z(U.Trigger, { render: l }) : null, /* @__PURE__ */ B(U.Portal, {
			container: g,
			children: [/* @__PURE__ */ z(U.Backdrop, { className: "iro-dialog-backdrop" }), /* @__PURE__ */ B(U.Popup, {
				ref: _,
				initialFocus: mg(_, v),
				className: t("iro-sheet", h),
				"data-side": a,
				"data-resizable": o || void 0,
				style: o && s ? { width: s } : void 0,
				"aria-label": e ? void 0 : p,
				children: [
					e ? /* @__PURE__ */ B("header", {
						className: "iro-sheet-header",
						children: [
							/* @__PURE__ */ z(U.Title, {
								className: "iro-sheet-title",
								children: e
							}),
							i ? /* @__PURE__ */ z("div", {
								className: "iro-sheet-actions",
								children: i
							}) : null,
							/* @__PURE__ */ z(U.Close, { render: /* @__PURE__ */ z(X, {
								icon: /* @__PURE__ */ z(ai, {}),
								label: m,
								size: "sm",
								tooltip: !1
							}) })
						]
					}) : null,
					/* @__PURE__ */ z("div", {
						ref: v,
						className: "iro-sheet-body",
						"data-bare": f || void 0,
						children: n
					}),
					o ? /* @__PURE__ */ z(r, {
						target: _,
						axis: "x",
						side: a === "right" ? "start" : "end",
						label: "Panel width",
						onResize: (e) => {
							let t = _.current?.getBoundingClientRect().width;
							c?.(e || !t ? null : Math.round(t));
						}
					}) : null
				]
			})]
		})]
	});
}
// src/components/single-select/SingleSelect.tsx
var l3 = 4;
function u3({ option: e }) {
	return /* @__PURE__ */ B(ur.Item, {
		value: e.value,
		disabled: e.disabled,
		className: "iro-option",
		children: [
			/* @__PURE__ */ z("span", {
				className: "iro-option-slot",
				children: /* @__PURE__ */ z(ur.ItemIndicator, {
					className: "iro-option-check",
					children: /* @__PURE__ */ z(mr, {})
				})
			}),
			e.icon ? /* @__PURE__ */ z("span", {
				className: "iro-option-icon",
				children: e.icon
			}) : null,
			/* @__PURE__ */ z(ur.ItemText, {
				className: "iro-option-label",
				children: e.label
			}),
			e.hint ? /* @__PURE__ */ z("span", {
				className: "iro-option-end",
				children: e.hint
			}) : null
		]
	});
}
function d3({ options: e, value: n, onValueChange: r, placeholder: i = "None", size: a = "md", disabled: o, id: s, className: c, "aria-label": l }) {
	let u = J(), d = hs(e), f = e.find((e) => e.value === n) ?? null;
	return /* @__PURE__ */ B(ur.Root, {
		value: n,
		onValueChange: (e) => r(e),
		disabled: o,
		children: [/* @__PURE__ */ B(ur.Trigger, {
			id: s,
			"aria-label": l,
			"data-size": a,
			className: t("iro-select", c),
			children: [
				f?.icon ? /* @__PURE__ */ z("span", {
					className: "iro-select-lead",
					children: f.icon
				}) : null,
				/* @__PURE__ */ z(ur.Value, {
					className: "iro-select-value",
					children: () => f?.label ?? /* @__PURE__ */ z("span", {
						className: "iro-select-placeholder",
						children: i
					})
				}),
				/* @__PURE__ */ z(ur.Icon, {
					className: "iro-select-icon",
					children: /* @__PURE__ */ z(q, {})
				})
			]
		}), /* @__PURE__ */ z(ur.Portal, {
			container: u,
			children: /* @__PURE__ */ z(ur.Positioner, {
				sideOffset: l3,
				align: "start",
				alignItemWithTrigger: !1,
				className: "iro-positioner",
				children: /* @__PURE__ */ z(ur.Popup, {
					className: "iro-popup iro-popup-list",
					children: d ? d.map((e) => /* @__PURE__ */ B(ur.Group, {
						className: "iro-popup-group",
						children: [e.value ? /* @__PURE__ */ z(ur.GroupLabel, {
							className: "iro-popup-label",
							children: e.value
						}) : null, e.items.map((e) => /* @__PURE__ */ z(u3, { option: e }, e.value))]
					}, e.value)) : e.map((e) => /* @__PURE__ */ z(u3, { option: e }, e.value))
				})
			})
		})]
	});
}
// src/components/sources/Sources.tsx
function f3({ sources: e, label: n = (e) => `Used ${e} ${e === 1 ? "source" : "sources"}`, defaultOpen: r = !1, className: i }) {
	return /* @__PURE__ */ B(H.Root, {
		defaultOpen: r,
		className: t("iro-sources", i),
		children: [/* @__PURE__ */ B(H.Trigger, {
			className: "iro-sources-trigger",
			children: [n(e.length), /* @__PURE__ */ z(q, {})]
		}), /* @__PURE__ */ z(H.Panel, {
			className: "iro-sources-panel",
			children: /* @__PURE__ */ z("ol", {
				className: "iro-sources-list",
				children: e.map((e, t) => /* @__PURE__ */ B("li", { children: [/* @__PURE__ */ z("span", {
					className: "iro-sources-number",
					children: t + 1
				}), /* @__PURE__ */ B("a", {
					href: e.href,
					target: "_blank",
					rel: "noreferrer",
					className: "iro-sources-link",
					children: [/* @__PURE__ */ z("span", {
						className: "iro-sources-title",
						children: e.title
					}), e.site ? /* @__PURE__ */ z("span", {
						className: "iro-sources-site",
						children: e.site
					}) : null]
				})] }, e.href))
			})
		})]
	});
}
// src/components/sparkline/Sparkline.tsx
var p3 = 5;
function m3({ values: e, label: n, color: r = "var(--iro-chart-1)", area: i = !1, height: a = 32, format: o = ml, className: s, style: c, ...l }) {
	let [u, d] = nu(), f = Math.min(...e), p = Math.max(...e) - f || 1, m = e.map((t, n) => [p3 + n / Math.max(e.length - 1, 1) * (d - 10), p3 + (1 - (t - f) / p) * (a - 10)]), h = m.at(-1), g = e.length > 0 ? `${n}: from ${o(e[0])} to ${o(e[e.length - 1])}` : n;
	return /* @__PURE__ */ z("div", {
		ref: u,
		role: "img",
		"aria-label": g,
		className: t("iro-sparkline", s),
		style: {
			height: a,
			color: r,
			...c
		},
		...l,
		children: d > 0 && h ? /* @__PURE__ */ z("svg", {
			width: d,
			height: a,
			"aria-hidden": "true",
			children: /* @__PURE__ */ B("g", {
				className: "iro-chart-series",
				children: [
					i ? /* @__PURE__ */ z("path", {
						className: "iro-chart-area",
						d: mc(m, a, !0)
					}) : null,
					/* @__PURE__ */ z("path", {
						className: "iro-chart-line",
						d: pc(m, !0)
					}),
					/* @__PURE__ */ z("circle", {
						className: "iro-chart-dot",
						cx: h[0],
						cy: h[1],
						r: 3
					})
				]
			})
		}) : null
	});
}
// src/components/speech-input/SpeechInput.tsx
var h3 = () => {
	if (typeof window > "u") return;
	let e = window;
	return e.SpeechRecognition ?? e.webkitSpeechRecognition;
};
function g3({ onTranscript: e, lang: n, label: r = "Dictate", stopLabel: i = "Stop dictating", unsupportedLabel: a = "Dictation isn't available in this browser", size: o = "md", className: s }) {
	let [c, l] = L(!1), u = I(null), d = I(e);
	d.current = e;
	let f = h3();
	F(() => () => u.current?.abort(), []);
	let p = () => {
		if (!f) return;
		let e = new f();
		e.lang = n ?? document.documentElement.lang, e.continuous = !0, e.interimResults = !0, e.onresult = (e) => {
			for (let t = e.resultIndex; t < e.results.length; t++) {
				let n = e.results[t];
				d.current(n[0].transcript, n.isFinal);
			}
		}, e.onend = () => {
			u.current = null, l(!1);
		}, u.current = e, e.start(), l(!0);
	};
	return /* @__PURE__ */ z(X, {
		icon: /* @__PURE__ */ z(la, {}),
		label: f ? c ? i : r : a,
		size: o,
		active: c,
		disabled: !f,
		"data-listening": c || void 0,
		className: t("iro-speech-input", s),
		onClick: () => c ? u.current?.stop() : p()
	});
}
// src/components/splitter/share.ts
function _3(e, t, { min: n, max: r, minStart: i, minEnd: a }) {
	let o = t > 0 ? Math.max(n, i / t) : n, s = t > 0 ? Math.min(r, 1 - a / t) : r;
	return Math.min(Math.max(e, o), Math.max(o, s));
}
// src/components/splitter/Splitter.tsx
var e6 = .02, t6 = .05;
function n6({ container: e, share: n, onShareChange: r, onCommit: i, onReset: a, min: o = .2, max: s = .8, minStart: c = 0, minEnd: l = 0, label: u = "Resize panes", className: d }) {
	let f = I(null), p = I(n);
	p.current = n;
	let m = (t) => {
		let n = e.current?.getBoundingClientRect().width ?? 0;
		p.current = _3(t, n, {
			min: o,
			max: s,
			minStart: c,
			minEnd: l
		}), r(p.current);
	}, h = (e) => {
		e.button === 0 && (e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), f.current = {
			x: e.clientX,
			share: p.current
		});
	}, g = (t) => {
		let n = e.current?.getBoundingClientRect().width;
		f.current && n && m(f.current.share + (t.clientX - f.current.x) / n);
	}, _ = () => {
		f.current && (f.current = null, i?.(p.current));
	}, v = (e) => e.key === "ArrowLeft" || e.key === "ArrowRight";
	return /* @__PURE__ */ z("div", {
		role: "separator",
		tabIndex: 0,
		"aria-label": u,
		"aria-orientation": "vertical",
		"aria-valuenow": Math.round(n * 100),
		"aria-valuemin": Math.round(o * 100),
		"aria-valuemax": Math.round(s * 100),
		onPointerDown: h,
		onPointerMove: g,
		onPointerUp: _,
		onPointerCancel: _,
		onKeyDown: (e) => {
			if (!v(e)) return;
			e.preventDefault();
			let t = e.shiftKey ? t6 : e6;
			m(n + (e.key === "ArrowLeft" ? -t : t));
		},
		onKeyUp: (e) => {
			v(e) && i?.(p.current);
		},
		onDoubleClick: a,
		className: t("iro-splitter", d),
		children: /* @__PURE__ */ z("span", { className: "iro-splitter-line" })
	});
}
// src/components/stack-trace/stack.ts
var r6 = /^\s*at (?:(.+?) \()?(.+?)(?::(\d+))?(?::(\d+))?\)?$/, i6 = /^(.*?)@(.+?)(?::(\d+))?(?::(\d+))?$/, a6 = /node_modules|^node:|^internal\/|^<anonymous>$|^native$/;
function o6(e) {
	let t = e.split(/\r?\n/), n = [], r = [];
	for (let e of t) {
		let t = e.match(r6) ?? (e.includes("@") ? e.match(i6) : null);
		if (!t) {
			n.length === 0 && e.trim() && r.push(e.trim());
			continue;
		}
		let [, i, a, o, s] = t;
		n.push({
			fn: i?.trim() || void 0,
			file: a,
			line: o ? Number(o) : void 0,
			column: s ? Number(s) : void 0,
			internal: a6.test(a)
		});
	}
	return {
		message: r.join(" "),
		frames: n
	};
}
// src/components/stack-trace/StackTrace.tsx
var s6 = ({ file: e, line: t, column: n }) => [
	e,
	t,
	n
].filter((e) => e !== void 0).join(":");
function c6({ stack: e, onOpenFrame: n, defaultShowInternal: r = !1, className: i }) {
	let [a, o] = L(r), { message: s, frames: c } = o6(e), l = c.filter((e) => e.internal).length, u = a ? c : c.filter((e) => !e.internal);
	return /* @__PURE__ */ B("figure", {
		className: t("iro-stack-trace", i),
		children: [
			/* @__PURE__ */ B("figcaption", {
				className: "iro-stack-trace-head",
				children: [
					/* @__PURE__ */ z(ui, {}),
					/* @__PURE__ */ z("span", {
						className: "iro-stack-trace-message",
						children: s || "Error"
					}),
					/* @__PURE__ */ z(df, {
						text: e,
						label: "Copy stack trace"
					})
				]
			}),
			/* @__PURE__ */ z("ol", {
				className: "iro-stack-trace-frames",
				children: u.map((e, t) => /* @__PURE__ */ B("li", {
					"data-internal": e.internal || void 0,
					className: "iro-stack-trace-frame",
					children: [/* @__PURE__ */ z("span", {
						className: "iro-stack-trace-fn",
						children: e.fn ?? "(anonymous)"
					}), n ? /* @__PURE__ */ z("button", {
						type: "button",
						className: "iro-stack-trace-place",
						onClick: () => n(e),
						children: s6(e)
					}) : /* @__PURE__ */ z("span", {
						className: "iro-stack-trace-place",
						children: s6(e)
					})]
				}, t))
			}),
			l > 0 ? /* @__PURE__ */ B("button", {
				type: "button",
				className: "iro-stack-trace-toggle",
				onClick: () => o(!a),
				children: [
					a ? "Hide" : "Show",
					" ",
					l,
					" internal ",
					l === 1 ? "frame" : "frames"
				]
			}) : null
		]
	});
}
// src/components/star-rating/StarRating.tsx
var l6 = [
	1,
	2,
	3,
	4,
	5
];
function u6({ value: e, onValueChange: n, readOnly: r, size: i = "md", label: a = "Rating", tone: o = "default", className: s }) {
	let [c, l] = L(null), u = (e) => n?.(Math.max(0, Math.min(5, e))), d = c ?? e;
	return r ? /* @__PURE__ */ z("span", {
		role: "img",
		"aria-label": `${e} of 5 stars`,
		"data-size": i,
		"data-tone": o,
		className: t("iro-stars", s),
		children: l6.map((t) => /* @__PURE__ */ z("span", {
			className: "iro-star",
			"data-on": t <= e || void 0,
			children: /* @__PURE__ */ z(ha, {})
		}, t))
	}) : /* @__PURE__ */ z(rr, {
		"aria-label": a,
		value: e ? String(e) : "",
		onValueChange: (e) => u(Number(e)),
		onKeyDown: (e) => {
			if (/^[0-5]$/.test(e.key)) u(Number(e.key));
			else if (e.key === "Delete" || e.key === "Backspace") u(0);
			else return;
			e.preventDefault();
		},
		onMouseLeave: () => l(null),
		"data-size": i,
		"data-tone": o,
		className: t("iro-stars", s),
		children: l6.map((t) => /* @__PURE__ */ z(nr.Root, {
			value: String(t),
			"aria-label": `${t} star${t === 1 ? "" : "s"}`,
			"data-on": t <= d || void 0,
			"data-preview": c !== null || void 0,
			className: "iro-star",
			onMouseEnter: () => l(t),
			onClick: () => {
				e === t && u(0);
			},
			children: /* @__PURE__ */ z(ha, {})
		}, t))
	});
}
// src/components/stat/Stat.tsx
function d6({ label: e, value: n, change: r, icon: i, hint: a, chart: o, variant: s = "card", className: c, ...l }) {
	let u = /* @__PURE__ */ B(R, { children: [
		/* @__PURE__ */ B("span", {
			className: "iro-stat-label",
			children: [i, e]
		}),
		/* @__PURE__ */ z("span", {
			className: "iro-stat-value",
			children: n
		}),
		r ? /* @__PURE__ */ z("span", {
			className: "iro-stat-change",
			children: r
		}) : null,
		a ? /* @__PURE__ */ z("span", {
			className: "iro-stat-hint",
			children: a
		}) : null,
		o ? /* @__PURE__ */ z("div", {
			className: "iro-stat-chart",
			children: o
		}) : null
	] });
	return z(s === "card" ? u2 : "div", {
		"data-variant": s,
		className: t("iro-stat", c),
		...l,
		children: u
	});
}
// src/components/stat-strip/StatStrip.tsx
function f6({ stats: e, loading: n = !1, className: r, ...i }) {
	return /* @__PURE__ */ z("div", {
		className: t("iro-stat-strip", r),
		...i,
		children: e.map((e) => /* @__PURE__ */ B("div", {
			className: "iro-stat-strip-cell",
			children: [
				/* @__PURE__ */ B("span", {
					className: "iro-stat-strip-label",
					children: [e.icon, e.label]
				}),
				n ? /* @__PURE__ */ z(tg, {
					width: 64,
					height: 28
				}) : /* @__PURE__ */ z("span", {
					className: "iro-stat-strip-value",
					children: e.value
				}),
				e.sub ? /* @__PURE__ */ z("span", {
					className: "iro-stat-strip-sub",
					children: e.sub
				}) : null
			]
		}, e.label))
	});
}
// src/components/status-dot/StatusDot.tsx
function p6({ tone: e = "neutral", pulse: n, label: r, className: i, ...a }) {
	return /* @__PURE__ */ B("span", {
		...r ? {
			role: "img",
			"aria-label": r
		} : { "aria-hidden": !0 },
		"data-tone": e,
		"data-pulse": n,
		className: t("iro-status-dot", i),
		...a,
		children: [n ? /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("span", { className: "iro-status-dot-ring" }), /* @__PURE__ */ z("span", {
			className: "iro-status-dot-ring",
			"data-late": ""
		})] }) : null, /* @__PURE__ */ z("span", { className: "iro-status-dot-core" })]
	});
}
// src/components/stepper/Stepper.tsx
function m6({ steps: e, current: n, orientation: r = "horizontal", onStepClick: i, className: a, ...o }) {
	return /* @__PURE__ */ z("ol", {
		"data-orientation": r,
		className: t("iro-stepper", a),
		...o,
		children: e.map(({ label: e, description: t }, r) => {
			let a = r < n ? "done" : r === n ? "current" : "waiting", o = /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("span", {
				className: "iro-stepper-marker",
				"aria-hidden": "true",
				children: a === "done" ? /* @__PURE__ */ z(mr, {}) : r + 1
			}), /* @__PURE__ */ B("span", {
				className: "iro-stepper-text",
				children: [/* @__PURE__ */ z("span", {
					className: "iro-stepper-label",
					children: e
				}), t ? /* @__PURE__ */ z("span", {
					className: "iro-stepper-description",
					children: t
				}) : null]
			})] });
			return /* @__PURE__ */ z("li", {
				"data-state": a,
				"aria-current": a === "current" ? "step" : void 0,
				children: a === "done" && i ? /* @__PURE__ */ z("button", {
					type: "button",
					className: "iro-stepper-step",
					onClick: () => i(r),
					children: o
				}) : /* @__PURE__ */ z("span", {
					className: "iro-stepper-step",
					children: o
				})
			}, e);
		})
	});
}
// src/components/suggestions/Suggestions.tsx
function h6({ suggestions: e, onPick: n, className: r, "aria-label": i = "Suggestions" }) {
	let a = e.map((e) => typeof e == "string" ? { text: e } : e);
	return /* @__PURE__ */ z("ul", {
		"aria-label": i,
		className: t("iro-suggestions", r),
		children: a.map(({ text: e, icon: t }) => /* @__PURE__ */ z("li", { children: /* @__PURE__ */ B("button", {
			type: "button",
			className: "iro-suggestion",
			onClick: () => n(e),
			children: [t, e]
		}) }, e))
	});
}
// src/components/syntax-text/SyntaxText.tsx
function g6(e, t, r, i) {
	let a = [], o = r, s = 0;
	for (; s < t.length;) {
		let r = t[s], i = s + 1;
		for (; i < t.length && t[i].from < r.to;) i++;
		r.from > o && a.push(e.slice(o, r.from)), a.push(/* @__PURE__ */ z("span", {
			className: n(r),
			title: r.message,
			children: g6(e, t.slice(s + 1, i), r.from, r.to)
		}, `${r.from}-${r.type}`)), o = r.to, s = i;
	}
	return o < i && a.push(e.slice(o, i)), a;
}
function _6({ text: e, className: n, ...r }) {
	let a = _t(() => g6(e, i(e).filter((e) => e.to > e.from), 0, e.length), [e]);
	return /* @__PURE__ */ z("code", {
		className: t("iro-syntax-text", n),
		...r,
		children: a
	});
}
// src/components/tabs/Tabs.tsx
var eb = /* @__PURE__ */ new Set([
	"ArrowLeft",
	"ArrowRight",
	"Home",
	"End"
]);
function tb(e) {
	return {
		"data-checkable": e.checked !== void 0 || void 0,
		"data-menu": e.menu?.length ? !0 : void 0
	};
}
function nb({ tab: e, active: t }) {
	let n = tb(e), r = /* @__PURE__ */ B("span", {
		className: "iro-tab",
		"data-active": t || void 0,
		"data-problem": e.problem ? "" : void 0,
		...n,
		children: [
			e.icon,
			e.label,
			e.badge
		]
	});
	return !n["data-checkable"] && !n["data-menu"] ? r : /* @__PURE__ */ B("span", {
		className: "iro-tab-wrap",
		children: [
			n["data-checkable"] ? /* @__PURE__ */ z("span", {
				className: "iro-tab-check",
				children: /* @__PURE__ */ z(af, {
					checked: !!e.checked,
					onCheckedChange: (t) => e.onCheckedChange?.(t),
					"aria-label": e.checkLabel ?? (typeof e.label == "string" ? `Use ${e.label}` : "Use")
				})
			}) : null,
			r,
			e.menu?.length ? /* @__PURE__ */ z(ed, {
				items: e.menu,
				trigger: /* @__PURE__ */ z("button", {
					type: "button",
					className: "iro-tab-menu",
					"aria-label": e.menuLabel ?? "More",
					children: /* @__PURE__ */ z(q, {})
				})
			}) : null
		]
	});
}
function rb({ tabs: e, value: n, onValueChange: r, variant: i = "line", className: a, "aria-label": o }) {
	let s = e.some((e) => e.checked !== void 0 || e.menu?.length), c = e.find((e) => e.value === n), l = I(!1);
	return /* @__PURE__ */ B(dr.Root, {
		value: n,
		onValueChange: (e) => r(e),
		"data-variant": i,
		"data-problem": c?.problem ? "" : void 0,
		className: t("iro-tabs", a),
		children: [/* @__PURE__ */ B("div", {
			className: "iro-tabs-bar",
			"data-iro-scroll": "quiet",
			children: [/* @__PURE__ */ B(dr.List, {
				className: "iro-tabs-list",
				"aria-label": o,
				onKeyDownCapture: (e) => {
					l.current = eb.has(e.key);
				},
				children: [e.map((e) => /* @__PURE__ */ B(dr.Tab, {
					value: e.value,
					disabled: e.disabled,
					title: e.problem,
					onFocus: () => {
						l.current && !e.disabled && e.value !== n && r(e.value), l.current = !1;
					},
					"data-problem": e.problem ? "" : void 0,
					className: "iro-tab",
					...tb(e),
					children: [
						e.icon,
						e.label,
						e.badge
					]
				}, e.value)), i === "folder" ? null : /* @__PURE__ */ z(dr.Indicator, { className: "iro-tabs-indicator" })]
			}), s ? /* @__PURE__ */ z("div", {
				className: "iro-tabs-list iro-tabs-extras",
				children: e.map((e) => /* @__PURE__ */ z(nb, {
					tab: e,
					active: e.value === n
				}, e.value))
			}) : null]
		}), e.map((e) => e.content === void 0 ? null : /* @__PURE__ */ z(dr.Panel, {
			value: e.value,
			className: "iro-tabs-panel",
			children: e.content
		}, e.value))]
	});
}
// src/components/tag-input/tags.ts
function ib(e, t, n = 1e400) {
	let r = [...e];
	for (let e of t.split(",")) {
		let t = e.trim();
		if (r.length >= n) break;
		t && !r.some((e) => e.toLowerCase() === t.toLowerCase()) && r.push(t);
	}
	return r;
}
// src/components/tag-input/TagInput.tsx
function ab({ value: e, onValueChange: n, placeholder: r, max: i, size: a = "md", disabled: o, invalid: s, id: c, className: l, "aria-label": u, removeLabel: d = (e) => `Remove ${e}` }) {
	let [f, p] = L(""), m = I(null), h = (t) => {
		let r = ib(e, t, i);
		r.length !== e.length && n(r), p("");
	};
	return /* @__PURE__ */ B("div", {
		className: t("iro-text-field", "iro-tag-input", l),
		"data-size": a,
		"data-invalid": s || void 0,
		"data-disabled": o || void 0,
		onClick: () => m.current?.focus(),
		children: [e.map((t) => /* @__PURE__ */ z(of, {
			size: "sm",
			removeLabel: d(t),
			onRemove: o ? void 0 : () => n(e.filter((e) => e !== t)),
			children: t
		}, t)), /* @__PURE__ */ z(hn, {
			ref: m,
			id: c,
			value: f,
			disabled: o,
			placeholder: e.length === 0 ? r : void 0,
			"aria-label": u,
			"aria-invalid": s || void 0,
			className: "iro-text-field-input iro-tag-input-input",
			onChange: (e) => {
				let t = e.currentTarget.value;
				t.includes(",") ? h(t) : p(t);
			},
			onKeyDown: (t) => {
				(t.key === "Enter" || t.key === ",") && f.trim() ? (t.preventDefault(), h(f)) : t.key === "Backspace" && !f && e.length > 0 && n(e.slice(0, -1));
			},
			onBlur: () => f.trim() && h(f)
		})]
	});
}
// src/components/terminal/Terminal.tsx
var ob = 24, sb = (e) => typeof e == "string" ? e : e.text;
function cb({ lines: e, title: n = "Terminal", maxHeight: r = 320, running: i = !1, className: a }) {
	let o = I(null), s = I(!0);
	return F(() => {
		let e = o.current;
		e && s.current && (e.scrollTop = e.scrollHeight);
	}, [e.length]), /* @__PURE__ */ B("figure", {
		className: t("iro-terminal", a),
		children: [/* @__PURE__ */ B("figcaption", {
			className: "iro-terminal-head",
			children: [
				/* @__PURE__ */ z("span", {
					className: "iro-terminal-dots",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ z("span", {
					className: "iro-terminal-title",
					children: n
				}),
				/* @__PURE__ */ z(df, {
					text: e.map(sb).join("\n"),
					label: "Copy output"
				})
			]
		}), /* @__PURE__ */ z("pre", {
			ref: o,
			tabIndex: 0,
			"data-running": i || void 0,
			className: "iro-terminal-body",
			style: { "--terminal-max": `${r}px` },
			onScroll: (e) => {
				let t = e.currentTarget;
				s.current = t.scrollHeight - t.scrollTop - t.clientHeight <= ob;
			},
			children: e.map((e, t) => /* @__PURE__ */ z("span", {
				"data-kind": typeof e == "string" ? void 0 : e.kind,
				className: "iro-terminal-line",
				children: sb(e) || "​"
			}, t))
		})]
	});
}
// src/components/test-results/TestResults.tsx
var lb = {
	passed: {
		label: "Passed",
		icon: /* @__PURE__ */ z(si, {})
	},
	failed: {
		label: "Failed",
		icon: /* @__PURE__ */ z(ui, {})
	},
	skipped: {
		label: "Skipped",
		icon: /* @__PURE__ */ z(hr, {})
	},
	running: {
		label: "Running",
		icon: /* @__PURE__ */ z(no, {})
	}
}, ub = [
	"passed",
	"failed",
	"skipped"
], db = (e) => e < 1e3 ? `${Math.round(e)} ms` : `${(e / 1e3).toFixed(1)} s`;
function fb({ suites: e, title: n, className: r }) {
	let i = e.flatMap((e) => e.tests), a = Object.fromEntries(ub.map((e) => [e, i.filter((t) => t.status === e).length])), o = i.reduce((e, t) => e + (t.duration ?? 0), 0);
	return /* @__PURE__ */ B("section", {
		className: t("iro-test-results", r),
		children: [
			/* @__PURE__ */ B("header", {
				className: "iro-test-results-head",
				children: [
					n ? /* @__PURE__ */ z("span", {
						className: "iro-test-results-title",
						children: n
					}) : null,
					/* @__PURE__ */ z("span", {
						className: "iro-test-results-counts",
						children: ub.map((e) => a[e] > 0 ? /* @__PURE__ */ B("span", {
							"data-status": e,
							className: "iro-test-results-count",
							children: [
								a[e],
								" ",
								e
							]
						}, e) : null)
					}),
					o > 0 ? /* @__PURE__ */ z("span", {
						className: "iro-test-results-time",
						children: db(o)
					}) : null
				]
			}),
			/* @__PURE__ */ z("div", {
				className: "iro-test-results-bar",
				"aria-hidden": "true",
				children: ub.map((e) => a[e] > 0 ? /* @__PURE__ */ z("span", {
					"data-status": e,
					style: { flexGrow: a[e] }
				}, e) : null)
			}),
			e.map((e) => {
				let t = e.tests.some((e) => e.status === "failed");
				return /* @__PURE__ */ B(H.Root, {
					defaultOpen: t,
					"data-failing": t || void 0,
					className: "iro-test-suite",
					children: [/* @__PURE__ */ B(H.Trigger, {
						className: "iro-test-suite-trigger",
						children: [
							/* @__PURE__ */ z(q, {}),
							/* @__PURE__ */ z("span", {
								className: "iro-test-suite-name",
								children: e.name
							}),
							/* @__PURE__ */ B("span", {
								className: "iro-test-suite-tally",
								children: [
									e.tests.filter((e) => e.status === "passed").length,
									"/",
									e.tests.length
								]
							})
						]
					}), /* @__PURE__ */ z(H.Panel, {
						className: "iro-test-suite-panel",
						children: /* @__PURE__ */ z("ul", {
							className: "iro-test-suite-tests",
							children: e.tests.map((e) => /* @__PURE__ */ B("li", {
								"data-status": e.status,
								className: "iro-test-case",
								children: [/* @__PURE__ */ B("span", {
									className: "iro-test-case-row",
									children: [
										/* @__PURE__ */ z("span", {
											className: "iro-test-case-icon",
											role: "img",
											"aria-label": lb[e.status].label,
											children: lb[e.status].icon
										}),
										/* @__PURE__ */ z("span", {
											className: "iro-test-case-name",
											children: e.name
										}),
										e.duration === void 0 ? null : /* @__PURE__ */ z("span", {
											className: "iro-test-case-time",
											children: db(e.duration)
										})
									]
								}), e.error ? /* @__PURE__ */ z("div", {
									className: "iro-test-case-error",
									children: e.error
								}) : null]
							}, e.name))
						})
					})]
				}, e.name);
			})
		]
	});
}
// src/components/time-field/clock.ts
var pb = 6.5;
function mb() {
	let e = document.createElement("span");
	e.className = "iro-time-field", e.style.cssText = "position: fixed; visibility: hidden; font: 16px monospace";
	let t = document.createElement("span");
	t.textContent = "0".repeat(10);
	let n = document.createElement("input");
	n.type = "time", n.className = "iro-text-field-input", n.style.cssText = "flex: none; width: max-content; padding: 0; border: 0; font: inherit", e.append(t, n), document.body.append(e);
	let r = t.getBoundingClientRect().width / 10, i = n.getBoundingClientRect().width;
	return e.remove(), i > r * pb;
}
// src/components/time-field/time.ts
var hb = (e) => String(e).padStart(2, "0"), gb = (e) => e.length === 5 ? `${e}:00` : e;
function _b(e, t) {
	if (t === "half") return Number(e.slice(0, 2)) < 12 ? 0 : 1;
	let n = {
		hour: 0,
		minute: 3,
		second: 6
	}[t];
	return Number(gb(e).slice(n, n + 2));
}
function e8(e, t, n, r = "00:00", i = "23:59:59") {
	let a = gb(e || r), o = {
		hour: _b(a, "hour"),
		minute: _b(a, "minute"),
		second: _b(a, "second")
	};
	t === "half" ? o.hour = o.hour % 12 + n * 12 : o[t] = n;
	let s = [
		o.hour,
		o.minute,
		o.second
	].map(hb).join(":"), c = {
		hour: 2,
		minute: 5,
		second: 8,
		half: 0
	}[t], l = (e) => t === "half" ? _b(e, "half") === n : e.slice(0, c) === s.slice(0, c);
	return [
		s,
		gb(r),
		gb(i)
	].find((e) => l(e) && function(e, t, n) {
		let [r, i, a] = [
			gb(e),
			gb(t),
			gb(n)
		];
		return i <= a ? r >= i && r <= a : r >= i || r <= a;
	}(e, r, i)) ?? null;
}
// src/components/time-field/TimeList.tsx
var t8 = Array.from({ length: 60 }, (e, t) => t), n8 = (e) => String(e).padStart(2, "0");
function r8(e) {
	return new Intl.DateTimeFormat(void 0, {
		hour: "numeric",
		hour12: !0,
		timeZone: "UTC"
	}).formatToParts(new Date(Date.UTC(2024, 0, 1, e * 12))).find((e) => e.type === "dayPeriod")?.value ?? (e ? "PM" : "AM");
}
var i8 = (e) => new Intl.DisplayNames(void 0, { type: "dateTimeField" }).of(e === "half" ? "dayPeriod" : e);
function a8({ unit: e, parts: t, text: n, value: r, onValueChange: i, min: a, max: o }) {
	let s = I(null);
	return gt(() => {
		let e = s.current, t = e?.querySelector("[data-checked]");
		e && t && (e.scrollTop = t.offsetTop - (e.clientHeight - t.offsetHeight) / 2);
	}, []), /* @__PURE__ */ z(an.Root, {
		className: "iro-time-column-field",
		children: /* @__PURE__ */ z(rr, {
			ref: s,
			"aria-label": i8(e),
			className: "iro-time-column",
			value: r ? _b(r, e) : null,
			onValueChange: (t) => {
				let n = e8(r, e, t, a, o);
				n && i(n);
			},
			children: t.map((t) => /* @__PURE__ */ z(nr.Root, {
				value: t,
				disabled: e8(r, e, t, a, o) === null,
				"aria-label": n(t),
				className: "iro-option iro-time-option",
				children: n(t)
			}, t))
		})
	});
}
function o8({ seconds: e, ...t }) {
	let [n] = L(mb), r = t.value ? _b(t.value, "half") : 0, i = Array.from({ length: n ? 12 : 24 }, (e, t) => n ? t + r * 12 : t);
	return /* @__PURE__ */ B("div", {
		className: "iro-time-columns",
		children: [
			/* @__PURE__ */ z(a8, {
				...t,
				unit: "hour",
				parts: i,
				text: (e) => n8(n ? e % 12 || 12 : e)
			}),
			/* @__PURE__ */ z(a8, {
				...t,
				unit: "minute",
				parts: t8,
				text: n8
			}),
			e ? /* @__PURE__ */ z(a8, {
				...t,
				unit: "second",
				parts: t8,
				text: n8
			}) : null,
			n ? /* @__PURE__ */ z(a8, {
				...t,
				unit: "half",
				parts: [0, 1],
				text: r8
			}) : null
		]
	});
}
// src/components/time-field/TimeField.tsx
var s8 = (e) => e.key === " " || e.key === "F4" || e.altKey && (e.key === "ArrowDown" || e.key === "ArrowUp");
function c8({ value: e, onValueChange: n, seconds: r = !1, min: i, max: a, openLabel: s = "Pick a time", end: c, onKeyDown: l, className: u, ...d }) {
	let [f, p] = L(!1), m = d.disabled || d.readOnly;
	return /* @__PURE__ */ z(_f, {
		type: "time",
		value: e,
		min: i,
		max: a,
		step: r ? 1 : 60,
		onChange: (e) => n(e.currentTarget.value),
		onKeyDown: (e) => {
			l?.(e), !e.defaultPrevented && s8(e) && (e.preventDefault(), m || p(!0));
		},
		className: t("iro-time-field", u),
		end: /* @__PURE__ */ B(R, { children: [c, /* @__PURE__ */ z(gf, {
			open: f,
			onOpenChange: p,
			align: "end",
			className: "iro-time-popover",
			trigger: /* @__PURE__ */ z(X, {
				size: "xs",
				label: s,
				tooltip: !1,
				disabled: m,
				icon: /* @__PURE__ */ z(G, { icon: o })
			}),
			children: /* @__PURE__ */ z(o8, {
				value: e,
				onValueChange: (e) => n(r ? e : e.slice(0, 5)),
				seconds: r,
				min: i,
				max: a
			})
		})] }),
		...d
	});
}
// src/components/timeline/Timeline.tsx
function l8({ items: e, className: n, ...r }) {
	return /* @__PURE__ */ z("ol", {
		className: t("iro-timeline", n),
		...r,
		children: e.map(({ id: e, title: t, time: n, description: r, content: i, icon: a, tone: o = "neutral" }) => /* @__PURE__ */ B("li", {
			"data-tone": o,
			children: [/* @__PURE__ */ z("span", {
				className: "iro-timeline-marker",
				"data-icon": a ? "" : void 0,
				"aria-hidden": "true",
				children: a
			}), /* @__PURE__ */ B("div", {
				className: "iro-timeline-body",
				children: [
					/* @__PURE__ */ B("div", {
						className: "iro-timeline-head",
						children: [/* @__PURE__ */ z("span", {
							className: "iro-timeline-title",
							children: t
						}), n ? /* @__PURE__ */ z("span", {
							className: "iro-timeline-time",
							children: n
						}) : null]
					}),
					r ? /* @__PURE__ */ z("div", {
						className: "iro-timeline-description",
						children: r
					}) : null,
					i ? /* @__PURE__ */ z("div", {
						className: "iro-timeline-content",
						children: i
					}) : null
				]
			})]
		}, e))
	});
}
// src/components/toaster/scope.ts
var u8 = fr.createToastManager(), d8 = /* @__PURE__ */ new Map(), f8 = null;
function p8(e) {
	return u8;
}
var m8 = () => p8(f8?.() ?? null), h8 = 3800, g8 = 7e3, _8 = 4, ex = {
	info: /* @__PURE__ */ z(oi, {}),
	success: /* @__PURE__ */ z(si, {}),
	warning: /* @__PURE__ */ z(li, {}),
	error: /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z("span", {
		className: "iro-toast-alert",
		children: /* @__PURE__ */ z(ui, {})
	}), /* @__PURE__ */ z("span", {
		className: "iro-toast-cross",
		children: /* @__PURE__ */ z(ci, {})
	})] })
};
function tx({ closeLabel: e }) {
	let { toasts: t } = fr.useToastManager();
	return t.map((t) => {
		let n = t.type ?? "info";
		return /* @__PURE__ */ z(fr.Root, {
			toast: t,
			className: "iro-toast",
			"data-tone": n,
			children: /* @__PURE__ */ B(fr.Content, {
				className: "iro-toast-content",
				children: [
					/* @__PURE__ */ z("span", {
						className: "iro-toast-icon",
						children: ex[n] ?? ex.info
					}),
					/* @__PURE__ */ B("div", {
						className: "iro-toast-text",
						children: [
							/* @__PURE__ */ z(fr.Title, { className: "iro-toast-title" }),
							/* @__PURE__ */ z(fr.Description, { className: "iro-toast-description" }),
							t.actionProps ? /* @__PURE__ */ z(fr.Action, { className: "iro-toast-link" }) : null
						]
					}),
					t.actionProps ? /* @__PURE__ */ z(fr.Action, { render: /* @__PURE__ */ z(Y, {
						size: "sm",
						className: "iro-toast-button"
					}) }) : null,
					/* @__PURE__ */ z(fr.Close, {
						className: "iro-toast-close",
						"aria-label": e,
						children: /* @__PURE__ */ z(ai, {})
					})
				]
			})
		}, t.id);
	});
}
function nx({ title: e, description: t, tone: n = "info", action: r, timeout: i }) {
	let a = m8().add({
		title: e,
		description: t,
		type: n,
		timeout: i ?? (n === "error" ? g8 : h8),
		actionProps: r ? {
			children: r.label,
			onClick: () => {
				rx(a), r?.onClick();
			}
		} : void 0
	});
	return a;
}
function rx(e) {
	{
		let t = e;
		for (let e of [u8, ...d8.values()]) e.close(t);
	}
}
function ix({ closeLabel: e = "Dismiss", offset: t = 0 }) {
	let n = J();
	return /* @__PURE__ */ z(fr.Provider, {
		toastManager: p8(n?.parentElement ?? null),
		limit: _8,
		children: /* @__PURE__ */ z(fr.Portal, {
			container: n,
			children: /* @__PURE__ */ z(fr.Viewport, {
				className: "iro-toaster",
				style: { "--toaster-offset": `${t}px` },
				children: /* @__PURE__ */ z(tx, { closeLabel: e })
			})
		})
	});
}
// src/components/tool-call/ToolCall.tsx
var ax = {
	running: {
		label: "Running",
		icon: /* @__PURE__ */ z(no, {})
	},
	done: {
		label: "Done",
		icon: /* @__PURE__ */ z(si, {})
	},
	error: {
		label: "Failed",
		icon: /* @__PURE__ */ z(ui, {})
	}
};
function ox({ name: e, summary: n, status: r, input: i, output: a, icon: o, defaultOpen: s = !1, inputLabel: c = "Input", outputLabel: l = "Output", className: u }) {
	let d = ax[r], f = !!(i || a);
	return /* @__PURE__ */ B(H.Root, {
		defaultOpen: s,
		"data-status": r,
		className: t("iro-tool-call", u),
		children: [/* @__PURE__ */ B(H.Trigger, {
			className: "iro-tool-call-trigger",
			disabled: !f,
			children: [
				/* @__PURE__ */ z("span", {
					className: "iro-tool-call-icon",
					children: o ?? /* @__PURE__ */ z(ta, {})
				}),
				/* @__PURE__ */ z("code", {
					className: "iro-tool-call-name",
					children: e
				}),
				n ? /* @__PURE__ */ z("span", {
					className: "iro-tool-call-summary",
					children: n
				}) : null,
				/* @__PURE__ */ z("span", {
					className: "iro-tool-call-state",
					role: "img",
					"aria-label": d.label,
					children: d.icon
				}),
				f ? /* @__PURE__ */ z(q, {}) : null
			]
		}), f ? /* @__PURE__ */ z(H.Panel, {
			className: "iro-tool-call-panel",
			children: /* @__PURE__ */ B("div", {
				className: "iro-tool-call-body",
				children: [i ? /* @__PURE__ */ B("section", { children: [/* @__PURE__ */ z("h4", {
					className: "iro-tool-call-label",
					children: c
				}), i] }) : null, a ? /* @__PURE__ */ B("section", { children: [/* @__PURE__ */ z("h4", {
					className: "iro-tool-call-label",
					children: l
				}), a] }) : null]
			})
		}) : null]
	});
}
// src/components/toolbar/Toolbar.tsx
function sx({ orientation: e = "horizontal", className: n, ...r }) {
	return /* @__PURE__ */ z(pr.Root, {
		orientation: e,
		className: t("iro-toolbar", n),
		...r
	});
}
function cx({ icon: e, label: t, children: n, active: r, shortcut: i, disabled: a, onClick: o }) {
	return /* @__PURE__ */ z(pr.Button, {
		disabled: a,
		render: n ? /* @__PURE__ */ z(Y, {
			size: "sm",
			variant: "ghost",
			icon: e,
			pressed: r,
			"aria-label": t,
			onClick: o,
			children: n
		}) : /* @__PURE__ */ z(X, {
			size: "sm",
			icon: e,
			label: t,
			shortcut: i,
			active: r,
			onClick: o
		})
	});
}
function lx() {
	return /* @__PURE__ */ z(pr.Separator, { className: "iro-toolbar-separator" });
}
// src/components/tour/Tour.tsx
var ux = 320, dx = 6, fx = 12, px = 8;
function mx(e) {
	let t = document.querySelector(e);
	if (!t) return null;
	let n = t.getBoundingClientRect();
	if (n.width === 0 && n.height === 0 && t.children.length) {
		let e = Array.from(t.children, (e) => e.getBoundingClientRect()), r = Math.min(...e.map((e) => e.left)), i = Math.min(...e.map((e) => e.top));
		n = new DOMRect(r, i, Math.max(...e.map((e) => e.right)) - r, Math.max(...e.map((e) => e.bottom)) - i);
	}
	return n.width === 0 && n.height === 0 ? null : {
		x: n.left,
		y: n.top,
		width: n.width,
		height: n.height
	};
}
function hx(e, t, n) {
	let r = window.innerWidth, i = window.innerHeight, a = Math.min(ux, r - 16);
	if (!e) return {
		left: r / 2 - a / 2,
		top: i / 2 - n / 2,
		width: a
	};
	let o = e.x, s = e.y + e.height + dx + fx;
	return t === "top" && (s = e.y - dx - fx - n), (t === "right" || t === "left") && (o = t === "right" ? e.x + e.width + dx + fx : e.x - dx - fx - a, s = e.y), s + n > i - px && t !== "top" && (s = e.y - dx - fx - n), {
		left: Math.min(Math.max(px, o), r - a - px),
		top: Math.min(Math.max(px, s), i - n - px),
		width: a
	};
}
function gx({ steps: e, open: n, onClose: r, className: i }) {
	let a = J(), [o, s] = L(0), [c, l] = L(null), [u, d] = L(170), f = I(null), p = I(null), m = e[o];
	F(() => {
		n && s(0);
	}, [n]);
	let h = ft(() => {
		m && l(mx(m.target)), f.current && d(f.current.offsetHeight);
	}, [m]);
	gt(() => {
		if (!n || !m) return;
		let e = document.querySelector(m.target);
		e?.scrollIntoView({ block: "nearest" }), h(), window.addEventListener("resize", h), window.addEventListener("scroll", h, !0);
		let t = new ResizeObserver(h);
		if (e) {
			t.observe(e);
			for (let n of Array.from(e.children)) t.observe(n);
		}
		return () => {
			window.removeEventListener("resize", h), window.removeEventListener("scroll", h, !0), t.disconnect();
		};
	}, [
		n,
		m,
		h
	]);
	let g = () => o >= e.length - 1 ? r(!0) : s(o + 1), _ = () => s(Math.max(0, o - 1)), v = (e) => {
		if (e.key === "ArrowRight" || e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) g();
		else if (e.key === "ArrowLeft") _();
		else return;
		e.preventDefault();
	}, y = hx(c, m?.placement, u);
	return /* @__PURE__ */ z(U.Root, {
		open: n && !!m,
		onOpenChange: (e) => !e && r(!1),
		disablePointerDismissal: !0,
		children: /* @__PURE__ */ B(U.Portal, {
			container: a,
			children: [/* @__PURE__ */ z("div", {
				"aria-hidden": "true",
				className: "iro-tour-spotlight",
				"data-empty": !c || void 0,
				style: c ? {
					left: c.x - dx,
					top: c.y - dx,
					width: c.width + 12,
					height: c.height + 12
				} : void 0
			}), m ? /* @__PURE__ */ B(U.Popup, {
				ref: f,
				initialFocus: p,
				className: t("iro-tour", i),
				style: {
					left: y.left,
					top: y.top,
					width: y.width
				},
				onKeyDown: v,
				children: [
					/* @__PURE__ */ B("div", {
						className: "iro-tour-progress",
						children: [/* @__PURE__ */ B("span", {
							className: "iro-tour-count",
							children: [
								o + 1,
								" / ",
								e.length
							]
						}), /* @__PURE__ */ z("span", {
							className: "iro-tour-dots",
							children: e.map((e, t) => /* @__PURE__ */ z("span", {
								className: "iro-tour-dot",
								"data-current": t === o || void 0
							}, e.target + e.title))
						})]
					}),
					/* @__PURE__ */ z(U.Title, {
						className: "iro-tour-title",
						children: m.title
					}),
					/* @__PURE__ */ z(U.Description, {
						render: /* @__PURE__ */ z("div", {}),
						className: "iro-tour-text",
						children: m.text
					}),
					/* @__PURE__ */ B("div", {
						className: "iro-tour-actions",
						children: [/* @__PURE__ */ z(Y, {
							size: "sm",
							variant: "ghost",
							onClick: () => r(!1),
							children: "Skip the tour"
						}), /* @__PURE__ */ B("span", {
							className: "iro-tour-moves",
							children: [o > 0 ? /* @__PURE__ */ z(Y, {
								size: "sm",
								variant: "secondary",
								onClick: _,
								children: "Back"
							}) : null, /* @__PURE__ */ z(Y, {
								ref: p,
								size: "sm",
								variant: "primary",
								onClick: g,
								children: o === e.length - 1 ? "Done" : "Next"
							})]
						})]
					})
				]
			}) : null]
		})
	});
}
// src/components/transcription/Transcription.tsx
function _x(e, t) {
	if (t === void 0) return -1;
	let n = -1;
	e.forEach((e, r) => {
		e.start <= t && (n = r);
	});
	let r = e[n];
	return r && (r.end === void 0 || t < r.end) ? n : -1;
}
function e5({ segments: e, currentTime: n, onSeek: r, label: i = "Transcript", className: a }) {
	let o = _x(e, n);
	return /* @__PURE__ */ z("ol", {
		"aria-label": i,
		className: t("iro-transcription", a),
		children: e.map((e, t) => /* @__PURE__ */ B("li", {
			"data-active": t === o || void 0,
			"aria-current": t === o || void 0,
			className: "iro-transcription-segment",
			children: [r ? /* @__PURE__ */ z("button", {
				type: "button",
				className: "iro-transcription-time",
				onClick: () => r(e.start),
				children: ps(e.start)
			}) : /* @__PURE__ */ z("span", {
				className: "iro-transcription-time",
				children: ps(e.start)
			}), /* @__PURE__ */ B("p", {
				className: "iro-transcription-text",
				children: [e.speaker ? /* @__PURE__ */ z("span", {
					className: "iro-transcription-speaker",
					children: e.speaker
				}) : null, e.text]
			})]
		}, t))
	});
}
// src/components/trend/Trend.tsx
function t5(e) {
	return `${e > 0 ? "+" : e < 0 ? "−" : ""}${Math.abs(e)}%`;
}
function n5({ value: e, good: n = "up", format: r = t5, context: i, variant: a = "badge", className: o, ...s }) {
	let c = e > 0 ? "up" : e < 0 ? "down" : "flat", l = n === "none" || c === "flat" ? "neutral" : c === n ? "success" : "danger", u = c === "up" ? pi : c === "down" ? mi : hr;
	return /* @__PURE__ */ B("span", {
		"data-tone": l,
		"data-variant": a,
		className: t("iro-trend", o),
		...s,
		children: [
			/* @__PURE__ */ z(u, {}),
			/* @__PURE__ */ z("span", {
				className: "iro-trend-value",
				children: r(e)
			}),
			i ? /* @__PURE__ */ z("span", {
				className: "iro-trend-context",
				children: i
			}) : null
		]
	});
}
// src/components/usage-meter/UsageMeter.tsx
var r5 = new Intl.NumberFormat(void 0, {
	notation: "compact",
	maximumFractionDigits: 1
});
function i5({ used: e, total: n, label: r = "Context", unit: i = "", parts: a, format: o = (e) => r5.format(e), className: s }) {
	let c = n > 0 ? Math.min(e / n, 1) : 0, l = `${Math.round(c * 100)}%`, u = `${o(e)} of ${o(n)}${i ? ` ${i}` : ""}`;
	return /* @__PURE__ */ z(gf, {
		title: r,
		side: "top",
		align: "end",
		className: "iro-usage-meter-popup",
		trigger: /* @__PURE__ */ B("button", {
			type: "button",
			"aria-label": `${r}: ${l} used`,
			"data-level": c >= .9 ? "high" : void 0,
			className: t("iro-usage-meter", s),
			children: [/* @__PURE__ */ z(fo, {
				value: c,
				size: 16
			}), /* @__PURE__ */ z("span", { children: l })]
		}),
		children: /* @__PURE__ */ B("div", {
			className: "iro-usage-meter-details",
			children: [
				/* @__PURE__ */ z("span", {
					className: "iro-usage-meter-amount",
					children: u
				}),
				/* @__PURE__ */ z(e4, {
					value: c,
					size: "sm",
					tone: c >= .9 ? "danger" : "accent",
					label: `${r} used`
				}),
				a && a.length > 0 ? /* @__PURE__ */ z(s3, {
					label: `${r} by part`,
					parts: a,
					format: o
				}) : null
			]
		})
	});
}
// src/components/web-preview/WebPreview.tsx
var a5 = "allow-scripts allow-forms allow-popups";
function o5({ src: e, html: n, title: r, onNavigate: i, height: a = 360, sandbox: o = a5, className: s }) {
	let [c, l] = L(0), [u, d] = L({
		list: e ? [e] : [],
		at: 0
	});
	if (e && e !== u.list[u.at]) {
		let t = [...u.list.slice(0, u.at + 1), e];
		d({
			list: t,
			at: t.length - 1
		});
	}
	let f = (e) => {
		let t = u.at + e;
		d({
			...u,
			at: t
		}), i?.(u.list[t]);
	}, p = e ?? (n ? "about:srcdoc" : ""), m = !n && e && /^https?:\/\//.test(e);
	return /* @__PURE__ */ B("div", {
		className: t("iro-web-preview", s),
		children: [/* @__PURE__ */ B("div", {
			className: "iro-web-preview-bar",
			children: [
				i ? /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z(X, {
					size: "sm",
					icon: /* @__PURE__ */ z(hi, {}),
					label: "Back",
					disabled: u.at === 0,
					onClick: () => f(-1)
				}), /* @__PURE__ */ z(X, {
					size: "sm",
					icon: /* @__PURE__ */ z(gi, {}),
					label: "Forward",
					disabled: u.at >= u.list.length - 1,
					onClick: () => f(1)
				})] }) : null,
				/* @__PURE__ */ z(X, {
					size: "sm",
					icon: /* @__PURE__ */ z(aa, {}),
					label: "Reload",
					onClick: () => l(c + 1)
				}),
				/* @__PURE__ */ z("input", {
					className: "iro-web-preview-address",
					"aria-label": "Address",
					defaultValue: p,
					readOnly: !i,
					spellCheck: !1,
					onKeyDown: (e) => {
						e.key === "Enter" && i && i(e.currentTarget.value.trim());
					}
				}, p),
				m ? /* @__PURE__ */ z(X, {
					size: "sm",
					icon: /* @__PURE__ */ z(na, {}),
					label: "Open in a new tab",
					onClick: () => window.open(e, "_blank", "noopener,noreferrer")
				}) : null
			]
		}), /* @__PURE__ */ z("iframe", {
			className: "iro-web-preview-frame",
			title: r,
			src: n ? void 0 : e,
			srcDoc: n,
			sandbox: o,
			style: { height: a }
		}, c)]
	});
}
// src/components/window-drop/WindowDrop.tsx
function s5(e) {
	return Array.from(e.dataTransfer?.types ?? []).includes("Files");
}
function c5({ onFiles: e, open: t, title: n = "Drop to add", hint: r, icon: i = /* @__PURE__ */ z(di, {}), disabled: a }) {
	let o = J(), [s, c] = L(!1), l = I(0), u = I(e);
	if (u.current = e, F(() => {
		if (a || !u.current) return;
		let e = (e) => {
			s5(e) && (l.current += 1, c(!0));
		}, t = (e) => {
			s5(e) && (l.current = Math.max(0, l.current - 1), l.current === 0 && c(!1));
		}, n = (e) => {
			s5(e) && e.preventDefault();
		}, r = (e) => {
			if (!s5(e)) return;
			e.preventDefault(), l.current = 0, c(!1);
			let t = Array.from(e.dataTransfer?.files ?? []);
			t.length && u.current?.(t);
		};
		return window.addEventListener("dragenter", e), window.addEventListener("dragleave", t), window.addEventListener("dragover", n), window.addEventListener("drop", r), () => {
			window.removeEventListener("dragenter", e), window.removeEventListener("dragleave", t), window.removeEventListener("dragover", n), window.removeEventListener("drop", r), l.current = 0, c(!1);
		};
	}, [a]), !(t ?? (s && !a))) return null;
	let d = /* @__PURE__ */ z("div", {
		className: "iro-window-drop",
		"aria-live": "polite",
		children: /* @__PURE__ */ B("div", {
			className: "iro-window-drop-card",
			"data-iro-animate": "pop",
			children: [
				/* @__PURE__ */ z("span", {
					className: "iro-window-drop-icon",
					children: i
				}),
				/* @__PURE__ */ z("strong", {
					className: "iro-window-drop-title",
					children: n
				}),
				r ? /* @__PURE__ */ z("span", {
					className: "iro-window-drop-hint",
					children: r
				}) : null
			]
		})
	});
	return o ? tr(d, o) : d;
}
export { ga as Accordion, ro as AlertDialog, co as AppSidebar, ho as Attachment, ms as AudioPlayer, tc as Autocomplete, nc as Avatar, rc as AvatarGroup, ic as Backdrop, ac as Badge, sc as Banner, mu as BarChart, hu as BranchPicker, nd as Breadcrumbs, Y as Button, rd as ButtonGroup, nf as Calendar, rf as Carousel, af as Checkbox, of as Chip, lf as Citation, ff as CodeBlock, mf as Collapsible, lp as ColorPicker, pp as CommandPalette, em as Commit, tm as Confirmation, nm as ContextMenu, am as Conversation, df as CopyButton, om as CountBubble, um as Counter, nh as CropBox, eg as CurveChart, lg as DataTable, dg as DatePicker, hg as Dialog, gg as Divider, n_ as DonutChart, r_ as Drawer, a_ as DropZone, o_ as EmptyState, u_ as EnvironmentVariables, d_ as FallbackFace, f_ as Field, __ as FileTree, e1 as FloatingBar, cf as HoverCard, G as Icon, X as IconButton, t1 as IconWell, r1 as Image, l1 as ImageCarousel, p1 as ImageCompare, _1 as ImageCompareDialog, i0 as ImageFramer, o1 as ImageStrip, a0 as InheritField, o0 as InlineInput, eo as IroRoot, io as Kbd, p0 as Lightbox, _0 as LineChart, ev as ListItem, tv as Marker, mv as MaskPainter, hv as MediaCard, ed as Menu, _v as Menubar, ey as Message, ry as Meter, iy as MultiSegmented, ly as MultiSelect, uy as NativeSelect, py as NavigationMenu, hy as Notice, ss as NumberField, gy as OtpField, t2 as PackageInfo, l2 as Pagination, u2 as Panel, d2 as PickerField, _2 as PlaceholderArt, n4 as Plan, gf as Popover, e4 as ProgressBar, fo as ProgressRing, a4 as PromptInput, _y as PropertyList, o4 as Prose, l4 as Questionnaire, u4 as Queue, s4 as RadioGroup, f4 as RangeCalendar, h4 as Reasoning, r as ResizeGrip, g4 as RunBar, e3 as SchemaView, t3 as ScrollArea, a3 as ScrubField, o3 as SectionTitle, m1 as Segmented, i2 as Select, s3 as ShareBar, c3 as Sheet, p4 as Shimmer, d3 as SingleSelect, tg as Skeleton, fs as Slider, ds as SliderDefaults, e2 as Snippet, f3 as Sources, m3 as Sparkline, g3 as SpeechInput, no as Spinner, n6 as Splitter, c6 as StackTrace, u6 as StarRating, d6 as Stat, f6 as StatStrip, p6 as StatusDot, m6 as Stepper, h6 as Suggestions, pf as Switch, _6 as SyntaxText, rb as Tabs, ab as TagInput, cb as Terminal, fb as TestResults, i4 as TextArea, _f as TextField, c8 as TimeField, l8 as Timeline, ix as Toaster, ox as ToolCall, sx as Toolbar, cx as ToolbarButton, lx as ToolbarSeparator, oo as Tooltip, gx as Tour, e5 as Transcription, p_ as TreeRow, n5 as Trend, i5 as UsageMeter, s1 as Veil, o5 as WebPreview, c5 as WindowDrop, rx as dismissToast, ig as sortRows, nx as toast, J as useIroLayer };
