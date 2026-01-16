import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

// Navegar al carrito
When('the user navigates to the cart', async function () {
  await this.page.click('a.shopping_cart_link');
});

// Verificar que el producto aparece en el carrito
Then('the user should see the added product in the cart', async function () {
  await this.page.waitForSelector('.cart_item');

  const itemName = await this.page.textContent('.inventory_item_name');
  expect(itemName).toBe('Sauce Labs Backpack');
});
