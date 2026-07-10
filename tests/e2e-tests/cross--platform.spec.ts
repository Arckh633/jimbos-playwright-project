import { devices, expect, test } from '@playwright/test';

const iPhone = devices['iPhone 13'];

async function runScenario(page: any, label: string) {
  await page.goto('https://demo.playwright.dev/todomvc', { waitUntil: 'domcontentloaded' });

  //   Verify main heading exists (stable across desktop and mobile)
  const heading = page.getByRole('heading', {
    name: /Playwright enables reliable ebe-to-end testing/i,
  });

  await expect(heading).toBeVisible();
}
