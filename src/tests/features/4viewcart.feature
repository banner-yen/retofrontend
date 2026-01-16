Feature: View cart
  The user can see the products added to the shopping cart.

  Scenario: User views the products in the cart
    Given A web browser is at the saucelabs login page
    When A user enters the username "standard_user", the password "secret_sauce", and clicks on the login button
    Then the user should be redirected to the products page
    When the user adds a product to the cart
    And the user navigates to the cart
    Then the user should see the added product in the cart