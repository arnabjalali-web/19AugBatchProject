import { Given, When, Then } from "@cucumber/cucumber";
import { page } from "../hooks/hooks";
import { systemUserPage } from "../Pages/systemUserPage";

let systemUser:systemUserPage;

When('user click on "Admin" from the left navigation menu', async function () {
    systemUser = new systemUserPage(page);
    await systemUser.clickAdminModule();
  
});

When('user enter user name as {string}', async function (username:string) {
    await systemUser.enterUsername(username);

});

When('user select role as {string}', async function (role:string) {
   await systemUser.selectUserRole(role);
});

When('user select status as {string}', async function (status:string) {
     await systemUser.selectStatus(status);
});

When('user click on search button', async function () {
     await systemUser.clickSearch();
});

Then('application should show {int} record', async function (int) {
     await systemUser.verifySearchMessage();
});
