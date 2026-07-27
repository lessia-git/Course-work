# course-work-playwright
Автоматизоване тестування веб-додатку https://new.fophelp.pro/

## Технології
Мова TypeScript 
BDD-фреймворк Cucumber.js
API Playwright
CI/CD GitHub Actions

Тестові записи мають префікс `AUTO-TEST-` і видаляються після сценарію. Ручні дані на акаунті не чіпаються.

## Структура проєкту

```
course-work-playwright/
├── .github/workflows/ci.yml   # GitHub Actions pipeline
├── features/                  # Gherkin-сценарії
│   ├── api/
│   ├── e2e/
│   └── integration/
├── step-definitions/            # кроки Cucumber
├── src/framework/
│   ├── api/                     # ApiClient, AuthClient
│   ├── pages/                   # Page Object Model
│   ├── helpers/                 # cleanup тестових даних
│   ├── hooks/                   # lifecycle браузера
│   └── config/                  # тестові константи
├── reports/                     # HTML-звіт (генерується, не в git)
├── cucumber.js
├── package.json
└── .env.example
```

## Запуск після клонування

### 1. Вимоги

- Node.js 20+
- npm 9+

### 2. Встановлення

```bash
git clone <url-репозиторію>
cd course-work-playwright
npm install
npx playwright install chromium
```

Відредагуй `.env`:

```env
FOP_EMAIL=your@email.com
FOP_PASSWORD=your-password
BASE_URL=https://new.fophelp.pro
```

Без `.env` сценарії з тегом `@auth` будуть пропущені (skipped).

### 4. Запуск тестів

```bash
# усі сценарії
npm test

# лише API
npm run test:api

# лише E2E UI
npm run test:e2e

# інтеграційні
npm run test:integration

# UI з видимим браузером (Windows/macOS/Linux)
npm run test:headed
```

### 5. HTML-звіт

Після кожного запуску `npm test` звіт зберігається в:

```
reports/cucumber-report.html
```

## CI/CD (GitHub Actions)

Pipeline: `.github/workflows/ci.yml`

**Тригери:** push / pull request на `main` або `master`, ручний запуск (`workflow_dispatch`).

**Кроки:**
1. checkout
2. Node.js 20 + `npm ci`
3. Playwright Chromium
4. `npm run test:ci`
5. upload артефакту `cucumber-html-report` (HTML-звіт, 30 днів)

### Secrets для GitHub

У репозиторії: **Settings → Secrets and variables → Actions → New repository secret**

| Secret | Опис |
|---|---|
| `FOP_EMAIL` | email тестового акаунта |
| `FOP_PASSWORD` | пароль тестового акаунта |

Після push на `main`/`master` workflow запуститься автоматично. Звіт — у вкладці **Actions → run → Artifacts**.
