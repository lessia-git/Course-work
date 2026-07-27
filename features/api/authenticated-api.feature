@auth
Feature: Authenticated API responses
  Checks that login works and protected endpoints return data.

  Scenario: User roles are available after login
    When I send a GET request to "/api/react/authenticate/roles"
    Then the response status should be 200
    And the response should be valid JSON
    And the JSON response should contain "Users"

  Scenario: Incomes endpoint is accessible after login
    When I send a GET request to "/api/v2.0/incomes"
    Then the response status should be 200
    And the response should be valid JSON
