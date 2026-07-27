import { Given, Then, When } from '@cucumber/cucumber';
import assert from 'node:assert/strict';

When('I send a GET request to {string}', async function (path: string) {
  this.apiResponse = await this.apiClient.get(path);
  this.responseBodyText = await this.apiResponse.text();
  try {
    this.responseJson = JSON.parse(this.responseBodyText);
  } catch {
    this.responseJson = undefined;
  }
});

Then('the response should be valid JSON', function () {
  assert.notEqual(
    this.responseJson,
    undefined,
    `Expected JSON body, got: ${this.responseBodyText?.slice(0, 200)}`,
  );
});

Then('the JSON response should contain {string}', function (expected: string) {
  const body = JSON.stringify(this.responseJson ?? '');
  assert.ok(
    body.includes(expected),
    `Expected JSON to contain "${expected}", got: ${body.slice(0, 200)}`,
  );
});

Then('the JSON response should contain the test income comment', function () {
  assert.ok(this.incomeComment, 'test income comment was not initialized');
  const body = JSON.stringify(this.responseJson ?? '');
  assert.ok(
    body.includes(this.incomeComment),
    `Expected JSON to contain "${this.incomeComment}", got: ${body.slice(0, 200)}`,
  );
});

Then('the response status should be {int}', function (expectedStatus: number) {
  assert.equal(this.apiResponse?.status(), expectedStatus);
});

Then(
  'the response content type should contain {string}',
  function (expectedPart: string) {
    const contentType = this.apiResponse?.headers()['content-type'] ?? '';
    assert.ok(
      contentType.includes(expectedPart),
      `Expected content-type to include "${expectedPart}", got "${contentType}"`,
    );
  },
);

Then(
  'the response header {string} should contain {string}',
  function (headerName: string, expectedPart: string) {
    const headerValue = this.apiResponse?.headers()[headerName.toLowerCase()] ?? '';
    assert.ok(
      headerValue.includes(expectedPart),
      `Expected header "${headerName}" to include "${expectedPart}", got "${headerValue}"`,
    );
  },
);
