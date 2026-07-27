import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import {
  createTestRunId,
  expenseCommentForRun,
  incomeCommentForRun,
  TEST_DATA,
} from '../src/framework/config/testData';

Given('I prepare a unique test run', async function () {
  this.testRunId = createTestRunId();
  this.incomeComment = incomeCommentForRun(this.testRunId);
  this.expenseComment = expenseCommentForRun(this.testRunId);
  this.reportSubmittedByTest = false;
  this.taxMarkedPaidByTest = false;

  await this.incomesPage.open();
  this.incomesCountBefore = await this.incomesPage.getTableRowCount();
  await this.expensesPage.open();
  this.expensesCountBefore = await this.expensesPage.getTableRowCount();
});

When('I add a test income of {int} UAH', async function (amount: number) {
  const added = await this.incomesPage.addIncome(amount, this.incomeComment);
  expect(added, 'incomes table should grow by one row').toBeGreaterThanOrEqual(1);
});

When('I add a test expense of {int} UAH', async function (amount: number) {
  const added = await this.expensesPage.addExpense(amount, this.expenseComment);
  expect(added, 'expenses table should grow by one row').toBeGreaterThanOrEqual(1);
});

Then('the incomes table should contain the test income', async function () {
  await this.incomesPage.open();
  await this.incomesPage.expectRecordWithComment(this.incomeComment);

  const countAfter = await this.incomesPage.getTableRowCount();
  expect(countAfter).toBeGreaterThan(this.incomesCountBefore);
});

Then('the expenses table should contain the test expense', async function () {
  await this.expensesPage.open();
  await this.expensesPage.expectRecordWithComment(this.expenseComment);

  const countAfter = await this.expensesPage.getTableRowCount();
  expect(countAfter).toBeGreaterThan(this.expensesCountBefore);
});

When(
  'I add an income of {int} UAH with comment {string}',
  async function (amount: number, comment: string) {
    await this.incomesPage.addIncome(amount, comment);
  },
);

When(
  'I add an expense of {int} UAH with comment {string}',
  async function (amount: number, comment: string) {
    await this.expensesPage.addExpense(amount, comment);
  },
);

Then('the incomes page should contain {string}', async function (comment: string) {
  await this.incomesPage.open();
  await this.incomesPage.expectRecordWithComment(comment);
});

Then('the expenses page should contain {string}', async function (comment: string) {
  await this.expensesPage.open();
  await this.expensesPage.expectRecordWithComment(comment);
});

When('I open the taxes page', async function () {
  await this.taxesPage.open();
});

Then('the taxes page should show data for the current month', async function () {
  await this.taxesPage.expectCurrentMonthHasTaxData();
});

When('I mark current month taxes as paid', async function () {
  this.taxMarkedPaidByTest = await this.taxesPage.markCurrentMonthTaxAsPaid();
});

Then('the current month tax row should be marked as paid', async function () {
  await this.taxesPage.expectCurrentMonthTaxPaid();
});

When('I open the reports page', async function () {
  await this.reportsPage.open();
});

Then('the current quarter report should be visible', async function () {
  await this.reportsPage.expectCurrentQuarterReportVisible();
});

When('I submit the current quarter report if pending', async function () {
  this.reportSubmittedByTest =
    await this.reportsPage.submitCurrentQuarterReportIfPending();
});

Then(
  'the current quarter report should be submitted or already submitted',
  async function () {
    await this.reportsPage.expectQuarterReportSubmittedOrAlreadySubmitted();
  },
);

export { TEST_DATA };
