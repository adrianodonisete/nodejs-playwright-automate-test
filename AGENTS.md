# Playwright Test Project

## Commands

- `npm test` — run all tests (headless, chromium only)
- `npm run test:nodebr` — run `tests/nodebr-form.spec.ts` headed with 120s timeout

## Test Structure

- `tests/*.spec.ts` — main test suite, targets `baseURL` from `playwright.config.ts` (`https://erickwendel.github.io/vanilla-js-web-app-example/`)
- `exemplo-*` directories — standalone learning materials (MCP configs, Next.js demo, Grafana infra). **Not part of the test suite.** Don't run tests against them.
- Only Chromium project configured; no mobile, no Firefox/WebKit.

## Test Quirks

- **`www-login.spec.ts`** requires `LOGIN_URL_WWW` env var (set in `.env.local`). Uses 180s per-attempt timeout, 5 sequential attempts. Writes results to `log/results/`.
- **`nodebr-form.spec.ts`** fills a Google Form and pauses at `page.pause()` — does NOT submit. Requires manual interaction. Has 60s timeout.
- `form-submission.spec.ts` clears `localStorage` before each test via `beforeEach`.
- Tests use `fullyParallel: true`, `timeout: 5000`, `retries: 0` (2 in CI), `workers: undefined` (1 in CI).

## Config & Env

- `playwright.config.ts` — single source of truth for test config
- `.env.local` — contains `LOGIN_URL_WWW` for the login test. Ignored by git.
- `.env.local.example` — template without credentials
- `.cursor/mcp.json` — Playwright MCP server config (`npx @playwright/mcp@0.0.77 --browser=chrome`)

## Dependencies

- `@playwright/test` ^1.61.1
- `@playwright/mcp` ^0.0.77 (MCP server for browser automation)
- `@types/node` ^26.1.0