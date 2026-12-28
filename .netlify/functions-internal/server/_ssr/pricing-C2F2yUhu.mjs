import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
import { C as Download, D as Check, S as ExternalLink, a as Settings2, l as Package, s as Search } from "../_libs/lucide-react.mjs";
import { t as siteConfig } from "./siteConfig-DGongMus.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pricing-C2F2yUhu.js
var import_jsx_runtime = require_jsx_runtime();
var INSTALL_STEPS = [
	{
		icon: Package,
		title: "1. Open Extensions",
		text: "In Visual Studio Code, open the Extensions view from the sidebar or press Ctrl+Shift+X / Cmd+Shift+X."
	},
	{
		icon: Search,
		title: "2. Search for Luminora",
		text: "Type “Luminora” in the Extensions search field and locate the Luminora Theme listing."
	},
	{
		icon: Download,
		title: "3. Install the theme",
		text: "Click Install, or use the Marketplace button above to open the listing directly in VS Code."
	},
	{
		icon: Settings2,
		title: "4. Choose Light or Dark",
		text: "Open the Command Palette, run “Preferences: Color Theme”, and select Luminora Light or Luminora Dark."
	}
];
function GetStartedPage() {
	const marketplace = siteConfig.links.marketplace;
	const github = siteConfig.links.github;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-surface pb-24 pt-12 sm:pt-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[1200px] px-6 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "sketch-plan-panel px-6 py-14 sm:px-14 sm:py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "mx-auto max-w-[680px] text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-[44px] font-medium leading-[1.04] tracking-[-1.5px] text-ink sm:text-[56px] sm:leading-[56px]",
						children: "Bring Luminora to your editor."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]",
						children: "Free to install on Visual Studio Code. Includes both Luminora Light and Luminora Dark."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto mt-12 max-w-[440px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "sketch-plan-card p-9 sm:p-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-[32px] font-medium leading-[40px] tracking-[-0.5px] text-ink",
									children: "Luminora"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex h-5 items-center rounded-full bg-[#d5910c] px-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-white",
									children: "FREE"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-[15px] leading-6 text-ink-muted",
								children: "Complete Light & Dark VS Code theme pair with unified syntax tokens."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex items-baseline gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-[64px] font-medium leading-none tracking-[-1.5px] text-ink",
									children: "$0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[15px] text-ink-muted",
									children: "forever free"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 space-y-3",
								children: [
									"Luminora Light and Luminora Dark",
									"Consistent syntax color language",
									"Readability and accessibility-minded palette",
									"Works on macOS, Windows, and Linux"
								].map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-3 text-[15px] text-ink-soft",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										size: 16,
										strokeWidth: 2.2,
										className: "mt-1 shrink-0 text-ink",
										"aria-hidden": "true"
									}), feature]
								}, feature))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-col gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: marketplace,
									target: "_blank",
									rel: "noreferrer noopener",
									className: "sketch-pill inline-flex h-[47px] items-center justify-center gap-2 rounded-[24px] px-6 text-[16px] font-semibold",
									children: ["Install from Marketplace ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
										size: 16,
										"aria-hidden": "true"
									})]
								}), github && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: github,
									target: "_blank",
									rel: "noreferrer noopener",
									className: "inline-flex h-[46px] items-center justify-center rounded-[24px] border border-black bg-surface px-6 text-[16px] font-medium text-black transition hover:bg-canvas",
									children: "View on GitHub"
								})]
							})
						]
					}) })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					className: "mx-auto max-w-[640px] text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-[36px] font-medium leading-[42px] tracking-[-1px] text-ink sm:text-[48px] sm:leading-[52px]",
						children: "Four steps to calm code."
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-5 md:grid-cols-2",
					children: INSTALL_STEPS.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 60,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "h-full rounded-[24px] bg-surface-muted p-8 sm:p-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(step.icon, {
									size: 22,
									className: "text-ink",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-4 text-[19px] font-semibold text-ink",
									children: step.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-[16px] leading-[25px] text-ink-muted",
									children: step.text
								})
							]
						})
					}, step.title))
				})]
			})]
		})
	});
}
//#endregion
export { GetStartedPage as component };
