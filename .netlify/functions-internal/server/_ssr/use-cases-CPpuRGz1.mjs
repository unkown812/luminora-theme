import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
import { t as SectionHeading } from "./section-heading--f1N-15V.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as MoonStar, j as ArrowRight, r as SunMedium, v as Laptop, w as CodeXml } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-cases-CPpuRGz1.js
var import_jsx_runtime = require_jsx_runtime();
var CASES = [
	{
		icon: SunMedium,
		title: "Daytime coding in bright environments",
		text: "Luminora Light uses a warm, airy palette designed to stay readable in bright rooms and daylight setups."
	},
	{
		icon: MoonStar,
		title: "Night coding with lower visual noise",
		text: "Luminora Dark keeps the same syntax meaning while shifting the environment to a calmer, deeper palette."
	},
	{
		icon: CodeXml,
		title: "Long development sessions",
		text: "Balanced contrast and consistent syntax roles help reduce visual friction when you spend hours in the editor."
	},
	{
		icon: Laptop,
		title: "Switching between devices or lighting conditions",
		text: "Because Light and Dark share a syntax language, switching modes doesn’t force you to relearn token colors."
	}
];
function UseCasesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pb-20 sm:pb-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "lum-gradient-soft py-20 sm:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						as: "h1",
						title: "Where Luminora fits best",
						description: "Common workflows and environments where a calm, consistent VS Code theme pair is useful."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-14 grid gap-6 md:grid-cols-2",
						children: CASES.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * 80,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "h-full rounded-[1.75rem] border border-border/60 bg-card/75 p-7 shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
										size: 24,
										strokeWidth: 1.75,
										className: "text-lum-indigo dark:text-lum-blue",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-5 font-display text-2xl font-semibold text-foreground",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm leading-relaxed text-muted-foreground",
										children: item.text
									})
								]
							})
						}, item.title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-10 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/pricing",
							className: "inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5",
							children: ["Install Luminora ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								size: 16,
								"aria-hidden": "true"
							})]
						})
					})
				]
			})
		})
	});
}
//#endregion
export { UseCasesPage as component };
