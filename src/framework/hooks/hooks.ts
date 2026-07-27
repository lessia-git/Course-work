import {
  After,
  Before,
  setDefaultTimeout,
  setWorldConstructor,
  Status,
} from '@cucumber/cucumber';
import { Browser, BrowserContext, chromium } from 'playwright';
import { ApiClient } from '../api/ApiClient';
import { AuthClient, getTestCredentials } from '../api/AuthClient';
import { CleanupHelper } from '../helpers/CleanupHelper';
import { ExpensesPage } from '../pages/ExpensesPage';
import { HomePage } from '../pages/HomePage';
import { IncomesPage } from '../pages/IncomesPage';
import { ReportsPage } from '../pages/ReportsPage';
import { TaxesPage } from '../pages/TaxesPage';
import { CustomWorld } from '../world/CustomWorld';

setDefaultTimeout(90_000);
setWorldConstructor(CustomWorld);

let browser: Browser;
let context: BrowserContext;

Before(async function (this: CustomWorld) {
  browser = await chromium.launch({
    headless: process.env.HEADED !== 'true',
  });
  context = await browser.newContext({
    baseURL: this.baseUrl,
    locale: 'uk-UA',
  });

  this.page = await context.newPage();
  this.page.on('dialog', async (dialog) => {
    await dialog.accept();
  });

  this.apiClient = new ApiClient(context.request, this.baseUrl);
  this.authClient = new AuthClient(this.apiClient);
  this.homePage = new HomePage(this.page);
  this.incomesPage = new IncomesPage(this.page);
  this.expensesPage = new ExpensesPage(this.page);
  this.taxesPage = new TaxesPage(this.page);
  this.reportsPage = new ReportsPage(this.page);
});

Before({ tags: '@auth' }, async function (this: CustomWorld) {
  const credentials = getTestCredentials();
  if (!credentials) {
    return 'skipped';
  }

  const loginResponse = await this.authClient.login(
    credentials.email,
    credentials.password,
  );

  if (loginResponse.status() !== 200) {
    throw new Error(`Login failed with status ${loginResponse.status()}`);
  }
});

Before({ tags: '@e2e-flow or @integration' }, async function (this: CustomWorld) {
  await CleanupHelper.clearAutoTestRecords(this.page);
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status !== Status.PASSED) {
    try {
      const screenshot = await this.page.screenshot({
        path: `reports/${scenario.pickle.name.replace(/[^a-zA-Z0-9]/g, '_')}-failed.png`,
      });
      await this.attach(screenshot, 'image/png');
    } catch (err) {
      console.error('Failed to take screenshot:', err);
    }
  }
  await context?.close();
  await browser?.close();
});

After({ tags: '@e2e-flow or @integration' }, async function (this: CustomWorld) {
  await CleanupHelper.cleanupAfterScenario(
    this.page,
    this.reportSubmittedByTest,
  );
});
