Feature: Seacrh System user

Background: 
Given user navigate to url
When user enter username as "Admin"
When user enter password as "admin123"
When user click on  login button



Scenario: Search system user by valid data
When user click on "Admin" from the left navigation menu
When user enter user name as "admin"
When user select role as "Admin"
When user select status as "Enabled"
When user click on search button
Then application should show 1 record