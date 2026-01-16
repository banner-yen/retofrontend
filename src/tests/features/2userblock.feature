Feature: Login
  Feature Login page will work depending on the user credentials.

  Scenario: Successful login and product purchase
    Given A web browser is at the saucelabs login page
    When A user enters the username "locked_out_user", the password "secret_sauce", and clicks on the login button
    