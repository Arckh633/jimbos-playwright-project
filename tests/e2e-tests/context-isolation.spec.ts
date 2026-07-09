import { chromium, expect, test } from '@playwright/test';

test('has two sessions', async () => {
  const browser = await chromium.launch({ headless: false });

  const contextA = await browser.newContext();
  const contextB = await browser.newContext();

  const pageA = await contextA.newPage();
  const pageB = await contextB.newPage();

  await Promise.all([
    pageA.goto('https://demo.playwright.dev/todomvc'),
    pageB.goto('https://demo.playwright.dev/todomvc'),
  ]);

  await pageA.pause();

  await pageA.getByPlaceholder('What needs to be done?').fill('Buy some salsa');
  await pageA.keyboard.press('Enter');
  await pageB.getByPlaceholder('What needs to be done?').fill('Cut the grass');
  await pageB.keyboard.press('Enter');

  await pageA.pause();

  await expect(pageA.getByText('Buy some salsa')).toBeVisible();
  await expect(pageA.getByText('Cut the grass')).toHaveCount(0);

  await expect(pageB.getByText('Cut the grass')).toBeVisible();
  await expect(pageB.getByText('Buy some salsa')).toHaveCount(0);

  await contextA.close();
  await contextB.close();
  await browser.close();
});
