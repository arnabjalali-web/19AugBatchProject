import { BasePage } from "./BasePage";
import { Page } from "@playwright/test";
import locator from "../Locators/locators.json"

export class systemUserPage extends BasePage
{
    constructor(page:Page)
    {
        super(page);
    }
    async clickAdminModule(){
        await this.click(locator.systemUser.adminModule);
    }
    async enterUsername(username:string){
        await this.enterText(locator.systemUser.username,username);
    }
    async selectUserRole(role:string){
        await this.selectDropdown(locator.systemUser.userRole,
            locator.systemUser.userRoleOption.replace('{role}', role));
    }
    async selectStatus(status:string){
        await this.selectDropdown(locator.systemUser.status,
            locator.systemUser.statusOption.replace('{status}', status));
    }
    async clickSearch(){
        await this.click(locator.systemUser.searchBtn);
    }
    async verifySearchMessage(){
        await this.verifyElement(locator.systemUser.searchResult);
    }
}