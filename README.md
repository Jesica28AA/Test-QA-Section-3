# Sauce Demo - Playwright - E2E Automated Test Suite

Automated end-to-end tests for [Sauce Demo](https://www.saucedemo.com/) using Playwright with TypeScript and the Page Object Model.

## Covered Flows

- Customer login with valid credentials and invalid credential error validation.
- Checkout flow with two products, cart validation, customer information entry, order completion, and total calculation assertion.
- Product sorting by `Price (high to low)` with validation that the first listed item is the most expensive.

## Prerequisites

- Node.js 20 or newer.
- npm.

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

Run all tests in headless mode:

```bash
npm test
```

Run with a visible browser:

```bash
npm run test:headed
```

Run with Playwright UI mode:

```bash
npm run test:ui
```

Run TypeScript checks only:

```bash
npm run typecheck
```

## Reports

The test run uses Playwright's console `list` reporter and generates an HTML report in `playwright-report/`.

Open the latest HTML report:

```bash
npm run report
```

## Configuration

Default target:

```text
https://www.saucedemo.com
```

Optional environment overrides:

```bash
BASE_URL=https://www.saucedemo.com SAUCE_USERNAME=standard_user SAUCE_PASSWORD=secret_sauce npm test
```

## Project Structure

```text
src/config/       Environment and credential configuration
src/fixtures/     Reusable test data
src/pages/        Page Object Model classes
tests/            E2E test specifications
```

