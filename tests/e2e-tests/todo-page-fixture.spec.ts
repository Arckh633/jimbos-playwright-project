import { test, expect } from '@fixtures/base';

test('Should add an item', async ({ todoPage }) => {
  await todoPage.addToDo('Throw away pizza box - recycling');
  expect(await todoPage.countToDos()).toBe(3);
});
