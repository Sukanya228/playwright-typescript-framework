# Register Checkout UI Test Readme

## Scope

This document explains what is used by the test file `tests/ui/register-checkout.spec.ts`, what test data it uses, what executes during runtime, and the equivalent BDD feature format.

## Test File

- Spec file: `tests/ui/register-checkout.spec.ts`
- Test name: `Register and place order then verify order details`

## Files Used By This Test

1. `tests/ui/register-checkout.spec.ts`
- Main UI end-to-end flow.
- Orchestrates registration, add-to-cart, checkout, payment, order confirmation, and order-details validation.

2. `src/data/ui-testdata/ui-checkout-data.ts`
- Provides static UI test data:
  - `billingAddress` (country, city, address, zip, phone)
  - `paymentCard` (cardholder, card number, expiry, cvv)
  - `expectedProductName` (`Build your own cheap computer`)

3. `src/utils/user.ts`
- Provides `createUniqueUser()`.
- Generates unique email for each run to avoid duplicate registration failures.

4. `src/pages/home.page.ts`
- Home page object used for:
  - app navigation (`goto`)
  - register entry point
  - menu navigation (Computers -> Desktops)
  - shopping cart access
  - logged-in email/account area

5. `src/pages/register.page.ts`
- Register page object used for:
  - filling registration form (`fillAndSubmit`)
  - asserting registration success message

6. `src/pages/checkout.page.ts`
- Checkout page object used for:
  - billing form
  - shipping and payment method continuation
  - payment info form
  - order confirmation and success assertions

7. `playwright.config.ts`
- UI project config:
  - project name: `ui-chromium`
  - test match: `tests/ui/**/*.spec.ts`
  - baseURL: from `UI_BASE_URL`

8. `package.json`
- Commands for this test:
  - `npm run test:ui:checkout`
  - resolves to `playwright test tests/ui/register-checkout.spec.ts --project=ui-chromium`

## What Executes In This File

1. Create helper methods in test scope:
- `clickIfVisible(locator, timeout)`
- `clickRequired(locator, stepName, timeout)`

2. Initialize page objects and user data:
- `HomePage`
- `RegisterPage`
- `CheckoutPage`
- `createUniqueUser()`

3. Execute UI flow end-to-end:
- open home page
- open register
- submit registration
- validate successful registration
- navigate to desktops
- open target product and add to cart
- open cart and start checkout
- fill billing details
- continue shipping/payment steps
- select credit card and fill card details
- confirm order
- validate order success message
- open Orders and Details
- assert expected product row is visible
- assert quantity cell contains `1`

## External Inputs Required

- `UI_BASE_URL` must be configured in `.env` or `.env.example`.
- Site data/state must allow registration and checkout execution.

## BDD Feature File Format (Reference)

```gherkin
Feature: Register and checkout in Demo Web Shop
  As a customer
  I want to register and place an order
  So that I can verify the order in my account

  Background:
    Given UI base URL is configured

  Scenario: Register, checkout, and verify order details
    Given a unique user profile is generated
    And billing and payment data are available
    When I register a new account
    And I add "Build your own cheap computer" to cart
    And I complete checkout with credit card payment
    Then order success message should be displayed
    And the order details should show "Build your own cheap computer"
    And the quantity should be 1
```

## How To Run

```bash
npm run test:ui:checkout
```

Run all UI tests:

```bash
npm run test:ui
```
