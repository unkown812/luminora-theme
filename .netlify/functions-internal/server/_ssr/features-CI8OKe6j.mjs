import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as ChevronRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/features-CI8OKe6j.js
var import_jsx_runtime = require_jsx_runtime();
var HIGHLIGHTS = [
	"Light & Dark pair",
	"Unified syntax",
	"Accessibility minded",
	"Quiet editor chrome",
	"Zero setup",
	"Free on Marketplace"
];
var FEATURE_CELLS = [
	{
		chip: "SYNTAX",
		title: "Readability tuned",
		text: "Token colors are chosen for fast scanning, so structure stands out and visual noise fades."
	},
	{
		chip: "PAIR",
		title: "Unified syntax language",
		text: "Light and Dark share the same semantic color mapping so your muscle memory stays intact."
	},
	{
		chip: "CONTRAST",
		title: "Accessibility minded",
		text: "Balanced foreground and background contrast supports comfortable reading across long sessions."
	},
	{
		chip: "WORKBENCH",
		title: "UI harmony",
		text: "Activity bar, sidebar, status bar, and tabs belong to the same calm visual system."
	},
	{
		chip: "WORKFLOW",
		title: "Instant theme switching",
		text: "Switch between Luminora Light and Dark in seconds with the VS Code theme picker.",
		keys: [
			"⌘",
			"K",
			"⌘",
			"T"
		]
	},
	{
		chip: "INSTALL",
		title: "Lightweight & free",
		text: "No configuration files or companion extensions required. Install and start coding."
	}
];
function FeaturesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-canvas-soft",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex min-h-[64px] items-center justify-center bg-ink px-6 py-3 text-center text-[15px] text-canvas-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "font-semibold text-white",
						children: "Luminora for VS Code:"
					}),
					" Two harmonized themes with one shared syntax language.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/themes",
						className: "ml-1 underline underline-offset-4 hover:text-white",
						children: "Explore themes"
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-20 sm:py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-[1200px] px-6 sm:px-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "max-w-[780px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-[48px] font-medium leading-[1.02] tracking-[-1.5px] text-ink sm:text-[64px] lg:text-[76px] lg:leading-[76px]",
								children: "The details that make it feel right."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-[18px] leading-[28px] text-ink-muted sm:text-[22px] sm:leading-[32px]",
								children: "Luminora's craft is in the small, deliberate choices — the ones you feel after an hour of coding, not just in a quick preview."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mr-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-ink-muted",
									children: "Highlights:"
								}), HIGHLIGHTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex h-8 items-center rounded-full bg-chip-fill px-3 text-[14px] font-medium text-ink",
									children: item
								}, item))]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-hairline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-[1200px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-3",
						children: FEATURE_CELLS.map((cell, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * 50,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "flex h-full flex-col justify-between border-b border-r border-hairline bg-canvas-soft px-8 py-9 sm:px-11 sm:py-10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex h-5 items-center rounded-full bg-hairline px-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-soft",
										children: cell.chip
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "mt-4 flex items-center gap-1.5 font-sans text-[19px] font-semibold text-ink",
										children: [cell.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 16,
											className: "text-ink-muted",
											"aria-hidden": "true"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2.5 text-[16px] leading-[24px] text-ink-muted",
										children: cell.text
									})
								] }), cell.keys && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-5 flex items-center gap-1.5",
									children: cell.keys.map((k, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
										className: "sketch-keycap font-sans",
										children: k
									}, `${k}-${idx}`))
								})]
							})
						}, cell.title))
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-24 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-[680px] px-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-[40px] font-medium leading-[1.05] tracking-[-1.2px] text-ink sm:text-[56px] sm:leading-[56px]",
							children: "Try Luminora in your editor."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-[18px] leading-[28px] text-ink-muted",
							children: "Free on the Visual Studio Code Marketplace."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sketch-halo-sunset",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pricing",
									className: "sketch-pill inline-flex h-[47px] items-center rounded-[24px] px-7 text-[16px] font-semibold",
									children: "Get started for free"
								})
							})
						})
					] })
				})
			})
		]
	});
}
//#endregion
export { FeaturesPage as component };
