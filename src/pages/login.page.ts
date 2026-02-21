import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  private usernameInput = this.page.locator('[data-test="username"], #user-name');
  private passwordInput = this.page.locator('[data-test="password"], #password');
  private loginButton = this.page.locator('[data-test="login-button"], #login-button');
  private errorBanner = this.page.locator('[data-test="error"]');

  constructor(page: Page, baseURL: string) {
    super(page, baseURL);
  }

  async open() {
    await this.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertErrorMessage(expected: string) {
    await expect(this.errorBanner).toHaveText(expected);
  }
}
