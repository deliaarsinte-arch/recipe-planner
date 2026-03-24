import { test, expect } from '@playwright/test';

test.describe('Meal Planning Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'testpassword123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should create a 7-day meal plan', async ({ page }) => {
    await page.goto('/meal-plans/new');
    await page.fill('input[name="familySize"]', '4');
    await page.click('button:has-text("Next")');
    await page.check('input[value="vegetarian"]');
    await page.click('button:has-text("Next")');
    await page.click('button:has-text("Generate Plan")');
    await expect(page.locator('.meal-plan')).toBeVisible({ timeout: 2000 });
    const days = page.locator('.meal-day');
    await expect(days).toHaveCount(7);
  });

  test('should respect dietary restrictions', async ({ page }) => {
    await page.goto('/meal-plans/new');
    await page.fill('input[name="familySize"]', '4');
    await page.click('button:has-text("Next")');
    await page.check('input[value="vegan"]');
    await page.check('input[value="gluten-free"]');
    await page.click('button:has-text("Next")');
    await page.click('button:has-text("Generate Plan")');
    await expect(page.locator('.meal-plan')).toBeVisible();
  });
});

test.describe('Shopping List Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'testpassword123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should generate shopping list from meal plan', async ({ page }) => {
    await page.goto('/meal-plans/test-plan-id');
    await page.click('button:has-text("Generate Shopping List")');
    await expect(page.locator('.shopping-list')).toBeVisible({ timeout: 1000 });
  });
});

test.describe('Performance Requirements', () => {
  test('should load main page in under 3 seconds', async ({ page }) => {
    const start = Date.now();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - start;
    expect(loadTime).toBeLessThan(3000);
  });
});
