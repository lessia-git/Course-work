import { Given, Then, When } from '@cucumber/cucumber';
import assert from 'node:assert/strict';
import { expect } from '@playwright/test';

Given('I open the homepage', async function () {
  await this.homePage.open();
});

When('I click navigation link {string}', async function (label: string) {
  await this.homePage.clickNavLink(label);
});

Then('I should see heading {string}', async function (text: string) {
  await expect(this.homePage.heading(text)).toBeVisible();
});

Then('I should see navigation link {string}', async function (label: string) {
  await expect(this.homePage.navLink(label)).toBeVisible();
});

Then('I should see button {string}', async function (label: string) {
  await expect(this.page.getByRole('button', { name: label })).toBeVisible();
});

Then('the page URL should contain {string}', async function (part: string) {
  await this.page.waitForURL(`**${part}**`);
  assert.ok(this.page.url().includes(part), `Expected URL to contain "${part}"`);
});
