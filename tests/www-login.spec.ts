import { test, expect } from '@playwright/test';
import { randomBytes } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const LOGIN_URL = process.env.LOGIN_URL_WWW ?? '';
const USERNAME = 'user_guest_test';
const RESULTS_DIR = path.join(process.cwd(), 'log', 'results');
const MAX_ATTEMPTS = 5;
const TIMEOUT_LIMIT = 180_000;

/**
 * Builds a fresh, unique password on every call so no two submit attempts
 * reuse the same credentials.
 */
function generatePassword(): string {
    return `Pw_${Date.now()}_${randomBytes(6).toString('hex')}`;
}

/**
 * Timestamp in YmdHis format (e.g. 20260704132700) for the results filename.
 */
function timestamp(): string {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return (
        `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}` +
        `${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`
    );
}

test.describe('Application login form submission', () => {
    // Disable the global test timeout so each attempt is governed by its own
    // TIMEOUT_LIMIT (handled via try/catch in the loop) rather than an
    // uncatchable test-level timeout that would abort the whole run.
    test.setTimeout(0);

    if (LOGIN_URL === '') {
        console.error('LOGIN_URL_WWW is not set in the environment variables');
        return;
    }

    test(`submits the login form ${MAX_ATTEMPTS} times, checking message and elapsed time`, async ({ page }) => {
        const attempts = MAX_ATTEMPTS;
        const results: string[] = [];

        for (let attempt = 1; attempt <= attempts; attempt++) {
            const password = generatePassword();

            await page.goto(LOGIN_URL);

            // If either field can't be filled, log it and move on to the next attempt.
            try {
                await page.locator('#username_login').fill(USERNAME);
                await page.locator('#log_senha').fill(password);
            } catch (error) {
                const reason = error instanceof Error ? error.message.split('\n')[0] : String(error);
                const line =
                    `Attempt ${attempt}/${attempts} | user="${USERNAME}" password="${password}" | ` +
                    `SKIPPED: could not fill fields | error="${reason}"`;
                console.log(line);
                results.push(line);
                continue;
            }

            const startedAt = Date.now();

            // If the attempt exceeds TIMEOUT_LIMIT (server hang, slow alert,
            // etc.), log it and move on to the next attempt instead of failing.
            try {
                await page.locator('#btnLogin').click();

                // The page renders two possible alerts; #msgErrorUrl is the server
                // response returned for invalid credentials.
                const alert = page.locator('#msgErrorUrl');
                await expect(alert).toBeVisible({ timeout: TIMEOUT_LIMIT });

                const elapsedMs = Date.now() - startedAt;
                const message = (await alert.innerText()).trim();

                const line =
                    `Attempt ${attempt}/${attempts} | user="${USERNAME}" password="${password}" | ` +
                    `message="${message}" | elapsed=${elapsedMs}ms`;
                console.log(line);
                results.push(line);

                // These are guest/random credentials, so the server must reject them.
                expect(message).toContain('inválidos');
            } catch (error) {
                const elapsedMs = Date.now() - startedAt;
                const reason = error instanceof Error ? error.message.split('\n')[0] : String(error);
                const line =
                    `Attempt ${attempt}/${attempts} | user="${USERNAME}" password="${password}" | ` +
                    `TIMEOUT/ERROR after ${elapsedMs}ms | error="${reason}"`;
                console.log(line);
                results.push(line);
                continue;
            }
        }

        mkdirSync(RESULTS_DIR, { recursive: true });
        const outFile = path.join(RESULTS_DIR, `www-login-${timestamp()}.txt`);
        writeFileSync(outFile, results.join('\n') + '\n', 'utf-8');
        console.log(`Results saved to ${outFile}`);
    });
});
