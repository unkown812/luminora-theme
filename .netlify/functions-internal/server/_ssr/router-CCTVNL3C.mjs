import { r as __toESM } from "../_runtime.mjs";
import { c as require_jsx_runtime, s as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useRouter, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Download, b as Github, k as ArrowUp, m as Menu, t as X } from "../_libs/lucide-react.mjs";
import { t as siteConfig } from "./siteConfig-DGongMus.mjs";
import { t as FAQS } from "./faq-BuOs2wKK.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CCTVNL3C.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DMzcnbCS.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
var FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])";
/** Traps keyboard focus within a container while active and restores focus on close. */
function useFocusTrap(containerRef, active, onEscape) {
	(0, import_react.useEffect)(() => {
		if (!active) return;
		const container = containerRef.current;
		if (!container) return;
		const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const focusables = () => Array.from(container.querySelectorAll(FOCUSABLE)).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);
		focusables()[0]?.focus();
		const onKeyDown = (e) => {
			if (e.key === "Escape") {
				e.preventDefault();
				onEscape?.();
				return;
			}
			if (e.key !== "Tab") return;
			const items = focusables();
			if (items.length === 0) {
				e.preventDefault();
				return;
			}
			const first = items[0];
			const last = items[items.length - 1];
			const current = document.activeElement;
			if (e.shiftKey) {
				if (current === first || !container.contains(current)) {
					e.preventDefault();
					last?.focus();
				}
			} else if (current === last) {
				e.preventDefault();
				first?.focus();
			}
		};
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			previouslyFocused?.focus();
		};
	}, [
		active,
		containerRef,
		onEscape
	]);
}
var NAV_LINKS = [
	{
		to: "/features",
		label: "Features"
	},
	{
		to: "/themes",
		label: "Themes"
	},
	{
		to: "/comparisons",
		label: "Compare"
	},
	{
		to: "/about",
		label: "About"
	}
];
function Navbar() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const headerRef = (0, import_react.useRef)(null);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	useFocusTrap(headerRef, open, (0, import_react.useCallback)(() => setOpen(false), []));
	const isPricing = pathname === "/pricing";
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 12);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		ref: headerRef,
		className: `fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${isPricing ? "h-[81px] border-b border-hairline bg-surface/95 backdrop-blur-md" : scrolled ? "h-20 border-b border-hairline bg-canvas/90 backdrop-blur-md" : "h-20 bg-canvas"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "mx-auto flex h-full max-w-[1400px] items-center justify-between px-6 sm:px-8",
			"aria-label": "Primary",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "group inline-flex items-center gap-2.5",
					"aria-label": "Luminora home",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/icon.png",
						alt: "",
						"aria-hidden": "true",
						width: 30,
						height: 30,
						className: "h-7 w-7 rounded-lg transition-transform duration-200 group-hover:scale-105"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xl font-medium tracking-[-0.02em] text-ink",
						children: "Luminora"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden items-center gap-7 lg:flex",
					children: NAV_LINKS.map((link) => {
						const active = pathname === link.to;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: link.to,
							className: `text-[16px] font-semibold leading-4 transition-colors ${active ? "text-ink" : "text-ink-soft hover:text-ink"}`,
							children: link.label
						}, link.to);
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: siteConfig.links.marketplace,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "hidden text-[15px] font-medium text-ink-soft transition-colors hover:text-ink md:inline-flex",
						children: "Marketplace"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/pricing",
						className: "sketch-pill hidden h-[47px] items-center gap-2.5 rounded-[24px] pl-6 pr-4 text-[16px] font-semibold md:inline-flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Get started" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							size: 16,
							strokeWidth: 2.2,
							"aria-hidden": "true"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition hover:bg-mist lg:hidden",
						"aria-label": open ? "Close menu" : "Open menu",
						"aria-expanded": open,
						"aria-controls": "mobile-nav",
						onClick: () => setOpen((v) => !v),
						children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 20 })
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: "mobile-nav",
			className: `border-b border-hairline bg-surface px-6 py-5 shadow-lg lg:hidden ${open ? "block" : "hidden"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-[1400px] flex-col gap-1",
				children: [[...NAV_LINKS, {
					to: "/contact",
					label: "Contact"
				}].map((link) => {
					const active = pathname === link.to;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: link.to,
						className: `rounded-xl px-4 py-3 text-[16px] font-semibold transition-colors ${active ? "bg-canvas text-ink" : "text-ink-soft hover:bg-canvas"}`,
						children: link.label
					}, link.to);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/pricing",
					className: "sketch-pill mt-3 inline-flex h-[47px] items-center justify-center gap-2 rounded-[24px] px-6 text-[16px] font-semibold",
					children: ["Get started", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
						size: 16,
						"aria-hidden": "true"
					})]
				})]
			})
		})]
	});
}
var FOOTER_COLUMNS = {
	Product: [
		{
			label: "Features",
			to: "/features"
		},
		{
			label: "Themes",
			to: "/themes"
		},
		{
			label: "Compare",
			to: "/comparisons"
		},
		{
			label: "Get started",
			to: "/pricing"
		}
	],
	Resources: [
		{
			label: "Use cases",
			to: "/use-cases"
		},
		{
			label: "Guides",
			to: "/guides"
		},
		{
			label: "Gallery",
			to: "/gallery"
		},
		{
			label: "FAQ",
			to: "/faq"
		}
	],
	Company: [{
		label: "About",
		to: "/about"
	}, {
		label: "Contact",
		to: "/contact"
	}]
};
/** Sketch-inspired off-white studio footer with newsletter signup and quiet link columns. */
function Footer() {
	const [email, setEmail] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [message, setMessage] = (0, import_react.useState)("");
	const onNewsletterSubmit = async (e) => {
		e.preventDefault();
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			setStatus("error");
			setMessage("Please enter a valid email address.");
			return;
		}
		const endpoint = siteConfig.newsletter.endpoint;
		if (!endpoint) {
			setStatus("error");
			setMessage("Newsletter signups aren’t available yet. Please check back soon.");
			return;
		}
		setStatus("submitting");
		setMessage("");
		try {
			if (!(await fetch(endpoint, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email }),
				signal: AbortSignal.timeout(1e4)
			})).ok) throw new Error("Newsletter submission failed");
			setStatus("success");
			setMessage("Thanks! Your subscription was submitted.");
			setEmail("");
		} catch {
			setStatus("error");
			setMessage("Subscription could not be submitted. Please try again later.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-hairline bg-canvas-soft text-ink-muted",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[1200px] px-6 py-16 sm:px-8 lg:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between gap-8 border-b border-hairline pb-14 lg:flex-row lg:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-[17px] font-semibold leading-6 text-ink",
							children: "Stay up to date with Luminora"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-[15px] leading-6 text-ink-soft",
							children: "Release notes, syntax refinements, and new editor themes — only when there’s something worth sharing."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: onNewsletterSubmit,
							className: "flex flex-col gap-3 sm:flex-row",
							noValidate: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "footer-email",
									className: "sr-only",
									children: "Email address"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "footer-email",
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "Email address",
									className: "h-12 flex-1 rounded-[16px] border border-hairline bg-field px-3.5 text-[16px] text-ink placeholder:text-ink-muted outline-none transition focus:border-ink",
									autoComplete: "email"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: status === "submitting",
									className: "sketch-pill inline-flex h-12 items-center justify-center rounded-[24px] px-6 text-[16px] font-semibold disabled:opacity-60",
									children: "Sign up"
								})
							]
						}), status !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							"aria-live": "polite",
							className: `mt-2 text-[13px] ${status === "error" ? "text-destructive" : "text-ink"}`,
							children: message
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "inline-flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/icon.png",
							alt: "",
							"aria-hidden": "true",
							width: 28,
							height: 28,
							className: "h-7 w-7 rounded-lg"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xl font-medium tracking-[-0.02em] text-ink",
							children: "Luminora"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xs text-[15px] leading-6 text-ink-muted",
						children: "A calm, accessibility-minded Visual Studio Code theme pair with one shared syntax language across Light and Dark modes."
					})] }), Object.entries(FOOTER_COLUMNS).map(([title, links]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-[15px] font-semibold text-ink",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2.5",
						children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: link.to,
							className: "text-[15px] leading-6 text-ink-muted transition-colors hover:text-ink",
							children: link.label
						}) }, link.label))
					})] }, title))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 text-[13px] text-ink-muted sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Luminora Theme. Designed for Visual Studio Code."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: siteConfig.links.marketplace,
							target: "_blank",
							rel: "noreferrer noopener",
							className: "transition-colors hover:text-ink",
							children: "VS Code Marketplace"
						}), siteConfig.social.github && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: siteConfig.social.github,
							target: "_blank",
							rel: "noreferrer noopener",
							"aria-label": "GitHub",
							className: "inline-flex items-center gap-1.5 transition-colors hover:text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GitHub" })]
						})]
					})]
				})
			]
		})
	});
}
/** Floating back-to-top button that appears after scrolling down. */
function BackToTop() {
	const [show, setShow] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setShow(window.scrollY > 500);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		tabIndex: show ? 0 : -1,
		"aria-label": "Back to top",
		onClick: () => window.scrollTo({
			top: 0,
			behavior: "smooth"
		}),
		className: `fixed bottom-6 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-lum-indigo/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { size: 20 })
	});
}
/**
* Observes elements with the `.reveal` class and adds `is-visible` when they enter
* the viewport. Call once per page/layout; it re-runs on route changes via the key.
*/
function useScrollReveal(key) {
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const els = Array.from(document.querySelectorAll(".reveal"));
		if (prefersReduced) {
			els.forEach((el) => el.classList.add("is-visible"));
			return;
		}
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			});
		}, {
			threshold: .12,
			rootMargin: "0px 0px -40px 0px"
		});
		els.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, [key]);
}
/** Shared site chrome: nav, footer, and route-change reveal. */
function SiteLayout({ children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	useScrollReveal(pathname);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `min-h-screen text-ink ${pathname === "/pricing" ? "bg-surface" : "bg-canvas"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main-content",
				className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-full focus:bg-[#151515] focus:px-4 focus:py-2 focus:text-white",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main-content",
				className: "pt-20",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackToTop, {})
		]
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-8xl font-semibold text-lum-indigo",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-display text-3xl font-semibold text-foreground",
					children: "Lost in the glow"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted-foreground",
					children: "This page drifted off into another color space. Let's get you back to somewhere cozy."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]",
						children: "Return home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$11 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Luminora — VS Code Themes for Calm, Readable Code" },
			{
				name: "description",
				content: "Luminora is a carefully crafted Visual Studio Code theme pair designed for readability, accessibility, and a calm coding experience across Light and Dark modes."
			},
			{
				name: "author",
				content: "Luminora"
			},
			{
				name: "theme-color",
				content: "#f5f5f5"
			},
			{
				name: "google-site-verification",
				content: "iBa7wIDQ9dhwM98pkgWUoy_KQCMCNRap73qb5Tvsy8Y"
			},
			{
				property: "og:title",
				content: "Luminora — VS Code Themes"
			},
			{
				property: "og:description",
				content: "Two visually consistent VS Code themes with the same syntax color language across Light and Dark modes."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "Luminora — VS Code Themes"
			},
			{
				name: "twitter:description",
				content: "Calm, readable, accessible VS Code themes for day and night."
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/icon.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$11.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) })
	});
}
var $$splitComponentImporter$10 = () => import("./routes-DYuZkjLx.mjs");
var Route$10 = createFileRoute("/")({
	head: () => {
		const softwareSchema = {
			"@context": "https://schema.org",
			"@type": "SoftwareApplication",
			name: "Luminora",
			applicationCategory: "DeveloperApplication",
			operatingSystem: "Windows, macOS, Linux",
			description: siteConfig.description,
			url: siteConfig.siteUrl,
			offers: {
				"@type": "Offer",
				price: "0",
				priceCurrency: "USD"
			},
			downloadUrl: siteConfig.links.marketplace
		};
		return {
			meta: [
				{ title: "Luminora — Calm, Readable Light & Dark VS Code Themes" },
				{
					name: "description",
					content: "Discover Luminora, a carefully crafted Visual Studio Code theme pair with consistent Light and Dark modes, thoughtful syntax highlighting, and a calm visual experience."
				},
				{
					property: "og:title",
					content: "Luminora — Calm, Readable Light & Dark VS Code Themes"
				},
				{
					property: "og:description",
					content: "A calm, accessible VS Code theme pair with a consistent syntax color language across Light and Dark modes."
				},
				{
					property: "og:url",
					content: siteConfig.siteUrl
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				}
			],
			links: [{
				rel: "canonical",
				href: siteConfig.siteUrl
			}],
			scripts: [{
				type: "application/ld+json",
				children: JSON.stringify(softwareSchema)
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./about-B6KmUPqP.mjs");
var Route$9 = createFileRoute("/about")({
	head: () => {
		const url = `${siteConfig.siteUrl}/about`;
		return {
			meta: [
				{ title: "About — Luminora VS Code Themes" },
				{
					name: "description",
					content: "Learn about Luminora’s design philosophy: consistent Light and Dark VS Code themes built for readability, accessibility, and calm focus."
				},
				{
					property: "og:url",
					content: url
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./comparisons-DCoYOqXa.mjs");
var Route$8 = createFileRoute("/comparisons")({
	head: () => {
		const url = `${siteConfig.siteUrl}/comparisons`;
		return {
			meta: [
				{ title: "Luminora vs Popular VS Code Themes — Honest Comparison" },
				{
					name: "description",
					content: "Compare Luminora with popular VS Code themes like Catppuccin, Nord, GitHub Theme, and Night Owl. See differences in light/dark consistency, palette style, and readability focus."
				},
				{
					property: "og:title",
					content: "Luminora vs Popular VS Code Themes"
				},
				{
					property: "og:description",
					content: "An honest comparison of Luminora against popular VS Code themes, focused on light/dark consistency, readability, and palette style."
				},
				{
					property: "og:url",
					content: url
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:title",
					content: "Luminora vs Popular VS Code Themes"
				},
				{
					name: "twitter:description",
					content: "Compare Luminora with popular VS Code themes by palette style, light/dark consistency, and readability focus."
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./contact-BkBUvdq1.mjs");
var Route$7 = createFileRoute("/contact")({
	head: () => {
		const url = `${siteConfig.siteUrl}/contact`;
		return {
			meta: [
				{ title: "Contact — Luminora VS Code Themes" },
				{
					name: "description",
					content: "Get in touch with the Luminora team for support, feedback, or theme questions."
				},
				{
					property: "og:url",
					content: url
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./faq-C62zlukX.mjs");
var Route$6 = createFileRoute("/faq")({
	head: () => {
		const url = `${siteConfig.siteUrl}/faq`;
		const faqSchema = {
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: FAQS.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: item.a
				}
			}))
		};
		return {
			meta: [
				{ title: "FAQ — Luminora VS Code Themes" },
				{
					name: "description",
					content: "Answers to common questions about Luminora VS Code themes, installation, light/dark consistency, readability, and comparisons."
				},
				{
					property: "og:url",
					content: url
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}],
			scripts: [{
				type: "application/ld+json",
				children: JSON.stringify(faqSchema)
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./features-CI8OKe6j.mjs");
var Route$5 = createFileRoute("/features")({
	head: () => {
		const url = `${siteConfig.siteUrl}/features`;
		return {
			meta: [
				{ title: "Features — Luminora VS Code Themes" },
				{
					name: "description",
					content: "Discover the features that make Luminora a calm, readable, and accessible VS Code theme pair."
				},
				{
					property: "og:url",
					content: url
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./gallery-NahTSQNB.mjs");
var Route$4 = createFileRoute("/gallery")({
	head: () => {
		const url = `${siteConfig.siteUrl}/gallery`;
		return {
			meta: [
				{ title: "Gallery — Luminora VS Code Themes" },
				{
					name: "description",
					content: "Explore Luminora color moods and visual inspiration in an illustrated gallery."
				},
				{
					property: "og:url",
					content: url
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./guides-ih8TVgII.mjs");
var Route$3 = createFileRoute("/guides")({
	head: () => {
		const url = `${siteConfig.siteUrl}/guides`;
		return {
			meta: [
				{ title: "VS Code Theme Guides — Readability, Light/Dark Consistency | Luminora" },
				{
					name: "description",
					content: "Practical guides on choosing a readable VS Code theme, keeping syntax consistent across light and dark modes, and setting up a calm coding environment."
				},
				{
					property: "og:title",
					content: "VS Code Theme Guides — Luminora"
				},
				{
					property: "og:description",
					content: "Practical guides for choosing readable, consistent VS Code themes."
				},
				{
					property: "og:url",
					content: url
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./pricing-C2F2yUhu.mjs");
var Route$2 = createFileRoute("/pricing")({
	head: () => {
		const url = `${siteConfig.siteUrl}/pricing`;
		return {
			meta: [
				{ title: "Get Started — Luminora VS Code Themes" },
				{
					name: "description",
					content: "Get started with Luminora, a free Visual Studio Code theme pair. Install Luminora Light or Dark and enjoy a calm, consistent coding experience."
				},
				{
					property: "og:url",
					content: url
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./themes-BetO56gn.mjs");
var Route$1 = createFileRoute("/themes")({
	head: () => {
		const url = `${siteConfig.siteUrl}/themes`;
		return {
			meta: [
				{ title: "Themes — Luminora VS Code Themes" },
				{
					name: "description",
					content: "Explore Luminora Light and Dark — two VS Code themes with the same syntax color language and calm readability."
				},
				{
					property: "og:url",
					content: url
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./use-cases-CPpuRGz1.mjs");
var Route = createFileRoute("/use-cases")({
	head: () => {
		const url = `${siteConfig.siteUrl}/use-cases`;
		return {
			meta: [
				{ title: "VS Code Theme Use Cases — Luminora" },
				{
					name: "description",
					content: "See where Luminora fits: day/night coding, long sessions, readability-focused workflows, and developers who want consistent light and dark syntax."
				},
				{
					property: "og:url",
					content: url
				},
				{
					property: "og:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				},
				{
					name: "twitter:image",
					content: `${siteConfig.siteUrl}/og-image.png`
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$10.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$11
	}),
	AboutRoute: Route$9.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$11
	}),
	ComparisonsRoute: Route$8.update({
		id: "/comparisons",
		path: "/comparisons",
		getParentRoute: () => Route$11
	}),
	ContactRoute: Route$7.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$11
	}),
	FaqRoute: Route$6.update({
		id: "/faq",
		path: "/faq",
		getParentRoute: () => Route$11
	}),
	FeaturesRoute: Route$5.update({
		id: "/features",
		path: "/features",
		getParentRoute: () => Route$11
	}),
	GalleryRoute: Route$4.update({
		id: "/gallery",
		path: "/gallery",
		getParentRoute: () => Route$11
	}),
	GuidesRoute: Route$3.update({
		id: "/guides",
		path: "/guides",
		getParentRoute: () => Route$11
	}),
	PricingRoute: Route$2.update({
		id: "/pricing",
		path: "/pricing",
		getParentRoute: () => Route$11
	}),
	ThemesRoute: Route$1.update({
		id: "/themes",
		path: "/themes",
		getParentRoute: () => Route$11
	}),
	UseCasesRoute: Route.update({
		id: "/use-cases",
		path: "/use-cases",
		getParentRoute: () => Route$11
	})
};
var routeTree = Route$11._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
