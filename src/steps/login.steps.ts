import { Given, When, Then } from '@cucumber/cucumber';
import { PlaywrightWorld } from '../support/world';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

Given('I am on the SauceDemo login page', async function (this: PlaywrightWorld) {
  this.loginPage = new LoginPage(this.page!, this.baseURL);
  await this.loginPage.open();
});

When('I log in with valid credentials', async function (this: PlaywrightWorld) {
  if (!this.loginPage) {
    this.loginPage = new LoginPage(this.page!, this.baseURL);
    await this.loginPage.open();
  }
  await this.loginPage.login(this.defaultUser.username, this.defaultUser.password);
  this.inventoryPage = new InventoryPage(this.page!, this.baseURL);
});

When('I log in with username {string} and password {string}', async function (this: PlaywrightWorld, username: string, password: string) {
  if (!this.loginPage) {
    this.loginPage = new LoginPage(this.page!, this.baseURL);
    await this.loginPage.open();
  }
  await this.loginPage.login(username, password);
  this.inventoryPage = new InventoryPage(this.page!, this.baseURL);
});

Then('I should see the products page', async function (this: PlaywrightWorld) {
  if (!this.inventoryPage) {
    this.inventoryPage = new InventoryPage(this.page!, this.baseURL);
  }
  await this.inventoryPage.waitForLoad();
  await this.inventoryPage.assertUrlContains('inventory.html');
});

Then('I should see a login error {string}', async function (this: PlaywrightWorld, message: string) {
  if (!this.loginPage) {
    this.loginPage = new LoginPage(this.page!, this.baseURL);
  }
  await this.loginPage.assertErrorMessage(message);
});
