import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reveal-DAl15GQj.js
var import_jsx_runtime = require_jsx_runtime();
/** Convenience wrapper for scroll-reveal items. The observer hook lives in `@/hooks/use-scroll-reveal`. */
function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
		className: `reveal ${className}`,
		style: { transitionDelay: `${delay}ms` },
		children
	});
}
//#endregion
export { Reveal as t };
