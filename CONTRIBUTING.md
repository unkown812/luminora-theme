# Contributing to Luminora

Thank you for your interest in contributing to Luminora! This document
provides guidelines and information for anyone who wants to contribute to
the project.

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm (or bun — both lockfiles are tracked)

### Setup

1. Fork and clone the repository:

   ```sh
   git clone https://github.com/unkown812/luminora-theme.git
   cd luminora-theme
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

## Development Workflow

### Project Structure

- `src/routes/` — File-based routes (see `src/routes/README.md` for conventions)
- `src/components/` — React components
- `src/config/siteConfig.ts` — Central site configuration
- `src/styles.css` — Global styles and design tokens
- `public/` — Static assets, sitemap, robots.txt

### Code Style

- **TypeScript** — strict mode is enforced. Run `npx tsc --noEmit` to check
  types without emitting files.
- **Formatting** — Prettier with 100 char line width, double quotes,
  semicolons. Run `npm run format` to auto-format.
- **Linting** — ESLint with TypeScript, React Hooks, and React Refresh
  rules. Run `npm run lint`.
- **Naming** — Follow existing conventions: kebab-case filenames,
  PascalCase component names, camelCase variables.

### Making Changes

1. Create a new branch for your feature or fix:

   ```sh
   git checkout -b feature/your-feature-name
   ```

2. Make your changes, keeping commits focused and descriptive.

3. Ensure your code passes all checks:

   ```sh
   npm run lint
   npm run test
   npx tsc --noEmit
   npm run build
   ```

4. Push your branch and open a Pull Request with a clear title and
   description.

### Commit Messages

- Use clear, concise commit messages
- Use imperative mood ("Add feature", not "Added feature")
- Reference issues when applicable ("Fixes #123")

## Testing

- Tests use Vitest with jsdom environment
- Run the full suite: `npm run test`
- Watch mode: `npm run test:watch`
- Single file: `npx vitest run src/test/app-routing.test.tsx`
- Routing tests match routes without rendering (see `src/test/app-routing.test.tsx`)

## Pull Request Guidelines

Before submitting a PR, please ensure:

- [ ] Code compiles without TypeScript errors (`npx tsc --noEmit`)
- [ ] All existing tests pass (`npm run test`)
- [ ] Lint passes (`npm run lint`)
- [ ] Production build succeeds (`npm run build`)
- [ ] New features include appropriate tests
- [ ] UI changes respect the existing design system (see `DESIGN.md`)
- [ ] Changes follow accessibility considerations

## Reporting Bugs

When reporting bugs via GitHub Issues, please include:

- Clear description of the problem
- Steps to reproduce
- Expected vs. actual behavior
- Environment details (browser, OS)
- Screenshots if applicable

## Suggesting Features

Feature suggestions are welcome! Please open a GitHub Issue with:

- Clear description of the proposed feature
- Use case / motivation
- Any relevant examples or references

## License

By contributing, you agree that your contributions will be licensed under
the MIT License that covers this project. See [LICENSE](./LICENSE) for
details.

## Questions?

If you have questions, feel free to:

- Open a GitHub Issue
- Reach out via the [contact page](https://luminora-theme.netlify.app/contact)
