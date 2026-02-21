import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class InventoryPage extends BasePage {
  private title = this.page.locator('[data-test="title"], .title');
  private inventoryList = this.page.locator('.inventory_item');
  private cartLink = this.page.locator('.shopping_cart_link');
  private cartBadge = this.page.locator('.shopping_cart_badge');

  private productIds: Record<string, string> = {
    'sauce labs backpack': 'sauce-labs-backpack',
    'sauce labs bike light': 'sauce-labs-bike-light',
    'sauce labs bolt t-shirt': 'sauce-labs-bolt-t-shirt',
    'sauce labs fleece jacket': 'sauce-labs-fleece-jacket',
    'sauce labs onesie': 'sauce-labs-onesie',
    'test.allthethings() t-shirt (red)': 'test.allthethings()-t-shirt-(red)'
  };

  constructor(page: Page, baseURL: string) {
    super(page, baseURL);
  }

  async waitForLoad() {
    await expect(this.title).toHaveText(/products/i);
    await expect(this.inventoryList.first()).toBeVisible();
  }

  async addItemToCart(productName: string) {
    const key = productName.trim().toLowerCase();
    const slug = this.productIds[key];
    if (!slug) {
      throw new Error(`Unknown product name: ${productName}`);
    }
    const addButton = this.page.locator(`[data-test="add-to-cart-${slug}"]`);
    await addButton.click();
  }

  async assertCartBadgeCount(expectedCount: number | string) {
    await expect(this.cartBadge).toHaveText(String(expectedCount));
  }

  async openCart() {
    await this.cartLink.click();
  }
}
