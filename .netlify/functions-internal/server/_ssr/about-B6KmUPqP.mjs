import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
import { t as SectionHeading } from "./section-heading--f1N-15V.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Lightbulb, c as Palette, i as ShieldCheck, y as Heart } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-B6KmUPqP.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pb-20 sm:pb-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "lum-gradient-soft py-20 sm:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						as: "h1",
						title: "A calmer canvas for your code",
						description: "Luminora is a thoughtfully crafted Visual Studio Code theme pair designed for developers who care about readability, visual harmony, and long-session comfort."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-14 grid gap-6 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "h-full rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
									size: 24,
									strokeWidth: 1.75,
									className: "text-lum-indigo dark:text-lum-blue",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-5 font-display text-2xl font-semibold text-foreground",
									children: "What is Luminora?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 leading-relaxed text-muted-foreground",
									children: "Luminora is a Visual Studio Code theme focused on calm aesthetics and clear syntax meaning. It provides two themes — Light and Dark — that share the same syntax color language so switching modes feels natural, not like learning a new map."
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: 100,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "h-full rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {
										size: 24,
										strokeWidth: 1.75,
										className: "text-lum-indigo dark:text-lum-blue",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-5 font-display text-2xl font-semibold text-foreground",
										children: "Why two consistent themes?"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 leading-relaxed text-muted-foreground",
										children: "Many developers move between bright days and late nights. Luminora keeps syntax roles consistent across both modes so your attention stays on the code, while the environment adapts to your light and mood."
									})
								]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-6 lg:grid-cols-3",
						children: [
							{
								icon: Palette,
								title: "Color and typography philosophy",
								text: "The palette draws from soft blues, indigo, blush, and rose tones to create a gentle, cohesive look. Typography and spacing are treated as part of readability, not decoration."
							},
							{
								icon: ShieldCheck,
								title: "Accessibility principles",
								text: "Color choices prioritize contrast and clarity. The design process favors readable roles for keywords, strings, comments, and UI elements without relying on harsh saturation."
							},
							{
								icon: Lightbulb,
								title: "Product vision",
								text: "Luminora aims to be a dependable, beautiful editor environment — a small design detail that makes daily coding feel calmer and more focused."
							}
						].map((card, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * 80,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "h-full rounded-[1.75rem] border border-border/60 bg-card/70 p-7 shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(card.icon, {
										size: 24,
										strokeWidth: 1.75,
										className: "text-lum-indigo dark:text-lum-blue",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-5 font-display text-xl font-semibold text-foreground",
										children: card.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm leading-relaxed text-muted-foreground",
										children: card.text
									})
								]
							})
						}, card.title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-12",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[2rem] border border-border/60 bg-card/80 p-8 sm:p-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-semibold text-foreground text-balance sm:text-3xl",
									children: "Crafted with care by independent developers"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 max-w-3xl leading-relaxed text-muted-foreground",
									children: "Luminora is shaped by real editing habits — long debugging sessions, late-night refactors, and a belief that tools should feel humane. If you have feedback about readability, contrast, or consistency, it’s always welcome through the Contact page."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 flex flex-wrap gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										className: "inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5",
										children: "Get in touch"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/gallery",
										className: "inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-accent",
										children: "See the gallery"
									})]
								})
							]
						})
					})
				]
			})
		})
	});
}
//#endregion
export { AboutPage as component };
