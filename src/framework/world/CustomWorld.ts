import { APIResponse, Page } from 'playwright';
import { ApiClient } from '../api/ApiClient';
import { AuthClient } from '../api/AuthClient';
import { ExpensesPage } from '../pages/ExpensesPage';
import { HomePage } from '../pages/HomePage';
import { IncomesPage } from '../pages/IncomesPage';
import { ReportsPage } from '../pages/ReportsPage';
import { TaxesPage } from '../pages/TaxesPage';

export interface WorldParameters {
  baseUrl: string;
}

export class CustomWorld {
  baseUrl: string;
  apiClient!: ApiClient;
  authClient!: AuthClient;
  apiResponse?: APIResponse;
  responseBodyText?: string;
  responseJson?: unknown;
  page!: Page;
  homePage!: HomePage;
  incomesPage!: IncomesPage;
  expensesPage!: ExpensesPage;
  taxesPage!: TaxesPage;
  reportsPage!: ReportsPage;

  testRunId = '';
  incomeComment = '';
  expenseComment = '';
  incomesCountBefore = 0;
  expensesCountBefore = 0;
  reportSubmittedByTest = false;
  taxMarkedPaidByTest = false;

  attach: Function;

  constructor({ parameters, attach }: { parameters: WorldParameters; attach: Function }) {
    this.baseUrl = parameters.baseUrl;
    this.attach = attach;
  }
}

declare module '@cucumber/cucumber' {
  interface IWorld extends CustomWorld {}
}

export {};
