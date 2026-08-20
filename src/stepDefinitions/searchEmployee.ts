import { Given, When, Then } from "@cucumber/cucumber";
import { page } from "../hooks/hooks";
import { searchEmployeePage } from "../Pages/searchEmplyeePage";

let searchEmployee:searchEmployeePage;

When('user click on {string} from the left navigation menu',async function (string) {
         searchEmployee = new searchEmployeePage(page);
         await searchEmployee.clickOnPIM();
});

When('user enter the employee name as {string}',async function (employeeName:string) {
        await searchEmployee.clickOnEmployeeName();
        await searchEmployee.enterEmployeeName(employeeName);
});

When('user enters employee Id {string}',async function (employeeId:string) {
        await searchEmployee.enterEmployeeId(employeeId);
});
When('user click on employee search button', async function () {
        await searchEmployee.clickSearchButton();
});
