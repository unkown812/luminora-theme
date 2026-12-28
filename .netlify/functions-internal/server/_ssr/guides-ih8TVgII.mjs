import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
import { t as SectionHeading } from "./section-heading--f1N-15V.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as Check, O as BookOpen, j as ArrowRight, n as Sun, u as Moon, x as Eye } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/guides-ih8TVgII.js
var import_jsx_runtime = require_jsx_runtime();
function GuidesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pb-20 sm:pb-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "lum-gradient-soft py-20 sm:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						as: "h1",
						title: "Guides for choosing a calm, readable VS Code theme",
						description: "Practical, product-agnostic advice for evaluating VS Code themes — with notes on how Luminora approaches each concern."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-14 grid gap-8 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "h-full rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 text-lum-indigo dark:text-lum-blue",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
										size: 22,
										strokeWidth: 1.75,
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold",
										children: "Guide"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-4 font-display text-2xl font-semibold text-foreground",
									children: "How to choose a readable VS Code theme"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-sm leading-relaxed text-muted-foreground",
									children: "A readable theme helps you scan code structure quickly without forcing your attention. When evaluating themes, look for:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-5 space-y-3 text-sm text-muted-foreground",
									children: [
										"Clear syntax role separation (keywords, strings, functions, types, comments).",
										"Balanced contrast — readable without harsh neon saturation.",
										"Consistent UI chrome (sidebar, tabs, panels) that supports the editor, not competes with it.",
										"A palette you can comfortably use during long sessions."
									].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											size: 16,
											className: "mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
									}, item))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-5 text-sm leading-relaxed text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: "How Luminora approaches it:"
									}), " Luminora uses a soft pastel palette and consistent syntax mapping to keep code scannable in both Light and Dark modes."]
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: 80,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "h-full rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 text-lum-indigo dark:text-lum-blue",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex gap-1",
											"aria-hidden": "true",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { size: 18 })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold",
											children: "Guide"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-4 font-display text-2xl font-semibold text-foreground",
										children: "Why light/dark syntax consistency matters"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 text-sm leading-relaxed text-muted-foreground",
										children: "Many developers switch between light and dark modes depending on time of day, ambient light, or preference. If syntax colors change meaning between modes, your brain has to remap them."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-5 space-y-3 text-sm text-muted-foreground",
										children: [
											"Keep syntax roles stable: the same token type should feel familiar in both modes.",
											"Adjust background/contrast for environment, not semantic meaning.",
											"Test common languages and UI states in both modes before committing."
										].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												size: 16,
												className: "mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
										}, item))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-5 text-sm leading-relaxed text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-foreground",
											children: "How Luminora approaches it:"
										}), " Luminora Light and Dark are designed as a pair with a shared syntax color language."]
									})
								]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "mt-8 rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 text-lum-indigo dark:text-lum-blue",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
									size: 22,
									strokeWidth: 1.75,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: "Quick setup"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-2xl font-semibold text-foreground",
								children: "Install Luminora in VS Code"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-5 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2",
								children: [
									"Open Extensions (Ctrl+Shift+X / Cmd+Shift+X).",
									"Search for “Luminora Theme”.",
									"Install and open “Preferences: Color Theme”.",
									"Choose Luminora Light or Luminora Dark."
								].map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-3 rounded-2xl border border-border/50 bg-background/50 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-lum-indigo dark:text-lum-blue",
										children: [i + 1, "."]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step })]
								}, step))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/pricing",
									className: "inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5",
									children: ["Get started ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 16,
										"aria-hidden": "true"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/comparisons",
									className: "inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-accent",
									children: "Compare themes"
								})]
							})
						]
					})
				]
			})
		})
	});
}
//#endregion
export { GuidesPage as component };
