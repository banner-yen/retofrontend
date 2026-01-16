Feature: Login
  Feature Login page will work depending on the user credentials.

  Scenario: Successful login and product purchase
    Given A web browser is at the saucelabs login page
    When A user enters the username "standard_user", the password "secret_sauce", and clicks on the login button
    Then the user should be redirected to the products page
    When the user adds a product to the cart