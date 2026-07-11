import { test as base } from '@playwright/test';
import { TodoPage } from '@pages/todo-page';

type MyFixtures = {
  todoPage: TodoPage;
};

export const test = base.extend<MyFixtures>({
  todoPage: async ({ page }, use) => {
    // Set up the fixture.
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await todoPage.addToDo('Cook pizza');
    await todoPage.addToDo('Eat pizza');

    // Use the fixture value in the text
    await use(todoPage);

    // Remove all todo items
    await todoPage.removeAll();
  },
});

export { expect } from '@playwright/test';
