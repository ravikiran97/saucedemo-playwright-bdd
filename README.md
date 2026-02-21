# Saucedemo Playwright BDD
Automated UI tests for the Sauce Demo store using Playwright, Cucumber, and TypeScript. Page Objects keep selectors in one place.

## Quick Start
- Need: Node 18+. Install browsers once: `npm run prepare` (Chromium) or `npx playwright install chromium firefox webkit`.
- Install packages: `npm install`
- Optional: copy `.env.example` to `.env` to change `BASE_URL`, `HEADLESS`, `SLOW_MO`, or login creds.

## How to Run
- All tests (headless): `npm test`
- Headed mode: `npm run test:headed`
- One scenario: `npx cucumber-js --name "Successful purchase of a single product"`

## Reports
- JSON results: `reports/cucumber-report.json`
- HTML report: `reports/cucumber-report.html` (recreate with `node reports/make-report.js`)

## Locator Strategy for Adding “Sauce Labs Backpack”
- **Preferred (in code):** Use the product’s data-test hook. `InventoryPage.addItemToCart` maps the name to `sauce-labs-backpack` and clicks `[data-test="add-to-cart-sauce-labs-backpack"]`. This stays stable if the page layout changes.
- **Fallback:** Find the product card by its name text, then click its add button: `.inventory_item:has-text("Sauce Labs Backpack") button[data-test^="add-to-cart"]`. Use only if data-test hooks are missing.
- Avoid picking elements by index or long XPaths because they break when order changes.

## Database Testing with Automation (design)
- **DB utility (code):** `src/support/db.ts` builds a config-driven Postgres pool, exposes `execute(query, params, config?)`, and `closePool()` for teardown. Config reads `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_SSL`.
- **Pseudocode for UI + DB validation:**
```pseudo
# After UI submits an order:
const orderId = ui.getDisplayedOrderId()

# Retry to handle eventual consistency
for attempt in 1..5:
  rows = execute(
    "SELECT id, status FROM orders WHERE id = $1",
    [orderId]
  )
  if rows not empty and rows[0].status == 'complete':
    break
  wait 1s
if rows empty: fail "order not found"

# Assertions
assert rows[0].status == 'complete'

# Cleanup / isolation
execute("DELETE FROM orders WHERE id = $1", [orderId])
```
- **Sample SQL:** `SELECT id, status FROM orders WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1;`
- **Isolation strategy:** Use unique test data (e.g., order id captured from UI), clean it with a targeted DELETE, or wrap test setup in a transaction and roll it back.
- **Handling eventual consistency:** Retry loop with small waits (example above) before failing the test.

## Engineering Notes
- **Why this structure?** Features describe behavior in plain language; steps glue to code; page objects hide locator details. Easier to read and maintain.
- **Wait strategy:** Let Playwright auto-wait and assert visibility/text (`toHaveText`, `toBeVisible`) inside small `waitForLoad` helpers. No sleeps, so fewer flaky runs.
- **Locator stability:** Prefer `[data-test]` and clear text. The slug map keeps product buttons consistent even if the list order changes.
- **Scale to 50+ scenarios:** Tag tests (`@smoke`, `@regression`), reuse page objects, keep steps reusable, bump `parallel` higher in `cucumber.js`, and split runs by tag in CI.
- **Run in CI/CD:** Cache `node_modules/.cache/ms-playwright`, run `npm test`, and upload `reports/cucumber-report.html/json` as artifacts or job summary. Fail the job on any test failure.
- **If we had more time:** Turn on Playwright tracing/video for failures, and add lint/format plus a CI matrix for browsers and headed/headless runs.***
