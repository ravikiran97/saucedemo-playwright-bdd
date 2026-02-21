import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
  private title = this.page.locator('[data-test="title"], .title');
  private cartItems = this.page.locator('.cart_item');
  private checkoutButton = this.page.locator('[data-test="checkout"]');

  constructor(page: Page, baseURL: string) {
    super(page, baseURL);
  }

  async waitForLoad() {
    await expect(this.title).toHaveText(/your cart/i);
    await expect(this.cartItems.first()).toBeVisible();
  }

  async assertItemPresent(productName: string) {
    await expect(this.cartItems.filter({ hasText: productName })).toHaveCount(1);
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }
}
