//#region node_modules/.nitro/vite/services/ssr/assets/siteConfig-DGongMus.js
/**
* Central site/product configuration.
* Public VITE_* values are inlined at build time; never put secrets in frontend code.
*/
var env = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/"
};
var siteConfig = {
	productName: "Luminora",
	tagline: "VS Code Themes",
	siteUrl: (env["VITE_SITE_URL"] || "https://luminora-theme.netlify.app").replace(/\/+$/, ""),
	description: "Luminora is a carefully crafted Visual Studio Code theme designed for readability, accessibility, and a calm coding experience. It provides two visually consistent themes that preserve the same syntax color language across Light and Dark modes.",
	links: {
		github: env["VITE_GITHUB_URL"] || "",
		marketplace: env["VITE_MARKETPLACE_URL"] || "https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme",
		documentation: env["VITE_DOCS_URL"] || "https://marketplace.visualstudio.com/items?itemName=ukown812.luminora-theme"
	},
	contact: {
		email: env["VITE_CONTACT_EMAIL"] || "info.canvasbuilds@gmail.com",
		formEndpoint: env["VITE_CONTACT_FORM_ENDPOINT"] || ""
	},
	newsletter: { endpoint: env["VITE_NEWSLETTER_ENDPOINT"] || "" },
	social: { github: env["VITE_GITHUB_URL"] || "" }
};
//#endregion
export { siteConfig as t };
