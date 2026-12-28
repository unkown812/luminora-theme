import { r as __toESM } from "../_runtime.mjs";
import { c as require_jsx_runtime, s as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Reveal } from "./reveal-DAl15GQj.mjs";
import { t as SectionHeading } from "./section-heading--f1N-15V.mjs";
import { g as Mail, h as MapPin, o as Send, p as MessageSquare } from "../_libs/lucide-react.mjs";
import { t as siteConfig } from "./siteConfig-DGongMus.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-BkBUvdq1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		email: "",
		subject: "",
		message: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [statusMessage, setStatusMessage] = (0, import_react.useState)("");
	const validate = () => {
		const next = {};
		if (!form.name.trim()) next.name = "Please tell us your name.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
		if (!form.subject.trim()) next.subject = "A short subject helps us route your message.";
		if (form.message.trim().length < 20) next.message = "Please write at least 20 characters so we have enough context.";
		return next;
	};
	const onSubmit = async (e) => {
		e.preventDefault();
		const next = validate();
		setErrors(next);
		if (Object.keys(next).length > 0) return;
		const endpoint = siteConfig.contact.formEndpoint;
		if (!endpoint) {
			setStatus("error");
			setStatusMessage(siteConfig.contact.email ? `The contact form isn’t available right now. Please email us at ${siteConfig.contact.email}.` : "The contact form isn’t available right now. Please try again later.");
			return;
		}
		setStatus("submitting");
		setStatusMessage("");
		try {
			if (!(await fetch(endpoint, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(form),
				signal: AbortSignal.timeout(1e4)
			})).ok) throw new Error("Submission failed");
			setStatus("success");
			setStatusMessage("Thanks for reaching out. Your message was submitted successfully.");
			setForm({
				name: "",
				email: "",
				subject: "",
				message: ""
			});
		} catch {
			setStatus("error");
			setStatusMessage("The message could not be submitted. Please try again or use a configured contact channel.");
		}
	};
	const set = (key, value) => {
		setForm((prev) => ({
			...prev,
			[key]: value
		}));
		if (errors[key]) setErrors((prev) => ({
			...prev,
			[key]: void 0
		}));
	};
	const inputClass = (key) => `w-full rounded-2xl border bg-background/80 px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-ring ${errors[key] ? "border-destructive" : "border-input"}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pb-20 sm:pb-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "lum-gradient-soft py-20 sm:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					as: "h1",
					title: "Say hello to Luminora",
					description: "Have a question, feedback, or a team request? We'd love to hear from you. We read every message."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6 rounded-[2rem] border border-border/60 bg-card/75 p-8 shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl font-semibold text-foreground",
								children: "Let's make your editor happier"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-relaxed text-muted-foreground",
								children: "Whether you found a contrast issue, want to share feedback, or have a question about the theme, we'd love to hear from you."
							}),
							[
								{
									icon: Mail,
									label: "Email",
									value: siteConfig.contact.email || "Email not available yet"
								},
								{
									icon: MessageSquare,
									label: "Community",
									value: siteConfig.links.marketplace ? "VS Code Marketplace listing" : "Configure marketplace link"
								},
								{
									icon: MapPin,
									label: "Based",
									value: "Remote"
								}
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
									size: 18,
									strokeWidth: 1.75,
									className: "mt-0.5 shrink-0 text-lum-indigo dark:text-lum-blue",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-foreground",
									children: item.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: item.value
								})] })]
							}, item.label))
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 100,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-sm backdrop-blur-sm",
							children: status === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-12 text-center",
								role: "status",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lum-blue/20 text-lum-indigo dark:text-lum-blue",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 24 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-5 font-display text-2xl font-semibold text-foreground",
										children: "Message submitted"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-muted-foreground",
										children: statusMessage
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setStatus("idle"),
										className: "mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-accent",
										children: "Send another message"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit,
								noValidate: true,
								className: "space-y-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-5 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "name",
												className: "mb-2 block text-sm font-medium text-foreground",
												children: "Name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "name",
												value: form.name,
												onChange: (e) => set("name", e.target.value),
												className: inputClass("name"),
												autoComplete: "name",
												"aria-invalid": !!errors.name,
												"aria-describedby": errors.name ? "name-error" : void 0
											}),
											errors.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												id: "name-error",
												className: "mt-2 text-xs text-destructive",
												children: errors.name
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "email",
												className: "mb-2 block text-sm font-medium text-foreground",
												children: "Email"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "email",
												type: "email",
												value: form.email,
												onChange: (e) => set("email", e.target.value),
												className: inputClass("email"),
												autoComplete: "email",
												"aria-invalid": !!errors.email,
												"aria-describedby": errors.email ? "email-error" : void 0
											}),
											errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												id: "email-error",
												className: "mt-2 text-xs text-destructive",
												children: errors.email
											})
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "subject",
											className: "mb-2 block text-sm font-medium text-foreground",
											children: "Subject"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "subject",
											value: form.subject,
											onChange: (e) => set("subject", e.target.value),
											className: inputClass("subject"),
											"aria-invalid": !!errors.subject,
											"aria-describedby": errors.subject ? "subject-error" : void 0
										}),
										errors.subject && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											id: "subject-error",
											className: "mt-2 text-xs text-destructive",
											children: errors.subject
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "message",
											className: "mb-2 block text-sm font-medium text-foreground",
											children: "Message"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											id: "message",
											rows: 5,
											value: form.message,
											onChange: (e) => set("message", e.target.value),
											className: inputClass("message"),
											"aria-invalid": !!errors.message,
											"aria-describedby": errors.message ? "message-error" : void 0
										}),
										errors.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											id: "message-error",
											className: "mt-2 text-xs text-destructive",
											children: errors.message
										})
									] }),
									status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-destructive",
										role: "status",
										children: statusMessage
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: status === "submitting",
										className: "inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 disabled:opacity-60",
										children: [
											status === "submitting" ? "Sending..." : "Send message",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
												size: 16,
												"aria-hidden": "true"
											})
										]
									})
								]
							})
						})
					})]
				})]
			})
		})
	});
}
//#endregion
export { ContactPage as component };
