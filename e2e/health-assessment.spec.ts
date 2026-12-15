import { test, expect } from '@playwright/test';

test.describe('Health Assessment Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/HealthApp/');
  });

  test('should load landing page', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Understand Your Health Risks');
    await expect(page.locator('text=Start Assessment')).toBeVisible();
  });

  test('should navigate to assessment form', async ({ page }) => {
    await page.click('text=Start Assessment');
    await expect(page.locator('text=Health Profile Setup')).toBeVisible();
    await expect(page.locator('text=Personal Information')).toBeVisible();
  });

  test('should show validation errors for empty form', async ({ page }) => {
    await page.click('text=Start Assessment');
    await page.click('button:has-text("Continue")');

    await expect(page.locator('text=Name must be at least 2 characters')).toBeVisible();
    await expect(page.locator('text=Email is required')).toBeVisible();
    await expect(page.locator('text=Birthday is required')).toBeVisible();
  });

  test('should complete personal info step', async ({ page }) => {
    await page.click('text=Start Assessment');

    await page.fill('label:has-text("Full Name") + input', 'John Doe');
    await page.fill('label:has-text("Email Address") + input', 'john@example.com');
    await page.fill('label:has-text("Resting Heart Rate") + input', '72');

    const pastDate = new Date();
    pastDate.setFullYear(pastDate.getFullYear() - 30);
    const dateString = pastDate.toISOString().split('T')[0];
    await page.fill('label:has-text("Date of Birth") + input', dateString);

    await page.click('button:has-text("Continue")');

    await expect(page.locator('text=Health Metrics')).toBeVisible();
  });

  test('should complete health metrics step', async ({ page }) => {
    await page.click('text=Start Assessment');

    await page.fill('label:has-text("Full Name") + input', 'John Doe');
    await page.fill('label:has-text("Email Address") + input', 'john@example.com');
    await page.fill('label:has-text("Resting Heart Rate") + input', '72');

    const pastDate = new Date();
    pastDate.setFullYear(pastDate.getFullYear() - 30);
    const dateString = pastDate.toISOString().split('T')[0];
    await page.fill('label:has-text("Date of Birth") + input', dateString);

    await page.click('button:has-text("Continue")');

    await page.fill('label:has-text("Weight") input[type="range"]', '70');
    await page.fill('label:has-text("Height") input[type="range"]', '175');
    await page.selectOption('label:has-text("Gender") + select', 'male');
    await page.selectOption('label:has-text("Do you smoke?") + select', 'no');
    await page.selectOption('label:has-text("Sedentary lifestyle?") + select', 'no');
    await page.selectOption('label:has-text("Chronic pain?") + select', 'no');
    await page.fill('label:has-text("Systolic Blood Pressure") + input', '120');

    await page.click('button:has-text("Assess Health Risk")');

    await expect(page.locator('text=Health Profile Summary')).toBeVisible();
    await expect(page.locator('text=BMI Assessment')).toBeVisible();
    await expect(page.locator('text=Diabetes Risk Assessment')).toBeVisible();
  });

  test('should show BMI result', async ({ page }) => {
    await page.click('text=Start Assessment');

    await page.fill('label:has-text("Full Name") + input', 'John Doe');
    await page.fill('label:has-text("Email Address") + input', 'john@example.com');
    await page.fill('label:has-text("Resting Heart Rate") + input', '72');

    const pastDate = new Date();
    pastDate.setFullYear(pastDate.getFullYear() - 30);
    const dateString = pastDate.toISOString().split('T')[0];
    await page.fill('label:has-text("Date of Birth") + input', dateString);

    await page.click('button:has-text("Continue")');

    await page.fill('label:has-text("Weight") input[type="range"]', '70');
    await page.fill('label:has-text("Height") input[type="range"]', '175');
    await page.selectOption('label:has-text("Gender") + select', 'male');
    await page.selectOption('label:has-text("Do you smoke?") + select', 'no');
    await page.selectOption('label:has-text("Sedentary lifestyle?") + select', 'no');
    await page.selectOption('label:has-text("Chronic pain?") + select', 'no');
    await page.fill('label:has-text("Systolic Blood Pressure") + input', '120');

    await page.click('button:has-text("Assess Health Risk")');

    await expect(page.locator('text=BMI Assessment')).toBeVisible();
    await expect(page.locator('text=Normal Weight').or(page.locator('text=Overweight'))).toBeVisible();
  });

  test('should show diabetes risk assessment', async ({ page }) => {
    await page.click('text=Start Assessment');

    await page.fill('label:has-text("Full Name") + input', 'John Doe');
    await page.fill('label:has-text("Email Address") + input', 'john@example.com');
    await page.fill('label:has-text("Resting Heart Rate") + input', '72');

    const pastDate = new Date();
    pastDate.setFullYear(pastDate.getFullYear() - 30);
    const dateString = pastDate.toISOString().split('T')[0];
    await page.fill('label:has-text("Date of Birth") + input', dateString);

    await page.click('button:has-text("Continue")');

    await page.fill('label:has-text("Weight") input[type="range"]', '70');
    await page.fill('label:has-text("Height") input[type="range"]', '175');
    await page.selectOption('label:has-text("Gender") + select', 'male');
    await page.selectOption('label:has-text("Do you smoke?") + select', 'no');
    await page.selectOption('label:has-text("Sedentary lifestyle?") + select', 'no');
    await page.selectOption('label:has-text("Chronic pain?") + select', 'no');
    await page.fill('label:has-text("Systolic Blood Pressure") + input', '120');

    await page.click('button:has-text("Assess Health Risk")');

    await expect(page.locator('text=Diabetes Risk Assessment')).toBeVisible();
    await expect(page.locator('text=Low Risk').or(page.locator('text=Moderate Risk')).or(page.locator('text=High Risk'))).toBeVisible();
  });

  test('should allow editing profile', async ({ page }) => {
    await page.click('text=Start Assessment');

    await page.fill('label:has-text("Full Name") + input', 'John Doe');
    await page.fill('label:has-text("Email Address") + input', 'john@example.com');
    await page.fill('label:has-text("Resting Heart Rate") + input', '72');

    const pastDate = new Date();
    pastDate.setFullYear(pastDate.getFullYear() - 30);
    const dateString = pastDate.toISOString().split('T')[0];
    await page.fill('label:has-text("Date of Birth") + input', dateString);

    await page.click('button:has-text("Continue")');

    await page.fill('label:has-text("Weight") input[type="range"]', '70');
    await page.fill('label:has-text("Height") input[type="range"]', '175');
    await page.selectOption('label:has-text("Gender") + select', 'male');
    await page.selectOption('label:has-text("Do you smoke?") + select', 'no');
    await page.selectOption('label:has-text("Sedentary lifestyle?") + select', 'no');
    await page.selectOption('label:has-text("Chronic pain?") + select', 'no');
    await page.fill('label:has-text("Systolic Blood Pressure") + input', '120');

    await page.click('button:has-text("Assess Health Risk")');

    await page.click('button:has-text("Edit Info")');

    await expect(page.locator('text=Personal Information')).toBeVisible();
  });

  test('should logout and clear data', async ({ page }) => {
    await page.click('text=Start Assessment');

    await page.fill('label:has-text("Full Name") + input', 'John Doe');
    await page.fill('label:has-text("Email Address") + input', 'john@example.com');
    await page.fill('label:has-text("Resting Heart Rate") + input', '72');

    const pastDate = new Date();
    pastDate.setFullYear(pastDate.getFullYear() - 30);
    const dateString = pastDate.toISOString().split('T')[0];
    await page.fill('label:has-text("Date of Birth") + input', dateString);

    await page.click('button:has-text("Continue")');

    await page.fill('label:has-text("Weight") input[type="range"]', '70');
    await page.fill('label:has-text("Height") input[type="range"]', '175');
    await page.selectOption('label:has-text("Gender") + select', 'male');
    await page.selectOption('label:has-text("Do you smoke?") + select', 'no');
    await page.selectOption('label:has-text("Sedentary lifestyle?") + select', 'no');
    await page.selectOption('label:has-text("Chronic pain?") + select', 'no');
    await page.fill('label:has-text("Systolic Blood Pressure") + input', '120');

    await page.click('button:has-text("Assess Health Risk")');

    await page.click('button:has-text("Logout")');

    await expect(page.locator('text=Welcome to HealthApp')).toBeVisible();
  });
});

