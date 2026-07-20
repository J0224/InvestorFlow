import {Page, Locator, expect} from '@playwright/test';

export class InvestorHomePage {
    readonly page: Page;
    readonly mainMenu: Locator;
    readonly soluctions: Locator;
    readonly whyInvestorFlow: Locator;
    readonly investorFlowAI: Locator;
    readonly technologies: Locator;
    readonly resources: Locator;
    readonly support: Locator;


    constructor(page: Page){
        this.page = page;
        this.mainMenu = page.getByTitle('Open Main Menu');
        this.soluctions = page.getByRole('link', { name: 'Solutions Toggle Submenu' });
        this.whyInvestorFlow = page.getByRole('link', { name: 'Why InvestorFlow? Toggle' });
        this.investorFlowAI = page.getByRole('link', { name: 'InvestorFlow AI Toggle Submenu' });
        this.technologies = page.getByRole('link', { name: 'Technology Toggle Submenu' });
        this.resources = page.getByRole('link', { name: 'Resources Toggle Submenu' });
        this.support = page.getByRole('link', { name: 'Support Toggle Submenu' })


    }

    async goto(){
        await this.page.goto('/');
    }

    async openMenu(){
        await expect(this.mainMenu).toBeVisible();
        await this.mainMenu.click();
    }

    async clickOnSoluctions(){
        await expect(this.soluctions).toBeVisible();
        await this.soluctions.click();
    }

    async clickOnWhyInvestorFlow(){
        await expect(this.whyInvestorFlow).toBeVisible();
        await this.whyInvestorFlow.click();
    }

    async clickOnInvestorFlowAI(){
        await expect(this.investorFlowAI).toBeVisible();
        await this.investorFlowAI.click();
    }

    async clickOnTechnologies(){
        await expect(this.technologies).toBeVisible();
        await this.technologies.click();
    }

    async clickOnResources(){
        await expect(this.resources).toBeVisible();
        await this.resources.click();
    }

    async clickOnSupport(){
        await expect(this.support).toBeVisible();
        await this.support.click();

    }
}