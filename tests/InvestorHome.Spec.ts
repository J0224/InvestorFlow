import {InvestorHomePage} from '../pages/InvestorHomePage';
import {test} from '@playwright/test';

test.describe('IvestorFlowHomePage', () => {
    

    test('Go to home page of IvestorFlow', async ({page}) => {
        const home = new InvestorHomePage(page);

        await home.goto();
        await home.openMenu();

    });

    test('Click on soluctions', async ({page}) => {
        const home = new InvestorHomePage(page);
        await home.goto();
        await home.openMenu();
        await home.clickOnSoluctions()

    });

    test('Click on Why InvestorFlow?', async ({page}) => {
        const home = new InvestorHomePage(page);
        await home.goto();
        await home.openMenu();
        await home.clickOnWhyInvestorFlow();

    });

    test('Click on investorFlow AI', async ({page}) => {
        const home = new InvestorHomePage(page);
        await home.goto();
        await home.openMenu();
        await home.clickOnInvestorFlowAI();

    });

     test('Click on Technologies', async ({page}) => {
        const home = new InvestorHomePage(page);
        await home.goto();
        await home.openMenu();
        await home.clickOnTechnologies();

    });

     test('Click on Resouces', async ({page}) => {
        const home = new InvestorHomePage(page);
        await home.goto();
        await home.openMenu();
        await home.clickOnResources();

    });

     test('Click on Support', async ({page}) => {
        const home = new InvestorHomePage(page);
        await home.goto();
        await home.openMenu();
        await home.clickOnSupport();

    });


});

