# WHERE_I_USED_AI

This file documents where AI assistance was used during this exercise.

## Areas Where AI Was Used

1. Framework setup and structure
- Used AI to speed up initial Playwright + TypeScript framework scaffolding.
- Accepted the baseline structure and then manually refined scripts and folder layout for separate UI/API runs.

2. UI test implementation (Demo Web Shop)
- Used AI to draft the register + checkout scenario and page object structure.
- Accepted the overall flow, then manually adjusted locators and waits after real-site failures.

3. API test implementation (Restful-Booker)
- Used AI to draft CreateBooking POST test assertions.
- Accepted status/id/payload checks and then moved request payload into a dedicated data file for reuse.

4. Documentation
- Used AI to draft README and this AI-usage log.
- Accepted the initial draft and manually updated commands/structure to match the final implementation.

## What Was Reviewed or Adjusted Manually

- Added dedicated scripts:
  - test:ui:checkout
  - test:api:create-booking
- Verified checkout flow reliability across dynamic panels (shipping address, shipping method, payment method).
- Resolved strict-mode selector conflict for duplicate "Orders" links.
- Updated order-details assertions to match the actual DOM structure and quantity text formatting.
- Ensured unique user creation to avoid duplicate email failures in registration.
- Verified API payload extraction into src/data/api-request/create-booking.payload.ts.
- Re-ran targeted tests after refactors.

## What Was Rejected

- Rejected broad scope expansion beyond the requested exercise focus.
- Rejected adding extra validation/schema libraries to keep solution lightweight and readable.
- Rejected tag/annotation-based execution as the primary approach, since dedicated scripts are simpler for reviewers.

## Why These Choices

- Accepted AI output when it accelerated boilerplate and first-draft test flows.
- Rejected or modified AI output where real execution logs showed flaky behavior or selector mismatches.
- Prioritized deterministic execution, reviewer readability, and direct mapping to assignment requirements.
