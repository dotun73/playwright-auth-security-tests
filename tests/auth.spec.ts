import { test, expect } from '@playwright/test';
import { users } from '../data/users';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});

test('User can login with valid credentials', async ({ page }) => {
  await page.fill('[data-test="username"]', users.valid.username);
  await page.fill('[data-test="password"]', users.valid.password);
  await page.click('[data-test="login-button"]');

  await expect(page).toHaveURL(/inventory/);
});

test('User cannot login with invalid credentials', async ({ page }) => {
  await page.fill('[data-test="username"]', users.invalid.username);
  await page.fill('[data-test="password"]', users.invalid.password);
  await page.click('[data-test="login-button"]');

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('Locked user cannot login', async ({ page }) => {
  await page.fill('[data-test="username"]', users.locked.username);
  await page.fill('[data-test="password"]', users.locked.password);
  await page.click('[data-test="login-button"]');

  await expect(page.locator('[data-test="error"]')).toContainText('locked out');
});

test('User cannot access inventory page without login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');

  await expect(page).toHaveURL('https://www.saucedemo.com/');
});

test('User session persists after refresh', async ({ page }) => {
  await page.fill('[data-test="username"]', users.valid.username);
  await page.fill('[data-test="password"]', users.valid.password);
  await page.click('[data-test="login-button"]');

  await page.reload();

  await expect(page).toHaveURL(/inventory/);
});