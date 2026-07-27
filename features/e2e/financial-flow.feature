@auth @e2e-flow
Feature: Financial flow with authenticated user
  Create income and expense for the current month, verify taxes reflect new data,
  mark taxes as paid, and submit the quarterly report when pending.

  Scenario: Income, expense, taxes and report for current month
    Given I prepare a unique test run
    When I add a test income of 100000 UAH
    Then the incomes table should contain the test income
    When I add a test expense of 20000 UAH
    Then the expenses table should contain the test expense
    When I open the taxes page
    Then the taxes page should show data for the current month
    When I mark current month taxes as paid
    Then the current month tax row should be marked as paid
    When I open the reports page
    Then the current quarter report should be visible
    When I submit the current quarter report if pending
    Then the current quarter report should be submitted or already submitted
