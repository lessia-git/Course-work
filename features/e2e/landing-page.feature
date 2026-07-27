Feature: Landing page UI smoke
  Basic browser checks for the public FOP Help site.

  Scenario: Homepage shows welcome content
    Given I open the homepage
    Then I should see heading "Ласкаво просимо до FOP Help"
    And I should see navigation link "Прибутки"
    And I should see button "Увійти"

  Scenario: User can open Incomes section
    Given I open the homepage
    When I click navigation link "Прибутки"
    Then the page URL should contain "/incomes"
