# Security Policy

## Supported Versions

Please tell people which versions of your project are currently being
supported with security updates. You can also tell people how to obtain
the latest version and warn them about using deprecated or unsupported
versions.

| Version | Supported |
| ------- | --------- |
| 1.0.x   | ✅        |
| < 1.0   | ❌        |

## Reporting Vulnerabilities

If you discover a security vulnerability in this project, please report it
to us responsibly. We take security seriously and will investigate all
reports.

**Do not** file a public GitHub issue for security vulnerabilities.

Instead, please email us at info.canvasbuilds@gmail.com with the details
of the vulnerability. Please include:

- Type of vulnerability
- affected components/areas
- steps to reproduce
- potential impact
- any mitigations you've found

We will acknowledge receipt of your report within 5 business days and will
keep you informed of the progress toward a fix. We aim to release a fix
within 30 days, depending on the severity and complexity of the issue.

## Security Best Practices

As this is a marketing website for a VS Code theme, please observe the
following:

- Keep all environment variables (`VITE_*`) configured correctly at deployment
- The contact form is currently disabled when no endpoint is configured; do not
  enable it without proper backend configuration
- Do not expose sensitive API keys or endpoints in the frontend code
- The site uses public fallbacks only in `src/config/siteConfig.ts`
- Regular dependencies updates via `npm audit` and `npm outdated`

## Preferred Security Protocol

1. Report security issues via email to info.canvasbuilds@gmail.com
2. Expect acknowledgment within 5 business days
3. Expect triage and progress updates within 10 business days
4. Expect a fix timeline based on severity (critical: < 14 days, medium: < 30 days)
5. Security fixes will be released in patch versions
