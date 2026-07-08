# Jimbo's Playwright Project

End-to-end test automation built with [Playwright](https://playwright.dev/) and TypeScript. This is a pure test-automation repo — no application source code, just specs, page objects, and shared helpers.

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

## Usage

### Running tests

```bash
npx playwright test                     # run all tests across all browsers
npx playwright test --project=chromium  # run against a single browser
npx playwright test --ui                # run tests in the Playwright UI runner
npx playwright test --headed            # run with a visible browser window
npx playwright show-report              # open the HTML report from the last run
```

### Linting & formatting

```bash
npx eslint .            # lint
npx prettier --write .  # format
```

> There are no `npm run` scripts defined yet — everything runs via `npx` directly.

## Project structure

```
├── tests/                  # Playwright test specs (*.spec.ts)
│   └── e2e-tests/          # Test flows organised by site/feature
├── support/                # Shared helpers & utilities (aliased as @support/*)
│   ├── commands.ts         # Reusable commands
│   ├── index.ts            # Barrel exports
│   └── page-object-model/  # Page Object Model classes
├── playwright.config.ts    # Playwright config (browsers, reporter, timeouts)
├── eslint.config.mts       # ESLint flat config (typescript-eslint + prettier)
├── .prettierrc.json        # Prettier config
└── tsconfig.json           # TS config — sets the @support/* path alias
```

## Configuration notes

- **Browsers** — tests run against Chromium, Firefox, and WebKit (configured in `playwright.config.ts`).
- **Reporter** — HTML reporter; open it with `npx playwright show-report`.
- **Auth state** — `playwright.config.ts` references `storageState: 'state.json'` for auth persistence. This file is **not committed**; generate it via a login flow before running tests that need authentication.
- **Path alias** — import shared helpers via `@support/*` (defined in `tsconfig.json`).

## Linting & formatting setup

- **ESLint** handles code quality only (`typescript-eslint`), with `eslint-config-prettier` last in the config to disable any formatting rules.
- **Prettier** handles all formatting (single quotes, semicolons, print width 100).
- **`jiti`** is a required devDependency — ESLint needs it to load the `.mts` config file.
- **No React plugin** — `eslint-plugin-react` only supports up to ESLint 9.7; this repo is on ESLint 10 and doesn't need it.

## License

ISC
