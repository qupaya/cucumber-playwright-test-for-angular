import { After, Before, IWorldOptions, setDefaultTimeout, setWorldConstructor, World } from '@cucumber/cucumber';
import { Browser, BrowserContext, chromium, Page } from '@playwright/test';

export class TestWorld extends World {
  page!: Page;
  browser!: Browser;
  context!: BrowserContext;

  constructor(opts: IWorldOptions<unknown>) {
    super(opts);
  }

  async init() {
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    await this.page.goto('http://localhost:4200');
  }

  async close() {
    await this.page.close();
    await this.context.close();
    await this.browser.close();
  }
}

setWorldConstructor(TestWorld);
setDefaultTimeout(60000);

Before(async function (this: TestWorld) {
  await this.init();
});

After(async function (this: TestWorld) {
  await this.close();
});
