import type { Page, Locator } from '@playwright/test';

export class TodoPage {
  private readonly inputBox: Locator;
  private readonly todoItems: Locator;

  constructor(public readonly page: Page) {
    this.inputBox = this.page.getByPlaceholder('What needs to be done?');
    this.todoItems = this.page.getByTestId('todo-item');
  }

  async goto(): Promise<void> {
    await this.page.goto('https://demo.playwright.dev/todomvc/');
  }

  async addToDo(text: string): Promise<void> {
    await this.inputBox.fill(text);
    await this.inputBox.press('Enter');
  }

  async removeToDo(text: string): Promise<void> {
    const todo = this.todoItems.filter({ hasText: text });
    await todo.hover();
    await todo.getByLabel('Delete').click();
  }

  async countToDos(): Promise<number> {
    return this.todoItems.count();
  }

  async removeAll(): Promise<void> {
    while ((await this.todoItems.count()) > 0) {
      await this.todoItems.first().hover();
      await this.todoItems.getByLabel('Delete').first().click();
    }
  }
}
