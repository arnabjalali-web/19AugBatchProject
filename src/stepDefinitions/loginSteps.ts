import { Given, When, Then } from "@cucumber/cucumber";
import { page } from "../hooks/hooks";
import { LoginPage } from "../Pages/LoginPage";
import { URLS } from "../config/env";

let login:LoginPage;

Given('user navigate to url', async function (){
       login = new LoginPage(page);
       await login.navigateToUrl(URLS.url);
});

When('user enter username as {string}', async function (username:string) {
      await login.enterUsername(username);
});

When('user enter password as {string}', async function (password:string) {
      await login.enterPassword(password);
  
});

When('user click on  login button', async function () {
      await login.clickOnLogin();
  
});

Then('user should navigate on dashboard page', async function () {
      await login.verifyDashboard();
});
Then('user should see an invalid credentials message', async function () {
      await login.verifyInvalidCredentials();
});

