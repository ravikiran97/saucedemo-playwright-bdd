Feature: Login to SauceDemo
  As a shopper
  I want to log in to SauceDemo
  So that I can view available products

  Background:
    Given I am on the SauceDemo login page

  Scenario: Successful login with the standard user
    When I log in with valid credentials
    Then I should see the products page

  Scenario Outline: Failed login with invalid credentials
    When I log in with username "<username>" and password "<password>"
    Then I should see a login error "<message>"

    Examples:
      | username         | password     | message                                                            |
      | locked_out_user  | secret_sauce | Epic sadface: Sorry, this user has been locked out.                |
      | standard_user    | wrong_pass   | Epic sadface: Username and password do not match any user in this service |
