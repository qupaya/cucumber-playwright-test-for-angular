import { Given } from '@cucumber/cucumber';
import { TestWorld } from '../support/world';

Given('I am on the main page', async function (this: TestWorld) {
  await this.page.goto('http://localhost:4200');
});
