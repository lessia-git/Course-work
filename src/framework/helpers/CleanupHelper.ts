import { Page } from 'playwright';
import { AUTO_TEST_PREFIX, currentQuarterPattern } from '../config/testData';
import { ExpensesPage } from '../pages/ExpensesPage';
import { IncomesPage } from '../pages/IncomesPage';

export class CleanupHelper {
  static async clearAutoTestRecords(page: Page): Promise<void> {
    const incomesPage = new IncomesPage(page);
    const expensesPage = new ExpensesPage(page);

    await incomesPage.open();
    await incomesPage.deleteRecordsByCommentPrefix(AUTO_TEST_PREFIX);

    await expensesPage.open();
    await expensesPage.deleteRecordsByCommentPrefix(AUTO_TEST_PREFIX);
  }

  static async revertReportIfSubmittedByTest(
    page: Page,
    submittedByTest: boolean,
  ): Promise<void> {
    if (!submittedByTest) {
      return;
    }

    await page.goto('/reports/all');
    await page.waitForSelector('text=Знайдено:', { timeout: 15_000 }).catch(() => undefined);

    const quarterRow = page
      .locator('table tbody tr')
      .filter({ hasText: currentQuarterPattern() })
      .first();

    if (!(await quarterRow.count())) {
      return;
    }

    if ((await quarterRow.innerText()).includes('Подано')) {
      await quarterRow.locator('button').first().click();
      await page.waitForTimeout(1500);
    }
  }

  static async cleanupAfterScenario(
    page: Page,
    reportSubmittedByTest: boolean,
  ): Promise<void> {
    await CleanupHelper.revertReportIfSubmittedByTest(page, reportSubmittedByTest);
    await CleanupHelper.clearAutoTestRecords(page);
  }
}
