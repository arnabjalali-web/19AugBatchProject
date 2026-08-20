import { BasePage } from "../Pages/BasePage";
import { Page } from "@playwright/test";
import locator from "../Locators/locators.json"

export class searchEmployeePage extends BasePage
{
    constructor(page:Page)
    {
        super(page);
    }
    async clickOnPIM(){
        await this.click(locator.searchEmployee.pimModule);
    }
    async clickOnEmployeeName(){
        await this.click(locator.searchEmployee.nameInputField);
    }
    async enterEmployeeName(employeeName:string){
        await this.enterText(locator.searchEmployee.nameInputField,employeeName);
    }
    async selectEmployeeName() {
        await this.click(locator.searchEmployee.dropdownOption);
    }
    async enterEmployeeId(employeeId:string){
        await this.enterText(locator.searchEmployee.employeeId,employeeId);
    }
    async clickSearchButton(){
        await this.click(locator.searchEmployee.searchEmp);
    }
    async verifyEmployee(){
        await this.verifyElement(locator.searchEmployee.SearchEmpResult);
    }
}