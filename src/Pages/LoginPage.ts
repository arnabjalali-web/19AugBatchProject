import { BasePage } from "./BasePage";
import { Page } from "@playwright/test";
import  Locator from "../Locators/locators.json";

export class LoginPage extends BasePage
{
    constructor(page:Page)
    {
        super(page);
    }
    async enterUsername(username:string){
        await this.enterText(Locator.login.username,username);
    }
    async enterPassword(password:string){
        await this.enterText(Locator.login.password,password);
    }
    async clickOnLogin(){
        await this.click(Locator.login.loginBtn);
    }
    async verifyDashboard(){
        await this.verifyElement(Locator.login.dashboard);
    }
    async verifyInvalidCredentials(){
        await this.verifyInvalidMessage(Locator.login.invalidCredentials);
    }
}