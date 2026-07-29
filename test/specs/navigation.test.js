const HomePage = require('../../pageobjects/HomePage');
describe('Navigation menu', () => {
    beforeEach(async () => { 
        await HomePage.open(); 
        await HomePage.maximize(); 
        await HomePage.waitBrowserComplete();
     });
    //TEST 1: opens search flight from the hamburger menu
    it('opens search flight from the hamburger menu', async () => {
        await HomePage.clickWhenReady(HomePage.hamburgerMenu);
        await expect(HomePage.navigationDrawer).toBeDisplayed();
    });
});