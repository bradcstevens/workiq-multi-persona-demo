import { test, expect } from '@playwright/test';

/**
 * Seeded baseline test for the Size & Fit Finder.
 * Generated from the user story acceptance criteria:
 *   "Given height + usual size + fit preference, when I submit,
 *    then a recommended size is shown within 1 second."
 *
 * DEMO NOTE: during the live QA beat, Copilot generates a test like this,
 * then you rename the button label in app/index.html (e.g. "Recommend my size"
 * -> "Find my size") to break it, and Copilot self-heals the selector.
 */
test('recommends a size from shopper inputs', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('Height').fill(`5'10"`);
  await page.getByLabel('Usual size').selectOption('M');
  await page.getByLabel('Fit preference').selectOption('true');

  // This is the selector Copilot will "self-heal" after the label change.
  await page.getByRole('button', { name: /recommend my size/i }).click();

  await expect(page.getByTestId('recommended-size')).toBeVisible({ timeout: 1000 });
  await expect(page.getByTestId('recommended-size')).toHaveText('M');
  await expect(page.getByTestId('confidence-badge')).toContainText(/confidence/i);
});

test('size chart fallback is always available', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Height').fill(`6'0"`);
  await page.getByLabel('Usual size').selectOption('L');
  await page.getByLabel('Fit preference').selectOption('relaxed');
  await page.getByRole('button', { name: /recommend my size/i }).click();

  await page.getByTestId('view-size-chart').click();
  await expect(page.getByTestId('size-chart-dialog')).toBeVisible();
});
