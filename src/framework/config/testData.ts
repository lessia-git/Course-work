export const TEST_DATA = {
  incomeAmount: 100_000,
  expenseAmount: 20_000,
  currency: 'UAH',
} as const;

export const AUTO_TEST_PREFIX = 'AUTO-TEST-';

export function createTestRunId(): string {
  return `${AUTO_TEST_PREFIX}${Date.now()}`;
}

export function incomeCommentForRun(runId: string): string {
  return `${runId}-income`;
}

export function expenseCommentForRun(runId: string): string {
  return `${runId}-expense`;
}

const MONTH_NAMES_UA = [
  'Січень',
  'Лютий',
  'Березень',
  'Квітень',
  'Травень',
  'Червень',
  'Липень',
  'Серпень',
  'Вересень',
  'Жовтень',
  'Листопад',
  'Грудень',
] as const;

const QUARTER_ROMAN = ['I', 'II', 'III', 'IV'] as const;

export function currentMonthNameUa(): string {
  return MONTH_NAMES_UA[new Date().getMonth()];
}

export function currentQuarterPattern(): RegExp {
  const quarterIndex = Math.floor(new Date().getMonth() / 3);
  const roman = QUARTER_ROMAN[quarterIndex];
  const numeric = quarterIndex + 1;
  return new RegExp(`${roman} квартал|${numeric} квартал`, 'i');
}

export function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function normalizeText(value: string): string {
  return value.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}

export function containsAmount(text: string, amount: string): boolean {
  const targetDigits = amount.replace(/[^\d]/g, '');
  const sourceDigits = normalizeText(text).replace(/[^\d]/g, '');
  const index = sourceDigits.indexOf(targetDigits);

  if (index === -1) {
    return false;
  }

  const charBefore = index > 0 ? sourceDigits[index - 1] : '';
  const charAfter =
    index + targetDigits.length < sourceDigits.length
      ? sourceDigits[index + targetDigits.length]
      : '';

  return !/\d/.test(charBefore) && !/\d/.test(charAfter);
}
