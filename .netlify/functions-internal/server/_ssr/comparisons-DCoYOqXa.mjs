import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
import { t as SectionHeading } from "./section-heading--f1N-15V.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as Check, f as Minus, j as ArrowRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/comparisons-DCoYOqXa.js
var import_jsx_runtime = require_jsx_runtime();
var ROWS = [
	{
		feature: "Light & dark variants",
		luminora: true,
		catppuccin: true,
		nord: "Dark-focused",
		github: true,
		nightOwl: true
	},
	{
		feature: "Consistent syntax mapping across modes",
		luminora: "Core focus",
		catppuccin: "Flavor-based",
		nord: "Variant-based",
		github: "Variant-based",
		nightOwl: "Variant-based"
	},
	{
		feature: "Palette style",
		luminora: "Soft pastel blue/indigo/blush",
		catppuccin: "Pastel flavors",
		nord: "Arctic muted blue-grey",
		github: "GitHub-inspired neutral",
		nightOwl: "Deep blue night palette"
	},
	{
		feature: "Readability-focused positioning",
		luminora: true,
		catppuccin: true,
		nord: true,
		github: true,
		nightOwl: true
	},
	{
		feature: "Free to install",
		luminora: true,
		catppuccin: true,
		nord: true,
		github: true,
		nightOwl: true
	}
];
function Cell({ value }) {
	if (value === true) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1 text-lum-indigo dark:text-lum-blue",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
				size: 16,
				"aria-hidden": "true"
			}),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Yes"
			})
		]
	});
	if (value === false) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center text-muted-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
				size: 16,
				"aria-hidden": "true"
			}),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "No"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-sm text-muted-foreground",
		children: value
	});
}
function ComparisonsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pb-20 sm:pb-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "lum-gradient-soft py-20 sm:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						as: "h1",
						title: "Compare Luminora with popular VS Code themes",
						description: "An honest, high-level comparison to help you choose a theme that fits your workflow. Luminora focuses on calm readability and a consistent syntax color language across Light and Dark modes."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-14 overflow-x-auto rounded-[2rem] border border-border/60 bg-card/80 p-4 shadow-sm sm:p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full min-w-[720px] text-left text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
									className: "sr-only",
									children: "Comparison of Luminora with Catppuccin, Nord, GitHub Theme, and Night Owl"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-border/60 text-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-4 font-semibold",
											children: "Feature"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-4 font-semibold",
											children: "Luminora"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-4 font-semibold",
											children: "Catppuccin"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-4 font-semibold",
											children: "Nord"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-4 font-semibold",
											children: "GitHub Theme"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-4 font-semibold",
											children: "Night Owl"
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ROWS.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-border/40 align-top last:border-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											scope: "row",
											className: "px-3 py-4 font-medium text-foreground",
											children: row.feature
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { value: row.luminora })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { value: row.catppuccin })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { value: row.nord })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { value: row.github })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { value: row.nightOwl })
										})
									]
								}, row.feature)) })
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 grid gap-6 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "h-full rounded-[1.75rem] border border-border/60 bg-card/70 p-7 shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-semibold text-foreground",
								children: "When Luminora may be a good fit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											size: 16,
											className: "mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue",
											"aria-hidden": "true"
										}), "You want Light and Dark themes that keep the same syntax color language."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											size: 16,
											className: "mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue",
											"aria-hidden": "true"
										}), "You prefer a calm pastel palette over high-saturation neon accents."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											size: 16,
											className: "mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue",
											"aria-hidden": "true"
										}), "You value readability and a low-distraction coding environment."]
									})
								]
							})]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: 80,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "h-full rounded-[1.75rem] border border-border/60 bg-card/70 p-7 shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-semibold text-foreground",
									children: "When another theme may be a better fit"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
												size: 16,
												className: "mt-0.5 shrink-0 text-muted-foreground",
												"aria-hidden": "true"
											}), "You want a bold, high-contrast purple aesthetic (Dracula may fit)."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
												size: 16,
												className: "mt-0.5 shrink-0 text-muted-foreground",
												"aria-hidden": "true"
											}), "You want a large flavor/ecosystem palette system (Catppuccin may fit)."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
												size: 16,
												className: "mt-0.5 shrink-0 text-muted-foreground",
												"aria-hidden": "true"
											}), "You want a GitHub-native look or strict arctic minimalism (GitHub Theme/Nord may fit)."]
										})
									]
								})]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "mt-10 rounded-[2rem] border border-border/60 bg-card/70 p-7 shadow-sm sm:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm leading-relaxed text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-semibold text-foreground",
								children: "Note on fairness:"
							}), " This comparison is informational and based on publicly visible product positioning. Theme preference is subjective. Evaluate themes in your own VS Code setup before deciding."]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/pricing",
								className: "inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5",
								children: ["Install Luminora ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 16,
									"aria-hidden": "true"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/themes",
								className: "inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-accent",
								children: "Explore themes"
							})]
						})]
					})
				]
			})
		})
	});
}
//#endregion
export { ComparisonsPage as component };
