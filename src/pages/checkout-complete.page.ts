import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CheckoutCompletePage extends BasePage {
  private completeHeader = this.page.locator('[data-test="complete-header"]');
  private completeText = this.page.locator('[data-test="complete-text"]');

  constructor(page: Page, baseURL: string) {
    super(page, baseURL);
  }

  async waitForLoad() {
    await expect(this.completeHeader).toHaveText(/thank you for your order/i);
    await expect(this.completeText).toBeVisible();
  }
}
