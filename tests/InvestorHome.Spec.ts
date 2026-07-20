import {InvestorHomePage} from '../pages/InvestorHomePage';
import {test} from '@playwright/test';

test.describe('IvestorFlowHomePage', () => {

    test('Go to home page of IvestorFlow', async ({page}) => {
        const home = new InvestorHomePage(page);

        await home.goto();
        await home.openMenu();

    });

});

