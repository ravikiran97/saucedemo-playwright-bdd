Feature: Purchase a product
  As a shopper
  I want to complete a purchase
  So that I can receive the product I choose

  Background:
    Given I am on the SauceDemo login page

  Scenario: Successful purchase of a single product
    When I log in with valid credentials
    And I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"
    When I checkout with customer details:
      | firstName | John  |
      | lastName  | Doe   |
      | postalCode| 90210 |
    Then I should see the order confirmation page
