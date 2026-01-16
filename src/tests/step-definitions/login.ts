import {
    Given,
    When,
    Then,
  } from "@cucumber/cucumber";

  import { Page, Browser, chromium, expect } from "@playwright/test";

  let browser: Browser;
  let page: Page;

  Given('A web browser is at the saucelabs login page', async function () {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();
  
    // Guardamos browser y page en el contexto
    this.browser = browser;
    this.page = page;
  
    await page.goto('https://www.saucedemo.com/');
  });
  
  When(
    'A user enters the username {string}, the password {string}, and clicks on the login button',
    async function (username, password) {
      await this.page.fill('[data-test="username"]', username);
      await this.page.fill('[data-test="password"]', password);
      await this.page.click('[data-test="login-button"]');
    }
  );

