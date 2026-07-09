import { expect, test } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test('Above the fold', async ({ page }, testInfo) => {
  //    Set the viewport size to 1280x720 so that each browser has the same viewport size and the screenshots are consistent across browsers.
  await page.setViewportSize({ width: 1280, height: 720 });

  //    Load a more compltex page to test the above the fold screenshot functionality. The page should have enough content to require scrolling,
  //    so that we can test that the screenshot captures only the visible portion of the page.
  await page.goto('https://playwright.dev', { waitUntil: 'domcontentloaded' });

  //    Assert page title
  await expect(page).toHaveTitle(/Playwright/);

  //    Add a badge to the page that indicates which browser is being used for the test.
  //    This will help us identify which browser was used to take the screenshot when we view the screenshots later.
  const browserName = testInfo.project.name;
  await page.addStyleTag({
    content: `
    .engine-badge {
      position: fixed;
      top: 32px;
      left: 32px;
      z-index: 10000;
      padding: 8px;
      background-color: #c02f2f;
      color: #ffffff;
      font-family: Arial, sans-serif;
      font-size: 12px;
      border-radius: 4px;
      letter-spacing: 1px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }
  `,
  });

  //   Add the badge to the page using evaluate so that it is rendered in the screenshot.
  await page.evaluate((browserName) => {
    const badge = document.createElement('div');
    badge.className = 'engine-badge';
    badge.textContent = `Browser: ${browserName}`;
    document.body.appendChild(badge);
  }, browserName);

  //    Create a directory for the above the fold screenshots if it doesn't exist.
  //    The directory will be created in the test output directory, which is specified in the Playwright configuration file.
  const outDir = path.join(testInfo.project.outputDir, 'above-the-fold');
  fs.mkdirSync(outDir, { recursive: true });
  //    Take a screenshot of the above the fold content of the page and save it to the test output directory.
  const filePath = path.join(outDir, `${browserName}-above-the-fold.png`);
  await page.screenshot({ path: filePath, fullPage: false });
});
