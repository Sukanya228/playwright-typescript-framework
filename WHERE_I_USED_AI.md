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

4. Documentation and onboarding
- Used AI to draft and refine README instructions for install, run, debug, and extension workflow.
- Used AI to add first-time Git push and PR steps, including branch naming convention guidance.
- Used AI to document `.env.example` usage and `.gitignore` contents for new contributors.
- Used AI to create focused test-level documentation files for API and UI scenarios.
- Used AI to add BDD feature format (Gherkin-style) reference sections in those test-level documents.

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
- Reordered README sections into a cleaner sequence (introduction, prerequisites, structure, setup, run, debug, extend).
- Reviewed secret-scan guidance and kept guidance focused on source folders over generated report noise.
- Added and reviewed:
  - tests/api/create-booking-api-Readme.md
  - tests/ui/register-checkout-ui-readme.md
- Updated root README project structure and coverage notes to include test-specific readme files.

## What Was Rejected

- Rejected broad scope expansion beyond the requested exercise focus.
- Rejected adding extra validation/schema libraries to keep solution lightweight and readable.
- Rejected tag/annotation-based execution as the primary approach, since dedicated scripts are simpler for reviewers.
- Rejected committing local-only files and generated artifacts (`.env`, reports, test output).
- Rejected overcomplicated Git flow for first contribution; kept it to candidate branch, push, and PR.
- Rejected introducing a new BDD execution framework at this stage; documented BDD feature format as reference while keeping Playwright runner as-is.

## Why These Choices

- Accepted AI output when it accelerated boilerplate and first-draft test flows.
- Rejected or modified AI output where real execution logs showed flaky behavior or selector mismatches.
- Prioritized deterministic execution, reviewer readability, and direct mapping to assignment requirements.
- Prioritized a README that lets a reviewer clone, install, and run tests without extra clarification.
- Prioritized safe collaboration practices: ignore local secrets, keep example env file committed, and verify before push.
- Prioritized scenario-level traceability by documenting each major test with direct dependency mapping, execution flow, and BDD-style reference format.
