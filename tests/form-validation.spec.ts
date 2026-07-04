import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('');
});

test('shows validation errors when submitting an empty form', async ({ page }) => {
  const initialCount = await page.locator('#card-list h4').count();

  await page.getByRole('button', { name: 'Submit Form' }).click();

  await expect(page.getByText('Please type a title for the image.')).toBeVisible();
  await expect(page.getByText('Please type a valid URL')).toBeVisible();
  await expect(page.locator('#card-list h4')).toHaveCount(initialCount);
});

test('shows title validation when URL is valid but title is empty', async ({ page }) => {
  await page
    .getByRole('textbox', { name: 'Image URL' })
    .fill('https://example.com/image.png');
  await page.getByRole('button', { name: 'Submit Form' }).click();

  await expect(page.getByText('Please type a title for the image.')).toBeVisible();
  await expect(page.getByText('Please type a valid URL')).not.toBeVisible();
});

test('shows URL validation when title is valid but URL is invalid', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Image Title' }).fill('My Image');
  await page.getByRole('textbox', { name: 'Image URL' }).fill('not-a-url');
  await page.getByRole('button', { name: 'Submit Form' }).click();

  await expect(page.getByText('Please type a valid URL')).toBeVisible();
  await expect(page.getByText('Please type a title for the image.')).not.toBeVisible();
});
