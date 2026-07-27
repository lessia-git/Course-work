require('dotenv').config();

const baseUrl = process.env.BASE_URL ?? 'https://new.fophelp.pro';

module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: ['step-definitions/**/*.ts', 'src/framework/hooks/hooks.ts'],
    requireModule: ['tsx'],
    format: [
      'progress-bar',
      '@cucumber/pretty-formatter',
      ['html', 'reports/cucumber-report.html'],
    ],
    formatOptions: {
      snippetInterface: 'async-await',
    },
    worldParameters: {
      baseUrl,
    },
  },
};
