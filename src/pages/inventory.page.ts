import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class InventoryPage extends BasePage {
  private title = this.page.locator('[data-test="title"], .title');
  private inventoryList = this.page.locator('.inventory_item');

  constructor(page: Page, baseURL: string) {
    super(page, baseURL);
  }

  async waitForLoad() {
    await expect(this.title).toHaveText(/products/i);
    await expect(this.inventoryList.first()).toBeVisible();
  }
}
