import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as Check, j as ArrowRight, n as Sun, u as Moon } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/themes-BetO56gn.js
var import_jsx_runtime = require_jsx_runtime();
var THEMES = [{
	name: "Luminora Light",
	badge: "DAYLIGHT",
	icon: Sun,
	darkCard: false,
	description: "Airy, warm, and crisp. Crafted for daytime coding, sunlit studios, and anyone who loves a clean paper-like canvas.",
	points: [
		"Soft rose-tinted canvas warmth",
		"Indigo anchors for structural keywords",
		"Calm blue accents for focus",
		"Gentle contrast for long sessions"
	]
}, {
	name: "Luminora Dark",
	badge: "NIGHTTIME",
	icon: Moon,
	darkCard: true,
	description: "Deep, calm, and luminous. Built for late-night flow states without harsh neon glare.",
	points: [
		"Rich indigo-slate base",
		"Pastel syntax that glows softly",
		"Identical token meaning as Light",
		"Low fatigue in dim environments"
	]
}];
function ThemesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-canvas pb-24 pt-16 sm:pt-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[1200px] px-6 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "max-w-[720px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex h-[29px] items-center rounded-full px-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-black/65",
							style: { background: "linear-gradient(90deg, #b9e8de 0%, #9cdbd0 100%)" },
							children: "Themes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 font-display text-[48px] font-medium leading-[1.04] tracking-[-1.5px] text-ink sm:text-[68px] sm:leading-[70px]",
							children: "Two moods, one language."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-[18px] leading-[28px] text-ink-muted sm:text-[22px] sm:leading-[32px]",
							children: "Luminora Light and Luminora Dark are designed as a pair. Switch modes whenever your environment changes — your syntax colors keep their meaning."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14 grid gap-8 lg:grid-cols-2",
					children: THEMES.map((theme, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 90,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `flex h-full flex-col justify-between overflow-hidden rounded-[20px] p-8 sm:p-10 ${theme.darkCard ? "sketch-bento-midnight text-white" : "sketch-bento text-ink shadow-[0_2px_12px_rgba(0,0,0,0.04)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] ${theme.darkCard ? "bg-white/10 text-white/80" : "bg-canvas text-ink-soft"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(theme.icon, {
											size: 13,
											"aria-hidden": "true"
										}), theme.badge]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-6 font-display text-[36px] font-medium leading-[42px] tracking-[-0.5px]",
									children: theme.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-3 text-[16px] leading-[25px] ${theme.darkCard ? "text-white/75" : "text-ink-muted"}`,
									children: theme.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-7 space-y-3",
									children: theme.points.map((pt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: `flex items-center gap-3 text-[15px] ${theme.darkCard ? "text-white/85" : "text-ink-soft"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											size: 16,
											className: theme.darkCard ? "text-[#9ecad6]" : "text-ink",
											"aria-hidden": "true"
										}), pt]
									}, pt))
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `mt-8 rounded-[14px] border p-5 font-mono text-[13px] leading-6 ${theme.darkCard ? "border-white/10 bg-[#0d1323] text-white/85" : "border-hairline bg-canvas-soft text-ink"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: theme.darkCard ? "text-[#9ecad6]" : "text-[#587498]",
										children: "const"
									}),
									" ",
									"theme =",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: theme.darkCard ? "text-[#f5cbcb]" : "text-[#b05b6d]",
										children: [
											"\"",
											theme.name,
											"\""
										]
									}),
									";"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: theme.darkCard ? "text-white/45" : "text-ink-muted",
									children: "// Consistent syntax roles across modes"
								})]
							})]
						})
					}, theme.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: 160,
					className: "mt-14 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/pricing",
						className: "sketch-pill inline-flex h-[47px] items-center gap-2 rounded-[24px] px-7 text-[16px] font-semibold",
						children: ["Install Luminora for free ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							size: 16,
							"aria-hidden": "true"
						})]
					})
				})
			]
		})
	});
}
//#endregion
export { ThemesPage as component };
