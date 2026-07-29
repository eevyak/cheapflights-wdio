const BasePage = require('./BasePage');
class ResultsPage extends BasePage {

  get filteredFlights() {return $('.bE-8-filtered');}
  get totalFlights() {return $('.bE-8-total-link');}

  async getFlightResultSummary() {
  await this.filteredFlights.waitForDisplayed();

  const filteredText = await this.filteredFlights.getText();
  const totalText = await this.totalFlights.getText();

  return `${filteredText} of ${totalText}`;
  }

  get noResultsMessage() { return $('.IVAL-title'); }

  async waitForNoResults() {
  await this.noResultsMessage.waitForDisplayed({
    timeout: 20000,
    timeoutMsg: ' "No flights found" message did not displayed',
  });
  }

  async waitForPageLoad() {
  await browser.waitUntil(
    async () => (await browser.execute(() => document.readyState)) === 'complete',
    { timeout: 15000, timeoutMsg: 'Page did not load correctly' }
  );
  }

  async verifyFlightResultSummary() {
  await browser.waitUntil(
    async () => (await browser.execute(() => document.readyState)) === 'complete',
    { timeout: 15000, timeoutMsg: 'Page did not load correctly' }
  );

  // Get the result, validate and log
  const fullResult = await this.getFlightResultSummary();
  await expect(fullResult).toMatch(/^\d[\d,]*\s+of\s+\d[\d,]*\s+flights$/i);
  console.log(`Flight result returned: ${fullResult}`);
  return fullResult;
  }

  get directFlightCheckbox() { return $('#valueSetFilter-vertical-stops-0'); }

  //validate if "Direct" is checked
  async verifyDirectFlightChecked() {
  const checkbox = await this.directFlightCheckbox;
  await checkbox.waitForExist({ timeout: 10000 });

  // checking 
  const isSelected = await checkbox.isSelected();             
  const ariaChecked = await checkbox.getAttribute('aria-checked');
  await expect(isSelected).toBe(true);
  await expect(ariaChecked).toBe('true');

  console.log('Verified: Direct Flight filter is checked.');
  return isSelected;
}

}
module.exports = new ResultsPage();