import {Page, Locator, expect} from '@playwright/test';

export class InvestorHomePage {
    readonly page: Page;
    readonly mainMenu: Locator;
    readonly whyInvestorFlow: Locator;

    constructor(page: Page){
        this.page = page;
        this.mainMenu = page.getByTitle('Open Main Menu');
        this.whyInvestorFlow = page.getByRole('heading', { name: ' AI Powered Intelligence for Private Markets'});

    }

    async goto(){
        await this.page.goto('/');
    }

    async openMenu(){
        await expect(this.mainMenu).toBeVisible();
        await this.mainMenu.click();
    }
}