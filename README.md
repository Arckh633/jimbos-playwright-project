# Jimbo's Playwright Project

End-to-end test automation built with [Playwright](https://playwright.dev/) and TypeScript. This is a pure test-automation repo, no application source code, just specs, page objects, and shared helpers.

<img width="1490" height="478" alt="image" src="https://github.com/user-attachments/assets/6a4e2be6-907e-4f45-b674-100236ddc12e" />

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
npm test                     # run all tests across all browsers
npm run report               # open the HTML report from the last run
npx test --project=chromium  # run against a single browser
npx test --ui                # run tests in the Playwright UI runner
npx test --headed            # run with a visible browser window
```

### Linting & formatting

```bash
npm run lint    # eslint .
npm run format  # prettier --write .
```

## Project structure

```
├── tests/                  # Playwright test specs (*.spec.ts)
│   └── e2e-tests/          # Test flows organised by site/feature
├── fixtures/               # Custom test fixtures (aliased as @fixtures/*)
│   └── base.ts             # Extends Playwright's base test with page-object fixtures
├── pages/                  # Page Object Model classes (aliased as @pages/*)
│   └── todo-page.ts        # Page object for the TodoMVC demo app
├── support/                # Shared helpers & utilities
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
