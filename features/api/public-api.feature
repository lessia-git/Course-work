Feature: Public API responses
  Simple checks for endpoints discovered in browser Network tab.

  Scenario: Homepage returns HTML document
    When I send a GET request to "/"
    Then the response status should be 200
    And the response content type should contain "text/html"

  Scenario: Incomes API requires Bearer authentication
    When I send a GET request to "/api/v2.0/incomes"
    Then the response status should be 401
    And the response header "www-authenticate" should contain "Bearer"

  Scenario: Refresh token endpoint without session returns client error
    When I send a GET request to "/api/react/authenticate/refresh"
    Then the response status should be 400
