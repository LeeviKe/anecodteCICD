import { test, expect, describe } from '@playwright/test';

describe('Anecdotes', () => {
  test('front page can be opened', async ({ page }) => {
    await page.goto('');
    await expect(page.getByText('Anecdote app')).toBeVisible();
    await expect(page.getByText('create new')).toBeVisible();
  });
});
