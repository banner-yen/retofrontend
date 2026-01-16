import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

Then('the user should be redirected to the products page', async function () {
  await this.page.waitForURL('**/inventory.html');
  const title = await this.page.textContent('.title');
  expect(title).toBe('Products');
});

When('the user adds a product to the cart', async function () {
  await this.page.click('button[data-test="add-to-cart-sauce-labs-backpack"]');
});
