import { test, expect } from '@playwright/test';

test('front page can be opened', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Anecdote app')).toBeVisible();
  await expect(page.getByText('create new')).toBeVisible();
});
