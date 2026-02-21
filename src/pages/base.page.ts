import { Page, expect } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page, protected baseURL: string) {}

  async goto(pathname = '/') {
    const url = new URL(pathname, this.baseURL).toString();
    await this.page.goto(url);
  }

  async assertUrlContains(fragment: string) {
    await expect(this.page).toHaveURL(new RegExp(fragment));
  }
}
