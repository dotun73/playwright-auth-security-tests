import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  // Navigate to login page
  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  // Perform login
  async login(username: string, password: string) {
    await this.page.fill('[data-test="username"]', username);
    await this.page.fill('[data-test="password"]', password);
    await this.page.click('[data-test="login-button"]');
  }

  // Assert login success
  async assertLoginSuccess() {
    await expect(this.page).toHaveURL(/inventory/);
  }

  // Assert login failure
  async assertLoginError() {
    await expect(this.page.locator('[data-test="error"]')).toBeVisible();
  }

  // Assert locked user error
  async assertLockedUserError() {
    await expect(this.page.locator('[data-test="error"]')).toContainText('locked out');
  }

  // Assert still on login page (for unauthorized access)
  async assertOnLoginPage() {
    await expect(this.page).toHaveURL('https://www.saucedemo.com/');
  }
}