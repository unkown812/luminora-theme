import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/section-heading--f1N-15V.js
var import_jsx_runtime = require_jsx_runtime();
/** Editorial Newsreader display heading with Inter body copy. */
function SectionHeading({ eyebrow, title, description, align = "center", as: HeadingTag = "h2" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl",
		children: [
			eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 inline-flex items-center rounded-full bg-chip-fill px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-muted",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadingTag, {
				className: "font-display text-4xl font-medium leading-[1.08] tracking-[-1px] text-ink sm:text-[48px] sm:leading-[52px]",
				children: title
			}),
			description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 text-[18px] leading-[28px] text-ink-muted sm:text-[20px]",
				children: description
			})
		]
	});
}
//#endregion
export { SectionHeading as t };
