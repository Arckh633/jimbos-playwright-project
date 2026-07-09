import { devices, expect, test } from '@playwright/test';

// Define an iPhone 13 device configuration using Playwright's built-in devices
const iPhone = devices['iPhone 13'];

test('Desktop Viewport', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('https://demo.playwright.dev/todomvc');

  await expect(page).toHaveTitle(/TodoMVC/);

  await page.pause(); // Pause the test to inspect the desktop viewport
});

// Test for iPhone 13 emulation
test.use({ ...iPhone });

test('Mobile Viewport - iPhone 13', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  await expect(page).toHaveTitle(/TodoMVC/);

  await page.pause(); // Pause the test to inspect the mobile viewport
});
