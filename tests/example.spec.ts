import { chromium, expect, test } from "@playwright/test";

test("has title", async ({ page }) => {
  const browser = await chromium.launch({ headless: false });

  const contextA = await browser.newContext();
  const contextB = await browser.newContext();

  const pageA = await contextA.newPage();
  const pageB = await contextB.newPage();

  await Promise.all([
    pageA.goto("https://playwright.dev/todomvc"),
    pageB.goto("https://playwright.dev/todomvc"),
  ]);

  await pageA.pause();
});

test("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Click the get started link.
  await page.getByRole("link", { name: "Get started" }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();
});
