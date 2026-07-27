import { Page, expect } from '@playwright/test';
import { currentMonthNameUa } from '../config/testData';

export class TaxesPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/taxes/all');
    await this.page.waitForSelector('text=Знайдено:', { timeout: 15_000 });
    await this.page
      .getByText('Завантаження')
      .waitFor({ state: 'hidden', timeout: 15_000 })
      .catch(() => undefined);

    const calculateButton = this.page.getByRole('button', {
      name: /Розрахувати перші податки|Розрахувати/i,
    });
    try {
      await calculateButton.waitFor({ state: 'visible', timeout: 3000 });
      await calculateButton.click();
      await this.page.waitForTimeout(3000);
    } catch {
      // Ignore if not present
    }

    await this.page.waitForTimeout(2000);
  }

  monthRow() {
    return this.page
      .locator('table tbody tr')
      .filter({ hasText: currentMonthNameUa() })
      .first();
  }

  /** Assert taxes table has data for the current month (no exact totals). */
  async expectCurrentMonthHasTaxData(): Promise<void> {
    await expect
      .poll(async () => {
        const foundText = await this.page.getByText(/Знайдено:/).innerText();
        const hasRecords = !/0\s+запис/i.test(foundText);
        const monthVisible = (await this.monthRow().count()) > 0;
        return hasRecords && monthVisible;
      }, { timeout: 30_000 })
      .toBeTruthy();

    const monthRow = this.monthRow();
    await expect(monthRow).toBeVisible();

    const rowText = await monthRow.innerText();
    expect(/\d/.test(rowText), 'month row should contain calculated amounts').toBeTruthy();
  }
  
  async markCurrentMonthTaxAsPaid(): Promise<boolean> {
    const unpaidRow = this.page
      .locator('table tbody tr.unpaid-row')
      .filter({ hasText: currentMonthNameUa() })
      .first();

    if ((await unpaidRow.count()) === 0) {
      const paidRow = this.page
        .locator('table tbody tr.paid-row')
        .filter({ hasText: currentMonthNameUa() })
        .first();
      if ((await paidRow.count()) > 0) {
        return false;
      }
      throw new Error(`No tax row found for the current month: ${currentMonthNameUa()}`);
    }

    await unpaidRow.locator('button').first().click();
    await this.page.waitForTimeout(1500);
    return true;
  }

  async expectCurrentMonthTaxPaid(): Promise<void> {
    const unpaidRow = this.page
      .locator('table tbody tr.unpaid-row')
      .filter({ hasText: currentMonthNameUa() });
    await expect(unpaidRow).toHaveCount(0);
  }
}
