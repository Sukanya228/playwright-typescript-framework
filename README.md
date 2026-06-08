# Playwright TypeScript Framework (UI + API)

Unified Playwright + TypeScript framework for:
- UI testing against Demo Web Shop
- API testing against Restful-Booker

Implemented scope:
- UI: register and checkout flow with order verification
- API: CreateBooking (POST /booking)

## Targets

- UI: https://demowebshop.tricentis.com/
- API: https://restful-booker.herokuapp.com

## Prerequisites

- Node.js LTS (18+ recommended)
- npm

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

After these 3 commands, the project is ready to run.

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
   │  └─ create-booking.spec.ts
   └─ ui
      └─ register-checkout.spec.ts
```

## How To Extend The Suite

1. Add or update page objects under src/pages for reusable UI actions.
2. Add test data under src/data (UI or API request payloads).
3. Add utilities under src/utils when logic is reused across tests.
4. Add UI tests under tests/ui.
5. Add API tests under tests/api.
6. Add a focused npm script in package.json for any new critical scenario.
7. Keep assertions business-focused (key fields, status, critical outcomes).

## Reviewer Quick Start

From a fresh clone, these commands are sufficient:

```bash
npm install
npm run pw:install
npm run test:ui:checkout
npm run test:api:create-booking
```
