import { Then, When } from '@cucumber/cucumber';
import { TestWorld } from '../support/world';
import { expect } from '@playwright/test';

When('I click {string}', async function (this: TestWorld, buttonText: string) {
  const button = this.page.getByRole('button', { name: buttonText });
  await button.click();
});

Then('I expect to see {string}', async function (this: TestWorld, text: string) {
  const input = this.page.locator('[name="output"]');
  await expect(input).toHaveValue(text);
});
