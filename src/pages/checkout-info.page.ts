import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CheckoutInfoPage extends BasePage {
  private title = this.page.locator('[data-test="title"], .title');
  private firstNameInput = this.page.locator('[data-test="firstName"]');
  private lastNameInput = this.page.locator('[data-test="lastName"]');
  private postalCodeInput = this.page.locator('[data-test="postalCode"]');
  private continueButton = this.page.locator('[data-test="continue"]');

  constructor(page: Page, baseURL: string) {
    super(page, baseURL);
  }

  async waitForLoad() {
    await expect(this.title).toHaveText(/checkout: your information/i);
  }

  async enterCustomerDetails(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueToOverview() {
    await this.continueButton.click();
  }
}
