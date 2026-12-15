import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/HealthApp/');
});

test.describe('Landing page', () => {
  test('shows the hero heading and primary action', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Know your health');
    await expect(page.getByRole('button', { name: /Start an assessment/ })).toBeVisible();
  });

  test('has accessible landmarks', async ({ page }) => {
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
  });

  test('toggles the theme', async ({ page }) => {
    const toggle = page.getByRole('button', { name: /Switch to (dark|light) mode/ });
    const before = await toggle.getAttribute('aria-label');
    await toggle.click();
    await expect(toggle).not.toHaveAttribute('aria-label', before ?? '');
  });
});

test.describe('Assessment flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.getByRole('button', { name: /Start an assessment/ }).click();
  });

  test('lists all four assessments', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Choose your assessment' })).toBeVisible();
    await expect(page.locator('.assessment-card')).toHaveCount(4);
  });

  test('opens the wizard for an assessment', async ({ page }) => {
    await page.getByRole('button', { name: /Diabetes Risk Assessment/ }).click();
    await expect(page.getByText(/Step 1 of/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
  });

  test('blocks progress when required fields are empty', async ({ page }) => {
    await page.getByRole('button', { name: /Diabetes Risk Assessment/ }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.locator('#name-error')).toBeVisible();
    await expect(page.getByText(/Step 1 of/)).toBeVisible();
  });

  test('returns to the picker from the wizard', async ({ page }) => {
    await page.getByRole('button', { name: /Diabetes Risk Assessment/ }).click();
    await page.getByRole('button', { name: /All assessments/ }).click();
    await expect(page.locator('.assessment-card')).toHaveCount(4);
  });
});

test.describe('Responsive', () => {
  for (const [name, size] of [
    ['mobile', { width: 375, height: 667 }],
    ['tablet', { width: 768, height: 1024 }],
  ] as const) {
    test(`renders on ${name}`, async ({ page }) => {
      await page.setViewportSize(size);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });
  }
});
