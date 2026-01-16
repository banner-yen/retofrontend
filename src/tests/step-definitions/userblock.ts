import {
    Given,
    When,
    Then,
  } from "@cucumber/cucumber";

  import { Page, Browser, chromium, expect } from "@playwright/test";

  let browser: Browser;
  let page: Page;

  Given('The user opens the saucelabs login page', async function () {
    // Add this to the launch options to run the tests in headless mode: {headless: false}
    browser = await chromium.launch({headless: false});
    page = await browser.newPage();
    await page.goto('https://www.saucedemo.com/');
    await page.waitForSelector('#user-name', { timeout: 15000 });
  });

  When(
    'The user attempts to login with username {string} and password {string}',
    async function (username, password) {
      await page.fill('#user-name', username);
      await page.fill('#password', password);
      await page.click('#login-button');
    }
  );
    

    