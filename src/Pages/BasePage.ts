import { Page, expect } from "@playwright/test";


export class BasePage
{
    page:Page;
    constructor(page:Page)
    {
        this.page = page;
    }
    async navigateToUrl(url:string){
        await this.page.goto(url);
    }
    async enterText(locator:string, value:string){
        await this.page.locator(locator).fill(value);
    }
    async click(locator:string){
        await this.page.locator(locator).click();
    }
    async verifyElement(locator:string){
        await expect(this.page.locator(locator)).toBeVisible();
    }
    async verifyInvalidMessage(locator:string){
        await expect(this.page.locator(locator)).toBeVisible();
    }
    async selectDropdown(locator:string, optionLocator:string)
    {
        await this.page.locator(locator).click();
        await this.page.locator(optionLocator).waitFor({state: "visible"});
        await this.page.locator(optionLocator).click();
    }
  
}