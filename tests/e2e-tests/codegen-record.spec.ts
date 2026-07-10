import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test('Download Visual Studio Code for macOS via Playwright docs site', async ({ page }) => {
  // Navigate to the Playwright.dev Configuration (use) helper page
  await page.goto('https://playwright.dev/docs/test-use-options');

  // Navigate to the Playwright.dev Visual Studio helper page
  await page.getByRole('link', { name: 'VS Code' }).click();
  await expect(page).toHaveURL(/getting-started-vscode/i);

  // Navigate to the Visual Studio homepage in new tab and assert popup event
  const visualStudioHomepageLink = page.getByRole('link', { name: 'Visual Studio Code' });
  await visualStudioHomepageLink.scrollIntoViewIfNeeded();
  await expect(visualStudioHomepageLink).toBeVisible();
  const page1Promise = page.waitForEvent('popup');
  await visualStudioHomepageLink.click();
  const page2 = await page1Promise;

  // Assert DOM content is loaded and activate tab before interacting
  await page2.waitForLoadState('domcontentloaded');
  await page2.bringToFront();

  // Assert url and nav link reflect VS Code page
  await expect(page2).toHaveURL(/code\.visualstudio\.com/);
  const page2VSCodeLink = page2.getByRole('link', { name: 'Visual Studio Code', exact: true });
  await expect(page2VSCodeLink).toBeVisible();

  // Accept cookies if exist
  const acceptBtn = page2.getByRole('button', { name: /accept/i });
  if (await acceptBtn.count()) {
    await acceptBtn.first().click();
  }

  // Wait for download cta and scroll into view if needed before clicking download for iOS
  const downloadCta = page2
    .getByRole('button', { name: /Download for Windows/i })
    .first()
    .or(page2.getByRole('button', { name: /Download for macOS/i }).first());
  await page2.pause();
  await expect(downloadCta).toBeVisible({ timeout: 15000 });
  await downloadCta.scrollIntoViewIfNeeded();

  const [download] = await Promise.all([
    page2.waitForEvent('download', { timeout: 60000 }),
    downloadCta.click(),
  ]);

  const downloadDir = path.join(process.cwd(), 'downloads');
  if (!fs.existsSync(downloadDir)) {
    fs.mkdirSync(downloadDir);
  }

  const fileName = await download.suggestedFilename();
  await download.saveAs(path.join(downloadDir, fileName));
});
