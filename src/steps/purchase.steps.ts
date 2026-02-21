import { DataTable, Then, When } from '@cucumber/cucumber';
import { PlaywrightWorld } from '../support/world';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutInfoPage } from '../pages/checkout-info.page';
import { CheckoutOverviewPage } from '../pages/checkout-overview.page';
import { CheckoutCompletePage } from '../pages/checkout-complete.page';

When('I add {string} to the cart', async function (this: PlaywrightWorld, productName: string) {
  if (!this.inventoryPage) {
    this.inventoryPage = new InventoryPage(this.page!, this.baseURL);
    await this.inventoryPage.waitForLoad();
  }
  await this.inventoryPage.addItemToCart(productName);
  this.lastAddedProduct = productName;
});

Then('the cart badge should show {string}', async function (this: PlaywrightWorld, count: string) {
  if (!this.inventoryPage) {
    this.inventoryPage = new InventoryPage(this.page!, this.baseURL);
  }
  await this.inventoryPage.assertCartBadgeCount(count);
});

When('I checkout with customer details:', async function (this: PlaywrightWorld, table: DataTable) {
  const data = table.rowsHash();
  const firstName = data.firstName ?? data.firstname ?? '';
  const lastName = data.lastName ?? data.lastname ?? '';
  const postalCode = data.postalCode ?? data.postalcode ?? '';

  if (!this.inventoryPage) {
    this.inventoryPage = new InventoryPage(this.page!, this.baseURL);
  }
  await this.inventoryPage.openCart();

  this.cartPage = new CartPage(this.page!, this.baseURL);
  await this.cartPage.waitForLoad();
  if (this.lastAddedProduct) {
    await this.cartPage.assertItemPresent(this.lastAddedProduct);
  }
  await this.cartPage.goToCheckout();

  this.checkoutInfoPage = new CheckoutInfoPage(this.page!, this.baseURL);
  await this.checkoutInfoPage.waitForLoad();
  await this.checkoutInfoPage.enterCustomerDetails(firstName, lastName, postalCode);
  await this.checkoutInfoPage.continueToOverview();

  this.checkoutOverviewPage = new CheckoutOverviewPage(this.page!, this.baseURL);
  await this.checkoutOverviewPage.waitForLoad();
  if (this.lastAddedProduct) {
    await this.checkoutOverviewPage.assertItemPresent(this.lastAddedProduct);
  }
  await this.checkoutOverviewPage.finishCheckout();
});

Then('I should see the order confirmation page', async function (this: PlaywrightWorld) {
  this.checkoutCompletePage = new CheckoutCompletePage(this.page!, this.baseURL);
  await this.checkoutCompletePage.waitForLoad();
});
