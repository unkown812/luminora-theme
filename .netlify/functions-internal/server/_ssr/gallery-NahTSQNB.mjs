import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
import { t as SectionHeading } from "./section-heading--f1N-15V.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-NahTSQNB.js
var import_jsx_runtime = require_jsx_runtime();
var ITEMS = [
	{
		caption: "Calm focus, day or night.",
		tall: true,
		variant: 1
	},
	{
		caption: "Clarity in the details.",
		variant: 2
	},
	{
		caption: "A quieter dark workspace.",
		variant: 3
	},
	{
		caption: "A workspace with breathing room.",
		tall: true,
		variant: 4
	},
	{
		caption: "Comfort for long sessions.",
		variant: 5
	},
	{
		caption: "Minimal desk, maximal clarity.",
		variant: 6
	},
	{
		caption: "Ambient light, ambient palette.",
		tall: true,
		variant: 7
	},
	{
		caption: "Readable at every glance.",
		variant: 8
	},
	{
		caption: "Blue tones, easy eyes.",
		variant: 9
	}
];
function EditorIllustration({ variant, tall }) {
	const h = tall ? 380 : 250;
	const dark = variant % 2 === 0;
	const bg = dark ? "oklch(0.26 0.03 255)" : "oklch(0.995 0.006 20)";
	const text = dark ? "oklch(0.96 0.015 20 / 35%)" : "oklch(0.5 0.035 255 / 30%)";
	const accentA = "oklch(0.81 0.045 215)";
	const accentB = "oklch(0.63 0.055 258)";
	const accentC = "oklch(0.88 0.045 18)";
	const xOffset = variant % 3 * 12;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: `0 0 400 ${h}`,
		className: "h-full w-full",
		"aria-hidden": "true",
		focusable: "false",
		preserveAspectRatio: "xMidYMid slice",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: `g-bg-${variant}`,
				x1: "0%",
				y1: "0%",
				x2: "100%",
				y2: "100%",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: dark ? "oklch(0.28 0.04 255)" : "oklch(0.955 0.025 18)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "50%",
						stopColor: dark ? "oklch(0.32 0.035 258)" : "oklch(0.93 0.03 215)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: dark ? "oklch(0.25 0.03 230)" : "oklch(0.91 0.04 18)"
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "400",
				height: h,
				fill: `url(#g-bg-${variant})`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "24",
				y: "24",
				width: "352",
				height: h - 48,
				rx: "16",
				fill: bg,
				stroke: dark ? "oklch(1 0 0 / 12%)" : "oklch(0.89 0.03 215 / 60%)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "24",
				y: "24",
				width: "352",
				height: "36",
				rx: "16",
				fill: dark ? "oklch(0.32 0.035 255)" : "oklch(0.93 0.03 215)",
				opacity: "0.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "48",
				cy: "42",
				r: "4.5",
				fill: accentB,
				opacity: "0.75"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "64",
				cy: "42",
				r: "4.5",
				fill: accentA,
				opacity: "0.75"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "80",
				cy: "42",
				r: "4.5",
				fill: accentC,
				opacity: "0.75"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: 44 + xOffset,
				y: "80",
				width: "110",
				height: "8",
				rx: "4",
				fill: accentB,
				opacity: "0.65"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "44",
				y: "102",
				width: "280",
				height: "6",
				rx: "3",
				fill: text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "44",
				y: "120",
				width: "230",
				height: "6",
				rx: "3",
				fill: text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "44",
				y: "146",
				width: "84",
				height: "8",
				rx: "4",
				fill: accentA,
				opacity: "0.75"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "138",
				y: "147",
				width: "190",
				height: "6",
				rx: "3",
				fill: text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "44",
				y: "172",
				width: "210",
				height: "6",
				rx: "3",
				fill: text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "44",
				y: "190",
				width: "160",
				height: "6",
				rx: "3",
				fill: text
			}),
			tall && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "44",
					y: "216",
					width: "130",
					height: "8",
					rx: "4",
					fill: accentC,
					opacity: "0.65"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "44",
					y: "238",
					width: "260",
					height: "6",
					rx: "3",
					fill: text
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "44",
					y: "256",
					width: "200",
					height: "6",
					rx: "3",
					fill: text
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "44",
					y: "282",
					width: "170",
					height: "6",
					rx: "3",
					fill: text
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "280",
				y: h - 90,
				width: "76",
				height: "46",
				rx: "10",
				fill: dark ? "oklch(0.32 0.035 255 / 60%)" : "oklch(0.93 0.03 215 / 60%)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "292",
				y: h - 76,
				width: "28",
				height: "4",
				rx: "2",
				fill: accentA,
				opacity: "0.8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "292",
				y: h - 66,
				width: "52",
				height: "4",
				rx: "2",
				fill: text
			})
		]
	});
}
function GalleryPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pb-20 sm:pb-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "lum-gradient-soft py-20 sm:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					as: "h1",
					title: "Moments in Luminora",
					description: "Illustrated glimpses of the calm, colorful mood behind the theme."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "masonry mt-14",
					children: ITEMS.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 50,
						className: "masonry-item",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "group overflow-hidden rounded-[1.5rem] border border-border/50 bg-card text-left shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full overflow-hidden",
								style: { height: item.tall ? 380 : 250 },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorIllustration, {
									variant: item.variant,
									tall: item.tall ?? false
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-4 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: item.caption
								})
							})]
						})
					}, item.caption))
				})]
			})
		})
	});
}
//#endregion
export { GalleryPage as component };