test.describe('Responsive Design', () => {
  test('should work on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/HealthApp/');

    await expect(page.locator('h1')).toContainText('Understand Your Health Risks');
    await page.click('text=Start Assessment');
    await expect(page.locator('text=Personal Information')).toBeVisible();
  });

  test('should work on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/HealthApp/');

    await expect(page.locator('h1')).toContainText('Understand Your Health Risks');
  });
});

test.describe('Accessibility', () => {
  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto('/HealthApp/');

    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);

    await page.click('text=Start Assessment');
    const h2 = page.locator('h2');
    await expect(h2.first()).toBeVisible();
  });

  test('should have proper form labels', async ({ page }) => {
    await page.goto('/HealthApp/');
    await page.click('text=Start Assessment');

    const nameInput = page.locator('label:has-text("Full Name") + input');
    await expect(nameInput).toHaveAttribute('id');
    const nameLabel = page.locator(`label[for="${await nameInput.getAttribute('id')}"]`);
    await expect(nameLabel).toBeVisible();
  });

  test('should be keyboard navigable', async ({ page }) => {
    await page.goto('/HealthApp/');

    await page.keyboard.press('Tab');
    await expect(page.locator('text=Start Assessment')).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(page.locator('text=Personal Information')).toBeVisible();
  });
});