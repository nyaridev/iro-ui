import { i as e, n as t, r as n, t as r } from "./tokenize-zJKrmxGa.js";
import { An as i, Fn as a, Gn as o, Hn as s, Ht as c, J as l, Kn as u, Kt as d, Ln as f, Mr as p, Mt as m, Or as h, Pn as g, Pr as _, Rn as v, Rt as y, Sn as b, Vt as x, Wn as S, X as C, Xn as w, Yt as T, _r as E, an as D, ar as O, cn as k, cr as A, dn as j, et as M, fn as N, gr as ee, ht as te, in as ne, ir as re, lr as ie, lt as ae, mr as oe, nn as se, nr as ce, on as le, pn as ue, pr as de, qt as fe, rr as pe, tn as me, ur as he, vr as ge, wn as _e, wr as ve, wt as ye, xn as be, xr as xe, yr as Se, zn as Ce } from "./icons-Dr0KsDhX.js";
import { a as we, n as Te, t as Ee } from "./backdrop-BV8IFK32.js";
import { Accordion as De } from "@base-ui/react/accordion";
import { Children as Oe, createContext as ke, useCallback as Ae, useContext as je, useEffect as P, useId as Me, useImperativeHandle as Ne, useLayoutEffect as Pe, useMemo as Fe, useRef as F, useState as I } from "react";
import { Fragment as L, jsx as R, jsxs as z } from "react/jsx-runtime";
import { AlertDialog as Ie } from "@base-ui/react/alert-dialog";
import { Tooltip as Le } from "@base-ui/react/tooltip";
import { Slider as Re } from "@base-ui/react/slider";
import { NumberField as ze } from "@base-ui/react/number-field";
import { Field as Be } from "@base-ui/react/field";
import { Autocomplete as B } from "@base-ui/react/autocomplete";
import { Avatar as Ve } from "@base-ui/react/avatar";
import { Menu as He } from "@base-ui/react/menu";
import { Checkbox as Ue } from "@base-ui/react/checkbox";
import { PreviewCard as We } from "@base-ui/react/preview-card";
import { Collapsible as V } from "@base-ui/react/collapsible";
import { Switch as Ge } from "@base-ui/react/switch";
import { Popover as Ke } from "@base-ui/react/popover";
import { Input as qe } from "@base-ui/react/input";
import { Dialog as H } from "@base-ui/react/dialog";
import { ContextMenu as Je } from "@base-ui/react/context-menu";
import { Separator as Ye } from "@base-ui/react/separator";
import { Drawer as Xe } from "@base-ui/react/drawer";
import { createPortal as Ze } from "react-dom";
import { Radio as Qe } from "@base-ui/react/radio";
import { RadioGroup as $e } from "@base-ui/react/radio-group";
import { Menubar as et } from "@base-ui/react/menubar";
import { Meter as tt } from "@base-ui/react/meter";
import { Combobox as U } from "@base-ui/react/combobox";
import { NavigationMenu as nt } from "@base-ui/react/navigation-menu";
import { OTPField as rt } from "@base-ui/react/otp-field";
import { Progress as it } from "@base-ui/react/progress";
import { ScrollArea as at } from "@base-ui/react/scroll-area";
import { Select as ot } from "@base-ui/react/select";
import { Tabs as st } from "@base-ui/react/tabs";
import { Toast as ct } from "@base-ui/react/toast";
import { Toolbar as lt } from "@base-ui/react/toolbar";
// src/components/icon/Icon.tsx
function W({ icon: t, size: n = 16, label: r, className: i, ...a }) {
	let { line: o, solid: s } = _(t, `iro-icon-${Me().replace(/:/g, "")}`);
	return /* @__PURE__ */ z("svg", {
		viewBox: "0 0 24 24",
		width: n,
		height: n,
		fill: "none",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		focusable: "false",
		role: r ? "img" : void 0,
		"aria-label": r,
		"aria-hidden": !r || void 0,
		className: e("iro-icon", i),
		"data-icon": t.name,
		...a,
		children: [/* @__PURE__ */ R("g", {
			className: "iro-icon-line",
			dangerouslySetInnerHTML: { __html: o }
		}), /* @__PURE__ */ R("g", {
			className: "iro-icon-solid",
			dangerouslySetInnerHTML: { __html: s }
		})]
	});
}
// src/components/shared/glyphs.tsx
var G = (e) => () => /* @__PURE__ */ R(W, {
	icon: e,
	size: "1em",
	className: "iro-glyph"
}), ut = G(ie), dt = G(de), ft = G(ee), K = G(ce), q = G(re), pt = G(pe), mt = G(O), ht = G(A), gt = G(a), _t = G(s), vt = G(he), yt = G(T), bt = G(d), xt = G(fe), St = G(c), Ct = G(x), wt = G(p), Tt = G(w), Et = G(xe), Dt = G(E), Ot = G(ge), kt = G(Se), At = G(oe), jt = G(b), Mt = G(m), Nt = G(ve), Pt = G(o), Ft = G(u), It = G(i), Lt = G(se), Rt = G(v), zt = G(S), Bt = G(ne), Vt = G(y), Ht = G(le), Ut = G(k), Wt = G(N), Gt = G(ue), Kt = G(_e);
// src/components/accordion/Accordion.tsx
function qt({ items: t, multiple: n = !1, value: r, defaultValue: i, onValueChange: a, className: o }) {
	return /* @__PURE__ */ R(De.Root, {
		multiple: n,
		value: r,
		defaultValue: i,
		onValueChange: a ? (e) => a(e) : void 0,
		className: e("iro-accordion", o),
		children: t.map((e) => /* @__PURE__ */ z(De.Item, {
			value: e.value,
			disabled: e.disabled,
			className: "iro-accordion-item",
			children: [/* @__PURE__ */ R(De.Header, {
				className: "iro-accordion-header",
				children: /* @__PURE__ */ z(De.Trigger, {
					className: "iro-accordion-trigger",
					children: [/* @__PURE__ */ R("span", {
						className: "iro-accordion-title",
						children: e.title
					}), /* @__PURE__ */ R(K, {})]
				})
			}), /* @__PURE__ */ R(De.Panel, {
				className: "iro-accordion-panel",
				children: /* @__PURE__ */ R("div", {
					className: "iro-accordion-body",
					children: e.content
				})
			})]
		}, e.value))
	});
}
// src/root/IroRoot.tsx
var Jt = ke(null);
function J() {
	return je(Jt);
}
function Yt({ styleName: e, theme: t, accent: n, motion: r, contrast: i, font: a, className: o, style: s, children: c, ...l }) {
	let [u, d] = I(null);
	return /* @__PURE__ */ z("div", {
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
		children: [/* @__PURE__ */ R(Jt, {
			value: u,
			children: c
		}), /* @__PURE__ */ R("div", {
			ref: d,
			className: "iro-root-layer"
		})]
	});
}
// src/components/spinner/Spinner.tsx
var Xt = /* @__PURE__ */ z("svg", {
	viewBox: "0 0 24 24",
	fill: "none",
	"aria-hidden": "true",
	children: [/* @__PURE__ */ R("circle", {
		cx: "12",
		cy: "12",
		r: "9",
		stroke: "currentColor",
		strokeOpacity: "0.25",
		strokeWidth: "2.5"
	}), /* @__PURE__ */ R("path", {
		d: "M21 12a9 9 0 0 0-9-9",
		stroke: "currentColor",
		strokeWidth: "2.5",
		strokeLinecap: "round"
	})]
});
function Zt({ label: t, className: n, ...r }) {
	return t ? /* @__PURE__ */ R("span", {
		className: e("iro-spinner", n),
		role: "status",
		"aria-label": t,
		...r,
		children: Xt
	}) : /* @__PURE__ */ R("span", {
		className: e("iro-spinner", n),
		"aria-hidden": "true",
		...r,
		children: Xt
	});
}
// src/components/button/Button.tsx
function Y({ variant: t = "secondary", size: n = "md", icon: r, iconEnd: i, loading: a = !1, pressed: o, tone: s = "accent", invalid: c, disabled: l, type: u = "button", className: d, children: f, ...p }) {
	return /* @__PURE__ */ z("button", {
		type: u,
		disabled: l || a,
		"aria-pressed": o,
		"aria-invalid": c || void 0,
		"aria-busy": a || void 0,
		"data-variant": t,
		"data-size": n,
		"data-tone": s === "accent" ? void 0 : s,
		className: e("iro-button", d),
		...p,
		children: [
			a ? /* @__PURE__ */ R(Zt, {}) : r,
			f,
			i ? /* @__PURE__ */ R("span", {
				className: "iro-button-end",
				children: i
			}) : null
		]
	});
}
// src/components/alert-dialog/AlertDialog.tsx
function Qt({ title: t, description: n, confirmLabel: r, cancelLabel: i = "Cancel", onConfirm: a, tone: o = "danger", trigger: s, open: c, onOpenChange: l, className: u }) {
	let d = J(), [f, p] = I(!1), [m, h] = I(!1), g = (e) => {
		p(e), l?.(e);
	};
	return /* @__PURE__ */ z(Ie.Root, {
		open: c ?? f,
		onOpenChange: (e) => m || g(e),
		children: [s ? /* @__PURE__ */ R(Ie.Trigger, { render: s }) : null, /* @__PURE__ */ z(Ie.Portal, {
			container: d,
			children: [/* @__PURE__ */ R(Ie.Backdrop, { className: "iro-dialog-backdrop" }), /* @__PURE__ */ z(Ie.Popup, {
				className: e("iro-dialog", "iro-alert-dialog", u),
				"data-size": "sm",
				children: [
					/* @__PURE__ */ R(Ie.Title, {
						className: "iro-dialog-title iro-alert-dialog-title",
						children: t
					}),
					n ? /* @__PURE__ */ R(Ie.Description, {
						className: "iro-alert-dialog-description",
						children: n
					}) : null,
					/* @__PURE__ */ z("footer", {
						className: "iro-alert-dialog-actions",
						children: [/* @__PURE__ */ R(Ie.Close, { render: /* @__PURE__ */ R(Y, {
							disabled: m,
							children: i
						}) }), /* @__PURE__ */ R(Y, {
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
function $t({ onFill: t, className: n, ...r }) {
	return /* @__PURE__ */ R("kbd", {
		className: e("iro-kbd", n),
		"data-on-fill": t || void 0,
		...r
	});
}
// src/components/tooltip/Tooltip.tsx
var en = 6;
function tn({ content: t, children: n, side: r = "top", delay: i = 500, disabled: a, className: o }) {
	let s = J();
	return /* @__PURE__ */ z(Le.Root, {
		disabled: a,
		children: [/* @__PURE__ */ R(Le.Trigger, {
			delay: i,
			render: n
		}), /* @__PURE__ */ R(Le.Portal, {
			container: s,
			children: /* @__PURE__ */ R(Le.Positioner, {
				side: r,
				sideOffset: en,
				className: "iro-positioner iro-positioner-gap",
				children: /* @__PURE__ */ R(Le.Popup, {
					className: e("iro-popup", "iro-tooltip", o),
					children: t
				})
			})
		})]
	});
}
// src/components/icon-button/IconButton.tsx
function X({ icon: t, label: n, shortcut: r, tooltip: i = !0, variant: a = "ghost", size: o = "md", active: s, loading: c = !1, badge: l, disabled: u, type: d = "button", className: f, ...p }) {
	let m = /* @__PURE__ */ z("button", {
		type: d,
		"aria-label": n,
		"aria-pressed": s,
		"aria-busy": c || void 0,
		disabled: u || c,
		"data-variant": a,
		"data-size": o,
		"data-badge": l ? "" : void 0,
		className: e("iro-icon-button", f),
		...p,
		children: [c ? /* @__PURE__ */ R(Zt, {}) : t, l]
	});
	return i ? /* @__PURE__ */ R(tn, {
		content: /* @__PURE__ */ z(L, { children: [n, r ? /* @__PURE__ */ R($t, { children: r }) : null] }),
		children: m
	}) : m;
}
// src/components/app-sidebar/AppSidebar.tsx
function nn({ item: e, current: t, collapsed: n }) {
	let r = /* @__PURE__ */ z(L, { children: [
		/* @__PURE__ */ R("span", {
			className: "iro-app-sidebar-icon",
			children: e.icon
		}),
		/* @__PURE__ */ R("span", {
			className: "iro-app-sidebar-label",
			children: e.label
		}),
		e.badge === void 0 ? null : /* @__PURE__ */ R("span", {
			className: "iro-app-sidebar-badge",
			children: e.badge
		})
	] }), i = {
		className: "iro-app-sidebar-item",
		"aria-current": t ? "page" : void 0
	}, a = e.href ? /* @__PURE__ */ R("a", {
		...i,
		href: e.href,
		onClick: e.onClick ? (t) => {
			t.preventDefault(), e.onClick?.();
		} : void 0,
		children: r
	}) : /* @__PURE__ */ R("button", {
		type: "button",
		...i,
		onClick: e.onClick,
		children: r
	});
	return n ? /* @__PURE__ */ R(tn, {
		content: e.label,
		side: "right",
		delay: 0,
		children: a
	}) : a;
}
function rn({ sections: t, current: n, header: r, footer: i, collapsed: a = !1, onCollapsedChange: o, collapseLabel: s = "Fold the sidebar", className: c, "aria-label": l = "Main", ...u }) {
	return /* @__PURE__ */ z("nav", {
		"aria-label": l,
		"data-collapsed": a || void 0,
		className: e("iro-app-sidebar", c),
		...u,
		children: [
			r ? /* @__PURE__ */ R("div", {
				className: "iro-app-sidebar-header",
				children: r
			}) : null,
			/* @__PURE__ */ R("div", {
				className: "iro-app-sidebar-sections",
				children: t.map((e, t) => /* @__PURE__ */ z("div", {
					className: "iro-app-sidebar-section",
					children: [e.title ? /* @__PURE__ */ R("span", {
						className: "iro-app-sidebar-title",
						children: e.title
					}) : null, /* @__PURE__ */ R("ul", { children: e.items.map((e) => /* @__PURE__ */ R("li", { children: /* @__PURE__ */ R(nn, {
						item: e,
						current: e.id === n,
						collapsed: a
					}) }, e.id)) })]
				}, e.title ?? t))
			}),
			i || o ? /* @__PURE__ */ z("div", {
				className: "iro-app-sidebar-footer",
				children: [i, o ? /* @__PURE__ */ R(X, {
					size: "sm",
					icon: /* @__PURE__ */ R(W, { icon: ye }),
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
var an = 8, on = 2 * Math.PI * an;
function sn({ value: t, size: n = 20, label: r, className: i }) {
	let a = Math.min(Math.max(t, 0), 1), o = r ? {
		role: "progressbar",
		"aria-label": r,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": Math.round(a * 100)
	} : { "aria-hidden": !0 };
	return /* @__PURE__ */ R("span", {
		...o,
		className: e("iro-progress-ring", i),
		style: { "--ring-gap": on * (1 - a) },
		children: /* @__PURE__ */ z("svg", {
			viewBox: "0 0 20 20",
			width: n,
			height: n,
			"aria-hidden": "true",
			children: [/* @__PURE__ */ R("circle", {
				className: "iro-progress-ring-track",
				cx: "10",
				cy: "10",
				r: an
			}), /* @__PURE__ */ R("circle", {
				className: "iro-progress-ring-fill",
				cx: "10",
				cy: "10",
				r: an,
				strokeDasharray: on
			})]
		})
	});
}
// src/components/attachment/bytes.ts
var cn = [
	"B",
	"KB",
	"MB",
	"GB",
	"TB"
];
function ln(e) {
	let t = Math.max(0, e), n = 0;
	for (; t >= 1e3 && n < cn.length - 1;) t /= 1e3, n += 1;
	return `${n === 0 || t >= 10 ? Math.round(t) : Math.round(t * 10) / 10} ${cn[n]}`;
}
// src/components/attachment/Attachment.tsx
function un({ name: t, size: n, kind: r, preview: i, icon: a, status: o, progress: s = 0, onRemove: c, removeLabel: l, className: u }) {
	let d = o === "error" ? "Upload failed" : [r, n === void 0 ? "" : ln(n)].filter(Boolean).join(" · ");
	return /* @__PURE__ */ z("div", {
		"data-status": o,
		className: e("iro-attachment", u),
		children: [
			/* @__PURE__ */ z("span", {
				className: "iro-attachment-thumb",
				children: [i ? /* @__PURE__ */ R("img", {
					src: i,
					alt: ""
				}) : a ?? /* @__PURE__ */ R(W, { icon: ae }), o === "uploading" ? /* @__PURE__ */ R("span", {
					className: "iro-attachment-progress",
					children: /* @__PURE__ */ R(sn, {
						value: s,
						size: 22,
						label: `Uploading ${t}`
					})
				}) : null]
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-attachment-text",
				children: [/* @__PURE__ */ R("span", {
					className: "iro-attachment-name",
					title: t,
					children: t
				}), d ? /* @__PURE__ */ R("span", {
					className: "iro-attachment-meta",
					children: d
				}) : null]
			}),
			c ? /* @__PURE__ */ R(X, {
				size: "sm",
				icon: /* @__PURE__ */ R(vt, {}),
				label: l ?? `Remove ${t}`,
				tooltip: !1,
				onClick: c,
				className: "iro-attachment-remove"
			}) : null
		]
	});
}
// src/components/number-field/exp.ts
var dn = (e, t, n) => Math.min(Math.max(e, t), n);
function fn(e) {
	let t = e.trim().replace(",", ".");
	if (!/^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)) return null;
	let n = Number(t);
	return Number.isFinite(n) ? n : null;
}
function pn(e) {
	return Number(e.toPrecision(6)).toLocaleString("en-US", {
		useGrouping: !1,
		maximumFractionDigits: 20
	});
}
function mn(e, t) {
	let n = "";
	for (let r of e.replace(/,/g, ".").replace(/E/g, "e")) {
		let e = !n.includes("e");
		(r >= "0" && r <= "9" || r === "." && e && !n.includes(".") || r === "-" && t < 0 && n === "" || r === "e" && e && /\d\.?$/.test(n) || (r === "-" || r === "+") && n.endsWith("e")) && (n += r);
	}
	return n;
}
function hn(e) {
	let t = Number(e.toPrecision(4));
	return t === 0 || Math.abs(t) >= 1 ? null : t.toExponential();
}
function gn(e, t, n, r, i = !1) {
	if (i) return dn(Number((e * (t > 0 ? 10 : .1)).toPrecision(4)), n, r);
	if (e <= 0) return dn(t > 0 ? Math.max(n, 1e-6) : 0, n, r);
	let a = Math.floor(Math.log10(e) + 1e-9), o = e / 10 ** a, s = t > 0 ? Math.floor(o + 1e-9) + 1 : Math.ceil(o - 1e-9) - 1;
	return s >= 10 ? (s = 1, a += 1) : s < 1 && (s = 9, --a), dn(Number((s * 10 ** a).toPrecision(4)), n, r);
}
// src/components/number-field/ExpField.tsx
function _n({ value: t, onChange: n, min: r, max: i, size: a, disabled: o, invalid: s, unit: c, id: l, name: u, className: d, "aria-label": f, decrementLabel: p, incrementLabel: m, stepIcons: h }) {
	let g = t ?? r, [_, v] = I(pn(g)), [y, b] = I(!1), x = F(null), S = F(!1), C = F(!1), w = (e, t) => {
		let a = gn(g, e, r, i, t);
		v(pn(a)), n(a);
	}, T = F(w);
	T.current = w, P(() => {
		y || v(pn(g));
	}, [g, y]), P(() => {
		let e = x.current;
		if (!e) return;
		let t = (t) => {
			document.activeElement === e && (t.preventDefault(), T.current(t.deltaY < 0 ? 1 : -1, t.shiftKey));
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, []);
	let E = () => {
		let e = fn(_);
		e === null ? v(pn(g)) : n(Math.min(Math.max(Number(e.toPrecision(6)), r), i));
	}, D = (e) => {
		e.key === "Enter" && e.currentTarget.blur(), e.key === "Escape" && (C.current = !0, e.currentTarget.blur()), (e.key === "ArrowUp" || e.key === "ArrowDown") && (e.preventDefault(), w(e.key === "ArrowUp" ? 1 : -1, e.shiftKey));
	}, O = (e) => /* @__PURE__ */ R("button", {
		type: "button",
		tabIndex: -1,
		className: "iro-number-field-step",
		"data-step": e ? "inc" : "dec",
		"aria-label": e ? m : p,
		disabled: o || (e ? g >= i : g <= r),
		onClick: (t) => w(e ? 1 : -1, t.shiftKey),
		children: h(e)
	});
	return /* @__PURE__ */ z("span", {
		className: e("iro-number-field", d),
		"data-size": a,
		"data-invalid": s || void 0,
		"data-disabled": o || void 0,
		children: [/* @__PURE__ */ R("span", {
			className: "iro-number-field-exp",
			"aria-hidden": "true",
			children: hn(g)
		}), /* @__PURE__ */ z("span", {
			className: "iro-number-field-group",
			children: [
				O(!1),
				/* @__PURE__ */ R(Be.Control, { render: /* @__PURE__ */ R("input", {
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
					"aria-valuetext": hn(g) ?? pn(g),
					className: "iro-number-field-input",
					value: y ? _ : pn(g),
					disabled: o,
					onChange: (e) => v(mn(e.target.value, r)),
					onPointerDown: () => {
						S.current = !0;
					},
					onFocus: (e) => {
						b(!0), v(pn(g)), S.current || e.currentTarget.select(), S.current = !1;
					},
					onBlur: () => {
						b(!1), C.current ? v(pn(g)) : E(), C.current = !1;
					},
					onKeyDown: D
				}) }),
				c ? /* @__PURE__ */ R("span", {
					className: "iro-number-field-unit",
					children: c
				}) : null,
				O(!0)
			]
		})]
	});
}
// src/components/number-field/NumberField.tsx
var vn = { useGrouping: !1 };
function yn({ up: e }) {
	return /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("span", {
		className: "iro-number-field-sign",
		children: R(e ? ft : dt, {})
	}), /* @__PURE__ */ R("span", {
		className: "iro-number-field-arrow",
		children: R(e ? mt : K, {})
	})] });
}
function bn({ value: t, defaultValue: n, onValueChange: r, min: i, max: a, step: o, largeStep: s, format: c, size: l = "md", disabled: u, required: d, invalid: f, name: p, id: m, className: h, "aria-label": g, decrementLabel: _ = "Decrease", incrementLabel: v = "Increase", unit: y, exp: b = !1 }) {
	let [x, S] = I(n ?? null), C = t === void 0 ? x : t, w = (e) => {
		t === void 0 && S(e), r?.(e);
	};
	return b ? /* @__PURE__ */ R(_n, {
		value: C,
		onChange: w,
		min: i ?? 0,
		max: a ?? Infinity,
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
		stepIcons: (e) => /* @__PURE__ */ R(yn, { up: e })
	}) : /* @__PURE__ */ R(ze.Root, {
		value: C,
		onValueChange: (e) => w(e),
		min: i,
		max: a,
		step: o,
		largeStep: s,
		format: c ?? vn,
		disabled: u,
		required: d,
		name: p,
		id: m,
		allowWheelScrub: !0,
		"data-size": l,
		"data-invalid": f || void 0,
		className: e("iro-number-field", h),
		children: /* @__PURE__ */ z(ze.Group, {
			className: "iro-number-field-group",
			children: [
				/* @__PURE__ */ R(ze.Decrement, {
					className: "iro-number-field-step",
					"data-step": "dec",
					"aria-label": _,
					children: /* @__PURE__ */ R(yn, { up: !1 })
				}),
				/* @__PURE__ */ R(ze.Input, {
					className: "iro-number-field-input",
					"aria-label": g,
					"aria-invalid": f || void 0
				}),
				y ? /* @__PURE__ */ R("span", {
					className: "iro-number-field-unit",
					children: y
				}) : null,
				/* @__PURE__ */ R(ze.Increment, {
					className: "iro-number-field-step",
					"data-step": "inc",
					"aria-label": v,
					children: /* @__PURE__ */ R(yn, { up: !0 })
				})
			]
		})
	});
}
// src/components/shared/number.ts
function xn(e, { min: t, max: n, step: r }) {
	let i = t + Math.round((e - t) / r) * r, a = Math.min(Math.max(i, t), n), o = (String(r).split(".")[1] ?? "").length;
	return Number(a.toFixed(o));
}
function Sn(e, t) {
	let n = Number.parseFloat(e.trim().replace(",", "."));
	return Number.isFinite(n) ? xn(n, t) : null;
}
// src/components/slider/Slider.tsx
var Cn = ke({});
function wn({ children: e, ...t }) {
	return /* @__PURE__ */ R(Cn.Provider, {
		value: t,
		children: e
	});
}
function Tn({ value: t, defaultValue: n, onValueChange: r, onValueCommit: i, min: a = 0, max: o = 100, step: s = 1, largeStep: c, label: l, format: u = String, resetValue: d, marks: f, unit: p, tone: m = "accent", size: h, field: g, disabled: _, className: v, "aria-label": y }) {
	let b = je(Cn), x = h ?? b.size ?? "md", S = g ?? b.field ?? !1, [C, w] = I(n ?? a), [T, E] = I(!1), D = t ?? C, O = (e) => {
		t === void 0 && w(e), r?.(e);
	}, k = (e) => {
		O(e), i?.(e);
	}, A = (e) => {
		E(!1);
		let t = Sn(e, {
			min: a,
			max: o,
			step: s
		});
		t !== null && k(t);
	}, j = (e) => {
		e.key === "Enter" && A(e.currentTarget.value), e.key === "Escape" && E(!1);
	}, M = (e) => (e - a) / (o - a) * 100;
	return /* @__PURE__ */ z(Re.Root, {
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
		className: e("iro-slider", v),
		children: [l ? /* @__PURE__ */ z("div", {
			className: "iro-slider-header",
			children: [/* @__PURE__ */ R(Re.Label, {
				className: "iro-slider-label",
				children: l
			}), S ? /* @__PURE__ */ R(bn, {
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
			}) : T ? /* @__PURE__ */ R("input", {
				ref: (e) => {
					e?.focus(), e?.select();
				},
				className: "iro-slider-input",
				defaultValue: String(D),
				inputMode: "decimal",
				"aria-label": "Type a value",
				onBlur: (e) => A(e.currentTarget.value),
				onKeyDown: j
			}) : /* @__PURE__ */ z("button", {
				type: "button",
				className: "iro-slider-value",
				disabled: _,
				onClick: () => E(!0),
				"aria-label": `${u(D)}${p ?? ""}, click to type a value`,
				children: [u(D), p ? /* @__PURE__ */ R("span", {
					className: "iro-slider-unit",
					children: p
				}) : null]
			})]
		}) : null, /* @__PURE__ */ R(Re.Control, {
			className: "iro-slider-control",
			onDoubleClick: d === void 0 || _ ? void 0 : () => k(d),
			children: /* @__PURE__ */ z(Re.Track, {
				className: "iro-slider-track",
				children: [
					f?.map((e) => /* @__PURE__ */ R("span", {
						className: "iro-slider-mark",
						style: { left: `${M(e)}%` },
						"aria-hidden": "true"
					}, e)),
					/* @__PURE__ */ R(Re.Indicator, { className: "iro-slider-indicator" }),
					/* @__PURE__ */ R(Re.Thumb, {
						className: "iro-slider-thumb",
						"aria-label": l ? void 0 : y
					})
				]
			})
		})]
	});
}
// src/components/audio-player/clock.ts
function En(e) {
	let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0, n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = String(t % 60).padStart(2, "0");
	return n > 0 ? `${n}:${String(r).padStart(2, "0")}:${i}` : `${r}:${i}`;
}
// src/components/audio-player/AudioPlayer.tsx
function Dn({ src: t, title: n, subtitle: r, onTimeUpdate: i, audioRef: a, className: o }) {
	let s = F(null), [c, l] = I(!1), [u, d] = I(0), [f, p] = I(0), [m, h] = I(!1);
	return Ne(a, () => s.current, []), /* @__PURE__ */ z("div", {
		"data-playing": c || void 0,
		className: e("iro-audio-player", o),
		children: [
			/* @__PURE__ */ R("audio", {
				ref: s,
				src: t,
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
			/* @__PURE__ */ R(X, {
				variant: "primary",
				icon: R(c ? Ht : Ut, {}),
				label: c ? "Pause" : "Play",
				tooltip: !1,
				onClick: () => s.current?.paused ? s.current.play() : s.current?.pause()
			}),
			/* @__PURE__ */ z("div", {
				className: "iro-audio-player-main",
				children: [n ? /* @__PURE__ */ z("div", {
					className: "iro-audio-player-head",
					children: [/* @__PURE__ */ R("span", {
						className: "iro-audio-player-title",
						children: n
					}), r ? /* @__PURE__ */ R("span", {
						className: "iro-audio-player-subtitle",
						children: r
					}) : null]
				}) : null, /* @__PURE__ */ z("div", {
					className: "iro-audio-player-track",
					children: [
						/* @__PURE__ */ R("span", {
							className: "iro-audio-player-time",
							children: En(u)
						}),
						/* @__PURE__ */ R(Tn, {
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
						/* @__PURE__ */ R("span", {
							className: "iro-audio-player-time",
							children: En(f)
						})
					]
				})]
			}),
			/* @__PURE__ */ R(X, {
				icon: R(m ? Gt : Wt, {}),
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
function On(e) {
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
function kn(e, t) {
	let n = e.toLowerCase();
	return t.toLowerCase().split(/\s+/).filter(Boolean).every((e) => n.includes(e));
}
// src/components/autocomplete/Autocomplete.tsx
var An = 4;
function jn({ value: t, onValueChange: n, suggestions: r, placeholder: i, start: a, emptyText: o, size: s = "md", disabled: c, invalid: l, id: u, className: d, "aria-label": f }) {
	let p = J();
	return /* @__PURE__ */ z(B.Root, {
		items: r,
		value: t,
		onValueChange: (e) => n(e),
		filter: (e, t) => kn(e, t),
		disabled: c,
		children: [/* @__PURE__ */ z(B.InputGroup, {
			className: e("iro-text-field", "iro-autocomplete", d),
			"data-size": s,
			"data-invalid": l || void 0,
			children: [a ? /* @__PURE__ */ R("span", {
				className: "iro-text-field-slot",
				children: a
			}) : null, /* @__PURE__ */ R(B.Input, {
				className: "iro-text-field-input",
				placeholder: i,
				id: u,
				"aria-label": f,
				"aria-invalid": l || void 0
			})]
		}), /* @__PURE__ */ R(B.Portal, {
			container: p,
			children: /* @__PURE__ */ R(B.Positioner, {
				sideOffset: An,
				className: "iro-positioner",
				children: /* @__PURE__ */ z(B.Popup, {
					className: "iro-popup iro-autocomplete-popup",
					children: [o ? /* @__PURE__ */ R(B.Empty, { children: /* @__PURE__ */ R("div", {
						className: "iro-popup-empty",
						children: o
					}) }) : null, /* @__PURE__ */ R(B.List, {
						className: "iro-popup-list",
						children: (e) => /* @__PURE__ */ R(B.Item, {
							value: e,
							className: "iro-option",
							children: /* @__PURE__ */ R("span", {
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
// src/components/avatar/Avatar.tsx
function Mn(e) {
	return e.trim().split(/\s+/).slice(0, 2).map((e) => e[0]?.toUpperCase() ?? "").join("") || "?";
}
function Nn({ name: t, src: n, color: r = "blue", size: i = 32, ring: a, shape: o = "circle", className: s }) {
	return /* @__PURE__ */ z(Ve.Root, {
		role: "img",
		"aria-label": t,
		"data-ring": a && o === "circle" || void 0,
		"data-shape": o,
		className: e("iro-avatar", s),
		style: {
			"--avatar-size": `${i}px`,
			"--avatar-color": `var(--iro-${r})`,
			"--avatar-ink": `var(--iro-${r}-ink)`
		},
		children: [n ? /* @__PURE__ */ R(Ve.Image, {
			src: n,
			alt: "",
			className: "iro-avatar-image"
		}) : null, /* @__PURE__ */ R(Ve.Fallback, {
			className: "iro-avatar-initials",
			"aria-hidden": "true",
			children: Mn(t)
		})]
	});
}
// src/components/avatar-group/AvatarGroup.tsx
function Pn({ people: t, max: n = 4, size: r = 28, label: i, className: a, style: o, ...s }) {
	let c = t.length > n + 1 ? t.slice(0, n) : t, l = t.slice(c.length), u = t.map(({ name: e }) => e).join(", ");
	return /* @__PURE__ */ z("div", {
		role: "group",
		"aria-label": i ?? u,
		className: e("iro-avatar-group", a),
		style: {
			"--avatar-size": `${r}px`,
			...o
		},
		...s,
		children: [c.map((e) => /* @__PURE__ */ R(Nn, {
			name: e.name,
			src: e.src,
			color: e.color,
			size: r
		}, e.name)), l.length > 0 ? /* @__PURE__ */ R(tn, {
			content: l.map(({ name: e }) => e).join(", "),
			children: /* @__PURE__ */ z("span", {
				className: "iro-avatar-group-more",
				role: "img",
				"aria-label": `${l.length} more`,
				children: ["+", l.length]
			})
		}) : null]
	});
}
// src/components/backdrop/Backdrop.tsx
function Fn({ liquid: t, aurora: n, mesh: r, spotlight: i, grid: a, paper: o, dust: s, contours: c, ink: l, className: u, ...d }) {
	let f = F(null), p = JSON.stringify({
		liquid: t,
		aurora: n,
		mesh: r,
		spotlight: i,
		grid: a,
		paper: o,
		dust: s,
		contours: c,
		ink: l
	}), m = F(p);
	return Pe(() => {
		let e = f.current;
		return e ? Ee(e, JSON.parse(m.current)) : void 0;
	}, []), Pe(() => {
		f.current && Te(f.current, JSON.parse(p));
	}, [p]), /* @__PURE__ */ R("div", {
		ref: f,
		className: e("iro-backdrop", u),
		...d
	});
}
// src/components/badge/Badge.tsx
function In({ tone: t = "neutral", icon: n, className: r, children: i, ...a }) {
	return /* @__PURE__ */ z("span", {
		className: e("iro-badge", r),
		"data-tone": t,
		...a,
		children: [n, i]
	});
}
// src/components/banner/Banner.tsx
var Ln = {
	accent: null,
	info: /* @__PURE__ */ R(yt, {}),
	success: /* @__PURE__ */ R(bt, {}),
	warning: /* @__PURE__ */ R(St, {}),
	danger: /* @__PURE__ */ R(Ct, {})
};
function Rn({ tone: t = "accent", icon: n, actions: r, onDismiss: i, dismissLabel: a = "Dismiss", className: o, children: s, ...c }) {
	let l = n ?? Ln[t];
	return /* @__PURE__ */ z("div", {
		role: t === "danger" ? "alert" : "status",
		"data-tone": t,
		className: e("iro-banner", o),
		...c,
		children: [/* @__PURE__ */ z("div", {
			className: "iro-banner-content",
			children: [
				l ? /* @__PURE__ */ R("span", {
					className: "iro-banner-icon",
					children: l
				}) : null,
				/* @__PURE__ */ R("span", {
					className: "iro-banner-text",
					children: s
				}),
				r ? /* @__PURE__ */ R("span", {
					className: "iro-banner-actions",
					children: r
				}) : null
			]
		}), i ? /* @__PURE__ */ R(X, {
			size: "sm",
			icon: /* @__PURE__ */ R(vt, {}),
			label: a,
			tooltip: !1,
			onClick: i
		}) : null]
	});
}
// src/components/chart/Legend.tsx
function zn({ items: e, layout: t = "inline" }) {
	return /* @__PURE__ */ R("ul", {
		className: "iro-chart-legend",
		"data-layout": t,
		children: e.map(({ name: e, color: t, kind: n, value: r, share: i }) => /* @__PURE__ */ z("li", { children: [
			/* @__PURE__ */ R("span", {
				className: "iro-chart-key",
				"data-kind": n,
				style: { "--key": t }
			}),
			/* @__PURE__ */ R("span", {
				className: "iro-chart-legend-name",
				children: e
			}),
			r === void 0 ? null : /* @__PURE__ */ R("span", {
				className: "iro-chart-legend-value",
				children: r
			}),
			i === void 0 ? null : /* @__PURE__ */ R("span", {
				className: "iro-chart-legend-share",
				children: i
			})
		] }, e))
	});
}
// src/components/chart/ChartFrame.tsx
function Bn({ name: t, label: n, legend: r, legendLayout: i, table: a, className: o, children: s, ...c }) {
	return /* @__PURE__ */ z("figure", {
		className: e("iro-chart", `iro-${t}`, o),
		"aria-label": n,
		...c,
		children: [
			s,
			r && r.length > 0 ? /* @__PURE__ */ R(zn, {
				items: r,
				layout: i
			}) : null,
			/* @__PURE__ */ R("div", {
				className: "iro-chart-table",
				children: /* @__PURE__ */ z("table", { children: [
					/* @__PURE__ */ R("caption", { children: n }),
					/* @__PURE__ */ R("thead", { children: /* @__PURE__ */ R("tr", { children: a.columns.map((e, t) => /* @__PURE__ */ R("th", {
						scope: "col",
						children: e
					}, e || t)) }) }),
					/* @__PURE__ */ R("tbody", { children: a.rows.map(([e, ...t], n) => /* @__PURE__ */ z("tr", { children: [/* @__PURE__ */ R("th", {
						scope: "row",
						children: e
					}), t.map((e, t) => /* @__PURE__ */ R("td", { children: e }, t))] }, n)) })
				] })
			})
		]
	});
}
// src/components/chart/Grid.tsx
function Vn({ ticks: e, y: t, gutter: n, width: r, format: i }) {
	return e.map((e) => /* @__PURE__ */ z("g", { children: [/* @__PURE__ */ R("line", {
		className: "iro-chart-grid",
		x1: n,
		x2: r,
		y1: t(e),
		y2: t(e)
	}), /* @__PURE__ */ R("text", {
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
function Hn(e) {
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
function Un(e, t = !1) {
	if (e.length === 0) return "";
	let [[n, r]] = e;
	if (!t || e.length < 3) return `M${Z(n)},${Z(r)}${e.slice(1).map(([e, t]) => `L${Z(e)},${Z(t)}`).join("")}`;
	let i = Hn(e), a = e.slice(1).map(([t, n], r) => {
		let [a, o] = e[r], s = (t - a) / 3;
		return `C${Z(a + s)},${Z(o + i[r] * s)} ${Z(t - s)},${Z(n - i[r + 1] * s)} ${Z(t)},${Z(n)}`;
	});
	return `M${Z(n)},${Z(r)}${a.join("")}`;
}
function Wn(e, t, n = !1) {
	if (e.length === 0) return "";
	let r = e[0][0], i = e[e.length - 1][0];
	return `${Un(e, n)}L${Z(i)},${Z(t)}L${Z(r)},${Z(t)}Z`;
}
function Gn(e) {
	let t = [[]];
	for (let n of e) n ? t[t.length - 1].push(n) : t[t.length - 1].length > 0 && t.push([]);
	return t.filter((e) => e.length > 0);
}
function Kn(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(i, n / 2, r / 2)), [s, c] = [e + n, t + r], l = `A${Z(o)},${Z(o)} 0 0 1`;
	return a === "top" ? `M${Z(e)},${Z(c)}V${Z(t + o)}${l} ${Z(e + o)},${Z(t)}H${Z(s - o)}${l} ${Z(s)},${Z(t + o)}V${Z(c)}Z` : a === "bottom" ? `M${Z(e)},${Z(t)}H${Z(s)}V${Z(c - o)}${l} ${Z(s - o)},${Z(c)}H${Z(e + o)}${l} ${Z(e)},${Z(c - o)}Z` : `M${Z(e)},${Z(t)}H${Z(s - o)}${l} ${Z(s)},${Z(t + o)}V${Z(c - o)}${l} ${Z(s - o)},${Z(c)}H${Z(e)}Z`;
}
function qn(e, t, n, r, i) {
	let a = (r) => [e + n * Math.sin(r * 2 * Math.PI), t - n * Math.cos(r * 2 * Math.PI)], [o, s] = a(r), [c, l] = a(Math.min(i, r + .9999)), u = +(i - r > .5);
	return `M${Z(o)},${Z(s)}A${Z(n)},${Z(n)} 0 ${u} 1 ${Z(c)},${Z(l)}`;
}
// src/components/chart/Readout.tsx
var Jn = 12;
function Yn({ open: e, x: t, y: n = 0, width: r, title: i, rows: a }) {
	let o = t <= r / 2 ? {
		left: t + Jn,
		top: n
	} : {
		right: r - t + Jn,
		top: n
	};
	return /* @__PURE__ */ R("div", {
		className: "iro-chart-readout",
		role: "status",
		"data-open": e || void 0,
		style: o,
		children: e ? /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("span", {
			className: "iro-chart-readout-title",
			children: i
		}), a.map(({ name: e, value: t, color: n, kind: r }) => /* @__PURE__ */ z("span", {
			className: "iro-chart-readout-row",
			children: [
				/* @__PURE__ */ R("span", {
					className: "iro-chart-key",
					"data-kind": r,
					style: { "--key": n }
				}),
				/* @__PURE__ */ R("strong", { children: t }),
				/* @__PURE__ */ R("span", { children: e })
			]
		}, e))] }) : null
	});
}
// src/components/chart/scale.ts
var Xn = [
	1,
	2,
	2.5,
	5,
	10
], Zn = 50, Qn = 8, $n = 7, er = new Intl.NumberFormat(), tr = new Intl.NumberFormat(void 0, {
	notation: "compact",
	maximumFractionDigits: 1
});
function nr(e, t) {
	let n = 10 ** Math.floor(Math.log10(e)), r = Xn.map((e) => e * n).filter((e) => !t || Number.isInteger(e)).find((t) => t >= e) ?? 10 * n;
	return t ? Math.max(1, r) : r;
}
function rr(e, t, { count: n = 4, whole: r = !1, step: i } = {}) {
	let a = t > e ? t : e + 1, o = i !== void 0 && i > 0 && (a - e) / i <= Zn ? i : nr((a - e) / Math.max(1, n), r), s = Math.floor(e / o) * o, c = Math.ceil(a / o) * o, l = Math.max(0, -Math.floor(Math.log10(o)) + 1), u = [];
	for (let e = s; e <= c + o / 2; e += o) u.push(Number(e.toFixed(l)));
	return {
		min: s,
		max: u.at(-1) ?? c,
		ticks: u
	};
}
function ir(e) {
	let t = Math.max(Math.abs(e.min), Math.abs(e.max)) >= 1e4;
	return (e) => (t ? tr : er).format(e);
}
function ar(e, t, n, r = {}) {
	let i = r.ticks === "whole" || r.ticks !== "decimal" && n.every(Number.isInteger), a = rr(r.min ?? e, r.max ?? t, {
		count: r.count,
		whole: i,
		step: r.step
	});
	return {
		scale: a,
		tick: r.format ?? ir(a)
	};
}
var or = (e) => Math.max(0, ...e.map((e) => e.length)) * $n + 10, sr = (e, t) => Math.max(1, Math.ceil((Math.max(0, ...e.map((e) => e.length)) * $n + 12) / (t || 1))), cr = (e) => er.format(e), lr = (e, t) => t ?? (e < Qn ? `var(--iro-chart-${e + 1})` : "var(--iro-fg-4)"), ur = (e) => e > 0 && e < .005 ? "<1%" : `${Math.round(e * 100)}%`, dr = {
	ArrowRight: 1,
	ArrowDown: 1,
	ArrowLeft: -1,
	ArrowUp: -1
};
function fr(e, t = 0) {
	let [n, r] = I(null), i = (t) => Math.min(Math.max(t, 0), e - 1), a = t < 0 ? e + t : t;
	return {
		active: n === null || n >= e ? null : n,
		setActive: r,
		keys: {
			onKeyDown(t) {
				if (e === 0) return;
				let o = dr[t.key], s;
				o ? s = i(n === null ? a : n + o * (t.shiftKey ? 10 : 1)) : t.key === "Home" ? s = 0 : t.key === "End" ? s = e - 1 : t.key === "Escape" && (s = null), s !== void 0 && (t.preventDefault(), r(s));
			},
			onFocus: () => r((t) => t ?? (e > 0 ? i(a) : null)),
			onBlur: () => r(null),
			onPointerLeave: () => r(null)
		}
	};
}
// src/components/chart/useWidth.ts
function pr() {
	let e = F(null), [t, n] = I(0);
	return Pe(() => {
		let t = e.current;
		if (!t) return;
		n(t.clientWidth);
		let r = new ResizeObserver(([e]) => n(Math.round(e.contentRect.width)));
		return r.observe(t), () => r.disconnect();
	}, []), [e, t];
}
// src/components/bar-chart/BarChart.tsx
var mr = 10, hr = 24, gr = 24, _r = 4, vr = 2, yr = .7, br = 18, xr = 14, Sr = 14, Cr = 7;
function wr(e, t, n, r, i, a) {
	let o = i(0);
	if (t) {
		let t = 0, o = e.reduce((e, t, n) => t > 0 ? n : e, -1);
		return e.flatMap((e, s) => {
			let c = Math.max(e, 0);
			if (c === 0) return [];
			let [l, u] = [i(t), i(t + c)];
			t += c;
			let d = Math.abs(u - l) - (s === o ? 0 : vr);
			if (d <= 0) return [];
			let f = a ? "right" : "top", p = s === o ? _r : 0;
			return [{
				series: s,
				d: a ? Kn(l, r, d, n, p, f) : Kn(r, l - d, n, d, p, f)
			}];
		});
	}
	return e.flatMap((e, t) => {
		if (e === 0) return [];
		let s = r + t * (n + vr), c = i(e);
		return a ? [{
			series: t,
			d: Kn(o, s, c - o, n, _r, "right")
		}] : [{
			series: t,
			d: e > 0 ? Kn(s, c, n, o - c, _r, "top") : Kn(s, o, n, c - o, _r, "bottom")
		}];
	});
}
function Tr({ label: e, labels: t, series: n, stacked: r = !1, horizontal: i = !1, height: a = 200, format: o = cr, axis: s, ...c }) {
	let [l, u] = pr(), { active: d, setActive: f, keys: p } = fr(t.length), m = (e) => n.map((t) => t.values[e] ?? 0), h = t.map((e, t) => m(t).reduce((e, t) => e + Math.max(t, 0), 0)), g = n.flatMap((e) => e.values).filter((e) => e !== null), { scale: _, tick: v } = r ? ar(0, Math.max(0, ...h), h, s) : ar(Math.min(0, ...g), Math.max(0, ...g), g, s), y = n.map((e, t) => lr(t, e.color)), b = Math.max(t.length, 1), x = (e) => e === null ? "–" : o(e), S = (e) => o(r ? h[e] : Math.max(...m(e))), C = i ? 0 : or(_.ticks.map(v)), w = (u - C) / b, T = (e) => C + w * e, E = r ? 1 : n.length, D = i ? xr : Math.max(2, Math.min(gr, (w * yr - vr * (E - 1)) / E)), O = r ? D : E * D + vr * (E - 1), k = r ? xr : n.length * 16 - vr, A = br + k + Sr, j = i ? b * A - Sr : a, M = j - hr, N = Math.max(0, ...t.map((e, t) => S(t).length)) * Cr + 8, ee = (e) => mr + (1 - (e - _.min) / (_.max - _.min)) * (M - mr), te = (e) => (e - _.min) / (_.max - _.min) * Math.max(0, u - N), ne = sr(t, w);
	function re(e) {
		let n = e.currentTarget.getBoundingClientRect(), r = Math.floor(i ? (e.clientY - n.top) / A : (e.clientX - n.left - C) / (w || 1));
		f(Math.min(Math.max(r, 0), t.length - 1));
	}
	let ie = d === null ? 0 : i ? te(h[d]) : T(d) + w / 2, ae = d === null || !i ? mr : d * A;
	return /* @__PURE__ */ R(Bn, {
		name: "bar-chart",
		label: e,
		legend: n.length > 1 ? n.map(({ name: e }, t) => ({
			name: e,
			color: y[t],
			kind: "box"
		})) : void 0,
		table: {
			columns: ["", ...n.map(({ name: e }) => e)],
			rows: t.map((e, t) => [e, ...n.map((e) => x(e.values[t] ?? null))])
		},
		...c,
		children: /* @__PURE__ */ z("div", {
			ref: l,
			className: "iro-chart-plot",
			"data-horizontal": i || void 0,
			style: { height: j },
			children: [
				u > 0 ? /* @__PURE__ */ z("svg", {
					width: u,
					height: j,
					"aria-hidden": "true",
					children: [
						i ? null : /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R(Vn, {
							ticks: _.ticks,
							y: ee,
							gutter: C,
							width: u,
							format: v
						}), t.map((e, t) => t % ne === 0 ? /* @__PURE__ */ R("text", {
							className: "iro-chart-axis",
							x: T(t) + w / 2,
							y: j - 6,
							textAnchor: "middle",
							children: e
						}, t) : null)] }),
						d === null ? null : i ? /* @__PURE__ */ R("rect", {
							className: "iro-bar-chart-band",
							x: 0,
							y: d * A - Sr / 2,
							width: u,
							height: A
						}) : /* @__PURE__ */ R("rect", {
							className: "iro-bar-chart-band",
							x: T(d),
							y: mr,
							width: w,
							height: M - mr
						}),
						t.map((e, t) => {
							let n = t * A, a = i ? wr(m(t), r, D, n + br, te, !0) : wr(m(t), r, D, T(t) + (w - O) / 2, ee, !1);
							return /* @__PURE__ */ z("g", { children: [i ? /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("text", {
								className: "iro-bar-chart-row",
								x: 0,
								y: n + br - 6,
								children: e
							}), /* @__PURE__ */ R("text", {
								className: "iro-bar-chart-tip",
								x: te(r ? h[t] : Math.max(0, ...m(t))) + 6,
								y: n + br + k / 2,
								children: S(t)
							})] }) : null, a.map((e) => /* @__PURE__ */ R("path", {
								className: "iro-bar-chart-bar",
								style: { color: y[e.series] },
								d: e.d
							}, e.series))] }, t);
						})
					]
				}) : null,
				/* @__PURE__ */ R("div", {
					className: "iro-chart-hit",
					role: "img",
					"aria-label": `${e}. Arrow keys read each ${i ? "row" : "bar"}.`,
					tabIndex: 0,
					onPointerMove: re,
					onPointerDown: re,
					...p
				}),
				/* @__PURE__ */ R(Yn, {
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
function Er({ count: t, index: n, defaultIndex: r, onIndexChange: i, label: a = "Versions", previousLabel: o = "Previous version", nextLabel: s = "Next version", className: c }) {
	let [l, u] = I(r ?? t - 1), d = Math.max(0, Math.min(n ?? l, t - 1));
	if (t < 2) return null;
	let f = (e) => {
		u(e), i?.(e);
	};
	return /* @__PURE__ */ z("div", {
		role: "group",
		"aria-label": a,
		className: e("iro-branch-picker", c),
		children: [
			/* @__PURE__ */ R(X, {
				size: "sm",
				icon: /* @__PURE__ */ R(pt, {}),
				label: o,
				disabled: d === 0,
				onClick: () => f(d - 1)
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-branch-picker-count",
				"aria-live": "polite",
				children: [
					d + 1,
					" / ",
					t
				]
			}),
			/* @__PURE__ */ R(X, {
				size: "sm",
				icon: /* @__PURE__ */ R(q, {}),
				label: s,
				disabled: d === t - 1,
				onClick: () => f(d + 1)
			})
		]
	});
}
// src/components/menu/MenuEntries.tsx
function Dr({ items: e }) {
	let t = e.some((e) => e !== "separator" && "label" in e && e.icon), n = "";
	return e.map((e) => {
		if (e === "separator") return /* @__PURE__ */ R(He.Separator, { className: "iro-popup-separator" }, `separator-after-${n}`);
		if ("heading" in e) return n = e.heading, /* @__PURE__ */ R("div", {
			className: "iro-popup-label",
			role: "presentation",
			children: e.heading
		}, `heading-${e.heading}`);
		n = e.label;
		let r = e.checked !== void 0;
		return /* @__PURE__ */ z(He.Item, {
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
				t ? /* @__PURE__ */ R("span", {
					className: "iro-option-slot iro-option-lead",
					children: e.icon
				}) : null,
				/* @__PURE__ */ R("span", {
					className: "iro-option-label",
					children: e.label
				}),
				e.hint,
				e.shortcut ? /* @__PURE__ */ z("span", {
					className: "iro-option-end",
					children: [/* @__PURE__ */ R("span", {
						className: "iro-shortcut-text",
						children: e.shortcut
					}), /* @__PURE__ */ R($t, { children: e.shortcut })]
				}) : null,
				e.checked ? /* @__PURE__ */ R("span", {
					className: "iro-option-check",
					children: /* @__PURE__ */ R(ut, {})
				}) : null
			]
		}, e.label);
	});
}
// src/components/menu/Menu.tsx
var Or = 4;
function kr({ trigger: t, items: n, header: r, width: i, side: a = "bottom", align: o = "start", className: s }) {
	let c = J();
	return /* @__PURE__ */ z(He.Root, { children: [/* @__PURE__ */ R(He.Trigger, { render: t }), /* @__PURE__ */ R(He.Portal, {
		container: c,
		children: /* @__PURE__ */ R(He.Positioner, {
			side: a,
			align: o,
			sideOffset: Or,
			className: "iro-positioner iro-positioner-gap",
			children: /* @__PURE__ */ z(He.Popup, {
				className: e("iro-popup", "iro-popup-list", "iro-menu", s),
				style: { width: i },
				children: [r, /* @__PURE__ */ R(Dr, { items: n })]
			})
		})
	})] });
}
// src/components/breadcrumbs/fold.ts
function Ar(e, t) {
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
}
// src/components/breadcrumbs/Breadcrumbs.tsx
function jr({ item: e, current: t }) {
	let n = /* @__PURE__ */ z(L, { children: [e.icon, e.label] });
	if (t) return /* @__PURE__ */ R("span", {
		className: "iro-breadcrumbs-current",
		"aria-current": "page",
		children: n
	});
	if (e.href) {
		let { onClick: t } = e;
		return /* @__PURE__ */ R("a", {
			className: "iro-breadcrumbs-link",
			href: e.href,
			onClick: t ? (e) => {
				e.preventDefault(), t();
			} : void 0,
			children: n
		});
	}
	return e.onClick ? /* @__PURE__ */ R("button", {
		type: "button",
		className: "iro-breadcrumbs-link",
		onClick: e.onClick,
		children: n
	}) : /* @__PURE__ */ R("span", {
		className: "iro-breadcrumbs-text",
		children: n
	});
}
function Mr({ items: t, max: n = 4, moreLabel: r = "Show the hidden steps", className: i, "aria-label": a = "Breadcrumbs", ...o }) {
	let { start: s, folded: c, end: l } = Ar(t, n), u = t.at(-1), d = [
		...s.map((e) => ({
			key: e.label,
			node: /* @__PURE__ */ R(jr, {
				item: e,
				current: e === u
			})
		})),
		...c.length > 0 ? [{
			key: "…",
			node: /* @__PURE__ */ R(kr, {
				trigger: /* @__PURE__ */ R(X, {
					size: "sm",
					icon: /* @__PURE__ */ R(At, {}),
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
			node: /* @__PURE__ */ R(jr, {
				item: e,
				current: e === u
			})
		}))
	];
	return /* @__PURE__ */ R("nav", {
		className: e("iro-breadcrumbs", i),
		"aria-label": a,
		...o,
		children: /* @__PURE__ */ R("ol", { children: d.map(({ key: e, node: t }, n) => /* @__PURE__ */ z("li", { children: [n > 0 ? /* @__PURE__ */ R("span", {
			className: "iro-breadcrumbs-separator",
			"aria-hidden": "true",
			children: /* @__PURE__ */ R(q, {})
		}) : null, t] }, e)) })
	});
}
// src/components/button-group/ButtonGroup.tsx
function Nr({ orientation: t = "horizontal", className: n, ...r }) {
	return /* @__PURE__ */ R("div", {
		role: "group",
		"data-orientation": t,
		className: e("iro-button-group", n),
		...r
	});
}
// src/components/range-calendar/calendar.ts
var Pr = 864e5, Fr = Array.from({ length: 7 }, (e, t) => new Date(Date.UTC(2024, 0, 1 + t)).toLocaleDateString(void 0, {
	weekday: "short",
	timeZone: "UTC"
})), Ir = (e) => Date.parse(`${e}T00:00:00Z`), Lr = (e) => new Date(e).toISOString().slice(0, 10), Rr = (e, t) => Lr(Ir(e) + t * Pr), zr = (e, t) => Math.round((Ir(t) - Ir(e)) / Pr);
function Br(e = /* @__PURE__ */ new Date()) {
	let t = (e) => String(e).padStart(2, "0");
	return `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())}`;
}
var Q = (e) => ({
	year: Number(e.slice(0, 4)),
	month: Number(e.slice(5, 7)) - 1
}), Vr = (e, t) => e.year === t.year && e.month === t.month;
function Hr(e, t) {
	let n = new Date(Date.UTC(e.year, e.month + t, 1));
	return {
		year: n.getUTCFullYear(),
		month: n.getUTCMonth()
	};
}
function Ur(e, t) {
	let n = Hr(Q(e), t), r = new Date(Date.UTC(n.year, n.month + 1, 0)).getUTCDate();
	return Lr(Date.UTC(n.year, n.month, Math.min(Number(e.slice(8)), r)));
}
function Wr(e) {
	let t = Date.UTC(e.year, e.month, 1), n = (new Date(t).getUTCDay() + 6) % 7;
	return Array.from({ length: 42 }, (e, r) => Lr(t + (r - n) * Pr));
}
var Gr = (e, t) => (/* @__PURE__ */ new Date(`${e}T00:00:00Z`)).toLocaleDateString(void 0, {
	...t,
	timeZone: "UTC"
}), Kr = (e) => Gr(e, {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric"
}), qr = (e) => Gr(`${e.year}-${String(e.month + 1).padStart(2, "0")}-01`, {
	month: "long",
	year: "numeric"
});
function Jr(e, t) {
	let n = ((/* @__PURE__ */ new Date(`${t}T00:00:00Z`)).getUTCDay() + 6) % 7;
	return e === "ArrowLeft" ? Rr(t, -1) : e === "ArrowRight" ? Rr(t, 1) : e === "ArrowUp" ? Rr(t, -7) : e === "ArrowDown" ? Rr(t, 7) : e === "Home" ? Rr(t, -n) : e === "End" ? Rr(t, 6 - n) : e === "PageUp" || e === "PageDown" ? Ur(t, e === "PageUp" ? -1 : 1) : null;
}
function Yr(e, t) {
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
}
// src/components/calendar/Calendar.tsx
function Xr({ value: t, onValueChange: n, earliest: r = "", latest: i = "", isDayDisabled: a, today: o = Br(), className: s }) {
	let [c, l] = I(() => Q(t || o)), [u, d] = I(t || o), f = F(null), p = F(!1);
	P(() => {
		t && (l(Q(t)), d(t));
	}, [t]), P(() => {
		p.current && (p.current = !1, f.current?.querySelector(`[data-day="${u}"]`)?.focus());
	});
	let m = (e) => !!(r && e < r || i && e > i || a?.(e)), h = (e, t) => {
		let n = Jr(e.key, t);
		if (!n) return;
		e.preventDefault();
		let a = r && n < r ? r : i && n > i ? i : n;
		p.current = !0, d(a), Vr(Q(a), c) || l(Q(a));
	}, g = qr(c), _ = r ? Q(r) : null, v = i ? Q(i) : null;
	return /* @__PURE__ */ z("div", {
		className: e("iro-calendar", s),
		children: [/* @__PURE__ */ z("div", {
			className: "iro-calendar-head",
			children: [
				/* @__PURE__ */ R(X, {
					icon: /* @__PURE__ */ R(pt, {}),
					size: "sm",
					label: "Previous month",
					tooltip: !1,
					disabled: !!(_ && Vr(c, _)),
					onClick: () => l(Hr(c, -1))
				}),
				/* @__PURE__ */ R("span", {
					className: "iro-calendar-title",
					"aria-live": "polite",
					children: g
				}),
				/* @__PURE__ */ R(X, {
					icon: /* @__PURE__ */ R(q, {}),
					size: "sm",
					label: "Next month",
					tooltip: !1,
					disabled: !!(v && Vr(c, v)),
					onClick: () => l(Hr(c, 1))
				})
			]
		}), /* @__PURE__ */ z("div", {
			ref: f,
			role: "group",
			"aria-label": g,
			className: "iro-calendar-grid",
			children: [Fr.map((e) => /* @__PURE__ */ R("span", {
				"aria-hidden": "true",
				className: "iro-calendar-weekday",
				children: e
			}, e)), Wr(c).map((e) => /* @__PURE__ */ R("div", {
				className: "iro-calendar-cell",
				children: /* @__PURE__ */ R("button", {
					type: "button",
					"data-day": e,
					"data-edge": e === t || void 0,
					"data-outside": !Vr(Q(e), c) || void 0,
					"data-today": e === o || void 0,
					tabIndex: e === u ? 0 : -1,
					disabled: m(e),
					"aria-label": Kr(e),
					"aria-pressed": e === t,
					"aria-current": e === o ? "date" : void 0,
					className: "iro-calendar-day",
					onClick: () => n(e),
					onFocus: () => d(e),
					onKeyDown: (t) => h(t, e),
					children: Number(e.slice(8))
				})
			}, e))]
		})]
	});
}
// src/components/carousel/Carousel.tsx
function Zr({ children: t, label: n, perView: r = 1, dots: i = !0, previousLabel: a = "Previous slide", nextLabel: o = "Next slide", className: s, style: c, ...l }) {
	let u = Oe.toArray(t), d = F(null), [f, p] = I(0), m = Math.max(0, u.length - r), h = () => {
		let e = d.current, t = e?.firstElementChild;
		return t ? t.offsetWidth + Number.parseFloat(getComputedStyle(e).columnGap || "0") : 1;
	}, g = (e) => {
		let t = d.current;
		if (!t) return;
		let n = ["full", "smooth"].includes(we(t));
		t.scrollTo({
			left: Math.min(Math.max(e, 0), m) * h(),
			behavior: n ? "smooth" : "auto"
		});
	};
	return /* @__PURE__ */ z("section", {
		"aria-roledescription": "carousel",
		"aria-label": n,
		className: e("iro-carousel", s),
		style: {
			"--carousel-per-view": r,
			...c
		},
		...l,
		children: [/* @__PURE__ */ R("div", {
			ref: d,
			tabIndex: 0,
			className: "iro-carousel-track",
			onScroll: (e) => p(Math.round(e.currentTarget.scrollLeft / h())),
			children: u.map((e, t) => /* @__PURE__ */ R("div", {
				role: "group",
				"aria-roledescription": "slide",
				"aria-label": `${t + 1} of ${u.length}`,
				className: "iro-carousel-slide",
				children: e
			}, t))
		}), /* @__PURE__ */ z("div", {
			className: "iro-carousel-controls",
			children: [
				/* @__PURE__ */ R(X, {
					size: "sm",
					variant: "secondary",
					icon: /* @__PURE__ */ R(pt, {}),
					label: a,
					tooltip: !1,
					disabled: f <= 0,
					onClick: () => g(f - 1)
				}),
				i ? /* @__PURE__ */ R("div", {
					className: "iro-carousel-dots",
					children: Array.from({ length: m + 1 }, (e, t) => /* @__PURE__ */ R("button", {
						type: "button",
						className: "iro-carousel-dot",
						"aria-label": `Go to slide ${t + 1}`,
						"aria-current": t === f || void 0,
						onClick: () => g(t)
					}, t))
				}) : null,
				/* @__PURE__ */ R(X, {
					size: "sm",
					variant: "secondary",
					icon: /* @__PURE__ */ R(q, {}),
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
function Qr({ checked: t, defaultChecked: n, onCheckedChange: r, indeterminate: i, label: a, description: o, disabled: s, name: c, id: l, className: u, "aria-label": d }) {
	let f = /* @__PURE__ */ R(Ue.Root, {
		checked: t,
		defaultChecked: n,
		onCheckedChange: r ? (e) => r(e) : void 0,
		indeterminate: i,
		disabled: s,
		name: c,
		id: l,
		"aria-label": d,
		className: e("iro-checkbox", !a && u),
		children: /* @__PURE__ */ R(Ue.Indicator, {
			className: "iro-checkbox-indicator",
			children: R(i ? dt : ut, {})
		})
	});
	return a ? /* @__PURE__ */ z("label", {
		className: e("iro-checkbox-label", u),
		"data-disabled": s || void 0,
		children: [f, /* @__PURE__ */ z("span", {
			className: "iro-checkbox-text",
			children: [/* @__PURE__ */ R("span", { children: a }), o ? /* @__PURE__ */ R("span", {
				className: "iro-checkbox-description",
				children: o
			}) : null]
		})]
	}) : f;
}
// src/components/chip/Chip.tsx
function $r({ icon: t, count: n, selected: r, onClick: i, onRemove: a, removeLabel: o = "Remove", size: s = "md", className: c, children: l, ...u }) {
	let d = /* @__PURE__ */ z(L, { children: [
		t,
		l,
		n == null ? null : /* @__PURE__ */ R("span", {
			className: "iro-chip-count",
			children: n
		})
	] });
	return /* @__PURE__ */ z("span", {
		className: e("iro-chip", c),
		"data-size": s,
		"data-selected": r || void 0,
		...u,
		children: [i ? /* @__PURE__ */ R("button", {
			type: "button",
			className: "iro-chip-main",
			"aria-pressed": r,
			onClick: i,
			children: d
		}) : /* @__PURE__ */ R("span", {
			className: "iro-chip-main",
			children: d
		}), a ? /* @__PURE__ */ R("button", {
			type: "button",
			className: "iro-chip-remove",
			"aria-label": o,
			onClick: a,
			children: /* @__PURE__ */ R(vt, {})
		}) : null]
	});
}
// src/components/hover-card/HoverCard.tsx
var ei = 8;
function ti({ trigger: t, children: n, side: r = "bottom", align: i = "center", delay: a = 600, className: o }) {
	let s = J();
	return /* @__PURE__ */ z(We.Root, { children: [/* @__PURE__ */ R(We.Trigger, {
		render: t,
		delay: a
	}), /* @__PURE__ */ R(We.Portal, {
		container: s,
		children: /* @__PURE__ */ R(We.Positioner, {
			side: r,
			align: i,
			sideOffset: ei,
			className: "iro-positioner",
			children: /* @__PURE__ */ R(We.Popup, {
				className: e("iro-popup", "iro-hover-card", o),
				children: n
			})
		})
	})] });
}
// src/components/citation/Citation.tsx
function ni({ index: t, source: n, className: r }) {
	return /* @__PURE__ */ z(ti, {
		delay: 300,
		className: "iro-citation-card",
		trigger: /* @__PURE__ */ R("a", {
			href: n.href,
			target: "_blank",
			rel: "noreferrer",
			"aria-label": `Source ${t}: ${n.title}`,
			className: e("iro-citation", r),
			children: t
		}),
		children: [
			n.site ? /* @__PURE__ */ R("span", {
				className: "iro-citation-site",
				children: n.site
			}) : null,
			/* @__PURE__ */ R("strong", {
				className: "iro-citation-title",
				children: n.title
			}),
			n.description ? /* @__PURE__ */ R("span", {
				className: "iro-citation-description",
				children: n.description
			}) : null
		]
	});
}
// src/components/copy-button/CopyButton.tsx
var ri = 1200;
function ii({ text: t, label: n = "Copy", size: r = "sm", className: i }) {
	let [a, o] = I(!1);
	return P(() => {
		if (!a) return;
		let e = setTimeout(() => o(!1), ri);
		return () => clearTimeout(e);
	}, [a]), /* @__PURE__ */ R(X, {
		icon: R(a ? ut : gt, {}),
		label: a ? "Copied" : n,
		size: r,
		"data-copied": a || void 0,
		className: e("iro-copy-button", i),
		onClick: (e) => {
			e.stopPropagation(), navigator.clipboard.writeText(t).then(() => o(!0), () => {});
		}
	});
}
// src/components/code-block/lines.ts
function ai(e) {
	let t = e.replace(/\r\n?/g, "\n").split("\n");
	return t.length > 1 && t.at(-1) === "" && t.pop(), t;
}
// src/components/code-block/CodeBlock.tsx
function oi({ code: t, language: n, title: r, lineNumbers: i = !1, highlight: a = [], lines: o, maxHeight: s, wrap: c = !1, copyLabel: l = "Copy code", className: u, style: d, ...f }) {
	let p = o ?? ai(t), m = new Set(a), h = r || n;
	return /* @__PURE__ */ z("figure", {
		"data-numbers": i || void 0,
		"data-wrap": c || void 0,
		className: e("iro-code-block", u),
		style: {
			"--code-digits": String(p.length).length,
			...d
		},
		...f,
		children: [h ? /* @__PURE__ */ z("figcaption", {
			className: "iro-code-block-head",
			children: [
				r ? /* @__PURE__ */ R("span", {
					className: "iro-code-block-title",
					children: r
				}) : null,
				n ? /* @__PURE__ */ R("span", {
					className: "iro-code-block-language",
					children: n
				}) : null,
				/* @__PURE__ */ R(ii, {
					text: t,
					label: l
				})
			]
		}) : /* @__PURE__ */ R(ii, {
			className: "iro-code-block-copy",
			text: t,
			label: l
		}), /* @__PURE__ */ R("pre", {
			className: "iro-code-block-pre",
			style: { maxHeight: s },
			tabIndex: 0,
			children: /* @__PURE__ */ R("code", { children: p.map((e, t) => /* @__PURE__ */ R("span", {
				className: "iro-code-block-line",
				"data-line": t + 1,
				"data-marked": m.has(t + 1) || void 0,
				children: e === "" ? "​" : e
			}, t)) })
		})]
	});
}
// src/components/switch/Switch.tsx
function si({ checked: t, defaultChecked: n, onCheckedChange: r, label: i, size: a = "md", tone: o = "accent", disabled: s, name: c, id: l, className: u, "aria-label": d }) {
	let f = /* @__PURE__ */ R(Ge.Root, {
		checked: t,
		defaultChecked: n,
		onCheckedChange: r ? (e) => r(e) : void 0,
		disabled: s,
		name: c,
		id: l,
		"aria-label": d,
		"data-size": a,
		"data-tone": o,
		className: e("iro-switch", !i && u),
		children: /* @__PURE__ */ R(Ge.Thumb, { className: "iro-switch-thumb" })
	});
	return i ? /* @__PURE__ */ z("label", {
		className: e("iro-switch-label", u),
		"data-disabled": s || void 0,
		children: [f, /* @__PURE__ */ R("span", { children: i })]
	}) : f;
}
// src/components/collapsible/Collapsible.tsx
function ci({ title: t, summary: n, icon: r, actions: i, children: a, open: o, defaultOpen: s, onOpenChange: c, enabled: l, onEnabledChange: u, enabledLabel: d = "Enabled", tone: f = "surface", className: p }) {
	return /* @__PURE__ */ z(V.Root, {
		open: o,
		defaultOpen: s,
		onOpenChange: c ? (e) => c(e) : void 0,
		"data-tone": f,
		"data-on": l || void 0,
		"data-off": l === !1 || void 0,
		className: e("iro-collapsible", p),
		children: [/* @__PURE__ */ z("div", {
			className: "iro-collapsible-header",
			children: [
				/* @__PURE__ */ z(V.Trigger, {
					className: "iro-collapsible-trigger",
					children: [
						r ? /* @__PURE__ */ R("span", {
							className: "iro-collapsible-icon",
							children: r
						}) : null,
						/* @__PURE__ */ z("span", {
							className: "iro-collapsible-text",
							children: [/* @__PURE__ */ R("span", {
								className: "iro-collapsible-title",
								children: t
							}), n ? /* @__PURE__ */ R("span", {
								className: "iro-collapsible-summary",
								children: n
							}) : null]
						}),
						/* @__PURE__ */ R(K, {})
					]
				}),
				i,
				l === void 0 ? null : /* @__PURE__ */ R(si, {
					size: "sm",
					checked: l,
					onCheckedChange: u,
					"aria-label": d
				})
			]
		}), /* @__PURE__ */ R(V.Panel, {
			className: "iro-collapsible-panel",
			children: /* @__PURE__ */ R("div", {
				className: "iro-collapsible-body",
				children: a
			})
		})]
	});
}
// src/components/popover/Popover.tsx
var li = 6;
function ui({ trigger: t, title: n, children: r, side: i = "bottom", align: a = "center", open: o, onOpenChange: s, className: c }) {
	let l = J();
	return /* @__PURE__ */ z(Ke.Root, {
		open: o,
		onOpenChange: s ? (e) => s(e) : void 0,
		children: [/* @__PURE__ */ R(Ke.Trigger, { render: t }), /* @__PURE__ */ R(Ke.Portal, {
			container: l,
			children: /* @__PURE__ */ R(Ke.Positioner, {
				side: i,
				align: a,
				sideOffset: li,
				className: "iro-positioner iro-positioner-gap",
				children: /* @__PURE__ */ z(Ke.Popup, {
					className: e("iro-popup", "iro-popover", c),
					children: [n ? /* @__PURE__ */ R(Ke.Title, {
						className: "iro-popover-title",
						children: n
					}) : null, r]
				})
			})
		})]
	});
}
// src/components/text-field/TextField.tsx
function di({ size: t = "md", start: n, end: r, invalid: i, valid: a, mono: o, onClear: s, clearLabel: c = "Clear", className: l, style: u, ...d }) {
	let f = d.value !== void 0 && String(d.value) !== "";
	return /* @__PURE__ */ z("span", {
		className: e("iro-text-field", l),
		style: u,
		"data-size": t,
		"data-invalid": i || void 0,
		"data-valid": a && !i || void 0,
		"data-mono": o || void 0,
		children: [
			n ? /* @__PURE__ */ R("span", {
				className: "iro-text-field-slot",
				children: n
			}) : null,
			/* @__PURE__ */ R(qe, {
				className: "iro-text-field-input",
				"aria-invalid": i || void 0,
				...d
			}),
			s && f && !d.disabled ? /* @__PURE__ */ R("span", {
				className: "iro-text-field-slot",
				children: /* @__PURE__ */ R(X, {
					size: "xs",
					label: c,
					icon: /* @__PURE__ */ R(vt, {}),
					tooltip: !1,
					onClick: s
				})
			}) : null,
			r ? /* @__PURE__ */ R("span", {
				className: "iro-text-field-slot",
				children: r
			}) : null
		]
	});
}
// src/components/color-picker/color.ts
function fi(e) {
	let t = e.trim().replace(/^#/, "").toLowerCase();
	return /^[0-9a-f]{3}$/.test(t) ? `#${[...t].map((e) => e + e).join("")}` : /^[0-9a-f]{6}$/.test(t) ? `#${t}` : null;
}
function pi(e) {
	let t = fi(e);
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
function mi({ h: e, s: t, v: n }) {
	let r = (r) => {
		let i = (r + e / 60) % 6, a = n - n * t * Math.max(0, Math.min(i, 4 - i, 1));
		return Math.round(a * 255).toString(16).padStart(2, "0");
	};
	return `#${r(5)}${r(3)}${r(1)}`;
}
// src/components/color-picker/ColorPicker.tsx
var hi = `linear-gradient(to right, ${[
	0,
	60,
	120,
	180,
	240,
	300,
	360
].map((e) => `hsl(${e} 100% 50%)`).join(", ")})`, gi = (e) => Math.min(1, Math.max(0, e)), _i = (e) => `${Math.round(e * 100)}%`;
function vi(e) {
	let t = e.currentTarget.getBoundingClientRect();
	return {
		x: gi((e.clientX - t.left) / t.width),
		y: gi((e.clientY - t.top) / t.height)
	};
}
function yi(e) {
	return {
		onPointerDown: (t) => {
			t.currentTarget.setPointerCapture(t.pointerId);
			let { x: n, y: r } = vi(t);
			e(n, r);
		},
		onPointerMove: (t) => {
			if (!t.currentTarget.hasPointerCapture(t.pointerId)) return;
			let { x: n, y: r } = vi(t);
			e(n, r);
		}
	};
}
function bi(e) {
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
function xi({ value: t, onValueChange: n, swatches: r = [], size: i = "md", disabled: a, id: o, className: s, "aria-label": c }) {
	let [l, u] = I(() => pi(t) ?? {
		h: 0,
		s: 0,
		v: 0
	}), [d, f] = I(t);
	P(() => {
		f(t), u((e) => {
			let n = mi(e) === t ? null : pi(t);
			return n ? n.s === 0 ? {
				...n,
				h: e.h
			} : n : e;
		});
	}, [t]);
	let p = (e) => {
		u(e), n(mi(e));
	}, m = yi((e, t) => p({
		...l,
		s: e,
		v: 1 - t
	})), h = yi((e) => p({
		...l,
		h: e * 360
	})), g = () => {
		let e = fi(d);
		e ? n(e) : f(t);
	};
	return /* @__PURE__ */ R(ui, {
		align: "start",
		className: "iro-color-picker-popup",
		trigger: /* @__PURE__ */ z("button", {
			type: "button",
			id: o,
			disabled: a,
			"aria-label": c ? `${c}: ${t}` : void 0,
			"data-size": i,
			className: e("iro-select", "iro-color-picker", s),
			children: [/* @__PURE__ */ R("span", {
				className: "iro-color-picker-swatch",
				style: { background: t }
			}), /* @__PURE__ */ R("span", {
				className: "iro-select-value",
				children: t
			})]
		}),
		children: /* @__PURE__ */ z("div", {
			className: "iro-color-picker-panel",
			style: { "--picker-hue": `hsl(${l.h} 100% 50%)` },
			children: [
				/* @__PURE__ */ R("div", {
					role: "slider",
					tabIndex: 0,
					"aria-label": "Saturation and brightness",
					"aria-valuenow": Math.round(l.s * 100),
					"aria-valuetext": `Saturation ${_i(l.s)}, brightness ${_i(l.v)}`,
					className: "iro-color-picker-square",
					style: { background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${l.h} 100% 50%)` },
					...m,
					onKeyDown: (e) => {
						let t = bi(e);
						t && (e.preventDefault(), p({
							...l,
							s: gi(l.s + t.x),
							v: gi(l.v + t.y)
						}));
					},
					children: /* @__PURE__ */ R("span", {
						className: "iro-color-picker-thumb",
						style: {
							left: _i(l.s),
							top: _i(1 - l.v),
							background: t
						}
					})
				}),
				/* @__PURE__ */ R("div", {
					role: "slider",
					tabIndex: 0,
					"aria-label": "Hue",
					"aria-valuemin": 0,
					"aria-valuemax": 360,
					"aria-valuenow": Math.round(l.h),
					className: "iro-color-picker-strip",
					style: { background: hi },
					...h,
					onKeyDown: (e) => {
						let t = bi(e);
						t && (e.preventDefault(), p({
							...l,
							h: Math.min(360, Math.max(0, l.h + (t.x + t.y) * 360))
						}));
					},
					children: /* @__PURE__ */ R("span", {
						className: "iro-color-picker-thumb",
						style: {
							left: `${l.h / 360 * 100}%`,
							top: "50%"
						}
					})
				}),
				/* @__PURE__ */ R(di, {
					size: "sm",
					"aria-label": "Hex code",
					value: d,
					spellCheck: !1,
					onChange: (e) => f(e.currentTarget.value),
					onBlur: g,
					onKeyDown: (e) => e.key === "Enter" && g(),
					className: "iro-color-picker-hex"
				}),
				r.length > 0 ? /* @__PURE__ */ R("div", {
					className: "iro-color-picker-swatches",
					children: r.map((e) => /* @__PURE__ */ R("button", {
						type: "button",
						"aria-label": e,
						"aria-pressed": e.toLowerCase() === t.toLowerCase(),
						className: "iro-color-picker-preset",
						style: { background: e },
						onClick: () => n(fi(e) ?? e)
					}, e))
				}) : null
			]
		})
	});
}
// src/components/command-palette/CommandPalette.tsx
var Si = 6, Ci = 60;
function wi(e) {
	return [
		e.label,
		e.keywords,
		e.group,
		typeof e.hint == "string" ? e.hint : ""
	].join(" ");
}
function Ti(e, t) {
	let n = /* @__PURE__ */ new Map(), r = t.trim() ? e.filter((e) => kn(wi(e), t)).slice(0, Ci) : e.filter((e) => {
		let t = n.get(e.group) ?? 0;
		return n.set(e.group, t + 1), t < Si;
	}), i = /* @__PURE__ */ new Map();
	for (let e of r) i.set(e.group, [...i.get(e.group) ?? [], e]);
	return [...i].map(([e, t]) => ({
		value: e,
		items: t
	}));
}
function Ei({ open: t, onOpenChange: n, items: r, onPick: i, placeholder: a = "Type a command or search…", emptyText: o = "Nothing matches. Try fewer letters.", label: s = "Command palette", className: c }) {
	let l = J(), [u, d] = I(""), f = Fe(() => Ti(r, u), [r, u]), p = f.reduce((e, t) => e + t.items.length, 0);
	P(() => {
		t && d("");
	}, [t]);
	let m = (e) => {
		n(!1), i(e);
	};
	return /* @__PURE__ */ R(H.Root, {
		open: t,
		onOpenChange: (e) => n(e),
		children: /* @__PURE__ */ z(H.Portal, {
			container: l,
			children: [/* @__PURE__ */ R(H.Backdrop, { className: "iro-dialog-backdrop" }), /* @__PURE__ */ R(H.Popup, {
				"aria-label": s,
				className: e("iro-palette", c),
				children: /* @__PURE__ */ z(B.Root, {
					inline: !0,
					open: !0,
					items: f,
					filteredItems: f,
					value: u,
					onValueChange: d,
					autoHighlight: "always",
					itemToStringValue: (e) => e.label,
					children: [
						/* @__PURE__ */ z("div", {
							className: "iro-palette-search",
							children: [
								/* @__PURE__ */ R(Tt, {}),
								/* @__PURE__ */ R(B.Input, {
									className: "iro-palette-input",
									placeholder: a
								}),
								/* @__PURE__ */ R($t, { children: "Esc" })
							]
						}),
						/* @__PURE__ */ R(B.Empty, { children: /* @__PURE__ */ R("p", {
							className: "iro-palette-empty",
							children: o
						}) }),
						/* @__PURE__ */ R(B.List, {
							className: "iro-palette-list",
							children: (e) => /* @__PURE__ */ z(B.Group, {
								items: e.items,
								className: "iro-palette-group",
								children: [/* @__PURE__ */ R(B.GroupLabel, {
									className: "iro-palette-label",
									children: e.value
								}), /* @__PURE__ */ R(B.Collection, { children: (e) => /* @__PURE__ */ z(B.Item, {
									value: e,
									className: "iro-palette-item",
									onClick: () => m(e),
									children: [
										e.thumb ? /* @__PURE__ */ R("img", {
											className: "iro-palette-thumb",
											src: e.thumb,
											alt: "",
											loading: "lazy"
										}) : /* @__PURE__ */ R("span", {
											className: "iro-palette-icon",
											children: e.icon ?? /* @__PURE__ */ R(q, {})
										}),
										/* @__PURE__ */ R("span", {
											className: "iro-palette-text",
											children: e.label
										}),
										e.hint ? /* @__PURE__ */ R("span", {
											className: "iro-palette-hint",
											children: e.hint
										}) : null,
										/* @__PURE__ */ z("span", {
											className: "iro-palette-keys",
											children: [e.keys?.map((e) => /* @__PURE__ */ R($t, { children: e }, e)), /* @__PURE__ */ R("span", {
												className: "iro-palette-go",
												"aria-hidden": "true",
												children: /* @__PURE__ */ R(kt, {})
											})]
										})
									]
								}, e.id) })]
							}, e.value)
						}),
						/* @__PURE__ */ z("footer", {
							className: "iro-palette-footer",
							children: [
								/* @__PURE__ */ z("span", { children: [
									/* @__PURE__ */ R($t, { children: "↑" }),
									" ",
									/* @__PURE__ */ R($t, { children: "↓" }),
									" to move"
								] }),
								/* @__PURE__ */ z("span", { children: [/* @__PURE__ */ R($t, { children: "Enter" }), " to open"] }),
								/* @__PURE__ */ R("span", {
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
var Di = 5, Oi = 7, ki = {
	added: "A",
	modified: "M",
	deleted: "D",
	renamed: "R"
};
function Ai(e, t) {
	let n = e + t;
	if (n === 0) return {
		added: 0,
		deleted: 0
	};
	let r = Math.min(Di, Math.max(1, Math.ceil(Math.log10(n + 1) * 2))), i = Math.round(e / n * r);
	return {
		added: i,
		deleted: r - i
	};
}
function ji({ hash: t, message: n, author: r, date: i, files: a, defaultOpen: o = !1, className: s }) {
	let [c, ...l] = n.trim().split("\n"), u = l.join("\n").trim(), d = a?.reduce((e, t) => e + t.additions, 0) ?? 0, f = a?.reduce((e, t) => e + t.deletions, 0) ?? 0, p = Ai(d, f);
	return /* @__PURE__ */ z("article", {
		className: e("iro-commit", s),
		children: [/* @__PURE__ */ z("div", {
			className: "iro-commit-main",
			children: [
				/* @__PURE__ */ R("p", {
					className: "iro-commit-subject",
					children: c
				}),
				u ? /* @__PURE__ */ R("p", {
					className: "iro-commit-body",
					children: u
				}) : null,
				/* @__PURE__ */ z("div", {
					className: "iro-commit-meta",
					children: [
						/* @__PURE__ */ R(Nn, {
							name: r.name,
							src: r.avatar,
							size: 20
						}),
						/* @__PURE__ */ R("span", {
							className: "iro-commit-author",
							children: r.name
						}),
						i ? /* @__PURE__ */ R("span", {
							className: "iro-commit-date",
							children: i
						}) : null,
						/* @__PURE__ */ z("span", {
							className: "iro-commit-hash",
							children: [/* @__PURE__ */ R("code", { children: t.slice(0, Oi) }), /* @__PURE__ */ R(ii, {
								text: t,
								label: "Copy commit hash"
							})]
						})
					]
				})
			]
		}), a && a.length > 0 ? /* @__PURE__ */ z(V.Root, {
			defaultOpen: o,
			className: "iro-commit-files",
			children: [/* @__PURE__ */ z(V.Trigger, {
				className: "iro-commit-files-trigger",
				children: [
					/* @__PURE__ */ R(K, {}),
					/* @__PURE__ */ z("span", { children: [
						a.length,
						" ",
						a.length === 1 ? "file" : "files",
						" changed"
					] }),
					/* @__PURE__ */ z("span", {
						className: "iro-commit-stat",
						children: [
							/* @__PURE__ */ z("span", {
								"data-kind": "added",
								children: ["+", d]
							}),
							/* @__PURE__ */ z("span", {
								"data-kind": "deleted",
								children: ["−", f]
							}),
							/* @__PURE__ */ R("span", {
								className: "iro-commit-blocks",
								role: "img",
								"aria-label": `${d} added, ${f} removed`,
								children: Array.from({ length: Di }, (e, t) => /* @__PURE__ */ R("span", { "data-kind": t < p.added ? "added" : t < p.added + p.deleted ? "deleted" : void 0 }, t))
							})
						]
					})
				]
			}), /* @__PURE__ */ R(V.Panel, {
				className: "iro-commit-files-panel",
				children: /* @__PURE__ */ R("ul", {
					className: "iro-commit-file-list",
					children: a.map((e) => /* @__PURE__ */ z("li", {
						className: "iro-commit-file",
						children: [
							e.status ? /* @__PURE__ */ R("span", {
								"data-status": e.status,
								className: "iro-commit-file-status",
								title: e.status,
								children: ki[e.status]
							}) : null,
							/* @__PURE__ */ R("span", {
								className: "iro-commit-file-path",
								children: e.path
							}),
							/* @__PURE__ */ z("span", {
								className: "iro-commit-stat",
								children: [/* @__PURE__ */ z("span", {
									"data-kind": "added",
									children: ["+", e.additions]
								}), /* @__PURE__ */ z("span", {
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
function Mi({ title: t, children: n, state: r = "pending", onAllow: i, onDeny: a, allowLabel: o = "Allow", denyLabel: s = "Deny", allowedText: c = "Allowed", deniedText: l = "Denied", className: u }) {
	return /* @__PURE__ */ z("section", {
		"data-state": r,
		className: e("iro-confirmation", u),
		children: [
			/* @__PURE__ */ z("header", {
				className: "iro-confirmation-head",
				children: [/* @__PURE__ */ R("span", {
					className: "iro-confirmation-icon",
					children: /* @__PURE__ */ R(St, {})
				}), /* @__PURE__ */ R("span", {
					className: "iro-confirmation-title",
					children: t
				})]
			}),
			n ? /* @__PURE__ */ R("div", {
				className: "iro-confirmation-body",
				children: n
			}) : null,
			r === "pending" ? /* @__PURE__ */ z("div", {
				className: "iro-confirmation-actions",
				children: [/* @__PURE__ */ R(Y, {
					size: "sm",
					onClick: a,
					children: s
				}), /* @__PURE__ */ R(Y, {
					size: "sm",
					variant: "primary",
					onClick: i,
					children: o
				})]
			}) : /* @__PURE__ */ z("div", {
				className: "iro-confirmation-answer",
				role: "status",
				children: [R(r === "allowed" ? bt : vt, {}), r === "allowed" ? c : l]
			})
		]
	});
}
// src/components/context-menu/ContextMenu.tsx
function Ni({ items: t, children: n, className: r }) {
	let i = J();
	return /* @__PURE__ */ z(Je.Root, { children: [/* @__PURE__ */ R(Je.Trigger, { render: n }), /* @__PURE__ */ R(Je.Portal, {
		container: i,
		children: /* @__PURE__ */ R(Je.Positioner, {
			className: "iro-positioner iro-positioner-context",
			children: /* @__PURE__ */ R(Je.Popup, {
				className: e("iro-popup", "iro-popup-list", "iro-menu", r),
				children: /* @__PURE__ */ R(Dr, { items: t })
			})
		})
	})] });
}
// src/components/conversation/Conversation.tsx
var Pi = 48;
function Fi(e, t) {
	e?.scrollTo({
		top: e.scrollHeight,
		behavior: t ? "smooth" : "auto"
	});
}
function Ii({ busy: t = !1, latestLabel: n = "Latest", className: r, children: i, "aria-label": a = "Conversation", ...o }) {
	let s = F(null), c = F(null), l = F(!0), [u, d] = I(!1);
	return P(() => {
		let e = c.current;
		if (!e) return;
		let t = new ResizeObserver(() => {
			l.current && Fi(s.current, !1);
		});
		return t.observe(e), Fi(s.current, !1), () => t.disconnect();
	}, []), /* @__PURE__ */ z("div", {
		className: e("iro-conversation", r),
		children: [/* @__PURE__ */ R("div", {
			ref: s,
			role: "log",
			"aria-label": a,
			"aria-busy": t || void 0,
			tabIndex: 0,
			className: "iro-conversation-scroller",
			onScroll: (e) => {
				let t = e.currentTarget, n = t.scrollHeight - t.scrollTop - t.clientHeight <= Pi;
				l.current = n, d(!n);
			},
			...o,
			children: /* @__PURE__ */ R("div", {
				ref: c,
				className: "iro-conversation-content",
				children: i
			})
		}), u ? /* @__PURE__ */ R(Y, {
			size: "sm",
			icon: /* @__PURE__ */ R(Dt, {}),
			className: "iro-conversation-latest",
			onClick: () => {
				l.current = !0, Fi(s.current, ["full", "smooth"].includes(we(s.current)));
			},
			children: n
		}) : null]
	});
}
// src/components/count-bubble/CountBubble.tsx
function Li({ count: t, max: n = 99, tone: r = "danger", corner: i, className: a, ...o }) {
	return t <= 0 ? null : /* @__PURE__ */ R("span", {
		"data-tone": r,
		"data-corner": i || void 0,
		className: e("iro-count-bubble", a),
		...o,
		children: t > n ? `${n}+` : t
	});
}
// src/components/counter/Counter.tsx
var Ri = 700, zi = (e) => 1 - (1 - e) ** 4, Bi = (e) => Math.round(e).toLocaleString();
function Vi({ value: t, format: n = Bi, className: r, ...i }) {
	let a = F(null), [o, s] = I(t), c = F(t), [l, u] = I(0);
	return P(() => {
		let e = c.current;
		if (t === e) return;
		let n = we(a.current);
		if (n === "reduced" || n === "off") {
			c.current = t, s(t);
			return;
		}
		u((e) => e + 1);
		let r = performance.now(), i = 0, o = (n) => {
			let a = Math.min((n - r) / Ri, 1);
			c.current = e + (t - e) * zi(a), s(c.current), a < 1 && (i = requestAnimationFrame(o));
		};
		return i = requestAnimationFrame(o), () => cancelAnimationFrame(i);
	}, [t]), /* @__PURE__ */ R("span", {
		ref: a,
		"data-bump": l > 0 || void 0,
		className: e("iro-counter", r),
		...i,
		children: n(o)
	}, l);
}
// src/components/crop-box/geometry.ts
var Hi = [
	"nw",
	"n",
	"ne",
	"e",
	"se",
	"s",
	"sw",
	"w"
], $ = (e, t, n) => Math.min(n, Math.max(t, e));
function Ui(e, t, n, r) {
	return {
		...e,
		x: $(e.x + t, 0, r.width - e.w),
		y: $(e.y + n, 0, r.height - e.h)
	};
}
function Wi(e, t, n, r, i = 16) {
	let a = $(t.x, 0, n.width), o = $(t.y, 0, n.height), s = a < e.x ? e.x >= i || n.width - e.x < i : n.width - e.x < i && e.x >= i, c = o < e.y ? e.y >= i || n.height - e.y < i : n.height - e.y < i && e.y >= i, l = s ? e.x : n.width - e.x, u = c ? e.y : n.height - e.y, d = Math.abs(a - e.x), f = Math.abs(o - e.y);
	return r ? (d / r > f ? d = f * r : f = d / r, d < 1e-6 && (d = i * Math.max(1, r)), d = Math.max(d, i, i * r), d = Math.min(d, l, u * r), f = d / r) : (d = Math.min(Math.max(d, i), l), f = Math.min(Math.max(f, i), u)), {
		x: s ? e.x - d : e.x,
		y: c ? e.y - f : e.y,
		w: d,
		h: f
	};
}
function Gi(e, t, n, r, i, a, o = 16) {
	if (t.length === 2) {
		let s = t.includes("e"), c = t.includes("s");
		return Wi({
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
function Ki(e, t) {
	let n = $(Math.round(e.w), 1, t.width), r = $(Math.round(e.h), 1, t.height);
	return {
		x: $(Math.round(e.x), 0, t.width - n),
		y: $(Math.round(e.y), 0, t.height - r),
		w: n,
		h: r
	};
}
// src/components/crop-box/CropBox.tsx
var qi = {
	nw: [0, 0],
	n: [50, 0],
	ne: [100, 0],
	e: [100, 50],
	se: [100, 100],
	s: [50, 100],
	sw: [0, 100],
	w: [0, 50]
}, Ji = 1500, Yi = (e, t) => `${e / t * 100}%`, Xi = (e, t) => e.x === t.x && e.y === t.y && e.w === t.w && e.h === t.h;
function Zi({ src: t, alt: n, placeholder: r, size: i, value: a, onChange: o, ratio: s = null, min: c = null, readOnly: l = !1, className: u, ...d }) {
	let f = F(null), p = F(null), m = F(null), [h, g] = I(null), [_, v] = I({
		width: 0,
		height: 0
	}), [y, b] = I(null), x = h ?? (y && Xi(y.over, a) ? y.rect : a);
	P(() => {
		if (!y) return;
		if (!Xi(y.over, a)) return b(null);
		let e = setTimeout(() => b(null), Ji);
		return () => clearTimeout(e);
	}, [
		y,
		a.x,
		a.y,
		a.w,
		a.h
	]), Pe(() => {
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
		t.kind === "draw" ? g(Wi(t.at, n, i, s)) : t.kind === "move" ? g(Ui(t.from, n.x - t.x, n.y - t.y, i)) : g(Gi(t.from, t.handle, n.x - t.x, n.y - t.y, i, s));
	}, k = () => {
		if (m.current = null, !h) return;
		let e = Ki(h, i);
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
		n && !l && (e.preventDefault(), e.stopPropagation(), o?.(Ki(Ui(a, n[0], n[1], i), i)));
	}, j = Math.round(x.w), M = Math.round(x.h), N = c !== null && (typeof c == "number" ? Math.min(j, M) < c : j < c.width || M < c.height), ee = c === null ? "" : typeof c == "number" ? `${c}` : `${c.width}×${c.height}`, te = h !== null, ne = {
		left: Yi(x.x, i.width),
		top: Yi(x.y, i.height),
		width: Yi(x.w, i.width),
		height: Yi(x.h, i.height)
	}, re = x.w * C < 120 || x.h * C < 44, ie = (x.y + x.h) * C > T - 24, ae = x.x * C > w - 110;
	return /* @__PURE__ */ R("div", {
		ref: f,
		role: "group",
		tabIndex: l ? void 0 : 0,
		"aria-label": l ? `Cropped to ${j} × ${M} px` : `Crop box, ${j} × ${M} px${N ? `, under ${ee} px` : ""}. Drag to move or resize it, or draw a new one; arrow keys move it.`,
		"data-readonly": l || void 0,
		"data-dragging": te || void 0,
		"data-under": N || void 0,
		onPointerDown: D,
		onPointerMove: O,
		onPointerUp: k,
		onPointerCancel: k,
		onKeyDown: A,
		className: e("iro-crop-box", u),
		...d,
		children: /* @__PURE__ */ z("div", {
			ref: p,
			className: "iro-crop-box-picture",
			style: {
				width: w,
				height: T
			},
			children: [
				r ? /* @__PURE__ */ R("img", {
					src: r,
					alt: "",
					draggable: !1,
					className: "iro-crop-box-placeholder"
				}) : null,
				/* @__PURE__ */ R("img", {
					src: t,
					alt: n,
					draggable: !1
				}),
				/* @__PURE__ */ R("div", {
					"aria-hidden": "true",
					className: "iro-crop-box-dim",
					children: /* @__PURE__ */ R("div", { style: ne })
				}),
				/* @__PURE__ */ R("div", {
					"data-crop": "1",
					className: "iro-crop-box-rect",
					style: ne,
					children: l ? null : /* @__PURE__ */ z(L, { children: [
						te ? [1, 2].flatMap((e) => [/* @__PURE__ */ R("span", {
							"aria-hidden": "true",
							className: "iro-crop-box-grid",
							"data-axis": "x",
							style: { left: `${e * 100 / 3}%` }
						}, `v${e}`), /* @__PURE__ */ R("span", {
							"aria-hidden": "true",
							className: "iro-crop-box-grid",
							"data-axis": "y",
							style: { top: `${e * 100 / 3}%` }
						}, `h${e}`)]) : null,
						Hi.map((e) => /* @__PURE__ */ R("span", {
							"data-handle": e,
							"aria-hidden": "true",
							className: "iro-crop-box-handle",
							style: {
								left: `${qi[e][0]}%`,
								top: `${qi[e][1]}%`
							}
						}, e)),
						/* @__PURE__ */ z("span", {
							className: "iro-crop-box-size",
							"data-place": re ? ie ? "above" : "below" : "inside",
							"data-end": ae || void 0,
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
var Qi = new Intl.NumberFormat("en"), $i = new Intl.NumberFormat("en", { notation: "compact" }), ea = (e) => Number(e.toPrecision(12));
function ta(e, t) {
	if (t <= 0) return e;
	let n = 0;
	return e.map((e, r) => (n = n * t + (1 - t) * e, n / (1 - t ** (r + 1))));
}
function na(e, t, n = 5) {
	if (!(t > e)) return [ea(e)];
	let r = Math.max(1, n), i = 10 ** Math.floor(Math.log10((t - e) / r)), a = (n) => Math.abs((t - e) / n - r), o = [
		1,
		2,
		5,
		10
	].map((e) => e * i).reduce((e, t) => a(t) < a(e) ? t : e), s = [];
	for (let n = Math.ceil(e / o) * o; n <= t + o * 1e-9; n += o) s.push(ea(n));
	return s;
}
function ra(e, t) {
	let n = [];
	for (let r = Math.ceil(Math.log10(e)); r <= Math.floor(Math.log10(t)); r++) n.push(ea(10 ** r));
	if (n.length >= 2) return n;
	let r = [];
	for (let n = Math.floor(Math.log10(e)); n <= Math.ceil(Math.log10(t)); n++) for (let i of [
		1,
		2,
		5
	]) {
		let a = ea(i * 10 ** n);
		a >= e && a <= t && r.push(a);
	}
	return r.length >= 2 ? r : [ea(e), ea(t)];
}
function ia(e) {
	if (e === 0) return "0";
	let t = Math.abs(e);
	return t < .001 || t >= 1e6 ? e.toExponential(1).replace("e+", "e") : String(Number(e.toPrecision(3)));
}
var aa = (e) => (e < 1e4 ? Qi : $i).format(e);
function oa(e, t) {
	if (!e.length) return -1;
	let n = 0, r = e.length - 1;
	for (; r - n > 1;) {
		let i = n + r >> 1;
		e[i] <= t ? n = i : r = i;
	}
	return Math.abs(e[r] - t) < Math.abs(e[n] - t) ? r : n;
}
// src/components/curve-chart/CurveChart.tsx
var sa = 10, ca = 16, la = 26, ua = 54, da = .06, fa = 200;
function pa({ label: e, points: t, smoothing: n = 0, log: r = !1, height: i = 200, color: a = "var(--iro-accent)", format: o = ia, ...s }) {
	let [c, l] = pr(), { xs: u, raw: d, smoothed: f } = Fe(() => {
		let e = r ? t.filter((e) => e[1] > 0) : t, i = e.map((e) => e[1]);
		return {
			xs: e.map((e) => e[0]),
			raw: i,
			smoothed: ta(i, n)
		};
	}, [
		t,
		n,
		r
	]), p = u.length, m = p - 1, { active: h, setActive: g, keys: _ } = fr(p, -1), v = n > 0, y = `color-mix(in oklab, ${a} 25%, transparent)`, b = Fe(() => {
		let t = Math.ceil(p / fa), n = u.flatMap((e, n) => n % t === 0 || n === p - 1 ? [[
			aa(e),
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
	]), x = Math.max(0, l - ua - ca), S = i - sa - la, C = u[0] ?? 0, w = u[m] ?? 1, T = r ? Math.log10 : (e) => e, E = p ? Math.min(...d) : 0, D = p ? Math.max(...d) : 1, O = T(E), k = T(D);
	if (k === O) {
		let e = r ? .5 : Math.abs(O) * .1 || 1;
		O -= e, k += e;
	}
	let A = (k - O) * da;
	O = !r && E >= 0 ? Math.max(0, O - A) : O - A, k += A;
	let j = (e) => ua + (w > C ? (e - C) / (w - C) * x : x / 2), M = (e) => sa + S - (T(e) - O) / (k - O) * S, N = (r ? ra(10 ** O, 10 ** k) : na(O, k, Math.max(2, Math.round(S / 45)))).filter((e) => T(e) >= O && T(e) <= k), ee = na(C, w, Math.max(2, Math.round(x / 110))).filter((e) => Number.isInteger(e) && e >= C && e <= w), te = (e) => Un(e.map((e, t) => [j(u[t]), M(e)]));
	function ne(e) {
		if (!p || !x) return;
		let t = e.clientX - e.currentTarget.getBoundingClientRect().left;
		g(oa(u, C + (t - ua) / x * (w - C)));
	}
	return /* @__PURE__ */ z(Bn, {
		name: "curve-chart",
		label: e,
		table: b,
		...s,
		children: [/* @__PURE__ */ z("figcaption", {
			className: "iro-curve-chart-head",
			children: [/* @__PURE__ */ R("span", {
				className: "iro-curve-chart-title",
				children: e
			}), p ? /* @__PURE__ */ z("span", {
				className: "iro-curve-chart-latest",
				children: [
					o(f[m]),
					" at step ",
					aa(u[m])
				]
			}) : null]
		}), /* @__PURE__ */ z("div", {
			ref: c,
			className: "iro-chart-plot",
			style: { height: i },
			children: [
				p === 0 ? /* @__PURE__ */ R("div", {
					className: "iro-curve-chart-empty",
					children: "No values yet"
				}) : null,
				p > 0 && l > 0 ? /* @__PURE__ */ z("svg", {
					width: l,
					height: i,
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ R(Vn, {
							ticks: N,
							y: M,
							gutter: ua,
							width: ua + x,
							format: o
						}),
						ee.map((e) => /* @__PURE__ */ R("text", {
							className: "iro-chart-axis",
							x: j(e),
							y: sa + S + 17,
							textAnchor: "middle",
							children: aa(e)
						}, e)),
						/* @__PURE__ */ z("g", {
							className: "iro-chart-series",
							style: { color: a },
							children: [v ? /* @__PURE__ */ R("path", {
								className: "iro-chart-line iro-curve-chart-raw",
								d: te(d)
							}) : null, /* @__PURE__ */ R("path", {
								className: "iro-chart-line",
								d: te(f)
							})]
						}),
						h === null ? null : /* @__PURE__ */ z("g", {
							style: { color: a },
							children: [/* @__PURE__ */ R("line", {
								className: "iro-chart-crosshair",
								x1: j(u[h]),
								x2: j(u[h]),
								y1: sa,
								y2: sa + S
							}), /* @__PURE__ */ R("circle", {
								className: "iro-chart-dot",
								cx: j(u[h]),
								cy: M(f[h]),
								r: 4
							})]
						})
					]
				}) : null,
				p > 0 ? /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("div", {
					className: "iro-chart-hit",
					role: "img",
					"aria-label": `${e}, step ${aa(C)} to ${aa(w)}. Arrow keys read each step.`,
					tabIndex: 0,
					onPointerMove: ne,
					onPointerDown: ne,
					..._
				}), /* @__PURE__ */ R(Yn, {
					open: h !== null,
					x: h === null ? 0 : j(u[h]),
					y: sa,
					width: l,
					title: h === null ? "" : `Step ${aa(u[h])}`,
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
function ma({ width: t, height: n, shape: r = "block", className: i, style: a, ...o }) {
	return /* @__PURE__ */ R("span", {
		"aria-hidden": "true",
		"data-iro-animate": "pulse",
		"data-shape": r,
		className: e("iro-skeleton", i),
		style: {
			width: t,
			height: n,
			...a
		},
		...o
	});
}
// src/components/data-table/rows.ts
var ha = new Intl.Collator(void 0, {
	numeric: !0,
	sensitivity: "base"
}), ga = (e, t) => typeof e == "number" && typeof t == "number" ? e - t : ha.compare(String(e), String(t));
function _a(e, t, n) {
	let r = n === "asc" ? 1 : -1;
	return e.map((e, n) => ({
		row: e,
		index: n,
		key: t(e)
	})).sort((e, t) => ga(e.key, t.key) * r || e.index - t.index).map(({ row: e }) => e);
}
function va(e, t) {
	return e?.column === t ? e.direction === "asc" ? {
		column: t,
		direction: "desc"
	} : null : {
		column: t,
		direction: "asc"
	};
}
function ya(e, t, n, r, i = (e) => e) {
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
var ba = 5, xa = {
	asc: "ascending",
	desc: "descending"
};
function Sa(e, t, n) {
	let [r, i] = I(t);
	return [e === void 0 ? r : e, (e) => {
		i(e), n?.(e);
	}];
}
function Ca({ label: t, columns: n, rows: r, rowKey: i, rowLabel: a = i, sort: o, defaultSort: s = null, onSortChange: c, selectable: l = !1, selected: u, onSelectedChange: d, subRows: f, defaultExpanded: p = [], empty: m = "Nothing to show.", loading: h = !1, maxHeight: g, size: _ = "md", className: v, style: y, ...b }) {
	let [x, S] = Sa(o, s, c), [C, w] = Sa(u, [], d), [T, E] = I(() => new Set(p)), D = n.find(({ id: e }) => e === x?.column), O = ya(r, i, T, f, (e) => x && D?.sortValue ? _a(e, D.sortValue, x.direction) : e), k = r.map(i), A = new Set(C), j = k.filter((e) => A.has(e)).length, M = n.length + +!!l, N = n.some(({ footer: e }) => e !== void 0);
	function ee(e, t) {
		w(t ? [...C, e] : C.filter((t) => t !== e));
	}
	function te(e) {
		let t = C.filter((e) => !k.includes(e));
		w(e ? [...t, ...k] : t);
	}
	function ne(e) {
		let t = new Set(T);
		t.delete(e) || t.add(e), E(t);
	}
	let re;
	return re = h ? Array.from({ length: ba }, (e, t) => /* @__PURE__ */ z("tr", { children: [l ? /* @__PURE__ */ R("td", { className: "iro-data-table-check" }) : null, n.map((e) => /* @__PURE__ */ R("td", {
		"data-align": e.align,
		children: /* @__PURE__ */ R(ma, { width: e.align === "end" ? "50%" : "70%" })
	}, e.id))] }, t)) : O.length === 0 ? /* @__PURE__ */ R("tr", { children: /* @__PURE__ */ R("td", {
		className: "iro-data-table-empty",
		colSpan: M,
		children: m
	}) }) : O.map(({ row: e, key: t, depth: r, hasChildren: i, open: o }) => /* @__PURE__ */ z("tr", {
		"data-selected": A.has(t) || void 0,
		"data-depth": r || void 0,
		children: [l ? /* @__PURE__ */ R("td", {
			className: "iro-data-table-check",
			children: r === 0 ? /* @__PURE__ */ R(Qr, {
				"aria-label": `Select ${a(e)}`,
				checked: A.has(t),
				onCheckedChange: (e) => ee(t, e)
			}) : null
		}) : null, n.map((n, s) => /* @__PURE__ */ R("td", {
			"data-align": n.align,
			children: s === 0 && f ? /* @__PURE__ */ z("span", {
				className: "iro-data-table-tree",
				style: { "--depth": r },
				children: [i ? /* @__PURE__ */ R("button", {
					type: "button",
					className: "iro-data-table-toggle",
					"aria-expanded": o,
					"aria-label": `${o ? "Close" : "Open"} ${a(e)}`,
					onClick: () => ne(t),
					children: /* @__PURE__ */ R(q, {})
				}) : /* @__PURE__ */ R("span", { className: "iro-data-table-toggle" }), n.cell(e)]
			}) : n.cell(e)
		}, n.id))]
	}, t)), /* @__PURE__ */ R("div", {
		className: e("iro-data-table", v),
		"data-size": _,
		"data-scroll": g !== void 0 || void 0,
		style: {
			maxHeight: g,
			...y
		},
		...b,
		children: /* @__PURE__ */ z("table", {
			"aria-label": t,
			"aria-busy": h || void 0,
			children: [
				/* @__PURE__ */ R("thead", { children: /* @__PURE__ */ z("tr", { children: [l ? /* @__PURE__ */ R("th", {
					className: "iro-data-table-check",
					scope: "col",
					children: /* @__PURE__ */ R(Qr, {
						"aria-label": "Select all rows",
						checked: k.length > 0 && j === k.length,
						indeterminate: j > 0 && j < k.length,
						onCheckedChange: te
					})
				}) : null, n.map((e) => {
					let t = x?.column === e.id ? x.direction : null;
					return /* @__PURE__ */ R("th", {
						scope: "col",
						"data-align": e.align,
						style: { width: e.width },
						"aria-sort": e.sortValue ? t ? xa[t] : "none" : void 0,
						children: e.sortValue ? /* @__PURE__ */ z("button", {
							type: "button",
							className: "iro-data-table-sort",
							"data-sorted": t ?? void 0,
							onClick: () => S(va(x, e.id)),
							children: [e.header, /* @__PURE__ */ R("span", {
								className: "iro-data-table-sort-icon",
								children: R(t === "asc" ? mt : t === "desc" ? K : ht, {})
							})]
						}) : e.header
					}, e.id);
				})] }) }),
				/* @__PURE__ */ R("tbody", { children: re }),
				N && !h ? /* @__PURE__ */ R("tfoot", { children: /* @__PURE__ */ z("tr", { children: [l ? /* @__PURE__ */ R("td", { className: "iro-data-table-check" }) : null, n.map((e) => /* @__PURE__ */ R("td", {
					"data-align": e.align,
					children: e.footer
				}, e.id))] }) }) : null
			]
		})
	});
}
// src/components/date-picker/DatePicker.tsx
var wa = (e) => Gr(e, {
	day: "numeric",
	month: "short",
	year: "numeric"
});
function Ta({ value: t, onValueChange: n, placeholder: r = "Pick a day", format: i = wa, size: a = "md", disabled: o, invalid: s, id: c, className: l, "aria-label": u, ...d }) {
	let [f, p] = I(!1);
	return /* @__PURE__ */ R(ui, {
		open: f,
		onOpenChange: p,
		align: "start",
		className: "iro-date-picker-popup",
		trigger: /* @__PURE__ */ z("button", {
			type: "button",
			id: c,
			disabled: o,
			"aria-label": u ? `${u}: ${t ? i(t) : r ?? ""}` : void 0,
			"aria-invalid": s || void 0,
			"data-size": a,
			"data-invalid": s || void 0,
			className: e("iro-select", "iro-date-picker", l),
			children: [/* @__PURE__ */ R("span", {
				className: "iro-select-lead",
				children: /* @__PURE__ */ R(W, { icon: M })
			}), /* @__PURE__ */ R("span", {
				className: t ? "iro-select-value" : "iro-select-value iro-select-placeholder",
				children: t ? i(t) : r
			})]
		}),
		children: /* @__PURE__ */ R(Xr, {
			...d,
			value: t,
			onValueChange: (e) => {
				n(e), p(!1);
			}
		})
	});
}
// src/components/dialog/Dialog.tsx
function Ea({ title: t, description: n, children: r, footer: i, trigger: a, open: o, onOpenChange: s, size: c = "md", width: l, bare: u, "aria-label": d, closeLabel: f = "Close", className: p }) {
	let m = J(), h = l === void 0 ? void 0 : { "--dialog-width": typeof l == "number" ? `${l}px` : l };
	return /* @__PURE__ */ z(H.Root, {
		open: o,
		onOpenChange: s ? (e) => s(e) : void 0,
		children: [a ? /* @__PURE__ */ R(H.Trigger, { render: a }) : null, /* @__PURE__ */ z(H.Portal, {
			container: m,
			children: [/* @__PURE__ */ R(H.Backdrop, { className: "iro-dialog-backdrop" }), /* @__PURE__ */ z(H.Popup, {
				className: e("iro-dialog", p),
				"data-size": c,
				style: h,
				"aria-label": t ? void 0 : d,
				children: [
					t ? /* @__PURE__ */ z("header", {
						className: "iro-dialog-header",
						children: [
							/* @__PURE__ */ R(H.Title, {
								className: "iro-dialog-title",
								children: t
							}),
							/* @__PURE__ */ R(H.Close, { render: /* @__PURE__ */ R(X, {
								icon: /* @__PURE__ */ R(vt, {}),
								label: f,
								size: "sm",
								tooltip: !1
							}) }),
							n ? /* @__PURE__ */ R(H.Description, {
								className: "iro-dialog-description",
								children: n
							}) : null
						]
					}) : null,
					r ? /* @__PURE__ */ R("div", {
						className: "iro-dialog-body",
						"data-bare": u || void 0,
						children: r
					}) : null,
					i ? /* @__PURE__ */ R("footer", {
						className: "iro-dialog-footer",
						children: i
					}) : null
				]
			})]
		})]
	});
}
// src/components/divider/Divider.tsx
function Da({ orientation: t = "horizontal", className: n }) {
	return /* @__PURE__ */ R(Ye, {
		orientation: t,
		className: e("iro-divider", n)
	});
}
// src/components/donut-chart/DonutChart.tsx
var Oa = 2, ka = .12, Aa = 6;
function ja({ label: e, parts: t, centerLabel: n, centerValue: r, size: i = 160, legend: a = !0, format: o = cr, ...s }) {
	let { active: c, setActive: l, keys: u } = fr(t.length), d = t.reduce((e, t) => e + Math.max(t.value, 0), 0), f = t.map((e) => d > 0 ? Math.max(e.value, 0) / d : 0), p = t.map((e, t) => lr(t, e.color)), m = Math.round(i * ka), h = i / 2, g = (i - m) / 2, _ = f.filter((e) => e > 0).length > 1 ? Oa / (2 * Math.PI * g) : 0, v = f.map((e, t) => f.slice(0, t).reduce((e, t) => e + t, 0));
	function y(e) {
		let t = e.currentTarget.getBoundingClientRect(), n = e.clientX - t.left - h, r = e.clientY - t.top - h;
		if (Math.abs(Math.hypot(n, r) - g) > m / 2 + Aa) return l(null);
		let i = (Math.atan2(n, -r) / (2 * Math.PI) + 1) % 1, a = v.findIndex((e, t) => f[t] > 0 && i >= e && i < e + f[t]);
		l(a === -1 ? null : a);
	}
	return /* @__PURE__ */ R(Bn, {
		name: "donut-chart",
		label: e,
		legend: a ? t.map((e, t) => ({
			name: e.name,
			color: p[t],
			kind: "box",
			value: o(e.value),
			share: ur(f[t])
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
				ur(f[t])
			])
		},
		...s,
		children: /* @__PURE__ */ z("div", {
			className: "iro-donut-chart-ring",
			"data-active": c !== null || void 0,
			style: {
				width: i,
				height: i
			},
			children: [
				/* @__PURE__ */ R("svg", {
					width: i,
					height: i,
					"aria-hidden": "true",
					children: /* @__PURE__ */ R("g", {
						className: "iro-donut-chart-parts",
						children: t.map((e, t) => f[t] > _ ? /* @__PURE__ */ R("path", {
							className: "iro-donut-chart-part",
							"data-active": t === c || void 0,
							style: { color: p[t] },
							strokeWidth: m,
							d: qn(h, h, g, v[t] + _ / 2, v[t] + f[t] - _ / 2)
						}, t) : null)
					})
				}),
				/* @__PURE__ */ z("div", {
					className: "iro-donut-chart-center",
					role: "status",
					children: [/* @__PURE__ */ R("strong", { children: c === null ? r ?? o(d) : o(t[c].value) }), /* @__PURE__ */ R("span", { children: c === null ? n : `${t[c].name} · ${ur(f[c])}` })]
				}),
				/* @__PURE__ */ R("div", {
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
function Ma({ title: t, description: n, children: r, footer: i, trigger: a, open: o, onOpenChange: s, className: c }) {
	let l = J();
	return /* @__PURE__ */ z(Xe.Root, {
		swipeDirection: "down",
		open: o,
		onOpenChange: s ? (e) => s(e) : void 0,
		children: [a ? /* @__PURE__ */ R(Xe.Trigger, { render: a }) : null, /* @__PURE__ */ z(Xe.Portal, {
			container: l,
			children: [/* @__PURE__ */ R(Xe.Backdrop, { className: "iro-dialog-backdrop" }), /* @__PURE__ */ R(Xe.Viewport, {
				className: "iro-drawer-viewport",
				children: /* @__PURE__ */ z(Xe.Popup, {
					className: e("iro-drawer", c),
					children: [/* @__PURE__ */ R("span", {
						className: "iro-drawer-handle",
						"aria-hidden": "true"
					}), /* @__PURE__ */ z(Xe.Content, {
						className: "iro-drawer-content",
						children: [
							/* @__PURE__ */ R(Xe.Title, {
								className: "iro-drawer-title",
								children: t
							}),
							n ? /* @__PURE__ */ R(Xe.Description, {
								className: "iro-drawer-description",
								children: n
							}) : null,
							r ? /* @__PURE__ */ R("div", {
								className: "iro-drawer-body",
								children: r
							}) : null,
							i ? /* @__PURE__ */ R("footer", {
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
function Na(e) {
	return Array.from(e.dataTransfer.types).includes("Files");
}
function Pa({ onFiles: t, title: n, hint: r, icon: i = /* @__PURE__ */ R(wt, {}), multiple: a, accept: o, disabled: s, compact: c, iconOnly: l, className: u }) {
	let d = l && typeof n == "string" ? n : void 0, [f, p] = I(!1), m = F(null), h = (e) => {
		let n = Array.from(e ?? []);
		n.length && t(a ? n : n.slice(0, 1));
	};
	return /* @__PURE__ */ z("button", {
		type: "button",
		disabled: s,
		"data-over": f || void 0,
		"data-compact": c || void 0,
		"data-icon-only": l || void 0,
		"aria-label": d,
		title: d,
		className: e("iro-drop-zone", u),
		onClick: () => m.current?.click(),
		onDragOver: (e) => {
			!s && Na(e) && (e.preventDefault(), p(!0));
		},
		onDragLeave: (e) => {
			e.currentTarget.contains(e.relatedTarget) || p(!1);
		},
		onDrop: (e) => {
			!s && Na(e) && (e.preventDefault(), p(!1), h(e.dataTransfer.files));
		},
		children: [
			/* @__PURE__ */ R("input", {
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
			/* @__PURE__ */ R("span", {
				className: "iro-drop-zone-icon",
				children: i
			}),
			l ? null : /* @__PURE__ */ R("span", {
				className: "iro-drop-zone-title",
				children: n
			}),
			r && !l ? /* @__PURE__ */ R("span", {
				className: "iro-drop-zone-hint",
				children: r
			}) : null
		]
	});
}
// src/components/empty-state/EmptyState.tsx
function Fa({ title: t, icon: n, action: r, tone: i = "neutral", className: a, children: o, ...s }) {
	return /* @__PURE__ */ z("div", {
		className: e("iro-empty", a),
		"data-tone": i,
		...s,
		children: [
			n ? /* @__PURE__ */ R("span", {
				className: "iro-empty-icon",
				children: n
			}) : null,
			/* @__PURE__ */ R("strong", {
				className: "iro-empty-title",
				children: t
			}),
			o ? /* @__PURE__ */ R("p", {
				className: "iro-empty-text",
				children: o
			}) : null,
			r ? /* @__PURE__ */ R("div", {
				className: "iro-empty-action",
				children: r
			}) : null
		]
	});
}
// src/components/environment-variables/names.ts
var Ia = /^[A-Za-z_][A-Za-z0-9_]*$/;
function La(e, t) {
	return e ? Ia.test(e) ? t.includes(e) ? `${e} is already set.` : null : "Use letters, digits and _, not starting with a digit." : "Enter a name.";
}
// src/components/environment-variables/EnvironmentVariables.tsx
var Ra = "•".repeat(12);
function za({ taken: e, onAdd: t }) {
	let [n, r] = I(""), [i, a] = I(""), [o, s] = I(!1), [c, l] = I(null), u = () => {
		let c = La(n.trim(), e);
		l(c), c || (t({
			name: n.trim(),
			value: i,
			secret: o
		}), r(""), a(""), s(!1));
	}, d = (e) => {
		e.key === "Enter" && u();
	};
	return /* @__PURE__ */ z("div", {
		className: "iro-env-vars-add",
		children: [
			/* @__PURE__ */ R(di, {
				size: "sm",
				"aria-label": "New variable name",
				placeholder: "NAME",
				value: n,
				invalid: !!c,
				spellCheck: !1,
				onChange: (e) => r(e.currentTarget.value),
				onKeyDown: d
			}),
			/* @__PURE__ */ R(di, {
				size: "sm",
				"aria-label": "New variable value",
				placeholder: "value",
				type: o ? "password" : "text",
				autoComplete: "off",
				value: i,
				onChange: (e) => a(e.currentTarget.value),
				onKeyDown: d
			}),
			/* @__PURE__ */ R(Qr, {
				label: "Secret",
				checked: o,
				onCheckedChange: s
			}),
			/* @__PURE__ */ R(Y, {
				size: "sm",
				onClick: u,
				children: "Add"
			}),
			c ? /* @__PURE__ */ R("p", {
				className: "iro-env-vars-problem",
				role: "alert",
				children: c
			}) : null
		]
	});
}
function Ba({ variables: t, onChange: n, title: r, revealLabel: i = "Show values", className: a }) {
	let [o, s] = I(!1), [c, l] = I([]), u = t.some((e) => e.secret), d = (e, r) => n?.(t.map((t) => t.name === e ? {
		...t,
		value: r
	} : t));
	return /* @__PURE__ */ z("section", {
		"data-editable": n ? !0 : void 0,
		className: e("iro-env-vars", a),
		children: [
			r || u ? /* @__PURE__ */ z("header", {
				className: "iro-env-vars-head",
				children: [r ? /* @__PURE__ */ R("span", {
					className: "iro-env-vars-title",
					children: r
				}) : null, u ? /* @__PURE__ */ R(si, {
					size: "sm",
					label: i,
					checked: o,
					onCheckedChange: s
				}) : null]
			}) : null,
			/* @__PURE__ */ R("dl", {
				className: "iro-env-vars-list",
				children: t.map(({ name: e, value: r, secret: i }) => {
					let a = i && !o && !c.includes(e), s = i && !o ? /* @__PURE__ */ R(X, {
						size: "sm",
						icon: R(a ? Pt : Ft, {}),
						label: `${a ? "Show" : "Hide"} ${e}`,
						onClick: () => l(a ? [...c, e] : c.filter((t) => t !== e))
					}) : null;
					return /* @__PURE__ */ z("div", {
						className: "iro-env-var",
						children: [/* @__PURE__ */ R("dt", {
							className: "iro-env-var-name",
							children: e
						}), /* @__PURE__ */ z("dd", {
							className: "iro-env-var-value",
							"data-hidden": a || void 0,
							children: [
								n ? /* @__PURE__ */ R(di, {
									size: "sm",
									"aria-label": `Value of ${e}`,
									type: a ? "password" : "text",
									autoComplete: "off",
									spellCheck: !1,
									value: r,
									end: s,
									onChange: (t) => d(e, t.currentTarget.value)
								}) : /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("span", { children: a ? Ra : r }), s] }),
								/* @__PURE__ */ R(ii, {
									text: r,
									label: `Copy ${e}`
								}),
								n ? /* @__PURE__ */ R(X, {
									size: "sm",
									icon: /* @__PURE__ */ R(_t, {}),
									label: `Remove ${e}`,
									onClick: () => n(t.filter((t) => t.name !== e))
								}) : null
							]
						})]
					}, e);
				})
			}),
			n ? /* @__PURE__ */ R(za, {
				taken: t.map((e) => e.name),
				onAdd: (e) => n([...t, e])
			}) : null
		]
	});
}
// src/components/fallback-face/FallbackFace.tsx
function Va({ icon: t, color: n = "blue", className: r, style: i, ...a }) {
	return /* @__PURE__ */ R("div", {
		"aria-hidden": "true",
		className: e("iro-fallback-face", r),
		style: {
			"--face-color": `var(--iro-${n})`,
			"--face-ink": `var(--iro-${n}-ink)`,
			...i
		},
		...a,
		children: /* @__PURE__ */ R("span", {
			className: "iro-fallback-face-tile",
			children: t
		})
	});
}
// src/components/field/Field.tsx
function Ha({ label: t, hint: n, error: r, layout: i = "top", labelWidth: a, action: o, disabled: s, className: c, style: l, children: u, ...d }) {
	let f = typeof a == "number" ? `${a}px` : a, p = /* @__PURE__ */ R(Be.Label, {
		className: "iro-field-label",
		children: t
	});
	return /* @__PURE__ */ z(Be.Root, {
		disabled: s,
		invalid: r ? !0 : void 0,
		"data-layout": i,
		className: e("iro-field", c),
		style: f ? {
			...l,
			"--field-label-width": f
		} : l,
		...d,
		children: [o ? /* @__PURE__ */ z("div", {
			className: "iro-field-head",
			children: [p, o]
		}) : p, /* @__PURE__ */ z("div", {
			className: "iro-field-body",
			children: [u, r ? /* @__PURE__ */ z(Be.Error, {
				match: !0,
				className: "iro-field-error",
				children: [/* @__PURE__ */ R(Ct, {}), r]
			}) : n ? /* @__PURE__ */ R(Be.Description, {
				className: "iro-field-hint",
				children: n
			}) : null]
		})]
	});
}
// src/components/tree-row/TreeRow.tsx
function Ua({ label: t, depth: n = 0, icon: r, open: i, selected: a, dirty: o, meta: s, actions: c, onClick: l, onToggle: u, onContextMenu: d, size: f = "md", buttonProps: p, className: m }) {
	let h = i !== void 0;
	return /* @__PURE__ */ z("div", {
		"data-size": f,
		"data-selected": a || void 0,
		className: e("iro-tree-row", m),
		style: { "--tree-depth": n },
		children: [/* @__PURE__ */ z("button", {
			type: "button",
			className: "iro-tree-row-main",
			"aria-expanded": h ? i : void 0,
			"aria-current": a || void 0,
			onClick: h ? u ?? l : l,
			onContextMenu: d,
			...p,
			children: [
				/* @__PURE__ */ R("span", {
					className: "iro-tree-row-chevron",
					"data-open": i || void 0,
					children: h ? /* @__PURE__ */ R(q, {}) : null
				}),
				r ? /* @__PURE__ */ R("span", {
					className: "iro-tree-row-icon",
					children: r
				}) : null,
				/* @__PURE__ */ R("span", {
					className: "iro-tree-row-label",
					children: t
				}),
				o ? /* @__PURE__ */ R("span", {
					className: "iro-tree-row-dirty",
					role: "img",
					title: "Unsaved changes",
					"aria-label": "Unsaved changes"
				}) : null,
				s ? /* @__PURE__ */ R("span", {
					className: "iro-tree-row-meta",
					children: s
				}) : null
			]
		}), c ? /* @__PURE__ */ R("span", {
			className: "iro-tree-row-actions",
			children: c
		}) : null]
	});
}
// src/components/file-tree/keys.ts
function Wa(e, t, n) {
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
var Ga = (e) => [...e].sort((e, t) => Number(!e.children) - Number(!t.children) || e.name.localeCompare(t.name));
function Ka(e, t, n = "", r = 0) {
	return Ga(e).flatMap((e) => {
		let i = n ? `${n}/${e.name}` : e.name, a = e.children ? t.has(i) : void 0, o = {
			node: e,
			path: i,
			depth: r,
			open: a
		};
		return a && e.children ? [o, ...Ka(e.children, t, i, r + 1)] : [o];
	});
}
function qa({ nodes: t, selected: n, onSelect: r, open: i, onOpenChange: a, defaultOpen: o = [], label: s = "Files", className: c }) {
	let [u, d] = I(o), [f, p] = I(), m = F(/* @__PURE__ */ new Map()), h = new Set(i ?? u), g = Ka(t, h), _ = g.map((e) => e.path), v = [f, n].find((e) => e && _.includes(e)) ?? _[0], y = (e, t) => {
		if (h.has(e) === t) return;
		let n = t ? [...h, e] : [...h].filter((t) => t !== e);
		d(n), a?.(n);
	}, b = (e, t) => {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		let n = Wa(g.map((e) => ({
			depth: e.depth,
			open: e.open,
			label: e.node.name
		})), t, e.key);
		if (!n) return;
		e.preventDefault();
		let r = g[n.index].path;
		n.type === "focus" ? m.current.get(r)?.focus() : y(r, n.type === "open");
	};
	return /* @__PURE__ */ R("div", {
		role: "tree",
		"aria-label": s,
		className: e("iro-file-tree", c),
		children: g.map((e, t) => {
			let i = e.open !== void 0;
			return /* @__PURE__ */ R(Ua, {
				label: e.node.name,
				depth: e.depth,
				icon: e.node.icon ?? /* @__PURE__ */ R(W, {
					icon: i ? e.open ? C : l : ae,
					size: "1em"
				}),
				open: e.open,
				selected: !i && e.path === n,
				dirty: e.node.dirty,
				meta: e.node.meta,
				onClick: () => i ? y(e.path, !e.open) : r?.(e.path, e.node),
				buttonProps: {
					ref: (t) => {
						t ? m.current.set(e.path, t) : m.current.delete(e.path);
					},
					role: "treeitem",
					"aria-level": e.depth + 1,
					"aria-selected": i ? void 0 : e.path === n,
					"aria-current": void 0,
					tabIndex: e.path === v ? 0 : -1,
					onFocus: () => p(e.path),
					onKeyDown: (e) => b(e, t)
				}
			}, e.path);
		})
	});
}
// src/components/floating-bar/FloatingBar.tsx
function Ja({ inline: t = !1, className: n, ...r }) {
	let i = J(), a = /* @__PURE__ */ R("div", {
		"data-inline": t || void 0,
		className: e("iro-floating-bar", n),
		...r
	});
	return t || !i ? a : Ze(a, i);
}
// src/components/image/useSharp.ts
function Ya(e, t, n) {
	return e.width * t > n.width || e.height * t > n.height;
}
function Xa(e, t, n) {
	let [r, i] = I(null), a = n?.width ?? null, o = n?.height ?? null;
	return P(() => {
		let n = t.current;
		if (!n || !e || a === null || o === null || !Ya({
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
function Za({ src: t, alt: n, ratio: r, fit: i = "cover", caption: a, fallback: o, preview: s, onLoad: c, onError: l, className: u, style: d, ...f }) {
	let [p, m] = I("loading"), h = s ?? t, [g, _] = I(h);
	h !== g && (_(h), m("loading"));
	let v = F(null), [y, b] = I(null), x = Xa(s ? t : void 0, v, y?.src === s ? y : null);
	return /* @__PURE__ */ z("figure", {
		"data-state": p,
		"data-fit": i,
		"data-ratio": r !== void 0 || void 0,
		"data-preview": s ? "" : void 0,
		className: e("iro-image", u),
		style: {
			"--image-ratio": r,
			...d
		},
		children: [/* @__PURE__ */ z("div", {
			ref: v,
			className: "iro-image-frame",
			children: [
				p === "loading" && !s ? /* @__PURE__ */ R(ma, { className: "iro-image-placeholder" }) : null,
				p === "failed" ? /* @__PURE__ */ R("div", {
					className: "iro-image-failed",
					role: "img",
					"aria-label": n,
					children: o ?? /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R(Lt, {}), /* @__PURE__ */ R("span", { children: n })] })
				}) : /* @__PURE__ */ R("img", {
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
				x && p === "loaded" ? /* @__PURE__ */ R("img", {
					src: t,
					alt: "",
					"aria-hidden": "true",
					draggable: !1,
					className: "iro-image-sharp"
				}) : null
			]
		}), a ? /* @__PURE__ */ R("figcaption", {
			className: "iro-image-caption",
			children: a
		}) : null]
	});
}
function Qa(e, t, n, r) {
	if (e <= 0) return null;
	let i = Math.min(Math.max(Math.floor(t / r), 0), e - 1), a = Math.min(Math.max(Math.ceil((t + n) / r) - 1, i), e - 1);
	return [Math.max(i - 8, 0), Math.min(a + 8, e - 1)];
}
function $a(e, t, n, r, i, a) {
	let o = e * i, s = o + i, c = (e) => Math.min(Math.max(e, 0), Math.max(a, 0));
	return s >= n + r ? e === t - 1 ? c(a) : c(s - r) : o <= n ? c(o) : null;
}
// src/components/image-strip/ImageStrip.tsx
var eo = (e) => e instanceof HTMLElement && (e.isContentEditable || e.tagName === "INPUT" || e.tagName === "TEXTAREA");
function to({ count: t, index: n, onIndexChange: r, renderTile: i, tileLabel: a, tileTitle: o, onTileAuxClick: s, tileClassName: c, tile: l = {
	width: 64,
	height: 64
}, keys: u = !1, previousLabel: d = "Previous image", nextLabel: f = "Next image", className: p, style: m, ...h }) {
	let g = F(null), [_, v] = I({
		scroll: 0,
		width: 0
	}), y = l.width + 6;
	Pe(() => {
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
	}, []), P(() => {
		let e = g.current;
		if (!e || n < 0 || n >= t) return;
		let r = $a(n, t, e.scrollLeft, e.clientWidth, y, e.scrollWidth - e.clientWidth);
		r !== null && (e.scrollLeft = r);
	}, [
		n,
		t,
		y
	]);
	let b = (e) => {
		t > 0 && r((n + e + t) % t);
	}, x = F(b);
	x.current = b, P(() => {
		let e = g.current;
		if (!e) return;
		let t = (t) => {
			Math.abs(t.deltaY) <= Math.abs(t.deltaX) || e.scrollWidth <= e.clientWidth || (t.preventDefault(), e.scrollLeft += t.deltaMode === 1 ? t.deltaY * 16 : t.deltaY);
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, []), P(() => {
		if (!u) return;
		let e = (e) => {
			e.key !== "ArrowLeft" && e.key !== "ArrowRight" || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || eo(e.target) || document.querySelector("[role=dialog], [role=menu], [role=listbox]") || g.current?.checkVisibility() && (e.preventDefault(), x.current(e.key === "ArrowLeft" ? -1 : 1));
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [u]);
	let S = Qa(t, _.scroll, _.width, y), C = S ? Array.from({ length: S[1] - S[0] + 1 }, (e, t) => S[0] + t) : [];
	return /* @__PURE__ */ z("div", {
		className: e("iro-image-strip", p),
		style: {
			height: l.height,
			...m
		},
		...h,
		children: [
			/* @__PURE__ */ R(X, {
				icon: /* @__PURE__ */ R(pt, {}),
				label: d,
				size: "tall",
				variant: "secondary",
				disabled: t < 2,
				onClick: () => b(-1)
			}),
			/* @__PURE__ */ R("div", {
				ref: g,
				className: "iro-image-strip-scroller",
				children: /* @__PURE__ */ R("div", {
					className: "iro-image-strip-track",
					style: {
						width: Math.max(0, t * y - 6),
						height: l.height
					},
					children: C.map((t) => {
						let u = t === n;
						return /* @__PURE__ */ R("button", {
							type: "button",
							tabIndex: -1,
							onMouseDown: (e) => e.preventDefault(),
							onClick: () => r(t),
							onAuxClick: s ? (e) => s(t, e) : void 0,
							"aria-label": a(t),
							"aria-pressed": u,
							title: o?.(t),
							className: e("iro-image-strip-tile", c?.(t) || void 0),
							style: {
								left: t * y,
								width: l.width,
								height: l.height
							},
							children: i(t, u)
						}, t);
					})
				})
			}),
			/* @__PURE__ */ R(X, {
				icon: /* @__PURE__ */ R(q, {}),
				label: f,
				size: "tall",
				variant: "secondary",
				disabled: t < 2,
				onClick: () => b(1)
			})
		]
	});
}
// src/components/veil/Veil.tsx
function no({ active: t, children: n, label: r = "NSFW", compact: i, onReveal: a, className: o }) {
	let [s, c] = I(!1), [l, u] = I(t);
	l !== t && (u(t), c(!1));
	let d = t && !s;
	return /* @__PURE__ */ z("div", {
		"data-veiled": d || void 0,
		className: e("iro-veil", o),
		children: [/* @__PURE__ */ R("div", {
			className: "iro-veil-content",
			"aria-hidden": d || void 0,
			children: n
		}), d ? /* @__PURE__ */ z("button", {
			type: "button",
			className: "iro-veil-cover",
			"aria-label": i ? `${r}: click to reveal` : void 0,
			onClick: (e) => {
				e.stopPropagation(), e.preventDefault(), c(!0), a?.();
			},
			children: [/* @__PURE__ */ z("span", {
				className: "iro-veil-tag",
				children: [/* @__PURE__ */ R(Ft, {}), r]
			}), i ? null : /* @__PURE__ */ R("span", {
				className: "iro-veil-hint",
				children: " Click to reveal"
			})]
		}) : null]
	});
}
// src/components/image-carousel/ImageCarousel.tsx
function ro({ image: e, fade: t }) {
	let n = F(null), [r, i] = I(null), a = Xa(e.full, n, r?.src === e.thumb ? r : null);
	return /* @__PURE__ */ z("span", {
		ref: n,
		className: "iro-image-carousel-picture",
		"data-fade": t || void 0,
		children: [/* @__PURE__ */ R("img", {
			src: e.thumb,
			alt: "",
			decoding: "async",
			draggable: !1,
			onLoad: (t) => i({
				src: e.thumb,
				width: t.currentTarget.naturalWidth,
				height: t.currentTarget.naturalHeight
			})
		}), a ? /* @__PURE__ */ R("img", {
			src: e.full,
			alt: "",
			"aria-hidden": "true",
			draggable: !1
		}) : null]
	});
}
function io({ images: t, label: n, blurNsfw: r = !0, ratio: i = 4 / 5, empty: a, onIndexChange: o, previousLabel: s = "Previous image", nextLabel: c = "Next image", className: l, style: u, ...d }) {
	let [f, p] = I(0), [m, h] = I(() => /* @__PURE__ */ new Set()), [g, _] = I(r);
	g !== r && (_(r), h(/* @__PURE__ */ new Set()));
	let [v, y] = I(t);
	v !== t && (y(t), p(0), h(/* @__PURE__ */ new Set()));
	let b = t.length, x = Math.max(0, Math.min(f, b - 1)), S = t[x], [C] = I(S?.full);
	P(() => o?.(x), [x, o]);
	let w = (e) => {
		b > 0 && p((t) => (t + e + b) % b);
	}, T = (e) => !!(t[e]?.nsfw && r && !m.has(e)), E = { "--image-carousel-ratio": i };
	return S ? /* @__PURE__ */ z("div", {
		className: e("iro-image-carousel", l),
		style: {
			...E,
			...u
		},
		...d,
		children: [/* @__PURE__ */ z("section", {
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
				/* @__PURE__ */ R(no, {
					active: T(x),
					onReveal: () => h((e) => new Set(e).add(x)),
					children: /* @__PURE__ */ R(ro, {
						image: S,
						fade: S.full !== C
					}, S.full)
				}, x),
				b > 1 ? /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R(X, {
					icon: /* @__PURE__ */ R(pt, {}),
					label: s,
					variant: "secondary",
					size: "sm",
					className: "iro-image-carousel-step",
					"data-side": "previous",
					onClick: () => w(-1)
				}), /* @__PURE__ */ R(X, {
					icon: /* @__PURE__ */ R(q, {}),
					label: c,
					variant: "secondary",
					size: "sm",
					className: "iro-image-carousel-step",
					"data-side": "next",
					onClick: () => w(1)
				})] }) : null,
				/* @__PURE__ */ z("div", {
					className: "iro-image-carousel-bar",
					children: [S.video ? /* @__PURE__ */ z("span", {
						className: "iro-image-carousel-video",
						children: [/* @__PURE__ */ R(Ut, {}), "Video · first frame"]
					}) : null, /* @__PURE__ */ z("span", {
						className: "iro-image-carousel-count",
						children: [
							x + 1,
							" / ",
							b
						]
					})]
				})
			]
		}), b > 1 ? /* @__PURE__ */ R(to, {
			count: b,
			index: x,
			onIndexChange: p,
			tile: {
				width: 44,
				height: 56
			},
			tileLabel: (e) => `Image ${e + 1}${t[e]?.nsfw ? " (NSFW)" : ""}`,
			renderTile: (e) => {
				let n = t[e];
				return n ? /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("img", {
					src: n.thumb,
					alt: "",
					loading: "lazy",
					decoding: "async",
					"data-veiled": T(e) || void 0
				}), n.video ? /* @__PURE__ */ R("span", {
					className: "iro-image-carousel-tile-play",
					children: /* @__PURE__ */ R(Ut, {})
				}) : null] }) : null;
			}
		}) : null]
	}) : /* @__PURE__ */ R("div", {
		className: e("iro-image-carousel-empty", l),
		style: {
			...E,
			...u
		},
		...d,
		children: a
	});
}
// src/components/image-compare/ImageCompare.tsx
var ao = (e) => Math.min(Math.max(e, 0), 100);
function oo({ a: e, b: t }) {
	let [n, r] = I(!1), i = n ? t : e;
	return /* @__PURE__ */ z("button", {
		type: "button",
		className: "iro-image-compare-flip",
		onClick: () => r((e) => !e),
		children: [
			/* @__PURE__ */ R("img", {
				src: e.src,
				alt: "",
				draggable: !1,
				"data-hidden": n || void 0
			}),
			/* @__PURE__ */ R("img", {
				src: t.src,
				alt: "",
				draggable: !1,
				"data-hidden": !n || void 0
			}),
			/* @__PURE__ */ R("span", {
				className: "iro-image-compare-tag",
				children: i.label
			}),
			/* @__PURE__ */ R("span", {
				className: "iro-image-compare-tag",
				"data-end": "",
				children: "Click to switch"
			})
		]
	});
}
function so({ a: e, b: t, handleLabel: n }) {
	let r = F(null), [i, a] = I(50), o = (e) => {
		let t = r.current?.getBoundingClientRect();
		t && a(ao((e.clientX - t.left) / t.width * 100));
	};
	return /* @__PURE__ */ z("div", {
		ref: r,
		className: "iro-image-compare-slider",
		onPointerDown: (e) => {
			e.currentTarget.setPointerCapture(e.pointerId), o(e);
		},
		onPointerMove: (e) => {
			e.currentTarget.hasPointerCapture(e.pointerId) && o(e);
		},
		children: [
			/* @__PURE__ */ R("img", {
				src: t.src,
				alt: t.label,
				draggable: !1
			}),
			/* @__PURE__ */ R("img", {
				src: e.src,
				alt: e.label,
				draggable: !1,
				style: { clipPath: `inset(0 ${100 - i}% 0 0)` }
			}),
			/* @__PURE__ */ z("div", {
				role: "slider",
				tabIndex: 0,
				"aria-label": n,
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				"aria-valuenow": Math.round(i),
				onKeyDown: (e) => {
					let t = e.shiftKey ? 10 : 2;
					if (e.key === "ArrowLeft") a((e) => ao(e - t));
					else if (e.key === "ArrowRight") a((e) => ao(e + t));
					else if (e.key === "Home") a(0);
					else if (e.key === "End") a(100);
					else return;
					e.preventDefault();
				},
				className: "iro-image-compare-handle",
				style: { left: `${i}%` },
				children: [/* @__PURE__ */ R("span", { className: "iro-image-compare-line" }), /* @__PURE__ */ R("span", {
					className: "iro-image-compare-grip",
					children: /* @__PURE__ */ R(W, {
						icon: h,
						size: 12
					})
				})]
			}),
			/* @__PURE__ */ R("span", {
				className: "iro-image-compare-tag",
				children: e.label
			}),
			/* @__PURE__ */ R("span", {
				className: "iro-image-compare-tag",
				"data-end": "",
				children: t.label
			})
		]
	});
}
function co({ a: t, b: n, mode: r, handleLabel: i = "Where the images meet", className: a, ...o }) {
	return /* @__PURE__ */ R("div", {
		"data-mode": r,
		className: e("iro-image-compare", a),
		...o,
		children: r === "side" ? /* @__PURE__ */ R("div", {
			className: "iro-image-compare-side",
			children: [t, n].map((e) => /* @__PURE__ */ z("div", {
				className: "iro-image-compare-cell",
				children: [/* @__PURE__ */ R("img", {
					src: e.src,
					alt: e.label,
					draggable: !1
				}), /* @__PURE__ */ R("span", {
					className: "iro-image-compare-tag",
					children: e.label
				})]
			}, e.src))
		}) : r === "flip" ? /* @__PURE__ */ R(oo, {
			a: t,
			b: n
		}) : /* @__PURE__ */ R(so, {
			a: t,
			b: n,
			handleLabel: i
		})
	});
}
// src/components/segmented/Segmented.tsx
function lo({ options: t, value: n, onValueChange: r, size: i = "md", full: a = !1, disabled: o, className: s, "aria-label": c }) {
	let l = F(null), [u, d] = I(null);
	return Pe(() => {
		let e = l.current;
		if (!e) return;
		let t = () => {
			let t = e.querySelector(".iro-segmented-option[data-checked]");
			d(t ? {
				x: t.offsetLeft,
				width: t.offsetWidth
			} : null);
		};
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [n]), /* @__PURE__ */ z($e, {
		ref: l,
		value: n,
		onValueChange: (e) => r(e),
		disabled: o,
		"aria-label": c,
		"data-size": i,
		"data-full": a || void 0,
		className: e("iro-segmented", s),
		children: [u ? /* @__PURE__ */ R("span", {
			className: "iro-segmented-thumb",
			style: {
				width: u.width,
				transform: `translateX(${u.x}px)`
			},
			"aria-hidden": "true"
		}) : null, t.map((e) => /* @__PURE__ */ z(Qe.Root, {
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
var uo = [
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
], fo = {
	flip: "Click the image (or press Space) to switch between them and see what changes.",
	slider: "Drag the line, or move it with ← →.",
	side: "A on the left, B on the right."
};
function po({ a: e, b: t, trigger: n, open: r, onOpenChange: i, title: a = "Compare two images" }) {
	let [o, s] = I("flip");
	return /* @__PURE__ */ R(Ea, {
		trigger: n,
		open: r,
		onOpenChange: i,
		title: a,
		width: 1200,
		children: /* @__PURE__ */ z("div", {
			className: "iro-image-compare-dialog",
			children: [
				/* @__PURE__ */ R(lo, {
					size: "sm",
					"aria-label": "How to compare",
					options: uo,
					value: o,
					onValueChange: s
				}),
				/* @__PURE__ */ R(co, {
					mode: o,
					a: e,
					b: t,
					className: "iro-image-compare-dialog-box"
				}),
				/* @__PURE__ */ R("p", {
					className: "iro-image-compare-hint",
					children: fo[o]
				})
			]
		})
	});
}
// src/components/image-framer/frame.ts
function mo(e, t, n) {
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
function ho(e, t, n) {
	let r = mo(e, t, n);
	return {
		width: Math.abs(t.width - r.width) / 2,
		height: Math.abs(t.height - r.height) / 2
	};
}
// src/components/image-framer/ImageFramer.tsx
var go = (e, t, n) => Math.min(n, Math.max(t, e)), _o = (e, t) => `${e / t * 100}%`;
function vo({ src: t, alt: n, image: r, canvas: i, frame: a, onChange: o, overlay: s, fill: c, maxHeight: l = 300, className: u, style: d, ...f }) {
	let p = F(null), m = F(null), [h, g] = I(null), _ = h ?? a, v = mo(r, i, _), y = ho(r, i, _), b = _.resize !== "stretch" && (y.width > .5 || y.height > .5), x = (e, t, n) => {
		let a = ho(r, i, e);
		return {
			...e,
			x: a.width > .5 ? go(e.x + t / a.width, -1, 1) : e.x,
			y: a.height > .5 ? go(e.y + n / a.height, -1, 1) : e.y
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
	return /* @__PURE__ */ z("div", {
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
				zoom: go(a.zoom + .1, 1, 4)
			});
			else if (e.key === "-" && a.resize !== "stretch") o({
				...a,
				zoom: go(a.zoom - .1, 1, 4)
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
		className: e("iro-image-framer", u),
		style: {
			aspectRatio: `${i.width} / ${i.height}`,
			width: `min(100%, ${l * i.width / i.height}px)`,
			...c ? { background: c } : null,
			...d
		},
		...f,
		children: [/* @__PURE__ */ z("div", {
			className: "iro-image-framer-picture",
			style: {
				left: _o(v.left, i.width),
				top: _o(v.top, i.height),
				width: _o(v.width, i.width),
				height: _o(v.height, i.height)
			},
			children: [/* @__PURE__ */ R("img", {
				src: t,
				alt: n,
				draggable: !1
			}), s]
		}), /* @__PURE__ */ z("div", {
			"aria-hidden": "true",
			className: "iro-image-framer-grid",
			children: [[1, 2].map((e) => /* @__PURE__ */ R("span", {
				"data-axis": "x",
				style: { left: `${e * 100 / 3}%` }
			}, `v${e}`)), [1, 2].map((e) => /* @__PURE__ */ R("span", {
				"data-axis": "y",
				style: { top: `${e * 100 / 3}%` }
			}, `h${e}`))]
		})]
	});
}
// src/components/inherit-field/InheritField.tsx
function yo({ inherited: t, overridden: n, onOverriddenChange: r, baseLabel: i = "Base", customLabel: a = "Custom", className: o, children: s, ...c }) {
	return /* @__PURE__ */ R(Ha, {
		className: e("iro-inherit-field", o),
		action: /* @__PURE__ */ z("button", {
			type: "button",
			className: "iro-inherit-field-link",
			"data-overridden": n || void 0,
			title: n ? "Use the base value again" : "Set a value of its own",
			onClick: () => r(!n),
			children: [R(n ? zt : Rt, {}), n ? a : i]
		}),
		...c,
		children: n ? s : /* @__PURE__ */ R("div", {
			className: "iro-inherit-field-value",
			children: t
		})
	});
}
// src/components/inline-input/InlineInput.tsx
function bo({ muted: t, mono: n, size: r = "md", variant: i = "inline", className: a, ...o }) {
	return /* @__PURE__ */ R("input", {
		spellCheck: !1,
		"data-muted": t || void 0,
		"data-mono": n || void 0,
		"data-size": r,
		"data-variant": i,
		className: e("iro-inline-input", a),
		...o
	});
}
// src/components/lightbox/zoom.ts
var xo = {
	scale: 1,
	x: 0,
	y: 0
};
function So(e, t, n, r) {
	let i = Math.min(Math.max(e.scale * Math.exp(-t * .002), 1), 8);
	return i === 1 ? xo : {
		scale: i,
		x: n - (n - e.x) * i / e.scale,
		y: r - (r - e.y) * i / e.scale
	};
}
function Co(e, t, n) {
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
function wo(e, t) {
	let [n, r] = I(xo), [i, a] = I(!1), o = F({
		view: n,
		elsewhere: t
	});
	o.current = {
		view: n,
		elsewhere: t
	};
	let s = F(null), c = Ae((t) => {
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
			r(So(i, t.deltaY, t.clientX - c, t.clientY - l));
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
			onDoubleClick: () => r(xo)
		},
		style: { transform: `translate(${n.x}px, ${n.y}px) scale(${n.scale})` }
	};
}
// src/components/lightbox/Lightbox.tsx
function To(e, t) {
	let n = e.width ?? 1, r = e.height ?? 1, i = Math.min(1, t.width / n, t.height / r);
	return {
		width: n * i,
		height: r * i
	};
}
function Eo({ images: t, trigger: n, open: r, onOpenChange: i, index: a, onIndexChange: o, defaultIndex: s = 0, actions: c, onOpenTab: l, closeLabel: u = "Close", previousLabel: d = "Previous", nextLabel: f = "Next", className: p }) {
	let m = J(), [h, g] = I(!1), _ = r ?? h, [v, y] = I(s), b = t.length, x = Math.min(a ?? v, b - 1), S = t[x], C = F({
		current: x,
		carry: 0
	});
	C.current.current = x;
	let w = (e) => {
		let t = (C.current.current + e + b) % b;
		C.current.current = t, y(t), o?.(t);
	}, T = F(null), E = wo(T, (e) => {
		if (b < 2) return;
		let t = Co(e.deltaY || e.deltaX, e.deltaMode !== 0, C.current.carry);
		C.current.carry = t.carry, t.dir && w(t.dir);
	}), [D, O] = I(x);
	D !== x && (O(x), E.setView(xo));
	let [k, A] = I({
		width: 0,
		height: 0
	}), j = Ae((e) => {
		if (!e) return;
		let t = () => A({
			width: e.clientWidth,
			height: e.clientHeight
		});
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []), M = !!(S?.preview && S.width && S.height && !S.video), N = _ && M ? S?.src : void 0, [ee, te] = I(null);
	P(() => {
		if (!N) return;
		let e = !0, t = new window.Image();
		t.decoding = "async", t.src = N;
		let n = () => e && te(N);
		return t.decode().then(n, n), () => {
			e = !1, t.complete || (t.src = "");
		};
	}, [N]);
	let ne = (e) => {
		e.button === 1 && l && S && (e.preventDefault(), l(S));
	};
	return /* @__PURE__ */ z(H.Root, {
		open: r,
		onOpenChange: (e) => {
			g(e), i?.(e);
		},
		children: [n ? /* @__PURE__ */ R(H.Trigger, { render: n }) : null, /* @__PURE__ */ z(H.Portal, {
			container: m,
			children: [/* @__PURE__ */ R(H.Backdrop, {
				ref: E.root,
				className: "iro-lightbox-backdrop"
			}), /* @__PURE__ */ z(H.Popup, {
				ref: E.root,
				className: e("iro-lightbox", p),
				onKeyDown: (e) => {
					b < 2 || (e.key === "ArrowLeft" && w(-1), e.key === "ArrowRight" && w(1));
				},
				children: [
					/* @__PURE__ */ z("header", {
						className: "iro-lightbox-bar",
						children: [
							/* @__PURE__ */ R("span", {
								className: "iro-lightbox-count",
								"aria-hidden": "true",
								children: b > 1 ? `${x + 1} / ${b}` : null
							}),
							/* @__PURE__ */ R(H.Title, {
								className: "iro-lightbox-title",
								children: S?.alt
							}),
							/* @__PURE__ */ z("div", {
								className: "iro-lightbox-tools",
								children: [S ? c?.(x) : null, /* @__PURE__ */ R(H.Close, { render: /* @__PURE__ */ R(X, {
									icon: /* @__PURE__ */ R(vt, {}),
									label: u,
									shortcut: "Esc",
									className: "iro-lightbox-close"
								}) })]
							})
						]
					}),
					S ? /* @__PURE__ */ z("figure", {
						className: "iro-lightbox-stage",
						children: [/* @__PURE__ */ R("div", {
							ref: j,
							className: "iro-lightbox-frame",
							children: S.video ? /* @__PURE__ */ R("video", {
								src: S.video,
								poster: S.preview ?? S.src,
								"aria-label": S.alt,
								controls: !0,
								autoPlay: !0,
								loop: !0,
								playsInline: !0,
								onAuxClick: ne,
								className: "iro-lightbox-video",
								style: S.width && S.height ? To(S, k) : void 0
							}, S.video) : /* @__PURE__ */ R("img", {
								ref: T,
								src: M && ee !== S.src ? S.preview : S.src,
								alt: S.alt,
								draggable: !1,
								onMouseDown: (e) => {
									e.button === 1 && e.preventDefault();
								},
								onAuxClick: ne,
								...E.handlers,
								"data-dragging": E.dragging || void 0,
								className: "iro-lightbox-img",
								style: {
									...M ? To(S, k) : null,
									...E.style
								}
							}, x)
						}), S.caption ? /* @__PURE__ */ R("figcaption", {
							className: "iro-lightbox-caption",
							children: S.caption
						}) : null]
					}) : null,
					b > 1 ? /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R(X, {
						icon: /* @__PURE__ */ R(pt, {}),
						label: d,
						shortcut: "←",
						size: "lg",
						className: "iro-lightbox-step",
						"data-side": "previous",
						onClick: () => w(-1)
					}), /* @__PURE__ */ R(X, {
						icon: /* @__PURE__ */ R(q, {}),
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
var Do = 10, Oo = 24, ko = 6;
function Ao({ label: e, labels: t, series: n, area: r = !1, smooth: i = !1, points: a = !1, height: o = 200, min: s, max: c, format: l = cr, axis: u, ...d }) {
	let [f, p] = pr(), { active: m, setActive: h, keys: g } = fr(t.length), _ = n.flatMap((e) => e.values).filter((e) => e !== null), { scale: v, tick: y } = ar(s ?? Math.min(0, ..._), c ?? Math.max(0, ..._), _, u), b = o - Oo, x = or(v.ticks.map(y)), S = x + ko, C = t.length > 1 ? (p - S - ko) / (t.length - 1) : 0, w = (e) => t.length > 1 ? S + e * C : (x + p) / 2, T = (e) => Do + (1 - (e - v.min) / (v.max - v.min)) * (b - Do), E = T(Math.min(Math.max(0, v.min), v.max)), D = sr(t, C || p), O = n.map((e, t) => lr(t, e.color)), k = n.map((e) => e.dashed ? "dash" : r ? "box" : "line"), A = (e) => r && !e.dashed, j = (e) => e === null ? "–" : l(e);
	function M(e) {
		let n = e.currentTarget.getBoundingClientRect(), r = C ? Math.round((e.clientX - n.left - S) / C) : 0;
		h(Math.min(Math.max(r, 0), t.length - 1));
	}
	let N = (e) => e === 0 ? "start" : e === t.length - 1 ? "end" : "middle", ee = (e) => (a ? e.map((e, t) => t) : m === null ? [] : [m]).filter((t) => e[t] != null);
	return /* @__PURE__ */ R(Bn, {
		name: "line-chart",
		label: e,
		legend: n.length > 1 ? n.map(({ name: e }, t) => ({
			name: e,
			color: O[t],
			kind: k[t]
		})) : void 0,
		table: {
			columns: ["", ...n.map(({ name: e }) => e)],
			rows: t.map((e, t) => [e, ...n.map((e) => j(e.values[t] ?? null))])
		},
		...d,
		children: /* @__PURE__ */ z("div", {
			ref: f,
			className: "iro-chart-plot",
			style: { height: o },
			children: [
				p > 0 ? /* @__PURE__ */ z("svg", {
					width: p,
					height: o,
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ R(Vn, {
							ticks: v.ticks,
							y: T,
							gutter: x,
							width: p,
							format: y
						}),
						t.map((e, t) => t % D === 0 ? /* @__PURE__ */ R("text", {
							className: "iro-chart-axis",
							x: w(t),
							y: o - 6,
							textAnchor: N(t),
							children: e
						}, t) : null),
						m === null ? null : /* @__PURE__ */ R("line", {
							className: "iro-chart-crosshair",
							x1: w(m),
							x2: w(m),
							y1: Do,
							y2: b
						}),
						n.map((e, t) => {
							let n = Gn(e.values.map((e, t) => e === null ? null : [w(t), T(e)]));
							return /* @__PURE__ */ z("g", {
								className: "iro-chart-series",
								style: { color: O[t] },
								children: [
									A(e) ? n.map((e) => /* @__PURE__ */ R("path", {
										className: "iro-chart-area",
										d: Wn(e, E, i)
									}, e[0][0])) : null,
									n.map((t) => /* @__PURE__ */ R("path", {
										className: "iro-chart-line",
										strokeDasharray: e.dashed ? "6 5" : void 0,
										d: Un(t, i)
									}, t[0][0])),
									ee(e.values).map((t) => /* @__PURE__ */ R("circle", {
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
				/* @__PURE__ */ R("div", {
					className: "iro-chart-hit",
					role: "img",
					"aria-label": `${e}. Arrow keys read each point.`,
					tabIndex: 0,
					onPointerMove: M,
					onPointerDown: M,
					...g
				}),
				/* @__PURE__ */ R(Yn, {
					open: m !== null,
					x: m === null ? 0 : w(m),
					y: Do,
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
function jo({ title: t, description: n, start: r, meta: i, actions: a, onClick: o, selected: s, stretched: c, expanded: l, wrap: u, disabled: d, as: f = "div", className: p, ...m }) {
	let h = Me(), g = /* @__PURE__ */ z(L, { children: [
		l === void 0 ? null : /* @__PURE__ */ R("span", {
			className: "iro-list-item-chevron",
			"data-open": l || void 0,
			children: /* @__PURE__ */ R(q, {})
		}),
		r ? /* @__PURE__ */ R("span", {
			className: "iro-list-item-start",
			children: r
		}) : null,
		/* @__PURE__ */ z("span", {
			className: "iro-list-item-text",
			children: [/* @__PURE__ */ R("span", {
				id: h,
				className: "iro-list-item-title",
				children: t
			}), n ? /* @__PURE__ */ R("span", {
				className: "iro-list-item-description",
				children: n
			}) : null]
		}),
		i ? /* @__PURE__ */ R("span", {
			className: "iro-list-item-meta",
			children: i
		}) : null
	] }), _ = !!(o && c), v = (e, t) => /* @__PURE__ */ R("button", {
		type: "button",
		className: e,
		"aria-pressed": s,
		"aria-expanded": l,
		"aria-labelledby": t ? void 0 : h,
		disabled: d,
		onClick: o,
		children: t
	});
	return /* @__PURE__ */ z(f, {
		"data-selected": s || void 0,
		"data-disabled": d || void 0,
		"data-stretched": _ || void 0,
		"data-wrap": u || void 0,
		className: e("iro-list-item", p),
		...m,
		children: [
			_ ? v("iro-list-item-hit") : null,
			o && !_ ? v("iro-list-item-main", g) : /* @__PURE__ */ R("div", {
				className: "iro-list-item-main",
				children: g
			}),
			a ? /* @__PURE__ */ R("div", {
				className: "iro-list-item-actions",
				children: a
			}) : null
		]
	});
}
// src/components/marker/Marker.tsx
function Mo({ icon: t, action: n, className: r, children: i, ...a }) {
	return /* @__PURE__ */ R("div", {
		className: e("iro-marker", r),
		...a,
		children: /* @__PURE__ */ z("span", {
			className: "iro-marker-label",
			children: [
				t,
				i,
				n
			]
		})
	});
}
// src/components/mask-painter/mask.ts
function No(e) {
	for (let t = 0; t < e.length; t += 4) {
		let n = e[t] ?? 0;
		e[t] = 255, e[t + 1] = 255, e[t + 2] = 255, e[t + 3] = n;
	}
	return e;
}
function Po(e) {
	for (let t = 0; t < e.length; t += 4) {
		let n = e[t + 3] ?? 0;
		e[t] = n, e[t + 1] = n, e[t + 2] = n, e[t + 3] = 255;
	}
	return e;
}
function Fo(e) {
	for (let t = 0; t < e.length; t += 4) e[t] = 255, e[t + 1] = 255, e[t + 2] = 255, e[t + 3] = 255 - (e[t + 3] ?? 0);
	return e;
}
function Io(e) {
	for (let t = 3; t < e.length; t += 4) if ((e[t] ?? 0) > 0) return !0;
	return !1;
}
function Lo(e, t, n, r, i) {
	return {
		x: (e - n.left) / Math.max(1, n.width) * r,
		y: (t - n.top) / Math.max(1, n.height) * i
	};
}
function Ro(e, t) {
	return Math.max(4, Math.round(Math.min(e, t) * .04));
}
// src/components/mask-painter/MaskPainter.tsx
var zo = "rgb(255 255 255)", Bo = 16, Vo = [
	"accent",
	"blue",
	"purple",
	"pink",
	"red",
	"orange",
	"yellow",
	"green",
	"cyan"
], Ho = (e, t, n) => Math.min(n, Math.max(t, e)), Uo = (e) => `var(--iro-${e})`, Wo = (e) => e?.getContext("2d", { willReadFrequently: !0 }) ?? null, Go = (e) => e instanceof Element && !!e.closest("input, textarea, [contenteditable=true]");
function Ko({ src: t, width: n, height: r, initialMask: i, maxHeight: a = "60vh", painterRef: o, onChange: c, display: l = {
	color: "accent",
	opacity: .55
}, onDisplayChange: u, maskLabel: d = "The mask: painted parts are redrawn", className: p, ...m }) {
	let _ = F(null), v = F(null), y = F(null), b = F([]), x = F(null), S = F(0), [C, w] = I("brush"), [T, E] = I(() => Ro(n, r)), [O, k] = I(null), [A, j] = I(!1), [M, N] = I(!1), ee = F({
		bw: M,
		color: l.color
	});
	ee.current = {
		bw: M,
		color: l.color
	};
	let ne = F(null), re = F(null), [ie, ae] = I(1), [oe, se] = I({
		x: 0,
		y: 0
	}), ce = F(null), le = Math.max(16, Math.round(Math.min(n, r) / 4)), ue = Ae(() => {
		cancelAnimationFrame(S.current), S.current = requestAnimationFrame(() => {
			let e = v.current, t = e?.getContext("2d");
			if (!e || !t || !y.current) return;
			let { bw: i, color: a } = ee.current;
			e.style.color = i ? "" : Uo(a), t.globalCompositeOperation = "source-over", t.clearRect(0, 0, n, r), t.drawImage(y.current, 0, 0), t.globalCompositeOperation = "source-in", t.fillStyle = i ? zo : getComputedStyle(e).color || zo, t.fillRect(0, 0, n, r), i && (t.globalCompositeOperation = "destination-over", t.fillStyle = "rgb(0 0 0)", t.fillRect(0, 0, n, r)), t.globalCompositeOperation = "source-over";
		});
	}, [n, r]);
	P(() => ue(), [
		M,
		l.color,
		ue
	]);
	let de = Ae(() => {
		ue();
		let e = Wo(y.current);
		e && c && c(Io(e.getImageData(0, 0, n, r).data));
	}, [
		ue,
		c,
		n,
		r
	]);
	P(() => {
		let e = document.createElement("canvas");
		if (e.width = n, e.height = r, y.current = e, b.current = [], j(!1), ae(1), se({
			x: 0,
			y: 0
		}), E(Ro(n, r)), ue(), !i) return;
		let t = !0, a = new Image();
		return a.onload = () => {
			let i = e.getContext("2d", { willReadFrequently: !0 });
			if (!t || !i) return;
			i.drawImage(a, 0, 0, n, r);
			let o = i.getImageData(0, 0, n, r);
			No(o.data), i.putImageData(o, 0, 0), ue();
		}, a.src = i, () => {
			t = !1;
		};
	}, [
		n,
		r,
		i,
		ue
	]), Ne(o, () => ({
		toBlob: async () => {
			let e = Wo(y.current);
			if (!e) return null;
			let t = document.createElement("canvas");
			t.width = n, t.height = r;
			let i = t.getContext("2d");
			if (!i) return null;
			let a = e.getImageData(0, 0, n, r);
			return Po(a.data), i.putImageData(a, 0, 0), new Promise((e) => t.toBlob((t) => e(t), "image/png"));
		},
		isEmpty: () => {
			let e = Wo(y.current);
			return !e || !Io(e.getImageData(0, 0, n, r).data);
		}
	}));
	let fe = () => {
		let e = Wo(y.current);
		e && (b.current = [...b.current, e.getImageData(0, 0, n, r)].slice(-12), j(!0));
	}, pe = (e, t) => {
		let n = Wo(y.current);
		n && (n.globalCompositeOperation = C === "eraser" ? "destination-out" : "source-over", n.strokeStyle = zo, n.fillStyle = zo, n.lineCap = "round", n.lineJoin = "round", n.lineWidth = T, n.beginPath(), n.moveTo(e.x, e.y), n.lineTo(t.x, t.y), n.stroke(), n.globalCompositeOperation = "source-over", ue());
	}, he = (e) => {
		let t = v.current?.getBoundingClientRect();
		return t ? Lo(e.clientX, e.clientY, t, n, r) : null;
	}, ge = (e) => {
		let t = v.current?.getBoundingClientRect(), r = ne.current?.getBoundingClientRect();
		t && r && k({
			x: e.clientX - r.left,
			y: e.clientY - r.top,
			scale: t.width / n
		});
	}, _e = (e, t) => {
		let n = re.current;
		if (!n || t <= 1) return {
			x: 0,
			y: 0
		};
		let r = n.offsetWidth * t / 2, i = n.offsetHeight * t / 2;
		return {
			x: Ho(e.x, -r, r),
			y: Ho(e.y, -i, i)
		};
	}, ve = F({
		zoom: ie,
		pan: oe,
		bounded: _e
	});
	ve.current = {
		zoom: ie,
		pan: oe,
		bounded: _e
	}, P(() => {
		let e = ne.current;
		if (!e) return;
		let t = (t) => {
			t.preventDefault();
			let n = e.getBoundingClientRect(), { zoom: r, pan: i, bounded: a } = ve.current, o = Ho(r * Math.exp(-t.deltaY * .0015), 1, Bo), s = t.clientX - n.left - n.width / 2, c = t.clientY - n.top - n.height / 2, l = (s - i.x) / r, u = (c - i.y) / r;
			ae(o), se(a({
				x: s - l * o,
				y: c - u * o
			}, o));
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, []);
	let ye = (e) => {
		(e.button === 1 || e.button === 2) && (e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), ce.current = {
			x: e.clientX,
			y: e.clientY,
			from: oe
		}, k(null));
	}, be = (e) => {
		let t = ce.current;
		t && se(_e({
			x: t.from.x + e.clientX - t.x,
			y: t.from.y + e.clientY - t.y
		}, ie));
	}, xe = () => {
		ce.current = null;
	}, Se = () => {
		ae(1), se({
			x: 0,
			y: 0
		});
	}, we = (e) => {
		if (e.button !== 0) return;
		let t = he(e);
		t && (e.currentTarget.setPointerCapture(e.pointerId), fe(), x.current = t, pe(t, t));
	}, Te = (e) => {
		if (ce.current || (ge(e), !x.current)) return;
		let t = he(e);
		t && (pe(x.current, t), x.current = t);
	}, Ee = () => {
		x.current && (x.current = null, de());
	}, De = () => {
		let e = Wo(y.current), t = b.current.at(-1);
		e && t && (b.current = b.current.slice(0, -1), e.putImageData(t, 0, 0), j(b.current.length > 0), de());
	}, Oe = (e) => {
		let t = Wo(y.current);
		if (!t) return;
		fe();
		let i = t.getImageData(0, 0, n, r);
		e(i.data), t.putImageData(i, 0, 0), de();
	}, ke = () => Oe((e) => {
		for (let t = 3; t < e.length; t += 4) e[t] = 0;
	}), je = F(() => {});
	return je.current = (e) => {
		let t = _.current;
		if (!t || Go(e.target) || !t.checkVisibility() || [...document.querySelectorAll("[role=dialog], [role=alertdialog], [role=menu], [role=listbox]")].some((e) => !e.contains(t))) return;
		let n = !e.ctrlKey && !e.metaKey && !e.altKey, r = e.key.toLowerCase();
		if ((e.ctrlKey || e.metaKey) && r === "z") e.preventDefault(), De();
		else if (e.key === "[" || e.key === "]") {
			e.preventDefault();
			let t = Math.max(1, Math.round(T * .15));
			E((n) => Math.min(le, Math.max(1, n + (e.key === "]" ? t : -t))));
		} else r === "x" && n ? w((e) => e === "brush" ? "eraser" : "brush") : r === "b" && n ? N((e) => !e) : e.key === "0" && !e.ctrlKey && !e.metaKey && Se();
	}, P(() => {
		let e = (e) => je.current(e);
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, []), /* @__PURE__ */ z("div", {
		ref: _,
		className: e("iro-mask-painter", p),
		...m,
		children: [/* @__PURE__ */ z("div", {
			className: "iro-mask-painter-tools",
			children: [
				/* @__PURE__ */ R(lo, {
					size: "sm",
					"aria-label": "Tool",
					value: C,
					onValueChange: w,
					options: [{
						value: "brush",
						label: "Brush",
						icon: /* @__PURE__ */ R(W, { icon: Ce }),
						title: "Brush (X swaps)"
					}, {
						value: "eraser",
						label: "Eraser",
						icon: /* @__PURE__ */ R(W, { icon: f }),
						title: "Eraser (X swaps)"
					}]
				}),
				/* @__PURE__ */ R(Tn, {
					"aria-label": "Brush size",
					size: "sm",
					value: T,
					onValueChange: E,
					min: 1,
					max: le,
					unit: "px",
					className: "iro-mask-painter-brush"
				}),
				/* @__PURE__ */ z("span", {
					className: "iro-mask-painter-actions",
					children: [
						ie > 1 ? /* @__PURE__ */ z(Y, {
							size: "sm",
							variant: "ghost",
							icon: /* @__PURE__ */ R(W, { icon: te }),
							onClick: Se,
							children: [
								"Fit · ",
								Math.round(ie * 100),
								"%"
							]
						}) : null,
						/* @__PURE__ */ R(X, {
							icon: /* @__PURE__ */ R(W, { icon: me }),
							label: "Mask only",
							shortcut: "B",
							active: M,
							onClick: () => N((e) => !e)
						}),
						u ? /* @__PURE__ */ R(ui, {
							side: "bottom",
							align: "end",
							trigger: /* @__PURE__ */ R(X, {
								icon: /* @__PURE__ */ R(W, { icon: D }),
								label: "Mask color"
							}),
							children: /* @__PURE__ */ z("div", {
								className: "iro-mask-painter-display",
								children: [/* @__PURE__ */ R("div", {
									className: "iro-mask-painter-colors",
									children: Vo.map((e) => /* @__PURE__ */ R("button", {
										type: "button",
										"aria-label": e === "accent" ? "The accent" : e,
										"aria-pressed": e === l.color,
										title: e === "accent" ? "The accent" : e,
										onClick: () => u({
											...l,
											color: e
										}),
										className: "iro-mask-painter-color",
										style: { background: Uo(e) }
									}, e))
								}), /* @__PURE__ */ R(Tn, {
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
						/* @__PURE__ */ R(X, {
							icon: /* @__PURE__ */ R(W, { icon: g }),
							label: "Undo",
							shortcut: "Ctrl+Z",
							disabled: !A,
							onClick: De
						}),
						/* @__PURE__ */ R(X, {
							icon: /* @__PURE__ */ R(W, { icon: h }),
							label: "Invert the mask",
							onClick: () => Oe(Fo)
						}),
						/* @__PURE__ */ R(X, {
							icon: /* @__PURE__ */ R(W, { icon: s }),
							label: "Clear the mask",
							onClick: ke
						})
					]
				})
			]
		}), /* @__PURE__ */ z("div", {
			ref: ne,
			className: "iro-mask-painter-box",
			style: { height: a },
			onPointerDown: ye,
			onPointerMove: be,
			onPointerUp: xe,
			onPointerCancel: xe,
			onContextMenu: (e) => e.preventDefault(),
			children: [/* @__PURE__ */ z("div", {
				ref: re,
				className: "iro-mask-painter-sheet",
				style: {
					width: `min(100%, calc(${a} * ${n / r}))`,
					aspectRatio: `${n} / ${r}`,
					transform: `translate(${oe.x}px, ${oe.y}px) scale(${ie})`
				},
				children: [M ? null : /* @__PURE__ */ R("img", {
					src: t,
					alt: "",
					draggable: !1
				}), /* @__PURE__ */ R("canvas", {
					ref: v,
					width: n,
					height: r,
					role: "img",
					"aria-label": d,
					style: { opacity: M ? 1 : l.opacity },
					onPointerDown: we,
					onPointerMove: Te,
					onPointerUp: Ee,
					onPointerCancel: Ee,
					onPointerLeave: () => k(null)
				})]
			}), O ? /* @__PURE__ */ R("span", {
				"aria-hidden": "true",
				className: "iro-mask-painter-cursor",
				style: {
					left: O.x,
					top: O.y,
					width: T * O.scale,
					height: T * O.scale
				}
			}) : null]
		})]
	});
}
// src/components/media-card/MediaCard.tsx
function qo({ title: t, typeLabel: n, icon: r, color: i, src: a, picture: o, tag: s, meta: c, mark: l, selected: u, nsfw: d, blurNsfw: f, ratio: p = 3 / 4, footer: m, onClick: h, onDoubleClick: g, onMiddleClick: _, favorite: v, onFavorite: y, onInfo: b, infoLabel: x = "Info", className: S, style: C, ...w }) {
	let [E, D] = I(!1), [O, k] = I(f);
	O !== f && (k(f), D(!1));
	let A = !!((a || o) && d && f && !E);
	return /* @__PURE__ */ z("div", {
		"data-selected": u || void 0,
		"data-mark": l?.tone,
		className: e("iro-media-card", S),
		style: {
			"--card-ratio": String(p),
			...C
		},
		onMouseDown: _ ? (e) => e.button === 1 && e.preventDefault() : void 0,
		onAuxClick: _ ? (e) => {
			e.button === 1 && (e.preventDefault(), _());
		} : void 0,
		...w,
		children: [
			/* @__PURE__ */ z("button", {
				type: "button",
				className: "iro-media-card-main",
				"aria-pressed": u,
				onClick: h,
				onDoubleClick: g,
				children: [
					/* @__PURE__ */ R("span", {
						className: "iro-media-card-picture",
						"data-veiled": A || void 0,
						children: o ?? (a ? /* @__PURE__ */ R("img", {
							src: a,
							alt: "",
							loading: "lazy",
							decoding: "async",
							draggable: !1
						}) : /* @__PURE__ */ R(Va, {
							icon: r,
							color: i
						}))
					}),
					/* @__PURE__ */ R("span", { className: "iro-media-card-shade" }),
					/* @__PURE__ */ z("span", {
						className: "iro-media-card-text",
						children: [/* @__PURE__ */ R("span", {
							className: "iro-media-card-title",
							children: t
						}), /* @__PURE__ */ z("span", {
							className: "iro-media-card-type",
							children: [
								r,
								n,
								c ? /* @__PURE__ */ R("span", {
									className: "iro-media-card-meta",
									children: c
								}) : null
							]
						})]
					}),
					s ? /* @__PURE__ */ R("span", {
						className: "iro-media-card-tag",
						children: s
					}) : null,
					l ? /* @__PURE__ */ z("span", {
						className: "iro-media-card-mark",
						children: [l.icon, l.label]
					}) : null
				]
			}),
			u || l ? /* @__PURE__ */ R("span", {
				className: "iro-media-card-ring",
				"aria-hidden": "true"
			}) : null,
			A ? /* @__PURE__ */ z("button", {
				type: "button",
				className: "iro-media-card-reveal",
				onClick: () => D(!0),
				children: [/* @__PURE__ */ z("span", {
					className: "iro-media-card-reveal-tag",
					children: [/* @__PURE__ */ R(Ft, {}), "NSFW"]
				}), /* @__PURE__ */ R("span", {
					className: "iro-media-card-reveal-hint",
					children: "Click to reveal"
				})]
			}) : null,
			y || b ? /* @__PURE__ */ z("div", {
				className: "iro-media-card-corner",
				children: [b ? /* @__PURE__ */ R(X, {
					variant: "overlay",
					size: "sm",
					icon: /* @__PURE__ */ R(W, { icon: T }),
					label: x,
					"aria-label": `${x}: ${t}`,
					onClick: b
				}) : null, y ? /* @__PURE__ */ R(X, {
					variant: "overlay",
					size: "sm",
					className: "iro-media-card-heart",
					icon: /* @__PURE__ */ R(W, { icon: be }),
					label: "Favorite",
					"aria-label": `Favorite: ${t}`,
					active: !!v,
					onClick: y
				}) : null]
			}) : null,
			m ? /* @__PURE__ */ R("div", {
				className: "iro-media-card-footer",
				children: m
			}) : null
		]
	});
}
// src/components/menubar/Menubar.tsx
var Jo = 4;
function Yo({ menus: t, className: n, "aria-label": r = "Menu bar" }) {
	let i = J();
	return /* @__PURE__ */ R(et, {
		className: e("iro-menubar", n),
		"aria-label": r,
		children: t.map((e) => /* @__PURE__ */ z(He.Root, { children: [/* @__PURE__ */ R(He.Trigger, {
			className: "iro-menubar-trigger",
			children: e.label
		}), /* @__PURE__ */ R(He.Portal, {
			container: i,
			children: /* @__PURE__ */ R(He.Positioner, {
				align: "start",
				sideOffset: Jo,
				className: "iro-positioner",
				children: /* @__PURE__ */ R(He.Popup, {
					className: "iro-popup iro-popup-list",
					children: /* @__PURE__ */ R(Dr, { items: e.items })
				})
			})
		})] }, e.label))
	});
}
// src/components/message/Message.tsx
function Xo({ from: t = "assistant", children: n, avatar: r, name: i, time: a, attachments: o, actions: s, streaming: c = !1, className: l, ...u }) {
	return /* @__PURE__ */ z("article", {
		"data-from": t,
		"data-streaming": c || void 0,
		className: e("iro-message", l),
		...u,
		children: [r && t === "assistant" ? /* @__PURE__ */ R("div", {
			className: "iro-message-avatar",
			children: r
		}) : null, /* @__PURE__ */ z("div", {
			className: "iro-message-main",
			children: [
				i || a ? /* @__PURE__ */ z("header", {
					className: "iro-message-head",
					children: [i ? /* @__PURE__ */ R("span", {
						className: "iro-message-name",
						children: i
					}) : null, a ? /* @__PURE__ */ R("span", {
						className: "iro-message-time",
						children: a
					}) : null]
				}) : null,
				o ? /* @__PURE__ */ R("div", {
					className: "iro-message-attachments",
					children: o
				}) : null,
				/* @__PURE__ */ R("div", {
					className: "iro-message-content",
					children: n
				}),
				s ? /* @__PURE__ */ R("div", {
					className: "iro-message-actions",
					children: s
				}) : null
			]
		})]
	});
}
// src/components/meter/Meter.tsx
var Zo = .75, Qo = .9;
function $o({ value: t, min: n = 0, max: r = 100, label: i, valueText: a, tone: o = !0, width: s, className: c }) {
	let l = r > n ? Math.min(Math.max((t - n) / (r - n), 0), 1) : 0, u = a ?? `${Math.round(l * 100)}%`, d = o ? l > Qo ? "danger" : l > Zo ? "warning" : void 0 : void 0;
	return /* @__PURE__ */ z(tt.Root, {
		value: t,
		min: n,
		max: r,
		getAriaValueText: () => u,
		"data-level": d,
		className: e("iro-meter", c),
		style: s === void 0 ? void 0 : { "--meter-width": `${s}px` },
		children: [
			/* @__PURE__ */ R(tt.Label, {
				className: "iro-meter-label",
				children: i
			}),
			/* @__PURE__ */ R(tt.Track, {
				className: "iro-meter-track",
				children: /* @__PURE__ */ R(tt.Indicator, { className: "iro-meter-fill" })
			}),
			/* @__PURE__ */ R("span", {
				className: "iro-meter-value",
				children: u
			})
		]
	});
}
// src/components/multi-segmented/MultiSegmented.tsx
function es({ options: t, value: n, onValueChange: r, allLabel: i, size: a = "md", disabled: o, className: s, "aria-label": c }) {
	let l = (e) => r(n.includes(e) ? n.filter((t) => t !== e) : [...n, e]);
	return /* @__PURE__ */ z("div", {
		role: "group",
		"aria-label": c,
		"data-size": a,
		className: e("iro-segmented", "iro-multi-segmented", s),
		children: [i ? /* @__PURE__ */ R("button", {
			type: "button",
			"aria-pressed": n.length === 0,
			disabled: o,
			className: "iro-segmented-option",
			onClick: () => r([]),
			children: i
		}) : null, t.map((e) => /* @__PURE__ */ z("button", {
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
// src/components/multi-select/MultiSelect.tsx
var ts = 4, ns = "\0clear";
function rs({ option: e }) {
	return /* @__PURE__ */ z(U.Item, {
		value: e,
		disabled: e.disabled,
		className: "iro-option",
		"data-clear": e.value === ns || void 0,
		children: [
			/* @__PURE__ */ R("span", {
				className: "iro-option-slot",
				children: /* @__PURE__ */ R(U.ItemIndicator, {
					className: "iro-option-check",
					children: /* @__PURE__ */ R(ut, {})
				})
			}),
			e.icon ? /* @__PURE__ */ R("span", {
				className: "iro-option-icon",
				children: e.icon
			}) : null,
			/* @__PURE__ */ R("span", {
				className: "iro-option-label",
				children: e.label
			}),
			e.hint ? /* @__PURE__ */ R("span", {
				className: "iro-option-end",
				children: e.hint
			}) : null
		]
	});
}
function is({ options: t, value: n, onValueChange: r, placeholder: i = "None", clearLabel: a, emptyText: o = "No matches", size: s = "md", disabled: c, invalid: l, id: u, className: d, "aria-label": f, openLabel: p = "Show options" }) {
	let m = J(), h = a ? {
		value: ns,
		label: a
	} : null, g = h ? [h, ...t] : t, _ = On(g), v = t.filter((e) => n.includes(e.value)), y = v.length ? v.map((e) => e.label).join(", ") : a ?? "", [b, x] = I(!1), [S, C] = I(""), w = F(null), T = (e) => {
		e !== b && (x(e), C(""));
	};
	return /* @__PURE__ */ z(U.Root, {
		multiple: !0,
		items: _ ?? g,
		value: v.length || !h ? v : [h],
		onValueChange: (e) => {
			let t = e.map((e) => e.value);
			r(v.length > 0 && t.includes(ns) ? [] : t.filter((e) => e !== ns));
		},
		itemToStringLabel: (e) => e.label,
		isItemEqualToValue: (e, t) => e.value === t.value,
		filter: (e, t) => kn(e.label, t),
		autoHighlight: !0,
		disabled: c,
		open: b,
		onOpenChange: (e, t) => t.reason !== "item-press" && t.reason !== "input-clear" && T(e),
		openOnInputClick: !1,
		inputValue: b ? S : y,
		onInputValueChange: (e, t) => {
			t.reason === "input-change" && (C(e), x(!0));
		},
		children: [/* @__PURE__ */ z(U.InputGroup, {
			className: e("iro-select", d),
			"data-size": s,
			"data-invalid": l || void 0,
			onMouseDown: (e) => {
				c || e.button !== 0 || e.target.closest(".iro-select-icon") || (e.target !== w.current && e.preventDefault(), w.current?.focus(), T(!b));
			},
			title: b ? void 0 : y || void 0,
			children: [
				b ? /* @__PURE__ */ R("span", {
					className: "iro-select-search",
					children: /* @__PURE__ */ R(Tt, {})
				}) : null,
				/* @__PURE__ */ R(U.Input, {
					ref: w,
					className: "iro-select-input",
					placeholder: b && y || i,
					id: u,
					"aria-label": f,
					"aria-invalid": l || void 0
				}),
				/* @__PURE__ */ R(U.Trigger, {
					className: "iro-select-icon",
					"aria-label": p,
					children: /* @__PURE__ */ R(K, {})
				})
			]
		}), /* @__PURE__ */ R(U.Portal, {
			container: m,
			children: /* @__PURE__ */ R(U.Positioner, {
				sideOffset: ts,
				className: "iro-positioner",
				children: /* @__PURE__ */ z(U.Popup, {
					className: "iro-popup",
					"data-multiple": "",
					children: [/* @__PURE__ */ R(U.Empty, { children: /* @__PURE__ */ R("div", {
						className: "iro-popup-empty",
						children: o
					}) }), /* @__PURE__ */ R(U.List, {
						className: "iro-popup-list",
						children: _ ? (e) => /* @__PURE__ */ z(U.Group, {
							items: e.items,
							className: "iro-popup-group",
							children: [e.value ? /* @__PURE__ */ R(U.GroupLabel, {
								className: "iro-popup-label",
								children: e.value
							}) : null, /* @__PURE__ */ R(U.Collection, { children: (e) => /* @__PURE__ */ R(rs, { option: e }, e.value) })]
						}, e.value) : (e) => /* @__PURE__ */ R(rs, { option: e }, e.value)
					})]
				})
			})
		})]
	});
}
// src/components/native-select/NativeSelect.tsx
function as({ size: t = "md", invalid: n, className: r, style: i, children: a, ...o }) {
	return /* @__PURE__ */ z("span", {
		"data-size": t,
		"data-invalid": n || void 0,
		className: e("iro-select", "iro-native-select", r),
		style: i,
		children: [/* @__PURE__ */ R(Be.Control, {
			render: /* @__PURE__ */ R("select", {}),
			className: "iro-native-select-input",
			"aria-invalid": n || void 0,
			...o,
			children: a
		}), /* @__PURE__ */ R("span", {
			className: "iro-select-icon",
			"aria-hidden": "true",
			children: /* @__PURE__ */ R(K, {})
		})]
	});
}
// src/components/navigation-menu/NavigationMenu.tsx
var os = 8;
function ss({ links: e }) {
	return /* @__PURE__ */ R("ul", {
		className: "iro-navigation-menu-links",
		"data-columns": e.length > 3 ? 2 : 1,
		children: e.map((e) => /* @__PURE__ */ R("li", { children: /* @__PURE__ */ z(nt.Link, {
			href: e.href,
			className: "iro-navigation-menu-link",
			children: [e.icon ? /* @__PURE__ */ R("span", {
				className: "iro-navigation-menu-link-icon",
				children: e.icon
			}) : null, /* @__PURE__ */ z("span", {
				className: "iro-navigation-menu-link-text",
				children: [/* @__PURE__ */ R("span", {
					className: "iro-navigation-menu-link-label",
					children: e.label
				}), e.description ? /* @__PURE__ */ R("span", {
					className: "iro-navigation-menu-link-description",
					children: e.description
				}) : null]
			})]
		}) }, e.href))
	});
}
function cs({ items: t, className: n, "aria-label": r = "Main" }) {
	let i = J();
	return /* @__PURE__ */ z(nt.Root, {
		className: e("iro-navigation-menu", n),
		"aria-label": r,
		children: [/* @__PURE__ */ R(nt.List, {
			className: "iro-navigation-menu-list",
			children: t.map((e) => /* @__PURE__ */ R(nt.Item, {
				className: "iro-navigation-menu-item",
				children: e.links || e.content ? /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ z(nt.Trigger, {
					className: "iro-navigation-menu-trigger",
					"data-current": e.current || void 0,
					children: [e.label, /* @__PURE__ */ R(nt.Icon, {
						className: "iro-navigation-menu-icon",
						children: /* @__PURE__ */ R(K, {})
					})]
				}), /* @__PURE__ */ R(nt.Content, {
					className: "iro-navigation-menu-content",
					children: e.content ?? /* @__PURE__ */ R(ss, { links: e.links ?? [] })
				})] }) : /* @__PURE__ */ R(nt.Link, {
					href: e.href,
					active: e.current,
					className: "iro-navigation-menu-trigger",
					"aria-current": e.current ? "page" : void 0,
					children: e.label
				})
			}, e.label))
		}), /* @__PURE__ */ R(nt.Portal, {
			container: i,
			children: /* @__PURE__ */ R(nt.Positioner, {
				sideOffset: os,
				collisionPadding: 16,
				className: "iro-positioner iro-navigation-menu-positioner",
				children: /* @__PURE__ */ R(nt.Popup, {
					className: "iro-popup iro-navigation-menu-popup",
					children: /* @__PURE__ */ R(nt.Viewport, { className: "iro-navigation-menu-viewport" })
				})
			})
		})]
	});
}
// src/components/notice/Notice.tsx
var ls = {
	info: /* @__PURE__ */ R(yt, {}),
	success: /* @__PURE__ */ R(bt, {}),
	warning: /* @__PURE__ */ R(St, {}),
	danger: /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("span", {
		className: "iro-notice-alert",
		children: /* @__PURE__ */ R(Ct, {})
	}), /* @__PURE__ */ R("span", {
		className: "iro-notice-cross",
		children: /* @__PURE__ */ R(xt, {})
	})] })
};
function us({ tone: t = "info", title: n, icon: r, actions: i, className: a, children: o, ...s }) {
	return /* @__PURE__ */ z("div", {
		role: t === "danger" ? "alert" : "status",
		"data-tone": t,
		className: e("iro-notice", a),
		...s,
		children: [/* @__PURE__ */ R("span", {
			className: "iro-notice-icon",
			children: r ?? ls[t]
		}), /* @__PURE__ */ z("div", {
			className: "iro-notice-body",
			children: [
				n ? /* @__PURE__ */ R("strong", {
					className: "iro-notice-title",
					children: n
				}) : null,
				o ? /* @__PURE__ */ R("div", {
					className: "iro-notice-text",
					children: o
				}) : null,
				i ? /* @__PURE__ */ R("div", {
					className: "iro-notice-actions",
					children: i
				}) : null
			]
		})]
	});
}
// src/components/otp-field/OtpField.tsx
function ds({ length: t = 6, value: n, defaultValue: r, onValueChange: i, onComplete: a, type: o = "numeric", groupSize: s, mask: c, disabled: l, invalid: u, name: d, className: f, "aria-label": p }) {
	let m = Me();
	return /* @__PURE__ */ z(rt.Root, {
		length: t,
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
		className: e("iro-otp-field", f),
		children: [p ? /* @__PURE__ */ R("span", {
			id: m,
			hidden: !0,
			children: `${p}, 1 of ${t}`
		}) : null, Array.from({ length: t }, (e, n) => /* @__PURE__ */ R(rt.Input, {
			"aria-invalid": u || void 0,
			"data-group-end": s && (n + 1) % s === 0 && n < t - 1 || void 0,
			"aria-labelledby": n === 0 && p ? m : void 0,
			"aria-label": n === 0 ? void 0 : `${p ?? "Code"}, ${n + 1} of ${t}`,
			className: "iro-otp-field-box"
		}, n))]
	});
}
// src/components/property-list/PropertyList.tsx
function fs({ properties: t, copyLabel: n = "Copy", labelWidth: r, className: i, style: a, ...o }) {
	let s = t.filter(({ value: e }) => e != null && e !== "");
	return /* @__PURE__ */ R("dl", {
		className: e("iro-properties", i),
		style: r === void 0 ? a : {
			...a,
			"--props-label-width": typeof r == "number" ? `${r}px` : r
		},
		...o,
		children: s.map((e) => /* @__PURE__ */ z("div", {
			className: "iro-property",
			children: [/* @__PURE__ */ R("dt", {
				className: "iro-property-label",
				children: e.label
			}), /* @__PURE__ */ z("dd", {
				className: "iro-property-value",
				"data-mono": e.mono || void 0,
				children: [/* @__PURE__ */ R("span", { children: e.value }), e.copy ? /* @__PURE__ */ R(ii, {
					text: e.copy,
					label: `${n} ${e.label}`,
					className: "iro-property-copy"
				}) : null]
			})]
		}, e.label))
	});
}
// src/components/snippet/Snippet.tsx
function ps({ code: t, prompt: n = !0, copyLabel: r = "Copy command", className: i }) {
	return /* @__PURE__ */ z("div", {
		"data-prompt": n || void 0,
		className: e("iro-snippet", i),
		children: [/* @__PURE__ */ R("code", {
			className: "iro-snippet-code",
			tabIndex: 0,
			children: t
		}), /* @__PURE__ */ R(ii, {
			text: t,
			label: r
		})]
	});
}
// src/components/package-info/PackageInfo.tsx
function ms({ name: t, version: n, description: r, install: i, details: a, dependencies: o, links: s, dependenciesLabel: c = "Dependencies", className: l }) {
	let u = Object.entries(o ?? {});
	return /* @__PURE__ */ z("article", {
		className: e("iro-package-info", l),
		children: [
			/* @__PURE__ */ z("header", {
				className: "iro-package-info-head",
				children: [/* @__PURE__ */ R("h3", {
					className: "iro-package-info-name",
					children: t
				}), /* @__PURE__ */ z(In, { children: ["v", n] })]
			}),
			r ? /* @__PURE__ */ R("p", {
				className: "iro-package-info-description",
				children: r
			}) : null,
			i ? /* @__PURE__ */ R(ps, { code: i }) : null,
			a && a.length > 0 ? /* @__PURE__ */ R(fs, { properties: a }) : null,
			u.length > 0 ? /* @__PURE__ */ z("section", {
				className: "iro-package-info-deps",
				children: [/* @__PURE__ */ z("h4", {
					className: "iro-package-info-label",
					children: [
						c,
						" ",
						/* @__PURE__ */ R("span", { children: u.length })
					]
				}), /* @__PURE__ */ R("ul", {
					className: "iro-package-info-dep-list",
					children: u.map(([e, t]) => /* @__PURE__ */ z("li", {
						className: "iro-package-info-dep",
						children: [
							e,
							" ",
							/* @__PURE__ */ R("span", { children: t })
						]
					}, e))
				})]
			}) : null,
			s && s.length > 0 ? /* @__PURE__ */ R("footer", {
				className: "iro-package-info-links",
				children: s.map((e) => /* @__PURE__ */ z("a", {
					href: e.href,
					target: "_blank",
					rel: "noreferrer",
					className: "iro-package-info-link",
					children: [e.label, /* @__PURE__ */ R(Nt, {})]
				}, e.href))
			}) : null
		]
	});
}
// src/components/select/Select.tsx
var hs = 4;
function gs({ option: e }) {
	return /* @__PURE__ */ z(U.Item, {
		value: e,
		disabled: e.disabled,
		className: "iro-option",
		children: [
			/* @__PURE__ */ R("span", {
				className: "iro-option-slot",
				children: /* @__PURE__ */ R(U.ItemIndicator, {
					className: "iro-option-check",
					children: /* @__PURE__ */ R(ut, {})
				})
			}),
			e.icon ? /* @__PURE__ */ R("span", {
				className: "iro-option-icon",
				children: e.icon
			}) : null,
			/* @__PURE__ */ R("span", {
				className: "iro-option-label",
				children: e.label
			}),
			e.hint ? /* @__PURE__ */ R("span", {
				className: "iro-option-end",
				children: e.hint
			}) : null
		]
	});
}
function _s({ options: t, value: n, onValueChange: r, placeholder: i, emptyText: a = "No matches", size: o = "md", disabled: s, invalid: c, id: l, className: u, "aria-label": d, openLabel: f = "Show options" }) {
	let p = J(), m = On(t), h = t.find((e) => e.value === n) ?? null, [g, _] = I(!1), [v, y] = I(""), b = F(null), x = (e) => {
		_(e), y("");
	};
	return /* @__PURE__ */ z(U.Root, {
		items: m ?? t,
		value: h,
		onValueChange: (e) => r(e ? e.value : null),
		itemToStringLabel: (e) => e.label,
		isItemEqualToValue: (e, t) => e.value === t.value,
		filter: (e, t) => kn(e.label, t),
		autoHighlight: !0,
		disabled: s,
		open: g,
		onOpenChange: (e, t) => t.reason !== "input-clear" && x(e),
		openOnInputClick: !1,
		inputValue: g ? v : h?.label ?? "",
		onInputValueChange: (e, t) => {
			t.reason === "input-clear" && y(""), t.reason === "input-change" && (y(e), _(!0));
		},
		children: [/* @__PURE__ */ z(U.InputGroup, {
			className: e("iro-select", u),
			"data-size": o,
			"data-invalid": c || void 0,
			onMouseDown: (e) => {
				s || e.button !== 0 || e.target.closest(".iro-select-icon") || (e.target !== b.current && e.preventDefault(), b.current?.focus(), x(!g));
			},
			children: [
				h?.icon ? /* @__PURE__ */ R("span", {
					className: "iro-select-lead",
					children: h.icon
				}) : null,
				g ? /* @__PURE__ */ R("span", {
					className: "iro-select-search",
					children: /* @__PURE__ */ R(Tt, {})
				}) : null,
				/* @__PURE__ */ R(U.Input, {
					ref: b,
					className: "iro-select-input",
					placeholder: g ? h?.label ?? i : i,
					id: l,
					"aria-label": d,
					"aria-invalid": c || void 0
				}),
				/* @__PURE__ */ R(U.Trigger, {
					className: "iro-select-icon",
					"aria-label": f,
					children: /* @__PURE__ */ R(K, {})
				})
			]
		}), /* @__PURE__ */ R(U.Portal, {
			container: p,
			children: /* @__PURE__ */ R(U.Positioner, {
				sideOffset: hs,
				className: "iro-positioner",
				children: /* @__PURE__ */ z(U.Popup, {
					className: "iro-popup",
					children: [/* @__PURE__ */ R(U.Empty, { children: /* @__PURE__ */ R("div", {
						className: "iro-popup-empty",
						children: a
					}) }), /* @__PURE__ */ R(U.List, {
						className: "iro-popup-list",
						children: m ? (e) => /* @__PURE__ */ z(U.Group, {
							items: e.items,
							className: "iro-popup-group",
							children: [e.value ? /* @__PURE__ */ R(U.GroupLabel, {
								className: "iro-popup-label",
								children: e.value
							}) : null, /* @__PURE__ */ R(U.Collection, { children: (e) => /* @__PURE__ */ R(gs, { option: e }, e.value) })]
						}, e.value) : (e) => /* @__PURE__ */ R(gs, { option: e }, e.value)
					})]
				})
			})
		})]
	});
}
// src/components/pagination/pages.ts
var vs = 7, ys = (e, t) => Array.from({ length: t - e + 1 }, (t, n) => e + n);
function bs(e, t) {
	if (t <= vs) return ys(1, t);
	let n = Math.max(2, Math.min(e - 1, t - 4)), r = Math.min(t - 1, Math.max(e + 1, 5));
	return [
		1,
		...n > 2 ? ["gap"] : [],
		...ys(n, r),
		...r < t - 1 ? ["gap"] : [],
		t
	];
}
// src/components/pagination/Pagination.tsx
var xs = {
	pageSize: "Rows per page",
	previous: "Previous page",
	next: "Next page",
	page: (e) => `Page ${e}`,
	range: (e, t, n) => `${e}–${t} of ${n}`
};
function Ss({ page: t, pageSize: n, total: r, onPageChange: i, pageSizes: a, onPageSizeChange: o, labels: s, className: c, "aria-label": l = "Pagination", ...u }) {
	let d = {
		...xs,
		...s
	}, f = Math.max(1, Math.ceil(r / n)), p = Math.min(Math.max(t, 1), f), m = r === 0 ? 0 : (p - 1) * n + 1, h = Math.min(p * n, r);
	return /* @__PURE__ */ z("nav", {
		className: e("iro-pagination", c),
		"aria-label": l,
		...u,
		children: [
			a && o ? /* @__PURE__ */ z("span", {
				className: "iro-pagination-size",
				children: [/* @__PURE__ */ R("span", {
					"aria-hidden": "true",
					children: d.pageSize
				}), /* @__PURE__ */ R(_s, {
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
			/* @__PURE__ */ R("span", {
				className: "iro-pagination-range",
				children: d.range(m, h, r)
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-pagination-pages",
				children: [
					/* @__PURE__ */ R(X, {
						size: "sm",
						icon: /* @__PURE__ */ R(pt, {}),
						label: d.previous,
						disabled: p <= 1,
						onClick: () => i(p - 1)
					}),
					bs(p, f).map((e, t) => e === "gap" ? /* @__PURE__ */ R("span", {
						className: "iro-pagination-gap",
						"aria-hidden": "true",
						children: "…"
					}, `gap-${t}`) : /* @__PURE__ */ R(Y, {
						size: "sm",
						variant: "ghost",
						className: "iro-pagination-page",
						"aria-label": d.page(e),
						"aria-current": e === p ? "page" : void 0,
						onClick: () => i(e),
						children: e
					}, e)),
					/* @__PURE__ */ R(X, {
						size: "sm",
						icon: /* @__PURE__ */ R(q, {}),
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
function Cs({ as: t = "div", padded: n = !0, tone: r = "default", className: i, ...a }) {
	return /* @__PURE__ */ R(t, {
		"data-padded": n || void 0,
		"data-tone": r === "default" ? void 0 : r,
		className: e("iro-panel", i),
		...a
	});
}
// src/components/picker-field/PickerField.tsx
function ws({ title: t, detail: n, thumb: r, placeholder: i, icon: a, type: o = "button", className: s, ...c }) {
	return /* @__PURE__ */ z("button", {
		type: o,
		className: e("iro-picker-field", s),
		"data-empty": t === null || void 0,
		...c,
		children: [
			/* @__PURE__ */ R("span", {
				className: "iro-picker-field-thumb",
				children: r ? /* @__PURE__ */ R("img", {
					src: r,
					alt: ""
				}) : a ?? /* @__PURE__ */ R(Vt, {})
			}),
			/* @__PURE__ */ z("span", {
				className: "iro-picker-field-text",
				children: [/* @__PURE__ */ R("span", {
					className: "iro-picker-field-title",
					children: t ?? i
				}), n ? /* @__PURE__ */ R("span", {
					className: "iro-picker-field-detail",
					children: n
				}) : null]
			}),
			/* @__PURE__ */ R("span", {
				className: "iro-picker-field-chevron",
				children: /* @__PURE__ */ R(K, {})
			})
		]
	});
}
// src/components/placeholder-art/art.ts
var Ts = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")", Es = [
	[215, 28],
	[265, 330],
	[190, 150],
	[12, 40],
	[230, 200],
	[300, 260],
	[160, 50]
];
function Ds(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function Os(e) {
	let t = typeof e == "string" ? Ds(e) : e >>> 0;
	return () => {
		t = t + 1831565813 | 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function ks(e) {
	let t = Os(e), [n, r] = Es[Math.floor(t() * Es.length)] ?? [215, 28], i = (e, n, r, i) => {
		let a = Math.round(t() * 100), o = Math.round(t() * 100), s = Math.round(35 + t() * 45);
		return `radial-gradient(${s}% ${s}% at ${a}% ${o}%, hsl(${e} ${n}% ${r}% / ${i}), transparent 70%)`;
	}, a = Math.round(t() * 360);
	return {
		backgroundImage: [
			Ts,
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
function As({ seed: t, ratio: n, className: r, style: i, ...a }) {
	let o = Fe(() => ks(t), [t]);
	return /* @__PURE__ */ R("div", {
		className: e("iro-placeholder-art", r),
		style: {
			...o,
			aspectRatio: n === void 0 ? void 0 : String(n),
			...i
		},
		...a
	});
}
// src/components/progress-bar/ProgressBar.tsx
function js({ value: t, tone: n = "accent", size: r = "md", label: i, segments: a, className: o }) {
	let s = t === null ? null : Math.min(Math.max(t, 0), 1) * 100, c = a ? Math.round((s ?? 0) / 100 * a) : 0;
	return /* @__PURE__ */ R(it.Root, {
		value: s,
		"aria-label": i,
		"data-tone": n,
		"data-size": r,
		"data-segments": a ? !0 : void 0,
		className: e("iro-progress", o),
		children: /* @__PURE__ */ R(it.Track, {
			className: "iro-progress-track",
			children: a ? Array.from({ length: a }, (e, t) => /* @__PURE__ */ R("span", {
				className: "iro-progress-segment",
				"data-filled": t < c || void 0
			}, t)) : /* @__PURE__ */ R(it.Indicator, { className: "iro-progress-indicator" })
		})
	});
}
// src/components/plan/Plan.tsx
function Ms({ status: e }) {
	return e === "running" ? /* @__PURE__ */ R(Zt, { label: "Working" }) : e === "done" ? /* @__PURE__ */ R(ut, {}) : e === "error" ? /* @__PURE__ */ R(Ct, {}) : null;
}
function Ns({ steps: t, title: n = "Plan", progressLabel: r = (e, t) => `${e} of ${t} done`, className: i }) {
	let a = t.filter((e) => e.status === "done").length;
	return /* @__PURE__ */ z("section", {
		className: e("iro-plan", i),
		children: [
			/* @__PURE__ */ z("header", {
				className: "iro-plan-head",
				children: [/* @__PURE__ */ R("span", {
					className: "iro-plan-title",
					children: n
				}), /* @__PURE__ */ R("span", {
					className: "iro-plan-count",
					children: r(a, t.length)
				})]
			}),
			/* @__PURE__ */ R(js, {
				size: "sm",
				value: t.length ? a / t.length : 0,
				label: r(a, t.length)
			}),
			/* @__PURE__ */ R("ol", {
				className: "iro-plan-steps",
				children: t.map((e) => /* @__PURE__ */ z("li", {
					"data-status": e.status,
					children: [/* @__PURE__ */ R("span", {
						className: "iro-plan-mark",
						children: /* @__PURE__ */ R(Ms, { status: e.status })
					}), /* @__PURE__ */ z("span", {
						className: "iro-plan-text",
						children: [/* @__PURE__ */ R("span", {
							className: "iro-plan-label",
							children: e.label
						}), e.detail ? /* @__PURE__ */ R("span", {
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
function Ps(e) {
	return e.offsetHeight - e.clientHeight;
}
function Fs({ invalid: t, autoGrow: r = !0, maxRows: i = 12, mono: a, resizable: o = !0, className: s, ref: c, onInput: l, ...u }) {
	let d = F(null), f = F(!1), p = () => {
		let e = d.current;
		if (!e || !r || f.current) return;
		e.style.height = "auto";
		let t = getComputedStyle(e), n = Number.parseFloat(t.lineHeight) || 20, a = Number.parseFloat(t.paddingTop) + Number.parseFloat(t.paddingBottom), o = n * i + a + Ps(e);
		e.style.height = `${Math.min(e.scrollHeight + Ps(e), o)}px`;
	};
	Pe(p, [
		u.value,
		r,
		i
	]);
	let m = /* @__PURE__ */ R(Be.Control, { render: /* @__PURE__ */ R("textarea", {
		ref: (e) => {
			d.current = e, typeof c == "function" ? c(e) : c && (c.current = e);
		},
		className: e("iro-text-area", s),
		"aria-invalid": t || void 0,
		"data-invalid": t || void 0,
		"data-mono": a || void 0,
		"data-resizable": o || void 0,
		onInput: (e) => {
			p(), l?.(e);
		},
		...u
	}) });
	return o ? /* @__PURE__ */ z("div", {
		className: "iro-text-area-box",
		children: [m, /* @__PURE__ */ R(n, {
			target: d,
			label: "Resize the text box",
			fitSize: () => ({ height: d.current ? d.current.scrollHeight + Ps(d.current) : 0 }),
			onResize: (e) => {
				f.current = !e;
			}
		})]
	}) : m;
}
// src/components/prompt-input/PromptInput.tsx
function Is({ value: t, onValueChange: n, onSubmit: r, placeholder: i = "Ask anything", streaming: a = !1, onStop: o, attachments: s, tools: c, maxRows: l = 8, disabled: u, sendLabel: d = "Send", stopLabel: f = "Stop", className: p, "aria-label": m = "Message" }) {
	let h = t.trim() !== "" && !u && !a, g = (e) => {
		e?.preventDefault(), h && r(t);
	};
	return /* @__PURE__ */ z("form", {
		className: e("iro-prompt-input", p),
		"data-disabled": u || void 0,
		onSubmit: g,
		children: [
			s ? /* @__PURE__ */ R("div", {
				className: "iro-prompt-input-attachments",
				children: s
			}) : null,
			/* @__PURE__ */ R(Fs, {
				className: "iro-prompt-input-text",
				"aria-label": m,
				placeholder: i,
				value: t,
				rows: 1,
				maxRows: l,
				resizable: !1,
				disabled: u,
				onChange: (e) => n(e.currentTarget.value),
				onKeyDown: (e) => {
					e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && (e.preventDefault(), g());
				}
			}),
			/* @__PURE__ */ z("div", {
				className: "iro-prompt-input-bar",
				children: [/* @__PURE__ */ R("div", {
					className: "iro-prompt-input-tools",
					children: c
				}), a ? /* @__PURE__ */ R(X, {
					variant: "secondary",
					icon: /* @__PURE__ */ R(W, { icon: j }),
					label: f,
					onClick: o
				}) : /* @__PURE__ */ R(X, {
					type: "submit",
					variant: "primary",
					icon: /* @__PURE__ */ R(W, { icon: xe }),
					label: d,
					disabled: !h
				})]
			})
		]
	});
}
// src/components/prose/Prose.tsx
function Ls({ size: t = "md", className: n, ...r }) {
	return /* @__PURE__ */ R("div", {
		"data-size": t,
		className: e("iro-prose", n),
		...r
	});
}
// src/components/radio-group/RadioGroup.tsx
function Rs({ options: t, value: n, defaultValue: r, onValueChange: i, orientation: a = "vertical", disabled: o, name: s, className: c, "aria-label": l }) {
	return /* @__PURE__ */ R($e, {
		value: n,
		defaultValue: r,
		onValueChange: i ? (e) => i(e) : void 0,
		disabled: o,
		name: s,
		"aria-label": l,
		"data-orientation": a,
		className: e("iro-radio-group", c),
		children: t.map((e) => /* @__PURE__ */ z("label", {
			className: "iro-radio-label",
			"data-disabled": o || e.disabled || void 0,
			children: [/* @__PURE__ */ R(Qe.Root, {
				value: e.value,
				disabled: e.disabled,
				className: "iro-radio",
				children: /* @__PURE__ */ R(Qe.Indicator, { className: "iro-radio-indicator" })
			}), /* @__PURE__ */ z("span", {
				className: "iro-radio-text",
				children: [/* @__PURE__ */ R("span", { children: e.label }), e.description ? /* @__PURE__ */ R("span", {
					className: "iro-radio-description",
					children: e.description
				}) : null]
			})]
		}, e.value))
	});
}
// src/components/questionnaire/answers.ts
var zs = "__other__";
function Bs(e, t) {
	return Object.fromEntries(Object.entries(e).map(([e, n]) => [e, n.map((n) => n === "__other__" ? (t[e] ?? "").trim() : n)]));
}
function Vs(e, t, n) {
	return e.every((e) => {
		let r = t[e] ?? [];
		return r.length > 0 && (!r.includes("__other__") || (n[e] ?? "").trim() !== "");
	});
}
// src/components/questionnaire/Questionnaire.tsx
function Hs({ questions: t, onSubmit: n, onSkip: r, submitLabel: i = "Send answers", skipLabel: a = "Skip", otherLabel: o = "Other", className: s }) {
	let [c, l] = I({}), [u, d] = I({}), f = Vs(t.map(({ id: e }) => e), c, u), p = (e, t) => l({
		...c,
		[e]: t
	});
	return /* @__PURE__ */ z("form", {
		className: e("iro-questionnaire", s),
		onSubmit: (e) => {
			e.preventDefault(), f && n(Bs(c, u));
		},
		children: [t.map((e) => {
			let t = e.other ? [...e.options, {
				value: zs,
				label: o
			}] : e.options, n = c[e.id] ?? [];
			return /* @__PURE__ */ z("fieldset", {
				className: "iro-questionnaire-question",
				children: [
					/* @__PURE__ */ R("legend", {
						className: "iro-questionnaire-legend",
						children: e.question
					}),
					e.multiple ? /* @__PURE__ */ R("div", {
						className: "iro-questionnaire-choices",
						children: t.map((t) => /* @__PURE__ */ R(Qr, {
							label: t.label,
							description: "description" in t ? t.description : void 0,
							checked: n.includes(t.value),
							onCheckedChange: (r) => p(e.id, r ? [...n, t.value] : n.filter((e) => e !== t.value))
						}, t.value))
					}) : /* @__PURE__ */ R(Rs, {
						value: n[0] ?? "",
						onValueChange: (t) => p(e.id, [t]),
						options: t
					}),
					n.includes("__other__") ? /* @__PURE__ */ R(di, {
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
		}), /* @__PURE__ */ z("div", {
			className: "iro-questionnaire-actions",
			children: [r ? /* @__PURE__ */ R(Y, {
				size: "sm",
				variant: "ghost",
				onClick: r,
				children: a
			}) : null, /* @__PURE__ */ R(Y, {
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
function Us({ items: t, onRemove: n, onSendNow: r, label: i = (e) => `${e} queued`, className: a }) {
	return t.length === 0 ? null : /* @__PURE__ */ z("section", {
		className: e("iro-queue", a),
		"aria-label": i(t.length),
		children: [/* @__PURE__ */ R("span", {
			className: "iro-queue-title",
			"aria-hidden": "true",
			children: i(t.length)
		}), /* @__PURE__ */ R("ol", {
			className: "iro-queue-list",
			children: t.map((e) => /* @__PURE__ */ z("li", { children: [
				/* @__PURE__ */ R("span", {
					className: "iro-queue-text",
					title: e.text,
					children: e.text
				}),
				r ? /* @__PURE__ */ R(X, {
					size: "sm",
					icon: /* @__PURE__ */ R(W, { icon: xe }),
					label: `Send now: ${e.text}`,
					tooltip: !1,
					onClick: () => r(e.id)
				}) : null,
				/* @__PURE__ */ R(X, {
					size: "sm",
					icon: /* @__PURE__ */ R(vt, {}),
					label: `Remove: ${e.text}`,
					tooltip: !1,
					onClick: () => n(e.id)
				})
			] }, e.id))
		})]
	});
}
// src/components/range-calendar/RangeCalendar.tsx
var Ws = (e) => Gr(e, {
	day: "numeric",
	month: "short"
});
function Gs({ from: t, to: n, onRangeChange: r, maxDays: i, today: a = Br(), latest: o = a, className: s }) {
	let [c, l] = I(null), u = c ?? {
		from: t,
		to: n
	}, [d, f] = I(() => Q(n || t || a)), [p, m] = I(null), [h, g] = I(n || t || a), _ = F(null), v = F(!1);
	P(() => {
		l(null), (n || t) && (f(Q(n || t)), g(n || t));
	}, [t, n]), P(() => {
		v.current && (v.current = !1, _.current?.querySelector(`[data-day="${h}"]`)?.focus());
	});
	let y = (e) => !!(c && i && Math.abs(zr(c.from, e)) > i - 1), b = (e) => !!(o && e > o) || y(e), x = (e) => {
		if (b(e)) return;
		let t = Yr(u, e);
		t.to ? (l(null), r(t)) : l(t);
	}, S = u.to || (c && p && !b(p) ? p : ""), C = S && S < u.from ? S : u.from, w = S && S < u.from ? u.from : S || u.from, T = (e) => {
		let t = o && e > o ? o : e;
		v.current = !0, g(t), Vr(Q(t), d) || f(Q(t));
	}, E = (e, t) => {
		let n = Jr(e.key, t);
		n ? (e.preventDefault(), T(n)) : e.key === "Escape" && c && (e.preventDefault(), e.stopPropagation(), l(null));
	}, D = u.from && u.to ? zr(u.from, u.to) + 1 : 0, O = o ? Q(o) : null, k = qr(d);
	return /* @__PURE__ */ z("div", {
		className: e("iro-calendar", s),
		children: [
			/* @__PURE__ */ z("div", {
				className: "iro-calendar-head",
				children: [
					/* @__PURE__ */ R(X, {
						icon: /* @__PURE__ */ R(pt, {}),
						size: "sm",
						label: "Previous month",
						tooltip: !1,
						onClick: () => f(Hr(d, -1))
					}),
					/* @__PURE__ */ R("span", {
						className: "iro-calendar-title",
						"aria-live": "polite",
						children: k
					}),
					/* @__PURE__ */ R(X, {
						icon: /* @__PURE__ */ R(q, {}),
						size: "sm",
						label: "Next month",
						tooltip: !1,
						disabled: !!(O && Vr(d, O)),
						onClick: () => f(Hr(d, 1))
					})
				]
			}),
			/* @__PURE__ */ z("div", {
				ref: _,
				role: "group",
				"aria-label": k,
				className: "iro-calendar-grid",
				onPointerLeave: () => m(null),
				children: [Fr.map((e) => /* @__PURE__ */ R("span", {
					"aria-hidden": "true",
					className: "iro-calendar-weekday",
					children: e
				}, e)), Wr(d).map((e) => {
					let t = C !== "" && e === C, n = w !== "" && e === w, r = C !== "" && e > C && e < w;
					return /* @__PURE__ */ R("div", {
						className: "iro-calendar-cell",
						"data-band": r || (t || n) && w !== C || void 0,
						"data-start": t && w !== C || void 0,
						"data-end": n && w !== C || void 0,
						children: /* @__PURE__ */ R("button", {
							type: "button",
							"data-day": e,
							"data-edge": t || n || void 0,
							"data-inside": r || void 0,
							"data-outside": !Vr(Q(e), d) || void 0,
							"data-today": e === a || void 0,
							tabIndex: e === h ? 0 : -1,
							disabled: b(e),
							"aria-label": Kr(e),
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
			/* @__PURE__ */ R("p", {
				className: "iro-calendar-status",
				"aria-live": "polite",
				children: c ? `From ${Ws(c.from)}: now pick the last day${i ? ` (${i} days at most)` : ""}.` : D ? `${Ws(u.from)} – ${Ws(u.to)} · ${D} ${D === 1 ? "day" : "days"}` : "Pick the first day, then the last."
			})
		]
	});
}
// src/components/shimmer/Shimmer.tsx
function Ks({ className: t, ...n }) {
	return /* @__PURE__ */ R("span", {
		className: e("iro-shimmer", t),
		...n
	});
}
// src/components/reasoning/Reasoning.tsx
var qs = (e, t) => e ? "Thinking…" : t === void 0 ? "Thought" : `Thought for ${Math.round(t)} s`;
function Js({ children: t, streaming: n = !1, duration: r, label: i = qs, className: a }) {
	let [o, s] = I(n), [c, l] = I(!1);
	P(() => {
		c || s(n);
	}, [n, c]);
	let u = i(n, r);
	return /* @__PURE__ */ z(V.Root, {
		open: o,
		onOpenChange: (e) => {
			l(!0), s(e);
		},
		className: e("iro-reasoning", a),
		children: [/* @__PURE__ */ z(V.Trigger, {
			className: "iro-reasoning-trigger",
			children: [
				/* @__PURE__ */ R(jt, {}),
				R(n ? Ks : "span", { children: u }),
				/* @__PURE__ */ R(K, {})
			]
		}), /* @__PURE__ */ R(V.Panel, {
			className: "iro-reasoning-panel",
			children: /* @__PURE__ */ R("div", {
				className: "iro-reasoning-body",
				children: t
			})
		})]
	});
}
// src/components/run-bar/RunBar.tsx
function Ys({ value: t, label: n, parts: r, className: i }) {
	return /* @__PURE__ */ z(it.Root, {
		value: Math.min(Math.max(t, 0), 1) * 100,
		"aria-label": n,
		className: e("iro-run-bar", i),
		children: [/* @__PURE__ */ R(it.Track, {
			className: "iro-run-bar-track",
			children: /* @__PURE__ */ R(it.Indicator, {
				className: "iro-run-bar-fill",
				children: /* @__PURE__ */ R("span", {
					className: "iro-run-bar-label",
					children: n
				})
			})
		}), r && r.length > 1 ? /* @__PURE__ */ R("span", {
			className: "iro-run-bar-parts",
			"aria-hidden": "true",
			children: r.map((e, t) => /* @__PURE__ */ R("span", {
				className: "iro-run-bar-part",
				title: e
			}, t))
		}) : null]
	});
}
// src/components/schema-view/SchemaView.tsx
function Xs({ fields: e, open: t, required: n }) {
	return /* @__PURE__ */ R("ul", {
		className: "iro-schema-fields",
		children: e.map((e) => {
			let r = /* @__PURE__ */ z(L, { children: [
				/* @__PURE__ */ R("code", {
					className: "iro-schema-name",
					children: e.name
				}),
				/* @__PURE__ */ R("code", {
					className: "iro-schema-type",
					children: e.type
				}),
				e.required ? /* @__PURE__ */ R("span", {
					className: "iro-schema-required",
					children: n
				}) : null,
				e.default === void 0 ? null : /* @__PURE__ */ z("code", {
					className: "iro-schema-default",
					children: ["= ", e.default]
				})
			] }), i = e.description ? /* @__PURE__ */ R("p", {
				className: "iro-schema-description",
				children: e.description
			}) : null;
			return /* @__PURE__ */ R("li", {
				className: "iro-schema-field",
				children: e.children ? /* @__PURE__ */ z(V.Root, {
					defaultOpen: t,
					children: [
						/* @__PURE__ */ z(V.Trigger, {
							className: "iro-schema-head",
							children: [/* @__PURE__ */ R(K, {}), r]
						}),
						i,
						/* @__PURE__ */ R(V.Panel, {
							className: "iro-schema-panel",
							children: /* @__PURE__ */ R(Xs, {
								fields: e.children,
								open: t,
								required: n
							})
						})
					]
				}) : /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("div", {
					className: "iro-schema-head",
					children: r
				}), i] })
			}, e.name);
		})
	});
}
function Zs({ fields: t, method: n, title: r, description: i, defaultOpen: a = !1, requiredLabel: o = "required", className: s }) {
	return /* @__PURE__ */ z("section", {
		className: e("iro-schema", s),
		children: [n || r || i ? /* @__PURE__ */ z("header", {
			className: "iro-schema-top",
			children: [/* @__PURE__ */ z("div", {
				className: "iro-schema-endpoint",
				children: [n ? /* @__PURE__ */ R("span", {
					className: "iro-schema-method",
					"data-method": n.toLowerCase(),
					children: n.toUpperCase()
				}) : null, r ? /* @__PURE__ */ R("code", {
					className: "iro-schema-title",
					children: r
				}) : null]
			}), i ? /* @__PURE__ */ R("p", {
				className: "iro-schema-description",
				children: i
			}) : null]
		}) : null, /* @__PURE__ */ R(Xs, {
			fields: t,
			open: a,
			required: o
		})]
	});
}
// src/components/scroll-area/ScrollArea.tsx
function Qs({ children: t, direction: n = "vertical", maxHeight: r, fade: i = !1, className: a, "aria-label": o }) {
	let s = n === "both" ? ["vertical", "horizontal"] : [n];
	return /* @__PURE__ */ z(at.Root, {
		className: e("iro-scroll-area", a),
		"data-fade": i || void 0,
		style: { "--scroll-area-max": typeof r == "number" ? `${r}px` : r },
		children: [
			/* @__PURE__ */ R(at.Viewport, {
				className: "iro-scroll-area-viewport",
				"aria-label": o,
				children: /* @__PURE__ */ R(at.Content, {
					className: "iro-scroll-area-content",
					"data-direction": n,
					children: t
				})
			}),
			s.map((e) => /* @__PURE__ */ R(at.Scrollbar, {
				orientation: e,
				className: "iro-scroll-area-bar",
				children: /* @__PURE__ */ R(at.Thumb, { className: "iro-scroll-area-thumb" })
			}, e)),
			n === "both" ? /* @__PURE__ */ R(at.Corner, {}) : null
		]
	});
}
// src/components/scrub-field/ScrubField.tsx
var $s = 3, ec = .1, tc = 10;
function nc({ value: t, onValueChange: n, min: r, max: i, step: a = 1, label: o, "aria-label": s, unit: c, defaultValue: l, format: u, size: d = "md", disabled: f, className: p }) {
	let m = F(null), h = F(null), [g, _] = I(!1), v = {
		min: r,
		max: i,
		step: a
	}, y = (String(a).split(".")[1] ?? "").length, b = u ? u(t) : t.toFixed(y), x = i > r ? (Math.min(Math.max(t, r), i) - r) / (i - r) : 0, S = (e) => n(xn(e, v));
	return /* @__PURE__ */ z("div", {
		ref: m,
		role: "slider",
		tabIndex: f ? -1 : 0,
		"aria-label": s ?? (typeof o == "string" ? o : void 0),
		"aria-valuemin": r,
		"aria-valuemax": i,
		"aria-valuenow": t,
		"aria-valuetext": c ? `${b} ${c}` : b,
		"aria-disabled": f || void 0,
		"data-size": d,
		"data-typing": g || void 0,
		className: e("iro-scrub", p),
		onPointerDown: (e) => {
			f || g || e.button !== 0 || (e.currentTarget.setPointerCapture(e.pointerId), h.current = {
				x: e.clientX,
				start: t,
				moved: !1
			});
		},
		onPointerMove: (e) => {
			let t = h.current;
			if (!t) return;
			let n = e.clientX - t.x;
			if (!t.moved && Math.abs(n) < $s) return;
			t.moved = !0;
			let a = m.current?.getBoundingClientRect().width || 1;
			S(t.start + n / a * (i - r) * (e.shiftKey ? ec : 1));
		},
		onPointerUp: () => {
			let e = h.current;
			h.current = null, e && !e.moved && _(!0);
		},
		onPointerCancel: () => {
			h.current = null;
		},
		onKeyDown: (e) => {
			if (g || f) return;
			let n = e.shiftKey ? tc : 1, o = {
				ArrowRight: a * n,
				ArrowUp: a * n,
				ArrowLeft: -a * n,
				ArrowDown: -a * n,
				PageUp: a * tc,
				PageDown: -a * tc
			};
			e.key === "Enter" ? (e.preventDefault(), _(!0)) : e.key === "Home" || e.key === "End" ? (e.preventDefault(), S(e.key === "Home" ? r : i)) : o[e.key] !== void 0 && (e.preventDefault(), S(t + (o[e.key] ?? 0)));
		},
		onDoubleClick: () => {
			l === void 0 || f || (S(l), _(!1));
		},
		children: [/* @__PURE__ */ R("span", {
			className: "iro-scrub-fill",
			style: { width: `${x * 100}%` }
		}), g ? /* @__PURE__ */ R("input", {
			autoFocus: !0,
			"aria-label": s ?? (typeof o == "string" ? o : "Value"),
			defaultValue: t.toFixed(y),
			className: "iro-scrub-input",
			onFocus: (e) => e.currentTarget.select(),
			onBlur: (e) => {
				let t = Sn(e.currentTarget.value, v);
				t !== null && n(t), _(!1), m.current?.focus();
			},
			onKeyDown: (e) => {
				e.key === "Enter" && e.currentTarget.blur(), e.key === "Escape" && (e.currentTarget.value = t.toFixed(y), e.currentTarget.blur());
			}
		}) : /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("span", {
			className: "iro-scrub-label",
			children: o
		}), /* @__PURE__ */ z("span", {
			className: "iro-scrub-value",
			children: [b, c ? /* @__PURE__ */ R("span", {
				className: "iro-scrub-unit",
				children: c
			}) : null]
		})] })]
	});
}
// src/components/section-title/SectionTitle.tsx
function rc({ icon: t, actions: n, level: r = 3, className: i, children: a, ...o }) {
	let s = `h${r}`;
	return /* @__PURE__ */ z("div", {
		className: e("iro-section-title", i),
		...o,
		children: [
			t ? /* @__PURE__ */ R("span", {
				className: "iro-section-title-icon",
				children: t
			}) : null,
			/* @__PURE__ */ R(s, {
				className: "iro-section-title-text",
				children: a
			}),
			n
		]
	});
}
// src/components/share-bar/ShareBar.tsx
function ic({ label: e, parts: t, legend: n = !0, size: r = "md", format: i = cr, ...a }) {
	let o = t.reduce((e, t) => e + Math.max(t.value, 0), 0), s = t.map((e) => o > 0 ? Math.max(e.value, 0) / o : 0), c = t.map((e, t) => lr(t, e.color)), l = t.map((e, t) => `${e.name} ${ur(s[t])}`).join(", ");
	return /* @__PURE__ */ R(Bn, {
		name: "share-bar",
		label: e,
		legend: n ? t.map((e, t) => ({
			name: e.name,
			color: c[t],
			kind: "box",
			value: i(e.value),
			share: ur(s[t])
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
				ur(s[t])
			])
		},
		...a,
		children: /* @__PURE__ */ R("div", {
			className: "iro-share-bar-track iro-chart-series",
			"data-size": r,
			role: "img",
			"aria-label": `${e}: ${l}`,
			children: t.map((e, t) => s[t] > 0 ? /* @__PURE__ */ R("span", {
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
function ac({ title: t, children: r, actions: i, side: a = "right", resizable: o = !1, defaultWidth: s, onWidthChange: c, trigger: l, open: u, onOpenChange: d, bare: f, "aria-label": p, closeLabel: m = "Close", className: h }) {
	let g = J(), _ = F(null);
	return /* @__PURE__ */ z(H.Root, {
		open: u,
		onOpenChange: d ? (e) => d(e) : void 0,
		children: [l ? /* @__PURE__ */ R(H.Trigger, { render: l }) : null, /* @__PURE__ */ z(H.Portal, {
			container: g,
			children: [/* @__PURE__ */ R(H.Backdrop, { className: "iro-dialog-backdrop" }), /* @__PURE__ */ z(H.Popup, {
				ref: _,
				className: e("iro-sheet", h),
				"data-side": a,
				"data-resizable": o || void 0,
				style: o && s ? { width: s } : void 0,
				"aria-label": t ? void 0 : p,
				children: [
					t ? /* @__PURE__ */ z("header", {
						className: "iro-sheet-header",
						children: [
							/* @__PURE__ */ R(H.Title, {
								className: "iro-sheet-title",
								children: t
							}),
							i ? /* @__PURE__ */ R("div", {
								className: "iro-sheet-actions",
								children: i
							}) : null,
							/* @__PURE__ */ R(H.Close, { render: /* @__PURE__ */ R(X, {
								icon: /* @__PURE__ */ R(vt, {}),
								label: m,
								size: "sm",
								tooltip: !1
							}) })
						]
					}) : null,
					/* @__PURE__ */ R("div", {
						className: "iro-sheet-body",
						"data-bare": f || void 0,
						children: r
					}),
					o ? /* @__PURE__ */ R(n, {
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
var oc = 4;
function sc({ option: e }) {
	return /* @__PURE__ */ z(ot.Item, {
		value: e.value,
		disabled: e.disabled,
		className: "iro-option",
		children: [
			/* @__PURE__ */ R("span", {
				className: "iro-option-slot",
				children: /* @__PURE__ */ R(ot.ItemIndicator, {
					className: "iro-option-check",
					children: /* @__PURE__ */ R(ut, {})
				})
			}),
			e.icon ? /* @__PURE__ */ R("span", {
				className: "iro-option-icon",
				children: e.icon
			}) : null,
			/* @__PURE__ */ R(ot.ItemText, {
				className: "iro-option-label",
				children: e.label
			}),
			e.hint ? /* @__PURE__ */ R("span", {
				className: "iro-option-end",
				children: e.hint
			}) : null
		]
	});
}
function cc({ options: t, value: n, onValueChange: r, placeholder: i = "None", size: a = "md", disabled: o, id: s, className: c, "aria-label": l }) {
	let u = J(), d = On(t), f = t.find((e) => e.value === n) ?? null;
	return /* @__PURE__ */ z(ot.Root, {
		value: n,
		onValueChange: (e) => r(e),
		disabled: o,
		children: [/* @__PURE__ */ z(ot.Trigger, {
			id: s,
			"aria-label": l,
			"data-size": a,
			className: e("iro-select", c),
			children: [
				f?.icon ? /* @__PURE__ */ R("span", {
					className: "iro-select-lead",
					children: f.icon
				}) : null,
				/* @__PURE__ */ R(ot.Value, {
					className: "iro-select-value",
					children: () => f?.label ?? /* @__PURE__ */ R("span", {
						className: "iro-select-placeholder",
						children: i
					})
				}),
				/* @__PURE__ */ R(ot.Icon, {
					className: "iro-select-icon",
					children: /* @__PURE__ */ R(K, {})
				})
			]
		}), /* @__PURE__ */ R(ot.Portal, {
			container: u,
			children: /* @__PURE__ */ R(ot.Positioner, {
				sideOffset: oc,
				alignItemWithTrigger: !1,
				className: "iro-positioner",
				children: /* @__PURE__ */ R(ot.Popup, {
					className: "iro-popup iro-popup-list",
					children: d ? d.map((e) => /* @__PURE__ */ z(ot.Group, {
						className: "iro-popup-group",
						children: [e.value ? /* @__PURE__ */ R(ot.GroupLabel, {
							className: "iro-popup-label",
							children: e.value
						}) : null, e.items.map((e) => /* @__PURE__ */ R(sc, { option: e }, e.value))]
					}, e.value)) : t.map((e) => /* @__PURE__ */ R(sc, { option: e }, e.value))
				})
			})
		})]
	});
}
// src/components/sources/Sources.tsx
function lc({ sources: t, label: n = (e) => `Used ${e} ${e === 1 ? "source" : "sources"}`, defaultOpen: r = !1, className: i }) {
	return /* @__PURE__ */ z(V.Root, {
		defaultOpen: r,
		className: e("iro-sources", i),
		children: [/* @__PURE__ */ z(V.Trigger, {
			className: "iro-sources-trigger",
			children: [n(t.length), /* @__PURE__ */ R(K, {})]
		}), /* @__PURE__ */ R(V.Panel, {
			className: "iro-sources-panel",
			children: /* @__PURE__ */ R("ol", {
				className: "iro-sources-list",
				children: t.map((e, t) => /* @__PURE__ */ z("li", { children: [/* @__PURE__ */ R("span", {
					className: "iro-sources-number",
					children: t + 1
				}), /* @__PURE__ */ z("a", {
					href: e.href,
					target: "_blank",
					rel: "noreferrer",
					className: "iro-sources-link",
					children: [/* @__PURE__ */ R("span", {
						className: "iro-sources-title",
						children: e.title
					}), e.site ? /* @__PURE__ */ R("span", {
						className: "iro-sources-site",
						children: e.site
					}) : null]
				})] }, e.href))
			})
		})]
	});
}
// src/components/sparkline/Sparkline.tsx
var uc = 5;
function dc({ values: t, label: n, color: r = "var(--iro-chart-1)", area: i = !1, height: a = 32, format: o = cr, className: s, style: c, ...l }) {
	let [u, d] = pr(), f = Math.min(...t), p = Math.max(...t) - f || 1, m = t.map((e, n) => [uc + n / Math.max(t.length - 1, 1) * (d - 10), uc + (1 - (e - f) / p) * (a - 10)]), h = m.at(-1), g = t.length > 0 ? `${n}: from ${o(t[0])} to ${o(t[t.length - 1])}` : n;
	return /* @__PURE__ */ R("div", {
		ref: u,
		role: "img",
		"aria-label": g,
		className: e("iro-sparkline", s),
		style: {
			height: a,
			color: r,
			...c
		},
		...l,
		children: d > 0 && h ? /* @__PURE__ */ R("svg", {
			width: d,
			height: a,
			"aria-hidden": "true",
			children: /* @__PURE__ */ z("g", {
				className: "iro-chart-series",
				children: [
					i ? /* @__PURE__ */ R("path", {
						className: "iro-chart-area",
						d: Wn(m, a, !0)
					}) : null,
					/* @__PURE__ */ R("path", {
						className: "iro-chart-line",
						d: Un(m, !0)
					}),
					/* @__PURE__ */ R("circle", {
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
var fc = () => {
	if (typeof window > "u") return;
	let e = window;
	return e.SpeechRecognition ?? e.webkitSpeechRecognition;
};
function pc({ onTranscript: t, lang: n, label: r = "Dictate", stopLabel: i = "Stop dictating", unsupportedLabel: a = "Dictation isn't available in this browser", size: o = "md", className: s }) {
	let [c, l] = I(!1), u = F(null), d = F(t);
	d.current = t;
	let f = fc();
	P(() => () => u.current?.abort(), []);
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
	return /* @__PURE__ */ R(X, {
		icon: /* @__PURE__ */ R(Bt, {}),
		label: f ? c ? i : r : a,
		size: o,
		active: c,
		disabled: !f,
		"data-listening": c || void 0,
		className: e("iro-speech-input", s),
		onClick: () => c ? u.current?.stop() : p()
	});
}
// src/components/splitter/share.ts
function mc(e, t, { min: n, max: r, minStart: i, minEnd: a }) {
	let o = t > 0 ? Math.max(n, i / t) : n, s = t > 0 ? Math.min(r, 1 - a / t) : r;
	return Math.min(Math.max(e, o), Math.max(o, s));
}
// src/components/splitter/Splitter.tsx
var hc = .02, gc = .05;
function _c({ container: t, share: n, onShareChange: r, onCommit: i, onReset: a, min: o = .2, max: s = .8, minStart: c = 0, minEnd: l = 0, label: u = "Resize panes", className: d }) {
	let f = F(null), p = F(n);
	p.current = n;
	let m = (e) => {
		let n = t.current?.getBoundingClientRect().width ?? 0;
		p.current = mc(e, n, {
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
	}, g = (e) => {
		let n = t.current?.getBoundingClientRect().width;
		f.current && n && m(f.current.share + (e.clientX - f.current.x) / n);
	}, _ = () => {
		f.current && (f.current = null, i?.(p.current));
	}, v = (e) => e.key === "ArrowLeft" || e.key === "ArrowRight";
	return /* @__PURE__ */ R("div", {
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
			let t = e.shiftKey ? gc : hc;
			m(n + (e.key === "ArrowLeft" ? -t : t));
		},
		onKeyUp: (e) => {
			v(e) && i?.(p.current);
		},
		onDoubleClick: a,
		className: e("iro-splitter", d),
		children: /* @__PURE__ */ R("span", { className: "iro-splitter-line" })
	});
}
// src/components/stack-trace/stack.ts
var vc = /^\s*at (?:(.+?) \()?(.+?)(?::(\d+))?(?::(\d+))?\)?$/, yc = /^(.*?)@(.+?)(?::(\d+))?(?::(\d+))?$/, bc = /node_modules|^node:|^internal\/|^<anonymous>$|^native$/;
function xc(e) {
	let t = e.split(/\r?\n/), n = [], r = [];
	for (let e of t) {
		let t = e.match(vc) ?? (e.includes("@") ? e.match(yc) : null);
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
			internal: bc.test(a)
		});
	}
	return {
		message: r.join(" "),
		frames: n
	};
}
// src/components/stack-trace/StackTrace.tsx
var Sc = ({ file: e, line: t, column: n }) => [
	e,
	t,
	n
].filter((e) => e !== void 0).join(":");
function Cc({ stack: t, onOpenFrame: n, defaultShowInternal: r = !1, className: i }) {
	let [a, o] = I(r), { message: s, frames: c } = xc(t), l = c.filter((e) => e.internal).length, u = a ? c : c.filter((e) => !e.internal);
	return /* @__PURE__ */ z("figure", {
		className: e("iro-stack-trace", i),
		children: [
			/* @__PURE__ */ z("figcaption", {
				className: "iro-stack-trace-head",
				children: [
					/* @__PURE__ */ R(Ct, {}),
					/* @__PURE__ */ R("span", {
						className: "iro-stack-trace-message",
						children: s || "Error"
					}),
					/* @__PURE__ */ R(ii, {
						text: t,
						label: "Copy stack trace"
					})
				]
			}),
			/* @__PURE__ */ R("ol", {
				className: "iro-stack-trace-frames",
				children: u.map((e, t) => /* @__PURE__ */ z("li", {
					"data-internal": e.internal || void 0,
					className: "iro-stack-trace-frame",
					children: [/* @__PURE__ */ R("span", {
						className: "iro-stack-trace-fn",
						children: e.fn ?? "(anonymous)"
					}), n ? /* @__PURE__ */ R("button", {
						type: "button",
						className: "iro-stack-trace-place",
						onClick: () => n(e),
						children: Sc(e)
					}) : /* @__PURE__ */ R("span", {
						className: "iro-stack-trace-place",
						children: Sc(e)
					})]
				}, t))
			}),
			l > 0 ? /* @__PURE__ */ z("button", {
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
var wc = [
	1,
	2,
	3,
	4,
	5
];
function Tc({ value: t, onValueChange: n, readOnly: r, size: i = "md", label: a = "Rating", tone: o = "default", className: s }) {
	let [c, l] = I(null), u = (e) => n?.(Math.max(0, Math.min(5, e))), d = c ?? t;
	return r ? /* @__PURE__ */ R("span", {
		role: "img",
		"aria-label": `${t} of 5 stars`,
		"data-size": i,
		"data-tone": o,
		className: e("iro-stars", s),
		children: wc.map((e) => /* @__PURE__ */ R("span", {
			className: "iro-star",
			"data-on": e <= t || void 0,
			children: /* @__PURE__ */ R(Kt, {})
		}, e))
	}) : /* @__PURE__ */ R($e, {
		"aria-label": a,
		value: t ? String(t) : "",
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
		className: e("iro-stars", s),
		children: wc.map((e) => /* @__PURE__ */ R(Qe.Root, {
			value: String(e),
			"aria-label": `${e} star${e === 1 ? "" : "s"}`,
			"data-on": e <= d || void 0,
			"data-preview": c !== null || void 0,
			className: "iro-star",
			onMouseEnter: () => l(e),
			onClick: () => {
				t === e && u(0);
			},
			children: /* @__PURE__ */ R(Kt, {})
		}, e))
	});
}
// src/components/stat/Stat.tsx
function Ec({ label: t, value: n, change: r, icon: i, hint: a, chart: o, variant: s = "card", className: c, ...l }) {
	let u = /* @__PURE__ */ z(L, { children: [
		/* @__PURE__ */ z("span", {
			className: "iro-stat-label",
			children: [i, t]
		}),
		/* @__PURE__ */ R("span", {
			className: "iro-stat-value",
			children: n
		}),
		r ? /* @__PURE__ */ R("span", {
			className: "iro-stat-change",
			children: r
		}) : null,
		a ? /* @__PURE__ */ R("span", {
			className: "iro-stat-hint",
			children: a
		}) : null,
		o ? /* @__PURE__ */ R("div", {
			className: "iro-stat-chart",
			children: o
		}) : null
	] });
	return R(s === "card" ? Cs : "div", {
		"data-variant": s,
		className: e("iro-stat", c),
		...l,
		children: u
	});
}
// src/components/stat-strip/StatStrip.tsx
function Dc({ stats: t, loading: n = !1, className: r, ...i }) {
	return /* @__PURE__ */ R("div", {
		className: e("iro-stat-strip", r),
		...i,
		children: t.map((e) => /* @__PURE__ */ z("div", {
			className: "iro-stat-strip-cell",
			children: [
				/* @__PURE__ */ z("span", {
					className: "iro-stat-strip-label",
					children: [e.icon, e.label]
				}),
				n ? /* @__PURE__ */ R(ma, {
					width: 64,
					height: 28
				}) : /* @__PURE__ */ R("span", {
					className: "iro-stat-strip-value",
					children: e.value
				}),
				e.sub ? /* @__PURE__ */ R("span", {
					className: "iro-stat-strip-sub",
					children: e.sub
				}) : null
			]
		}, e.label))
	});
}
// src/components/status-dot/StatusDot.tsx
function Oc({ tone: t = "neutral", pulse: n, label: r, className: i, ...a }) {
	return /* @__PURE__ */ z("span", {
		...r ? {
			role: "img",
			"aria-label": r
		} : { "aria-hidden": !0 },
		"data-tone": t,
		"data-pulse": n,
		className: e("iro-status-dot", i),
		...a,
		children: [n ? /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("span", { className: "iro-status-dot-ring" }), /* @__PURE__ */ R("span", {
			className: "iro-status-dot-ring",
			"data-late": ""
		})] }) : null, /* @__PURE__ */ R("span", { className: "iro-status-dot-core" })]
	});
}
// src/components/stepper/Stepper.tsx
function kc({ steps: t, current: n, orientation: r = "horizontal", onStepClick: i, className: a, ...o }) {
	return /* @__PURE__ */ R("ol", {
		"data-orientation": r,
		className: e("iro-stepper", a),
		...o,
		children: t.map(({ label: e, description: t }, r) => {
			let a = r < n ? "done" : r === n ? "current" : "waiting", o = /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("span", {
				className: "iro-stepper-marker",
				"aria-hidden": "true",
				children: a === "done" ? /* @__PURE__ */ R(ut, {}) : r + 1
			}), /* @__PURE__ */ z("span", {
				className: "iro-stepper-text",
				children: [/* @__PURE__ */ R("span", {
					className: "iro-stepper-label",
					children: e
				}), t ? /* @__PURE__ */ R("span", {
					className: "iro-stepper-description",
					children: t
				}) : null]
			})] });
			return /* @__PURE__ */ R("li", {
				"data-state": a,
				"aria-current": a === "current" ? "step" : void 0,
				children: a === "done" && i ? /* @__PURE__ */ R("button", {
					type: "button",
					className: "iro-stepper-step",
					onClick: () => i(r),
					children: o
				}) : /* @__PURE__ */ R("span", {
					className: "iro-stepper-step",
					children: o
				})
			}, e);
		})
	});
}
// src/components/suggestions/Suggestions.tsx
function Ac({ suggestions: t, onPick: n, className: r, "aria-label": i = "Suggestions" }) {
	let a = t.map((e) => typeof e == "string" ? { text: e } : e);
	return /* @__PURE__ */ R("ul", {
		"aria-label": i,
		className: e("iro-suggestions", r),
		children: a.map(({ text: e, icon: t }) => /* @__PURE__ */ R("li", { children: /* @__PURE__ */ z("button", {
			type: "button",
			className: "iro-suggestion",
			onClick: () => n(e),
			children: [t, e]
		}) }, e))
	});
}
// src/components/syntax-text/SyntaxText.tsx
function jc(e, n, r, i) {
	let a = [], o = r, s = 0;
	for (; s < n.length;) {
		let r = n[s], i = s + 1;
		for (; i < n.length && n[i].from < r.to;) i++;
		r.from > o && a.push(e.slice(o, r.from)), a.push(/* @__PURE__ */ R("span", {
			className: t(r),
			title: r.message,
			children: jc(e, n.slice(s + 1, i), r.from, r.to)
		}, `${r.from}-${r.type}`)), o = r.to, s = i;
	}
	return o < i && a.push(e.slice(o, i)), a;
}
function Mc({ text: t, className: n, ...i }) {
	let a = Fe(() => jc(t, r(t).filter((e) => e.to > e.from), 0, t.length), [t]);
	return /* @__PURE__ */ R("code", {
		className: e("iro-syntax-text", n),
		...i,
		children: a
	});
}
// src/components/tabs/Tabs.tsx
var Nc = /* @__PURE__ */ new Set([
	"ArrowLeft",
	"ArrowRight",
	"Home",
	"End"
]);
function Pc(e) {
	return {
		"data-checkable": e.checked !== void 0 || void 0,
		"data-menu": e.menu?.length ? !0 : void 0
	};
}
function Fc({ tab: e, active: t }) {
	let n = Pc(e), r = /* @__PURE__ */ z("span", {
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
	return !n["data-checkable"] && !n["data-menu"] ? r : /* @__PURE__ */ z("span", {
		className: "iro-tab-wrap",
		children: [
			n["data-checkable"] ? /* @__PURE__ */ R("span", {
				className: "iro-tab-check",
				children: /* @__PURE__ */ R(Qr, {
					checked: !!e.checked,
					onCheckedChange: (t) => e.onCheckedChange?.(t),
					"aria-label": e.checkLabel ?? (typeof e.label == "string" ? `Use ${e.label}` : "Use")
				})
			}) : null,
			r,
			e.menu?.length ? /* @__PURE__ */ R(kr, {
				items: e.menu,
				trigger: /* @__PURE__ */ R("button", {
					type: "button",
					className: "iro-tab-menu",
					"aria-label": e.menuLabel ?? "More",
					children: /* @__PURE__ */ R(K, {})
				})
			}) : null
		]
	});
}
function Ic({ tabs: t, value: n, onValueChange: r, variant: i = "line", className: a, "aria-label": o }) {
	let s = t.some((e) => e.checked !== void 0 || e.menu?.length), c = t.find((e) => e.value === n), l = F(!1);
	return /* @__PURE__ */ z(st.Root, {
		value: n,
		onValueChange: (e) => r(e),
		"data-variant": i,
		"data-problem": c?.problem ? "" : void 0,
		className: e("iro-tabs", a),
		children: [/* @__PURE__ */ z("div", {
			className: "iro-tabs-bar",
			"data-iro-scroll": "quiet",
			children: [/* @__PURE__ */ z(st.List, {
				className: "iro-tabs-list",
				"aria-label": o,
				onKeyDownCapture: (e) => {
					l.current = Nc.has(e.key);
				},
				children: [t.map((e) => /* @__PURE__ */ z(st.Tab, {
					value: e.value,
					disabled: e.disabled,
					title: e.problem,
					onFocus: () => {
						l.current && !e.disabled && e.value !== n && r(e.value), l.current = !1;
					},
					"data-problem": e.problem ? "" : void 0,
					className: "iro-tab",
					...Pc(e),
					children: [
						e.icon,
						e.label,
						e.badge
					]
				}, e.value)), i === "folder" ? null : /* @__PURE__ */ R(st.Indicator, { className: "iro-tabs-indicator" })]
			}), s ? /* @__PURE__ */ R("div", {
				className: "iro-tabs-list iro-tabs-extras",
				children: t.map((e) => /* @__PURE__ */ R(Fc, {
					tab: e,
					active: e.value === n
				}, e.value))
			}) : null]
		}), t.map((e) => e.content === void 0 ? null : /* @__PURE__ */ R(st.Panel, {
			value: e.value,
			className: "iro-tabs-panel",
			children: e.content
		}, e.value))]
	});
}
// src/components/tag-input/tags.ts
function Lc(e, t, n = Infinity) {
	let r = [...e];
	for (let e of t.split(",")) {
		let t = e.trim();
		if (r.length >= n) break;
		t && !r.some((e) => e.toLowerCase() === t.toLowerCase()) && r.push(t);
	}
	return r;
}
// src/components/tag-input/TagInput.tsx
function Rc({ value: t, onValueChange: n, placeholder: r, max: i, size: a = "md", disabled: o, invalid: s, id: c, className: l, "aria-label": u, removeLabel: d = (e) => `Remove ${e}` }) {
	let [f, p] = I(""), m = F(null), h = (e) => {
		let r = Lc(t, e, i);
		r.length !== t.length && n(r), p("");
	};
	return /* @__PURE__ */ z("div", {
		className: e("iro-text-field", "iro-tag-input", l),
		"data-size": a,
		"data-invalid": s || void 0,
		"data-disabled": o || void 0,
		onClick: () => m.current?.focus(),
		children: [t.map((e) => /* @__PURE__ */ R($r, {
			size: "sm",
			removeLabel: d(e),
			onRemove: o ? void 0 : () => n(t.filter((t) => t !== e)),
			children: e
		}, e)), /* @__PURE__ */ R(qe, {
			ref: m,
			id: c,
			value: f,
			disabled: o,
			placeholder: t.length === 0 ? r : void 0,
			"aria-label": u,
			"aria-invalid": s || void 0,
			className: "iro-text-field-input iro-tag-input-input",
			onChange: (e) => {
				let t = e.currentTarget.value;
				t.includes(",") ? h(t) : p(t);
			},
			onKeyDown: (e) => {
				(e.key === "Enter" || e.key === ",") && f.trim() ? (e.preventDefault(), h(f)) : e.key === "Backspace" && !f && t.length > 0 && n(t.slice(0, -1));
			},
			onBlur: () => f.trim() && h(f)
		})]
	});
}
// src/components/terminal/Terminal.tsx
var zc = 24, Bc = (e) => typeof e == "string" ? e : e.text;
function Vc({ lines: t, title: n = "Terminal", maxHeight: r = 320, running: i = !1, className: a }) {
	let o = F(null), s = F(!0);
	return P(() => {
		let e = o.current;
		e && s.current && (e.scrollTop = e.scrollHeight);
	}, [t.length]), /* @__PURE__ */ z("figure", {
		className: e("iro-terminal", a),
		children: [/* @__PURE__ */ z("figcaption", {
			className: "iro-terminal-head",
			children: [
				/* @__PURE__ */ R("span", {
					className: "iro-terminal-dots",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ R("span", {
					className: "iro-terminal-title",
					children: n
				}),
				/* @__PURE__ */ R(ii, {
					text: t.map(Bc).join("\n"),
					label: "Copy output"
				})
			]
		}), /* @__PURE__ */ R("pre", {
			ref: o,
			tabIndex: 0,
			"data-running": i || void 0,
			className: "iro-terminal-body",
			style: { "--terminal-max": `${r}px` },
			onScroll: (e) => {
				let t = e.currentTarget;
				s.current = t.scrollHeight - t.scrollTop - t.clientHeight <= zc;
			},
			children: t.map((e, t) => /* @__PURE__ */ R("span", {
				"data-kind": typeof e == "string" ? void 0 : e.kind,
				className: "iro-terminal-line",
				children: Bc(e) || "​"
			}, t))
		})]
	});
}
// src/components/test-results/TestResults.tsx
var Hc = {
	passed: {
		label: "Passed",
		icon: /* @__PURE__ */ R(bt, {})
	},
	failed: {
		label: "Failed",
		icon: /* @__PURE__ */ R(Ct, {})
	},
	skipped: {
		label: "Skipped",
		icon: /* @__PURE__ */ R(dt, {})
	},
	running: {
		label: "Running",
		icon: /* @__PURE__ */ R(Zt, {})
	}
}, Uc = [
	"passed",
	"failed",
	"skipped"
], Wc = (e) => e < 1e3 ? `${Math.round(e)} ms` : `${(e / 1e3).toFixed(1)} s`;
function Gc({ suites: t, title: n, className: r }) {
	let i = t.flatMap((e) => e.tests), a = Object.fromEntries(Uc.map((e) => [e, i.filter((t) => t.status === e).length])), o = i.reduce((e, t) => e + (t.duration ?? 0), 0);
	return /* @__PURE__ */ z("section", {
		className: e("iro-test-results", r),
		children: [
			/* @__PURE__ */ z("header", {
				className: "iro-test-results-head",
				children: [
					n ? /* @__PURE__ */ R("span", {
						className: "iro-test-results-title",
						children: n
					}) : null,
					/* @__PURE__ */ R("span", {
						className: "iro-test-results-counts",
						children: Uc.map((e) => a[e] > 0 ? /* @__PURE__ */ z("span", {
							"data-status": e,
							className: "iro-test-results-count",
							children: [
								a[e],
								" ",
								e
							]
						}, e) : null)
					}),
					o > 0 ? /* @__PURE__ */ R("span", {
						className: "iro-test-results-time",
						children: Wc(o)
					}) : null
				]
			}),
			/* @__PURE__ */ R("div", {
				className: "iro-test-results-bar",
				"aria-hidden": "true",
				children: Uc.map((e) => a[e] > 0 ? /* @__PURE__ */ R("span", {
					"data-status": e,
					style: { flexGrow: a[e] }
				}, e) : null)
			}),
			t.map((e) => {
				let t = e.tests.some((e) => e.status === "failed");
				return /* @__PURE__ */ z(V.Root, {
					defaultOpen: t,
					"data-failing": t || void 0,
					className: "iro-test-suite",
					children: [/* @__PURE__ */ z(V.Trigger, {
						className: "iro-test-suite-trigger",
						children: [
							/* @__PURE__ */ R(K, {}),
							/* @__PURE__ */ R("span", {
								className: "iro-test-suite-name",
								children: e.name
							}),
							/* @__PURE__ */ z("span", {
								className: "iro-test-suite-tally",
								children: [
									e.tests.filter((e) => e.status === "passed").length,
									"/",
									e.tests.length
								]
							})
						]
					}), /* @__PURE__ */ R(V.Panel, {
						className: "iro-test-suite-panel",
						children: /* @__PURE__ */ R("ul", {
							className: "iro-test-suite-tests",
							children: e.tests.map((e) => /* @__PURE__ */ z("li", {
								"data-status": e.status,
								className: "iro-test-case",
								children: [/* @__PURE__ */ z("span", {
									className: "iro-test-case-row",
									children: [
										/* @__PURE__ */ R("span", {
											className: "iro-test-case-icon",
											role: "img",
											"aria-label": Hc[e.status].label,
											children: Hc[e.status].icon
										}),
										/* @__PURE__ */ R("span", {
											className: "iro-test-case-name",
											children: e.name
										}),
										e.duration === void 0 ? null : /* @__PURE__ */ R("span", {
											className: "iro-test-case-time",
											children: Wc(e.duration)
										})
									]
								}), e.error ? /* @__PURE__ */ R("div", {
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
// src/components/time-field/TimeField.tsx
function Kc({ value: t, onValueChange: n, seconds: r = !1, className: i, ...a }) {
	return /* @__PURE__ */ R(di, {
		type: "time",
		value: t,
		step: r ? 1 : 60,
		onChange: (e) => n(e.currentTarget.value),
		className: e("iro-time-field", i),
		...a
	});
}
// src/components/timeline/Timeline.tsx
function qc({ items: t, className: n, ...r }) {
	return /* @__PURE__ */ R("ol", {
		className: e("iro-timeline", n),
		...r,
		children: t.map(({ id: e, title: t, time: n, description: r, content: i, icon: a, tone: o = "neutral" }) => /* @__PURE__ */ z("li", {
			"data-tone": o,
			children: [/* @__PURE__ */ R("span", {
				className: "iro-timeline-marker",
				"data-icon": a ? "" : void 0,
				"aria-hidden": "true",
				children: a
			}), /* @__PURE__ */ z("div", {
				className: "iro-timeline-body",
				children: [
					/* @__PURE__ */ z("div", {
						className: "iro-timeline-head",
						children: [/* @__PURE__ */ R("span", {
							className: "iro-timeline-title",
							children: t
						}), n ? /* @__PURE__ */ R("span", {
							className: "iro-timeline-time",
							children: n
						}) : null]
					}),
					r ? /* @__PURE__ */ R("div", {
						className: "iro-timeline-description",
						children: r
					}) : null,
					i ? /* @__PURE__ */ R("div", {
						className: "iro-timeline-content",
						children: i
					}) : null
				]
			})]
		}, e))
	});
}
// src/components/toaster/Toaster.tsx
var Jc = 3800, Yc = 7e3, Xc = 4, Zc = {
	info: /* @__PURE__ */ R(yt, {}),
	success: /* @__PURE__ */ R(bt, {}),
	warning: /* @__PURE__ */ R(St, {}),
	error: /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("span", {
		className: "iro-toast-alert",
		children: /* @__PURE__ */ R(Ct, {})
	}), /* @__PURE__ */ R("span", {
		className: "iro-toast-cross",
		children: /* @__PURE__ */ R(xt, {})
	})] })
}, Qc = ct.createToastManager();
function $c({ closeLabel: e }) {
	let { toasts: t } = ct.useToastManager();
	return t.map((t) => {
		let n = t.type ?? "info";
		return /* @__PURE__ */ R(ct.Root, {
			toast: t,
			className: "iro-toast",
			"data-tone": n,
			children: /* @__PURE__ */ z(ct.Content, {
				className: "iro-toast-content",
				children: [
					/* @__PURE__ */ R("span", {
						className: "iro-toast-icon",
						children: Zc[n] ?? Zc.info
					}),
					/* @__PURE__ */ z("div", {
						className: "iro-toast-text",
						children: [
							/* @__PURE__ */ R(ct.Title, { className: "iro-toast-title" }),
							/* @__PURE__ */ R(ct.Description, { className: "iro-toast-description" }),
							t.actionProps ? /* @__PURE__ */ R(ct.Action, { className: "iro-toast-link" }) : null
						]
					}),
					t.actionProps ? /* @__PURE__ */ R(ct.Action, { render: /* @__PURE__ */ R(Y, {
						size: "sm",
						className: "iro-toast-button"
					}) }) : null,
					/* @__PURE__ */ R(ct.Close, {
						className: "iro-toast-close",
						"aria-label": e,
						children: /* @__PURE__ */ R(vt, {})
					})
				]
			})
		}, t.id);
	});
}
function el({ title: e, description: t, tone: n = "info", action: r, timeout: i }) {
	return Qc.add({
		title: e,
		description: t,
		type: n,
		timeout: i ?? (n === "error" ? Yc : Jc),
		actionProps: r ? {
			children: r.label,
			onClick: r.onClick
		} : void 0
	});
}
function tl(e) {
	Qc.close(e);
}
function nl({ closeLabel: e = "Dismiss", offset: t = 0 }) {
	let n = J();
	return /* @__PURE__ */ R(ct.Provider, {
		toastManager: Qc,
		limit: Xc,
		children: /* @__PURE__ */ R(ct.Portal, {
			container: n,
			children: /* @__PURE__ */ R(ct.Viewport, {
				className: "iro-toaster",
				style: { "--toaster-offset": `${t}px` },
				children: /* @__PURE__ */ R($c, { closeLabel: e })
			})
		})
	});
}
// src/components/tool-call/ToolCall.tsx
var rl = {
	running: {
		label: "Running",
		icon: /* @__PURE__ */ R(Zt, {})
	},
	done: {
		label: "Done",
		icon: /* @__PURE__ */ R(bt, {})
	},
	error: {
		label: "Failed",
		icon: /* @__PURE__ */ R(Ct, {})
	}
};
function il({ name: t, summary: n, status: r, input: i, output: a, icon: o, defaultOpen: s = !1, inputLabel: c = "Input", outputLabel: l = "Output", className: u }) {
	let d = rl[r];
	return /* @__PURE__ */ z(V.Root, {
		defaultOpen: s,
		"data-status": r,
		className: e("iro-tool-call", u),
		children: [/* @__PURE__ */ z(V.Trigger, {
			className: "iro-tool-call-trigger",
			children: [
				/* @__PURE__ */ R("span", {
					className: "iro-tool-call-icon",
					children: o ?? /* @__PURE__ */ R(Mt, {})
				}),
				/* @__PURE__ */ R("code", {
					className: "iro-tool-call-name",
					children: t
				}),
				n ? /* @__PURE__ */ R("span", {
					className: "iro-tool-call-summary",
					children: n
				}) : null,
				/* @__PURE__ */ R("span", {
					className: "iro-tool-call-state",
					role: "img",
					"aria-label": d.label,
					children: d.icon
				}),
				/* @__PURE__ */ R(K, {})
			]
		}), i || a ? /* @__PURE__ */ R(V.Panel, {
			className: "iro-tool-call-panel",
			children: /* @__PURE__ */ z("div", {
				className: "iro-tool-call-body",
				children: [i ? /* @__PURE__ */ z("section", { children: [/* @__PURE__ */ R("h4", {
					className: "iro-tool-call-label",
					children: c
				}), i] }) : null, a ? /* @__PURE__ */ z("section", { children: [/* @__PURE__ */ R("h4", {
					className: "iro-tool-call-label",
					children: l
				}), a] }) : null]
			})
		}) : null]
	});
}
// src/components/toolbar/Toolbar.tsx
function al({ orientation: t = "horizontal", className: n, ...r }) {
	return /* @__PURE__ */ R(lt.Root, {
		orientation: t,
		className: e("iro-toolbar", n),
		...r
	});
}
function ol({ icon: e, label: t, children: n, active: r, shortcut: i, disabled: a, onClick: o }) {
	return /* @__PURE__ */ R(lt.Button, {
		disabled: a,
		render: n ? /* @__PURE__ */ R(Y, {
			size: "sm",
			variant: "ghost",
			icon: e,
			pressed: r,
			"aria-label": t,
			onClick: o,
			children: n
		}) : /* @__PURE__ */ R(X, {
			size: "sm",
			icon: e,
			label: t,
			shortcut: i,
			active: r,
			onClick: o
		})
	});
}
function sl() {
	return /* @__PURE__ */ R(lt.Separator, { className: "iro-toolbar-separator" });
}
// src/components/tour/Tour.tsx
var cl = 320, ll = 6, ul = 12, dl = 8;
function fl(e) {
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
function pl(e, t, n) {
	let r = window.innerWidth, i = window.innerHeight, a = Math.min(cl, r - 16);
	if (!e) return {
		left: r / 2 - a / 2,
		top: i / 2 - n / 2,
		width: a
	};
	let o = e.x, s = e.y + e.height + ll + ul;
	return t === "top" && (s = e.y - ll - ul - n), (t === "right" || t === "left") && (o = t === "right" ? e.x + e.width + ll + ul : e.x - ll - ul - a, s = e.y), s + n > i - dl && t !== "top" && (s = e.y - ll - ul - n), {
		left: Math.min(Math.max(dl, o), r - a - dl),
		top: Math.min(Math.max(dl, s), i - n - dl),
		width: a
	};
}
function ml({ steps: t, open: n, onClose: r, className: i }) {
	let a = J(), [o, s] = I(0), [c, l] = I(null), [u, d] = I(170), f = F(null), p = F(null), m = t[o];
	P(() => {
		n && s(0);
	}, [n]);
	let h = Ae(() => {
		m && l(fl(m.target)), f.current && d(f.current.offsetHeight);
	}, [m]);
	Pe(() => {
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
	let g = () => o >= t.length - 1 ? r(!0) : s(o + 1), _ = () => s(Math.max(0, o - 1)), v = (e) => {
		if (e.key === "ArrowRight" || e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) g();
		else if (e.key === "ArrowLeft") _();
		else return;
		e.preventDefault();
	}, y = pl(c, m?.placement, u);
	return /* @__PURE__ */ R(H.Root, {
		open: n && !!m,
		onOpenChange: (e) => !e && r(!1),
		disablePointerDismissal: !0,
		children: /* @__PURE__ */ z(H.Portal, {
			container: a,
			children: [/* @__PURE__ */ R("div", {
				"aria-hidden": "true",
				className: "iro-tour-spotlight",
				"data-empty": !c || void 0,
				style: c ? {
					left: c.x - ll,
					top: c.y - ll,
					width: c.width + 12,
					height: c.height + 12
				} : void 0
			}), m ? /* @__PURE__ */ z(H.Popup, {
				ref: f,
				initialFocus: p,
				className: e("iro-tour", i),
				style: {
					left: y.left,
					top: y.top,
					width: y.width
				},
				onKeyDown: v,
				children: [
					/* @__PURE__ */ z("div", {
						className: "iro-tour-progress",
						children: [/* @__PURE__ */ z("span", {
							className: "iro-tour-count",
							children: [
								o + 1,
								" / ",
								t.length
							]
						}), /* @__PURE__ */ R("span", {
							className: "iro-tour-dots",
							children: t.map((e, t) => /* @__PURE__ */ R("span", {
								className: "iro-tour-dot",
								"data-current": t === o || void 0
							}, e.target + e.title))
						})]
					}),
					/* @__PURE__ */ R(H.Title, {
						className: "iro-tour-title",
						children: m.title
					}),
					/* @__PURE__ */ R(H.Description, {
						render: /* @__PURE__ */ R("div", {}),
						className: "iro-tour-text",
						children: m.text
					}),
					/* @__PURE__ */ z("div", {
						className: "iro-tour-actions",
						children: [/* @__PURE__ */ R(Y, {
							size: "sm",
							variant: "ghost",
							onClick: () => r(!1),
							children: "Skip the tour"
						}), /* @__PURE__ */ z("span", {
							className: "iro-tour-moves",
							children: [o > 0 ? /* @__PURE__ */ R(Y, {
								size: "sm",
								variant: "secondary",
								onClick: _,
								children: "Back"
							}) : null, /* @__PURE__ */ R(Y, {
								ref: p,
								size: "sm",
								variant: "primary",
								onClick: g,
								children: o === t.length - 1 ? "Done" : "Next"
							})]
						})]
					})
				]
			}) : null]
		})
	});
}
// src/components/transcription/Transcription.tsx
function hl(e, t) {
	if (t === void 0) return -1;
	let n = -1;
	e.forEach((e, r) => {
		e.start <= t && (n = r);
	});
	let r = e[n];
	return r && (r.end === void 0 || t < r.end) ? n : -1;
}
function gl({ segments: t, currentTime: n, onSeek: r, label: i = "Transcript", className: a }) {
	let o = hl(t, n);
	return /* @__PURE__ */ R("ol", {
		"aria-label": i,
		className: e("iro-transcription", a),
		children: t.map((e, t) => /* @__PURE__ */ z("li", {
			"data-active": t === o || void 0,
			"aria-current": t === o || void 0,
			className: "iro-transcription-segment",
			children: [r ? /* @__PURE__ */ R("button", {
				type: "button",
				className: "iro-transcription-time",
				onClick: () => r(e.start),
				children: En(e.start)
			}) : /* @__PURE__ */ R("span", {
				className: "iro-transcription-time",
				children: En(e.start)
			}), /* @__PURE__ */ z("p", {
				className: "iro-transcription-text",
				children: [e.speaker ? /* @__PURE__ */ R("span", {
					className: "iro-transcription-speaker",
					children: e.speaker
				}) : null, e.text]
			})]
		}, t))
	});
}
// src/components/trend/Trend.tsx
function _l(e) {
	return `${e > 0 ? "+" : e < 0 ? "−" : ""}${Math.abs(e)}%`;
}
function vl({ value: t, good: n = "up", format: r = _l, context: i, variant: a = "badge", className: o, ...s }) {
	let c = t > 0 ? "up" : t < 0 ? "down" : "flat", l = n === "none" || c === "flat" ? "neutral" : c === n ? "success" : "danger", u = c === "up" ? Et : c === "down" ? Dt : dt;
	return /* @__PURE__ */ z("span", {
		"data-tone": l,
		"data-variant": a,
		className: e("iro-trend", o),
		...s,
		children: [
			/* @__PURE__ */ R(u, {}),
			/* @__PURE__ */ R("span", {
				className: "iro-trend-value",
				children: r(t)
			}),
			i ? /* @__PURE__ */ R("span", {
				className: "iro-trend-context",
				children: i
			}) : null
		]
	});
}
// src/components/usage-meter/UsageMeter.tsx
var yl = new Intl.NumberFormat(void 0, {
	notation: "compact",
	maximumFractionDigits: 1
});
function bl({ used: t, total: n, label: r = "Context", unit: i = "", parts: a, format: o = (e) => yl.format(e), className: s }) {
	let c = n > 0 ? Math.min(t / n, 1) : 0, l = `${Math.round(c * 100)}%`, u = `${o(t)} of ${o(n)}${i ? ` ${i}` : ""}`;
	return /* @__PURE__ */ R(ui, {
		title: r,
		side: "top",
		align: "end",
		className: "iro-usage-meter-popup",
		trigger: /* @__PURE__ */ z("button", {
			type: "button",
			"aria-label": `${r}: ${l} used`,
			"data-level": c >= .9 ? "high" : void 0,
			className: e("iro-usage-meter", s),
			children: [/* @__PURE__ */ R(sn, {
				value: c,
				size: 16
			}), /* @__PURE__ */ R("span", { children: l })]
		}),
		children: /* @__PURE__ */ z("div", {
			className: "iro-usage-meter-details",
			children: [
				/* @__PURE__ */ R("span", {
					className: "iro-usage-meter-amount",
					children: u
				}),
				/* @__PURE__ */ R(js, {
					value: c,
					size: "sm",
					tone: c >= .9 ? "danger" : "accent",
					label: `${r} used`
				}),
				a && a.length > 0 ? /* @__PURE__ */ R(ic, {
					label: `${r} by part`,
					parts: a,
					format: o
				}) : null
			]
		})
	});
}
// src/components/web-preview/WebPreview.tsx
var xl = "allow-scripts allow-forms allow-popups";
function Sl({ src: t, html: n, title: r, onNavigate: i, height: a = 360, sandbox: o = xl, className: s }) {
	let [c, l] = I(0), [u, d] = I({
		list: t ? [t] : [],
		at: 0
	});
	if (t && t !== u.list[u.at]) {
		let e = [...u.list.slice(0, u.at + 1), t];
		d({
			list: e,
			at: e.length - 1
		});
	}
	let f = (e) => {
		let t = u.at + e;
		d({
			...u,
			at: t
		}), i?.(u.list[t]);
	}, p = t ?? (n ? "about:srcdoc" : ""), m = !n && t && /^https?:\/\//.test(t);
	return /* @__PURE__ */ z("div", {
		className: e("iro-web-preview", s),
		children: [/* @__PURE__ */ z("div", {
			className: "iro-web-preview-bar",
			children: [
				i ? /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R(X, {
					size: "sm",
					icon: /* @__PURE__ */ R(Ot, {}),
					label: "Back",
					disabled: u.at === 0,
					onClick: () => f(-1)
				}), /* @__PURE__ */ R(X, {
					size: "sm",
					icon: /* @__PURE__ */ R(kt, {}),
					label: "Forward",
					disabled: u.at >= u.list.length - 1,
					onClick: () => f(1)
				})] }) : null,
				/* @__PURE__ */ R(X, {
					size: "sm",
					icon: /* @__PURE__ */ R(It, {}),
					label: "Reload",
					onClick: () => l(c + 1)
				}),
				/* @__PURE__ */ R("input", {
					className: "iro-web-preview-address",
					"aria-label": "Address",
					defaultValue: p,
					readOnly: !i,
					spellCheck: !1,
					onKeyDown: (e) => {
						e.key === "Enter" && i && i(e.currentTarget.value.trim());
					}
				}, p),
				m ? /* @__PURE__ */ R(X, {
					size: "sm",
					icon: /* @__PURE__ */ R(Nt, {}),
					label: "Open in a new tab",
					onClick: () => window.open(t, "_blank", "noopener,noreferrer")
				}) : null
			]
		}), /* @__PURE__ */ R("iframe", {
			className: "iro-web-preview-frame",
			title: r,
			src: n ? void 0 : t,
			srcDoc: n,
			sandbox: o,
			style: { height: a }
		}, c)]
	});
}
// src/components/window-drop/WindowDrop.tsx
function Cl(e) {
	return Array.from(e.dataTransfer?.types ?? []).includes("Files");
}
function wl({ onFiles: e, open: t, title: n = "Drop to add", hint: r, icon: i = /* @__PURE__ */ R(wt, {}), disabled: a }) {
	let o = J(), [s, c] = I(!1), l = F(0), u = F(e);
	if (u.current = e, P(() => {
		if (a || !u.current) return;
		let e = (e) => {
			Cl(e) && (l.current += 1, c(!0));
		}, t = (e) => {
			Cl(e) && (l.current = Math.max(0, l.current - 1), l.current === 0 && c(!1));
		}, n = (e) => {
			Cl(e) && e.preventDefault();
		}, r = (e) => {
			if (!Cl(e)) return;
			e.preventDefault(), l.current = 0, c(!1);
			let t = Array.from(e.dataTransfer?.files ?? []);
			t.length && u.current?.(t);
		};
		return window.addEventListener("dragenter", e), window.addEventListener("dragleave", t), window.addEventListener("dragover", n), window.addEventListener("drop", r), () => {
			window.removeEventListener("dragenter", e), window.removeEventListener("dragleave", t), window.removeEventListener("dragover", n), window.removeEventListener("drop", r), l.current = 0, c(!1);
		};
	}, [a]), !(t ?? (s && !a))) return null;
	let d = /* @__PURE__ */ R("div", {
		className: "iro-window-drop",
		"aria-live": "polite",
		children: /* @__PURE__ */ z("div", {
			className: "iro-window-drop-card",
			"data-iro-animate": "pop",
			children: [
				/* @__PURE__ */ R("span", {
					className: "iro-window-drop-icon",
					children: i
				}),
				/* @__PURE__ */ R("strong", {
					className: "iro-window-drop-title",
					children: n
				}),
				r ? /* @__PURE__ */ R("span", {
					className: "iro-window-drop-hint",
					children: r
				}) : null
			]
		})
	});
	return o ? Ze(d, o) : d;
}
export { qt as Accordion, Qt as AlertDialog, rn as AppSidebar, un as Attachment, Dn as AudioPlayer, jn as Autocomplete, Nn as Avatar, Pn as AvatarGroup, Fn as Backdrop, In as Badge, Rn as Banner, Tr as BarChart, Er as BranchPicker, Mr as Breadcrumbs, Y as Button, Nr as ButtonGroup, Xr as Calendar, Zr as Carousel, Qr as Checkbox, $r as Chip, ni as Citation, oi as CodeBlock, ci as Collapsible, xi as ColorPicker, Ei as CommandPalette, ji as Commit, Mi as Confirmation, Ni as ContextMenu, Ii as Conversation, ii as CopyButton, Li as CountBubble, Vi as Counter, Zi as CropBox, pa as CurveChart, Ca as DataTable, Ta as DatePicker, Ea as Dialog, Da as Divider, ja as DonutChart, Ma as Drawer, Pa as DropZone, Fa as EmptyState, Ba as EnvironmentVariables, Va as FallbackFace, Ha as Field, qa as FileTree, Ja as FloatingBar, ti as HoverCard, W as Icon, X as IconButton, Za as Image, io as ImageCarousel, co as ImageCompare, po as ImageCompareDialog, vo as ImageFramer, to as ImageStrip, yo as InheritField, bo as InlineInput, Yt as IroRoot, $t as Kbd, Eo as Lightbox, Ao as LineChart, jo as ListItem, Mo as Marker, Ko as MaskPainter, qo as MediaCard, kr as Menu, Yo as Menubar, Xo as Message, $o as Meter, es as MultiSegmented, is as MultiSelect, as as NativeSelect, cs as NavigationMenu, us as Notice, bn as NumberField, ds as OtpField, ms as PackageInfo, Ss as Pagination, Cs as Panel, ws as PickerField, As as PlaceholderArt, Ns as Plan, ui as Popover, js as ProgressBar, sn as ProgressRing, Is as PromptInput, fs as PropertyList, Ls as Prose, Hs as Questionnaire, Us as Queue, Rs as RadioGroup, Gs as RangeCalendar, Js as Reasoning, n as ResizeGrip, Ys as RunBar, Zs as SchemaView, Qs as ScrollArea, nc as ScrubField, rc as SectionTitle, lo as Segmented, _s as Select, ic as ShareBar, ac as Sheet, Ks as Shimmer, cc as SingleSelect, ma as Skeleton, Tn as Slider, wn as SliderDefaults, ps as Snippet, lc as Sources, dc as Sparkline, pc as SpeechInput, Zt as Spinner, _c as Splitter, Cc as StackTrace, Tc as StarRating, Ec as Stat, Dc as StatStrip, Oc as StatusDot, kc as Stepper, Ac as Suggestions, si as Switch, Mc as SyntaxText, Ic as Tabs, Rc as TagInput, Vc as Terminal, Gc as TestResults, Fs as TextArea, di as TextField, Kc as TimeField, qc as Timeline, nl as Toaster, il as ToolCall, al as Toolbar, ol as ToolbarButton, sl as ToolbarSeparator, tn as Tooltip, ml as Tour, gl as Transcription, Ua as TreeRow, vl as Trend, bl as UsageMeter, no as Veil, Sl as WebPreview, wl as WindowDrop, tl as dismissToast, _a as sortRows, el as toast, J as useIroLayer };
