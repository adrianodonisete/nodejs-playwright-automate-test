import { test, expect } from '@playwright/test';

test('homepage has title', async ({ page }) => {
  await page.goto('');
  await expect(page).toHaveTitle(/TDD Frontend Example/);
});

test('shows preset image cards', async ({ page }) => {
  await page.goto('');
  await expect(page.getByRole('heading', { name: 'AI Alien' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Predator Night Vision' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'ET Bilu' })).toBeVisible();
});
