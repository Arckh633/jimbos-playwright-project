# Jimbo's Playwright Project

[![Playwright Tests](https://github.com/Arckh633/jimbos-playwright-project/actions/workflows/playwright.yml/badge.svg)](https://github.com/Arckh633/jimbos-playwright-project/actions/workflows/playwright.yml)

End-to-end test automation built with [Playwright](https://playwright.dev/) and TypeScript. This is a pure test-automation repo, no application source code, just specs, page objects, and shared helpers.

Playwright Tests successfully running in the pipeline:
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/70b62a74-d260-48fd-a816-2a064f9c4844" />

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (bundled with Node)

## Installation

Clone the repo and install dependencies:

```bash
git clone git@github.com:Arckh633/jimbos-playwright-project.git
cd jimbos-playwright-project
npm install
```

Then install the Playwright browsers (Chromium, Firefox, WebKit):

```bash
npx playwright install
```

### Environment variables

The API test suite (`tests/api-tests/`) authenticates against the GitHub API and needs two tokens supplied as environment variables:

- `ADMIN_API_TOKEN`
- `READ_ONLY_API_TOKEN`

Create a `.env` file in the project root (already git-ignored) with both values:

```
ADMIN_API_TOKEN=your_token_here
READ_ONLY_API_TOKEN=your_token_here
```

`playwright.config.ts` loads this automatically via `dotenv`. In CI, these are supplied as environment secrets instead (see `.github/workflows/playwright.yml`).

## Usage

### Running tests

```bash
npm test                     # run all tests across all browsers
npm run report               # open the HTML report from the last run
npx playwright test --project=chromium  # run against a single browser
npx playwright test --ui                # run tests in the Playwright UI runner
npx playwright test --headed            # run with a visible browser window
```

### Linting & formatting

```bash
npm run lint    # eslint .
npm run format  # prettier --write .
```

## Project structure

```
├── tests/                  # Playwright test specs (*.spec.ts)
│   ├── e2e-tests/          # Browser-based test flows organised by site/feature
│   └── api-tests/          # API tests (run once, no browser — see the `api` project below)
├── fixtures/               # Custom test fixtures (aliased as @fixtures/*)
│   └── base.ts             # Extends Playwright's base test with page-object fixtures
├── pages/                  # Page Object Model classes (aliased as @pages/*)
│   └── todo-page.ts        # Page object for the TodoMVC demo app
├── support/                # Shared helpers & utilities (currently placeholder files)
├── playwright.config.ts    # Playwright config (browsers, reporter, timeouts)
├── eslint.config.mts       # ESLint flat config (typescript-eslint + prettier)
├── .prettierrc.json        # Prettier config
└── tsconfig.json           # TS config — strict mode + path aliases
```

## Configuration notes

- **Browsers** - tests run against Chromium, Firefox, and WebKit (configured in `playwright.config.ts`).
- **Reporter** - HTML reporter; open it with `npx playwright show-report`.
- **Fixtures** - `fixtures/base.ts` extends Playwright's base `test` with page-object fixtures (e.g. `todoPage`); specs import `test`/`expect` from `@fixtures/base` instead of `@playwright/test`.
- **Path aliases** - `@fixtures/*` and `@pages/*` (defined in `tsconfig.json`).

## Linting & formatting setup

- **ESLint** handles code quality only (`typescript-eslint`), with `eslint-config-prettier` last in the config to disable any formatting rules.
- **Prettier** handles all formatting (single quotes, semicolons, print width 100).
- **`jiti`** is a required devDependency — ESLint needs it to load the `.mts` config file.
- **No React plugin** - `eslint-plugin-react` only supports up to ESLint 9.7; this repo is on ESLint 10 and doesn't need it.

## License

[MIT](LICENSE)
