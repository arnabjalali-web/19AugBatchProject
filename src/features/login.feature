Feature: OrangeHRM login

Background: 
Given user navigate to url

Scenario: Login with valid credentials
When user enter username as "Admin"
When user enter password as "admin123"
When user click on  login button
Then user should navigate on dashboard page  

@regression
Scenario Outline: Login with invalid credentials using an invalid username
When user enter username as "<username>"
When user enter password as "<password>"
When user click on  login button
Then user should see an invalid credentials message

Examples: 


         
         | username | password |
         | Admin1   | adin12   |
         


