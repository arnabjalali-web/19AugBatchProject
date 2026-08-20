Feature: Search Employee

Background: 
Given user navigate to url
When user enter username as "Admin"
When user enter password as "admin123"
When user click on  login button

@smoke
Scenario: Search employee with valid data
When user click on "PIM" from the left navigation menu
When user enter the employee name as "Ranga  Akunuri"
When user enters employee Id "0227"
And user click on employee search button
