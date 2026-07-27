import { Page, expect } from '@playwright/test';
import { TransactionFormPage } from './TransactionFormPage';

export class IncomesPage extends TransactionFormPage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.page.goto('/incomes');
    await this.page.waitForSelector('text=Знайдено:', { timeout: 15_000 });
    await this.page
      .getByText('Завантаження')
      .waitFor({ state: 'hidden', timeout: 15_000 })
      .catch(() => undefined);
  }

  async addIncome(amount: number, comment: string): Promise<number> {
    await this.open();
    const countBefore = await this.getTableRowCount();
    await this.openAddForm(/Додати прибуток/);
    await this.fillAndSubmit(amount, comment);
    const countAfter = await this.getTableRowCount();
    return countAfter - countBefore;
  }

  async expectRecordWithComment(comment: string): Promise<void> {
    await expect(
      this.page.locator('table tbody tr').filter({ hasText: comment }).first(),
    ).toBeVisible({
      timeout: 15_000,
    });
  }
}
