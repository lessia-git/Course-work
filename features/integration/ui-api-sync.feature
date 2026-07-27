@auth @integration
Feature: UI and API integration
  Verify that UI actions are reflected in API responses.

  Scenario: Created income appears in API response
    Given I prepare a unique test run
    When I add a test income of 100000 UAH
    And I send a GET request to "/api/v2.0/incomes"
    Then the response status should be 200
    And the response should be valid JSON
    And the JSON response should contain the test income comment
