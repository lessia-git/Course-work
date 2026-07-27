import { Page, expect } from '@playwright/test';
import { currentQuarterPattern } from '../config/testData';

export class ReportsPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/reports/all');
    await this.page.waitForSelector('text=Знайдено:', { timeout: 15_000 });
    await this.page
      .getByText('Завантаження')
      .waitFor({ state: 'hidden', timeout: 15_000 })
      .catch(() => undefined);

    const calculateButton = this.page.getByRole('button', {
      name: /Розрахувати/i,
    });
    try {
      await calculateButton.waitFor({ state: 'visible', timeout: 3000 });
      await calculateButton.click();
      await this.page.waitForTimeout(3000);
    } catch {
      // Ignore if not present
    }

    await this.page.waitForTimeout(1500);
  }

  quarterRow() {
    return this.page
      .locator('table tbody tr')
      .filter({ hasText: currentQuarterPattern() })
      .first();
  }

  async expectCurrentQuarterReportVisible(): Promise<void> {
    await expect
      .poll(async () => (await this.quarterRow().count()) > 0, {
        timeout: 30_000,
      })
      .toBeTruthy();

    await expect(this.quarterRow()).toBeVisible();
  }

  /** Submit only when status is pending; returns true if this call submitted the report. */
  async submitCurrentQuarterReportIfPending(): Promise<boolean> {
    await this.expectCurrentQuarterReportVisible();

    const quarterRow = this.quarterRow();
    const rowText = await quarterRow.innerText();

    if (rowText.includes('Подано')) {
      return false;
    }

    if (!rowText.includes('Очікує подачі')) {
      throw new Error(
        `Unexpected quarter report status: "${rowText.slice(0, 120)}"`,
      );
    }

    await quarterRow.locator('button').first().click();
    await this.page.waitForTimeout(2000);
    await expect(quarterRow).toContainText('Подано');
    return true;
  }

  async expectQuarterReportSubmittedOrAlreadySubmitted(): Promise<void> {
    await expect(this.quarterRow()).toContainText('Подано');
  }
}
