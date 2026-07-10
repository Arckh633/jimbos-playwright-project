import { devices, expect, test } from '@playwright/test';

const iPhone = devices['iPhone 13'];

async function runScenario(page: any, label: string) {
  await page.goto('https://playwright.dev', { waitUntil: 'domcontentloaded' });

  //   Verify main heading exists (stable across desktop and mobile)
  const heading = page.getByRole('heading', {
    name: 'Playwright enables reliable',
  });

  await expect(heading).toBeVisible();

  const getStartedLink = page.getByRole('link', { name: 'Get started' });
  await expect(getStartedLink).toBeVisible();
  await page.pause();
  // Visual badge to indicate which scenario is being tested (desktop or mobile)
  await page.evaluate((text) => {
    const badge = document.createElement('div');
    badge.textContent = `Tested on ${text}`;
    badge.style.position = 'fixed';
    badge.style.top = '90px';
    badge.style.left = '30px';
    badge.style.backgroundColor = 'red';
    badge.style.color = 'navy';
    badge.style.padding = '10px';
    badge.style.borderRadius = '10px solid green';
    badge.style.fontSize = '20px';
    badge.style.fontWeight = 'bold';
    badge.style.font = 'Arial, sans-serif';
    document.body.appendChild(badge);
  }, label);
}

test.describe('Cross-platform testing', () => {
  test('Desktop: Playwright Homepage Behaviour', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await runScenario(page, 'Desktop run');
    await page.pause();
  });
});

test.use({ ...iPhone });

test('Mobile: Playwright homepage behaviour', async ({ page }) => {
  await runScenario(page, 'Mobile Run - iPhone 13');
  await page.pause();
});
