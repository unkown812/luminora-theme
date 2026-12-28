import { r as __toESM } from "../_runtime.mjs";
import { c as require_jsx_runtime, s as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as ArrowUpRight, j as ArrowRight, n as Sun, u as Moon } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DYuZkjLx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EditorShowcase() {
	const [mode, setMode] = (0, import_react.useState)("light");
	const isDark = mode === "dark";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto mt-14 max-w-[1040px]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `overflow-hidden rounded-[20px] border transition-colors duration-300 ${isDark ? "border-white/10 bg-[#181c28] text-[#eef1f8] shadow-[0_24px_60px_rgba(20,29,51,0.28)]" : "border-hairline bg-surface text-ink shadow-[0_24px_60px_rgba(0,0,0,0.06)]"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex items-center justify-between border-b px-5 py-3.5 ${isDark ? "border-white/10 bg-[#141824]" : "border-hairline bg-canvas-soft"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-3 rounded-full bg-[#fc7a9b]/80" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-3 rounded-full bg-[#f7bd2f]/80" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-3 rounded-full bg-[#9ecad6]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `ml-3 text-[13px] font-medium ${isDark ? "text-white/60" : "text-ink-muted"}`,
								children: ["theme-preview.tsx — Luminora ", isDark ? "Dark" : "Light"]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `inline-flex items-center rounded-full p-1 ${isDark ? "bg-white/10" : "bg-canvas"}`,
						role: "group",
						"aria-label": "Preview theme mode",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": !isDark,
							onClick: () => setMode("light"),
							className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium transition ${!isDark ? "bg-ink text-white shadow-sm" : "text-white/70 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
								size: 13,
								"aria-hidden": "true"
							}), "Light"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": isDark,
							onClick: () => setMode("dark"),
							className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium transition ${isDark ? "bg-white text-ink shadow-sm" : "text-ink-muted hover:text-ink"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
								size: 13,
								"aria-hidden": "true"
							}), "Dark"]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-[210px_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: `hidden border-r p-4 text-[13px] md:block ${isDark ? "border-white/10 bg-[#151926] text-white/60" : "border-hairline bg-canvas-soft/70 text-ink-muted"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold uppercase tracking-[0.08em] opacity-70",
							children: "Explorer"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 space-y-1.5 font-mono text-[12px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: isDark ? "text-white/90" : "text-ink font-medium",
									children: "src/"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: `rounded-md px-2 py-1 ${isDark ? "bg-white/10 text-[#9ecad6]" : "bg-[#dceefe]/60 text-ink font-medium"}`,
									children: "theme-preview.tsx"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "px-2 py-0.5 opacity-75",
									children: "tokens.json"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "px-2 py-0.5 opacity-75",
									children: "palette.css"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "px-2 py-0.5 opacity-75",
									children: "README.md"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto p-6 font-mono text-[13.5px] leading-[1.75] sm:p-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "m-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#9ecad6]" : "text-[#587498]",
									children: "import"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#eef1f8]" : "text-[#212123]",
									children: "{ createTheme }"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#9ecad6]" : "text-[#587498]",
									children: "from"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#f5cbcb]" : "text-[#b05b6d]",
									children: "\"@luminora/core\""
								}),
								";",
								"\n\n",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-white/40" : "text-ink-muted/60",
									children: "// Consistent syntax roles across Light and Dark modes"
								}),
								"\n",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#9ecad6]" : "text-[#587498]",
									children: "export const"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#b47eee]" : "text-[#748dae]",
									children: "luminora"
								}),
								" =",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#9ecad6]" : "text-[#587498]",
									children: "createTheme"
								}),
								"(",
								"{\n",
								"  ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#eef1f8]" : "text-[#212123]",
									children: "variant"
								}),
								":",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: isDark ? "text-[#f5cbcb]" : "text-[#b05b6d]",
									children: [
										"\"",
										mode,
										"\""
									]
								}),
								",",
								"\n",
								"  ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#eef1f8]" : "text-[#212123]",
									children: "readability"
								}),
								":",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#f5cbcb]" : "text-[#b05b6d]",
									children: "\"accessibility-minded\""
								}),
								",",
								"\n",
								"  ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#eef1f8]" : "text-[#212123]",
									children: "tokens"
								}),
								":",
								" ",
								"{\n",
								"    ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#eef1f8]" : "text-[#212123]",
									children: "keyword"
								}),
								":",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#9ecad6]" : "text-[#587498]",
									children: "\"#748DAE\""
								}),
								",",
								"\n",
								"    ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#eef1f8]" : "text-[#212123]",
									children: "string"
								}),
								":",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#f5cbcb]" : "text-[#b05b6d]",
									children: "\"#F5CBCB\""
								}),
								",",
								"\n",
								"    ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#eef1f8]" : "text-[#212123]",
									children: "accent"
								}),
								":",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isDark ? "text-[#b47eee]" : "text-[#748dae]",
									children: "\"#9ECAD6\""
								}),
								",",
								"\n",
								"  }\n});"
							] })
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex items-center justify-between border-t px-5 py-2 text-[12px] ${isDark ? "border-white/10 bg-[#141824] text-white/55" : "border-hairline bg-canvas-soft text-ink-muted"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Luminora ",
						isDark ? "Dark" : "Light",
						" · UTF-8 · TypeScript React"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "VS Code Color Theme" })]
				})
			]
		})
	});
}
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden bg-canvas pb-20 pt-14 sm:pb-28 sm:pt-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 h-[560px]",
				style: { background: "radial-gradient(52% 60% at 50% 18%, rgba(255, 217, 140, 0.42) 0%, rgba(252, 122, 155, 0.14) 48%, rgba(245, 245, 245, 0) 80%)" },
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-[1200px] px-6 sm:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-[820px] text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "font-display text-[44px] font-medium leading-[1.02] tracking-[-1.5px] text-ink sm:text-[64px] lg:text-[76px] lg:leading-[76px]",
								children: [
									"Code in calm,",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"readable light."
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 100,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-6 max-w-[640px] text-[18px] leading-[28px] text-ink-muted sm:text-[24px] sm:leading-[32px]",
									children: "Luminora is a carefully crafted Visual Studio Code theme pair — consistent syntax colors across Light and Dark modes."
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
								delay: 180,
								className: "mt-9 flex flex-wrap items-center justify-center gap-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sketch-halo",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/pricing",
										className: "sketch-pill inline-flex h-[47px] items-center gap-2 rounded-[24px] px-6 text-[16px] font-semibold",
										children: "Get started for free"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/themes",
									className: "inline-flex items-center gap-1.5 text-[16px] font-medium text-ink underline decoration-black/20 underline-offset-4 transition hover:decoration-black/60",
									children: ["Explore Light & Dark ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 16,
										"aria-hidden": "true"
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 240,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/themes",
							className: "mx-auto mt-12 flex max-w-[792px] items-center justify-between gap-4 rounded-[20px] bg-surface px-7 py-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/icon.png",
									alt: "",
									"aria-hidden": "true",
									width: 36,
									height: 36,
									className: "h-9 w-9 rounded-xl"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[16px] font-semibold leading-6 text-ink sm:text-[17px]",
									children: [
										"Two moods, one syntax language:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-normal text-ink-muted",
											children: "Switch between Light and Dark without relearning your editor."
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								size: 18,
								className: "shrink-0 text-ink-muted",
								"aria-hidden": "true"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 280,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorShowcase, {})
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-canvas py-20 sm:py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-[1200px] px-6 sm:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between gap-8 md:flex-row md:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-[620px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex h-[29px] items-center rounded-full px-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-black/65",
								style: { background: "linear-gradient(90deg, #f7e5c6 0%, #f5d3b3 100%)" },
								children: "Design"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-[40px] font-medium leading-[1.04] tracking-[-1.2px] text-ink sm:text-[56px] sm:leading-[58px]",
								children: "Every color has a job."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]",
								children: "Syntax roles are tuned for fast scanning, so structure stands out and visual noise fades into the background."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/features",
						className: "sketch-pill inline-flex h-[47px] shrink-0 items-center gap-2 self-start rounded-[24px] px-6 text-[16px] font-semibold md:self-end",
						children: "Explore features"
					})]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-6 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "lg:col-span-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "sketch-bento flex h-full flex-col justify-between overflow-hidden px-8 pt-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[22px] font-semibold leading-6 text-ink",
								children: "Readability first"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-md text-[16px] leading-6 text-ink-muted",
								children: "Calm pastel accents highlight keywords, strings, and types without harsh neon glare."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 overflow-hidden rounded-t-[16px] border border-b-0 border-hairline bg-canvas-soft p-6 font-mono text-[13px] leading-7",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[#587498]",
										children: [
											"function ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-ink font-semibold",
												children: "renderToken"
											}),
											"(role: SyntaxRole) ",
											"{"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pl-5 text-ink-muted",
										children: [
											"return ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#b05b6d]",
												children: "\"balanced-contrast\""
											}),
											";"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[#587498]",
										children: "}"
									})
								]
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 80,
						className: "lg:col-span-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "sketch-bento-dark relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden px-8 pt-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[22px] font-semibold leading-6 text-white",
								children: "Quiet editor chrome"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-[16px] leading-6 text-white/70",
								children: "Sidebars, tabs, and panels share one visual system so nothing competes with your code."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex items-end justify-between pb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-8 w-8 rounded-lg bg-[#9ecad6]",
											title: "#9ECAD6"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-8 w-8 rounded-lg bg-[#748dae]",
											title: "#748DAE"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-8 w-8 rounded-lg bg-[#f5cbcb]",
											title: "#F5CBCB"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-8 w-8 rounded-lg bg-[#ffeaea]",
											title: "#FFEAEA"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/themes",
									"aria-label": "Inspect theme colors",
									className: "inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition hover:scale-105",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })
								})]
							})]
						})
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-canvas py-20 sm:py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-[1200px] px-6 sm:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between gap-8 md:flex-row md:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-[620px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex h-[29px] items-center rounded-full px-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-black/65",
								style: { background: "linear-gradient(90deg, #b9e8de 0%, #9cdbd0 100%)" },
								children: "Syntax"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-[40px] font-medium leading-[1.04] tracking-[-1.2px] text-ink sm:text-[56px] sm:leading-[58px]",
								children: "Two moods, one language."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]",
								children: "Luminora Light and Luminora Dark share the exact same semantic token mapping — switch with the time of day without breaking flow."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/comparisons",
						className: "sketch-pill inline-flex h-[47px] shrink-0 items-center gap-2 self-start rounded-[24px] px-6 text-[16px] font-semibold md:self-end",
						children: "Compare modes"
					})]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-6 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "lg:col-span-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "sketch-bento-midnight flex h-full min-h-[300px] flex-col justify-end overflow-hidden px-8 pb-8 pt-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-auto rounded-xl border border-white/10 bg-white/5 p-4 font-mono text-[12.5px] leading-6 text-white/80",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#9ecad6]",
										children: "const"
									}),
									" mode =",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#f5cbcb]",
										children: "\"Luminora Dark\""
									}),
									";"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-[22px] font-semibold leading-6 text-white",
									children: "Luminous night mode"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-[16px] leading-6 text-white/75",
									children: "Deep indigo-slate surfaces that keep syntax crisp in dim rooms."
								})]
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 80,
						className: "lg:col-span-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "sketch-bento flex h-full flex-col justify-between overflow-hidden px-8 pt-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[22px] font-semibold leading-6 text-ink",
								children: "Muscle memory intact"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-lg text-[16px] leading-6 text-ink-muted",
								children: "Keywords, strings, functions, and comments keep their visual hierarchy whether you're in bright daylight or late-night focus."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 grid grid-cols-2 gap-3 rounded-t-[16px] border border-b-0 border-hairline bg-canvas-soft p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-surface p-4 shadow-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-muted",
										children: "Daylight"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-display text-[20px] font-medium text-ink",
										children: "Luminora Light"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#141d33] p-4 text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[12px] font-semibold uppercase tracking-[0.06em] text-white/60",
										children: "Nighttime"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-display text-[20px] font-medium text-white",
										children: "Luminora Dark"
									})]
								})]
							})]
						})
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-canvas py-20 sm:py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-[1200px] px-6 sm:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between gap-8 md:flex-row md:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-[620px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex h-[29px] items-center rounded-full px-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-black/65",
								style: { background: "linear-gradient(90deg, #dceefe 0%, #c4e1fc 100%)" },
								children: "Accessibility"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-[40px] font-medium leading-[1.04] tracking-[-1.2px] text-ink sm:text-[56px] sm:leading-[58px]",
								children: "Designed for long sessions."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]",
								children: "Free to install, zero setup rituals, and thoughtfully balanced contrast for comfortable reading hour after hour."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/guides",
						className: "sketch-pill inline-flex h-[47px] shrink-0 items-center gap-2 self-start rounded-[24px] px-6 text-[16px] font-semibold md:self-end",
						children: "Read the guide"
					})]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-6 md:grid-cols-3",
					children: [
						{
							title: "Accessible contrast",
							text: "Token colors are chosen to keep text legible and distinct without harsh saturation."
						},
						{
							title: "Lightweight install",
							text: "Install directly from the Visual Studio Code Marketplace in seconds — no extra plugins required."
						},
						{
							title: "Honest by design",
							text: "Built around clarity and calm craft, with zero gimmicks or visual clutter."
						}
					].map((card, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: idx * 70,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "sketch-bento h-full p-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[22px] font-semibold leading-6 text-ink",
								children: card.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[16px] leading-6 text-ink-muted",
								children: card.text
							})]
						})
					}, card.title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-canvas pb-28 pt-16 text-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-[720px] px-6 sm:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto flex h-20 w-20 items-center justify-center rounded-[22px] bg-surface p-3 shadow-[0_8px_24px_rgba(0,0,0,0.08)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/icon.png",
							alt: "Luminora icon",
							width: 56,
							height: 56,
							className: "h-14 w-14 rounded-xl"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-8 font-display text-[40px] font-medium leading-[1.05] tracking-[-1.2px] text-ink sm:text-[56px] sm:leading-[56px]",
						children: "Your editor deserves a little Luminora."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]",
						children: "Install Luminora for free on Visual Studio Code and bring calm consistency to every file you open."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-9 flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sketch-halo-sunset",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/pricing",
								className: "sketch-pill inline-flex h-[47px] items-center gap-2 rounded-[24px] px-7 text-[16px] font-semibold",
								children: "Get started for free"
							})
						})
					})
				] })
			})
		})
	] });
}
//#endregion
export { HomePage as component };
