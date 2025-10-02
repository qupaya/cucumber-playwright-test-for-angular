Feature: Use the webapp
  As a user I want to be able to do something

  Scenario: Do the thing
    Given I am on the main page
    When I click "Foo"
    And I click "Bar"
    Then I expect to see "foobar"

  Scenario Outline: Do more things
    Given I am on the main page
    When I click "<first>"
    And I click "<second>"
    Then I expect to see "<output>"

  Examples:
    | first | second | output |
    | Foo   | Foo    | foofoo |
    | Foo   | Bar    | foobar |
    | Bar   | Foo    | barfoo |
    | Bar   | Bar    | barbar |
