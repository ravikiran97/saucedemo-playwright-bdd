import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CheckoutOverviewPage extends BasePage {
  private title = this.page.locator('[data-test="title"], .title');
  private summaryItems = this.page.locator('.cart_item');
  private finishButton = this.page.locator('[data-test="finish"]');

  constructor(page: Page, baseURL: string) {
    super(page, baseURL);
  }

  async waitForLoad() {
    await expect(this.title).toHaveText(/checkout: overview/i);
    await expect(this.summaryItems.first()).toBeVisible();
  }

  async assertItemPresent(productName: string) {
    await expect(this.summaryItems.filter({ hasText: productName })).toHaveCount(1);
  }

  async finishCheckout() {
    await this.finishButton.click();
  }
}
