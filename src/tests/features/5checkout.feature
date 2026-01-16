Feature: Checkout process
  The user can complete the purchase process until confirmation.
  @banner
  Scenario: User completes the checkout successfully
    Given A web browser is at the saucelabs login page
    When A user enters the username "standard_user", the password "secret_sauce", and clicks on the login button
    Then the user should be redirected to the products page
    When the user adds a product to the cart
    And the user navigates to the cart
    And the user starts the checkout process
    And the user enters valid checkout information
    Then the user completes the purchase
    And the user should see the confirmation message
    