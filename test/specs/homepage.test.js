const HomePage = require('../../pageobjects/HomePage');
const SearchPage = require('../../pageobjects/SearchPage');

describe('Cheapflights home page', () => {
    beforeEach(async () => { 
      await HomePage.open(); 
      await HomePage.maximize(); 
      await HomePage.waitBrowserComplete();
  });
    //TEST 1: displays the logo in the header
    it('displays the logo in the header', async () => {
    await expect(HomePage.logo).toBeDisplayed(); 
  });
     //TEST 2: ddisplays a sign-in control
    it('displays a sign-in control', async () => {
    await expect(HomePage.signInButton).toBeDisplayed();
  });
     //TEST 3: places the logo to the left of the Sign in button
    it('places the logo to the left of the Sign in button', async () => {
    await HomePage.logo.waitForDisplayed();
    await HomePage.signInButton.waitForDisplayed();

    const logoPosition = await HomePage.logo.getLocation();
    const signInPosition = await HomePage.signInButton.getLocation();

    // Logo should be positioned left of the Sign in button.
    expect(logoPosition.x).toBeLessThan(signInPosition.x);
  });
    //TEST 4: shows an error when searching with empty fields (negative)
    it('shows an error when searching with empty fields (negative)', async () => {
    await SearchPage.submitSearch();   

    await expect(HomePage.searchErrorTitle).toBeDisplayed();
    await expect(HomePage.searchErrorTitle).toHaveText(
    'An error occurred while trying to perform your search'
  );
});


});