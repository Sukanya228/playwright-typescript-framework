# Create Booking API Test Readme

## Scope

This document explains what is used by the test file `tests/api/create-booking.spec.ts`, what data it uses, what executes during runtime, and the equivalent BDD feature format.

## Test File

- Spec file: `tests/api/create-booking.spec.ts`
- Test name: `CreateBooking POST returns booking id and matching payload`

## Files Used By This Test

1. `tests/api/create-booking.spec.ts`
- Main Playwright API test.
- Calls `postRequest(...)` and validates response status and body structure.

2. `src/data/api-request/create-booking.payload.ts`
- Provides test payload as `createBookingPayload`.
- Static sample booking data:
  - firstname: Sally
  - lastname: Brown
  - totalprice: 120
  - depositpaid: true
  - bookingdates.checkin: 2026-07-01
  - bookingdates.checkout: 2026-07-10
  - additionalneeds: Breakfast

3. `src/utils/api-client.ts`
- Provides reusable helper `postRequest<TRequest, TResponse>(request, endpoint, payload)`.
- Sends HTTP POST request and returns:
  - `response` (raw APIResponse)
  - `data` (parsed JSON body)

4. `playwright.config.ts`
- API project config:
  - project name: `api`
  - test match: `tests/api/**/*.spec.ts`
  - baseURL: from `API_BASE_URL`

5. `package.json`
- Command used for this specific test:
  - `npm run test:api:create-booking`
  - resolves to: `playwright test tests/api/create-booking.spec.ts --project=api`

## Pages Used

No UI pages or Page Object files are used in this test.

- Not used: `src/pages/home.page.ts`
- Not used: `src/pages/register.page.ts`
- Not used: `src/pages/checkout.page.ts`

This is a pure API test.

## What Executes In This File

1. Playwright starts the `api` project context.
2. Base URL is read from `API_BASE_URL`.
3. Test calls:
   - `postRequest(request, '/booking', createBookingPayload)`
4. POST request is sent to `/booking`.
5. Assertions verify:
   - HTTP status is 200
   - response is successful (`ok() === true`)
   - response body contains:
     - numeric `bookingid`
     - `booking` object with expected field types and shape

## BDD Feature File Format (Reference)

```gherkin
Feature: Create Booking API
  As an API consumer
  I want to create a booking with valid data
  So that I receive a booking id and saved booking details

  Scenario: Create booking successfully
    Given API base URL is configured
    And a valid booking payload is prepared
    When I send a POST request to /booking
    Then response status should be 200
    And response should include a numeric bookingid
    And response booking object should match expected payload structure
```

## How To Run

```bash
npm run test:api:create-booking
```
