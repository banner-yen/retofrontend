import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

// Iniciar proceso de checkout
When('the user starts the checkout process', async function () {
  await this.page.click('[data-test="checkout"]');
});

// Ingresar la información requerida en el checkout
When('the user enters valid checkout information', async function () {
  await this.page.fill('[data-test="firstName"]', 'Banner');
  await this.page.fill('[data-test="lastName"]', 'Testing');
  await this.page.fill('[data-test="postalCode"]', '12345');
  await this.page.click('[data-test="continue"]');
});

// Finalizar la compra
Then('the user completes the purchase', async function () {
  await this.page.click('[data-test="finish"]');
});

// Confirmación final
Then('the user should see the confirmation message', async function () {
  const message = await this.page.textContent('.complete-header');
  expect(message).toBe('Thank you for your order!');
});
