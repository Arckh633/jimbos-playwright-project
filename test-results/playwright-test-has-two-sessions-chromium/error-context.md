# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: playwright-test.spec.ts >> has two sessions
- Location: tests/e2e-tests/playwright-test.spec.ts:3:5

# Error details

```
TypeError: received is not iterable
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - text: This is just a demo of TodoMVC for testing, not the
    - link "real TodoMVC app." [ref=e3] [cursor=pointer]:
      - /url: https://todomvc.com/
  - generic [ref=e5]:
    - generic [ref=e6]:
      - heading "todos" [level=1] [ref=e7]
      - textbox "What needs to be done?" [active] [ref=e8]
    - generic [ref=e9]:
      - checkbox "❯Mark all as complete" [ref=e10]
      - generic [ref=e11]: ❯Mark all as complete
      - list [ref=e12]:
        - listitem [ref=e13]:
          - generic [ref=e14]:
            - checkbox "Toggle Todo" [ref=e15]
            - generic [ref=e16]: Buy some salsa
            - text: ×
    - generic [ref=e17]:
      - generic [ref=e18]:
        - strong [ref=e19]: "1"
        - text: item left
      - list [ref=e20]:
        - listitem [ref=e21]:
          - link "All" [ref=e22] [cursor=pointer]:
            - /url: "#/"
        - listitem [ref=e23]:
          - link "Active" [ref=e24] [cursor=pointer]:
            - /url: "#/active"
        - listitem [ref=e25]:
          - link "Completed" [ref=e26] [cursor=pointer]:
            - /url: "#/completed"
  - contentinfo [ref=e27]:
    - paragraph [ref=e28]: Double-click to edit a todo
    - paragraph [ref=e29]:
      - text: Created by
      - link "Remo H. Jansen" [ref=e30] [cursor=pointer]:
        - /url: http://github.com/remojansen/
    - paragraph [ref=e31]:
      - text: Part of
      - link "TodoMVC" [ref=e32] [cursor=pointer]:
        - /url: http://todomvc.com
```

# Test source

```ts
  1  | import { chromium, expect, test } from '@playwright/test';
  2  | 
  3  | test('has two sessions', async () => {
  4  |   const browser = await chromium.launch({ headless: false });
  5  | 
  6  |   const contextA = await browser.newContext();
  7  |   const contextB = await browser.newContext();
  8  | 
  9  |   const pageA = await contextA.newPage();
  10 |   const pageB = await contextB.newPage();
  11 | 
  12 |   await Promise.all([
  13 |     pageA.goto('https://demo.playwright.dev/todomvc'),
  14 |     pageB.goto('https://demo.playwright.dev/todomvc'),
  15 |   ]);
  16 | 
  17 |   await pageA.pause();
  18 | 
  19 |   await pageA.getByPlaceholder('What needs to be done?').fill('Buy some salsa');
  20 |   await pageA.keyboard.press('Enter');
  21 |   await pageB.getByPlaceholder('What needs to be done?').fill('Cut the grass');
  22 |   await pageB.keyboard.press('Enter');
  23 | 
  24 |   await pageA.pause();
  25 | 
> 26 |   await expect(pageA.title()).toContain('React • TodoMVC');
     |                               ^ TypeError: received is not iterable
  27 |   await expect(pageB.title()).toContain('React • TodoMVC');
  28 | 
  29 |   await expect(pageA.getByText('Buy some salsa')).toBeVisible();
  30 |   await expect(pageB.getByText('Cut the grass')).toBeVisible();
  31 | });
  32 | 
```