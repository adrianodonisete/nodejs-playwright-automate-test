import { test, expect } from '@playwright/test';

const TEST_IMAGE_URL =
  'https://erickwendel.github.io/vanilla-js-web-app-example/img/ai-alien.jpeg';

test.beforeEach(async ({ page }) => {
  await page.goto('');
  await page.evaluate(() => localStorage.removeItem('tdd-ew-db'));
  await page.reload();
});

test('adds a new image card after submitting the form', async ({ page }) => {
  const title = `Playwright Test ${Date.now()}`;

  await page.getByRole('textbox', { name: 'Image Title' }).fill(title);
  await page.getByRole('textbox', { name: 'Image URL' }).fill(TEST_IMAGE_URL);
  await page.getByRole('button', { name: 'Submit Form' }).click();

  await expect(page.getByRole('heading', { name: title })).toBeVisible();
  await expect(page.getByRole('img', { name: `Image of an ${title}` })).toBeVisible();
  await expect(page.locator('#card-list h4')).toHaveCount(4);
});

test('resets the form after successful submission', async ({ page }) => {
  const title = `Reset Test ${Date.now()}`;

  await page.getByRole('textbox', { name: 'Image Title' }).fill(title);
  await page.getByRole('textbox', { name: 'Image URL' }).fill(TEST_IMAGE_URL);
  await page.getByRole('button', { name: 'Submit Form' }).click();

  await expect(page.getByRole('heading', { name: title })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Image Title' })).toHaveValue('');
  await expect(page.getByRole('textbox', { name: 'Image URL' })).toHaveValue('');
});

test('persists submitted image in localStorage', async ({ page }) => {
  const title = `Storage Test ${Date.now()}`;

  await page.getByRole('textbox', { name: 'Image Title' }).fill(title);
  await page.getByRole('textbox', { name: 'Image URL' }).fill(TEST_IMAGE_URL);
  await page.getByRole('button', { name: 'Submit Form' }).click();

  await expect(page.getByRole('heading', { name: title })).toBeVisible();

  const stored = await page.evaluate(() => localStorage.getItem('tdd-ew-db'));
  expect(stored).toContain(title);
  expect(stored).toContain(TEST_IMAGE_URL);
});
