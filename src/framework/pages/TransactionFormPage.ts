import { Page } from 'playwright';
import { todayIsoDate } from '../config/testData';

const MAX_DELETE_ATTEMPTS = 20;

export class TransactionFormPage {
  constructor(protected readonly page: Page) {}

  async openAddForm(buttonName: RegExp): Promise<void> {
    await this.page.getByRole('button', { name: buttonName }).click();
    await this.page.locator('#date').waitFor();
  }

  async fillAndSubmit(amount: number, comment: string): Promise<void> {
    await this.page.locator('#date').fill(todayIsoDate());
    await this.page.locator('#amount').fill(String(amount));
    await this.page.locator('#comment').fill(comment);
    await this.page.getByRole('button', { name: 'Додати', exact: true }).click();

    const toast = this.page.getByText(/(успішно додано|додано успішно)/i);
    const row = this.page.locator('table tbody tr').filter({ hasText: comment }).first();

    const [toastVisible, rowVisible] = await Promise.all([
      toast.waitFor({ state: 'visible', timeout: 20_000 }).then(() => true).catch(() => false),
      row.waitFor({ state: 'visible', timeout: 20_000 }).then(() => true).catch(() => false),
    ]);

    if (!toastVisible && !rowVisible) {
      throw new Error(`Failed to create record with comment "${comment}"`);
    }
  }

  async getTableRowCount(): Promise<number> {
    return this.page.locator('table tbody tr').count();
  }

  async deleteRecordsByCommentPrefix(prefix: string): Promise<void> {
    for (let attempt = 0; attempt < MAX_DELETE_ATTEMPTS; attempt += 1) {
      const row = this.page
        .locator('table tbody tr')
        .filter({ hasText: prefix })
        .first();

      if (!(await row.count())) {
        return;
      }

      await row.getByTitle('Видалити запис').click({ force: true });
      await this.page.waitForTimeout(1200);
    }
  }
}
