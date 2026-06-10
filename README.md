# Playwright TypeScript Framework (UI + API)

Unified Playwright + TypeScript framework for:
- UI testing against Demo Web Shop
- API testing against Restful-Booker

Implemented scope:
- UI: register and checkout flow with order verification
- API: CreateBooking (POST /booking)


## Prerequisites

- Node.js LTS (18+ recommended)
- npm

## Project Structure

```text
.
├─ package.json
├─ playwright.config.ts
├─ tsconfig.json
├─ README.md
├─ WHERE_I_USED_AI.md
├─ src
│  ├─ data
│  │  ├─ ui-checkout-data.ts
│  │  └─ api-request
│  │     └─ create-booking.payload.ts
│  ├─ pages
│  │  ├─ checkout.page.ts
│  │  ├─ home.page.ts
│  │  └─ register.page.ts
│  └─ utils
│     └─ user.ts
└─ tests
  ├─ api
  │  ├─ create-booking.spec.ts
  │  └─ create-booking-api-Readme.md
  └─ ui
    ├─ register-checkout.spec.ts
    └─ register-checkout-ui-readme.md
```

## Install And Setup

1. Clone the repository.

```bash
git clone <your-repo-url>
cd <repo-folder>
```

2. Install dependencies.

```bash
npm install
```

3. Install Playwright browser.

```bash
npm run pw:install
```

4. Environment configuration.

By default, the framework reads `.env.example` directly.
If you want local overrides, create `.env` (it takes precedence over `.env.example`).

`.env.example` contains the required keys:

```bash
UI_BASE_URL=exampleui.com
API_BASE_URL=exampleapi.com
```

After these steps, the project is ready to run.

## .gitignore (What Is Excluded)

Includes:
- `node_modules/`
- `playwright-report/`, `test-results/`, `blob-report/`
- `.env`, `.env.*` (except `.env.example`)
- `npm-debug.log*`, `yarn-debug.log*`, `yarn-error.log*`, `pnpm-debug.log*`
- `.vscode/`, `.idea/`, `.DS_Store`, `Thumbs.db`

## Run Tests

Run all tests:

```bash
npm test
```

Run all UI tests:

```bash
npm run test:ui
```

Run full checkout UI flow:

```bash
npm run test:ui:checkout
```

Run UI in headed mode:

```bash
npm run test:ui:headed
```

Run all API tests:

```bash
npm run test:api
```

Run only CreateBooking API test:

```bash
npm run test:api:create-booking
```

## What Each Main Test Covers

UI checkout flow:
- File: tests/ui/register-checkout.spec.ts
- Covers registration plus checkout end-to-end:
  1. Navigate to home
  2. Register new user
  3. Computers -> Desktops
  4. Open Build your own cheap computer and add to cart
  5. Open cart
  6. Set country, accept terms, checkout
  7. Fill billing address and continue
  8. Continue shipping method (default)
  9. Select Credit Card and continue
  10. Fill payment info and continue
  11. Confirm order
  12. Continue from order completion page
  13. Open Orders, view details, assert product and quantity

API CreateBooking:
- File: tests/api/create-booking.spec.ts
- Payload file: src/data/api-request/create-booking.payload.ts
- Validates HTTP 200, booking id, and response booking payload values

## Test-Specific Readmes

- API test documentation:
  - tests/api/create-booking-api-Readme.md
  - Includes: files used, test data used, execution flow, and BDD feature format reference
- UI test documentation:
  - tests/ui/register-checkout-ui-readme.md
  - Includes: files used, page objects used, test data used, execution flow, and BDD feature format reference

## Debug A Failing Test

Run in interactive debug mode:

```bash
npm run test:debug
```

Run a single spec directly:

```bash
npx playwright test tests/ui/register-checkout.spec.ts --project=ui-chromium
```

Open the HTML report:

```bash
npm run report
```

Open trace for a failed test:

```bash
npx playwright show-trace test-results/<trace-file>.zip
```

## Reviewer Clone-To-Run Flow

From a fresh clone, run exactly:

```bash
git clone <your-repo-url>
cd <repo-folder>
npm install
npm run pw:install
copy .env.example .env
npm run test:ui:checkout
npm run test:api:create-booking
```

## How To Extend The Suite

1. Add or update page objects under src/pages for reusable UI actions.
2. Add test data under src/data (UI or API request payloads).
3. Add utilities under src/utils when logic is reused across tests.
4. Add UI tests under tests/ui.
5. Add API tests under tests/api.
6. Add a focused npm script in package.json for any new critical scenario.
7. Keep assertions business-focused (key fields, status, critical outcomes).

## First-Time Git Push And PR (GitHub)

Repository target:
- https://github.com/Sukanya228/playwright-typescript-framework.git

1. Verify or set Git identity for this repository.

```bash
git config --get user.name
git config --get user.email

git config user.name "<your-name>"
git config user.email "<your-email>"
```

2. Confirm current branch and create candidate branch (required format).

```bash
git branch --show-current
git switch -c candidate/<your-name>
```

3. Configure remote and verify.

```bash
git remote add origin https://github.com/Sukanya228/playwright-typescript-framework.git
# If origin already exists:
# git remote set-url origin https://github.com/Sukanya228/playwright-typescript-framework.git

git remote -v
```

4. Stage, commit, and push.

```bash
git add .
git commit -m "chore: initial playwright typescript framework setup"
git push -u origin candidate/<your-name>
```

5. Create pull request.

Open:
- https://github.com/Sukanya228/playwright-typescript-framework/pull/new/candidate/<your-name>

## Credential Safety Checklist Before Push

Run a quick source scan (excluding generated output):

```bash
rg -n --hidden -S "(api[_-]?key|apikey|secret|token|password|passwd|authorization|bearer|client[_-]?secret|private[_-]?key)" -g "!playwright-report/**" -g "!test-results/**" -g "!node_modules/**"
```

Notes:
- Replace any real secrets with environment variables before pushing.
- Generated report files can contain false positives; prioritize matches under src/ and tests/.

