const BasePage = require('./BasePage');
class SearchPage extends BasePage {
    get fromInput() { return $('[role="combobox"][aria-label*="Origin location"]'); }
    get toInput() { return $('[role="combobox"][aria-label*="Destination location"]'); }
    get departureDate() { return $('[role="button"][aria-label*="Departure date"]'); }
    get tripType() { return $('[role="combobox"][aria-label="Trip type"]');}
    get searchButton() { return $('[type="submit"][aria-label*="Search"]'); }
    get fromRecentSearch (){return $('#recent-searches-heading');}
    get tripTypeSelector() {return $('[role="combobox"][aria-label*="Trip type"]'); }

async searchFlight({ origin, destination, departureDate, returnDate, tripType, oneWay = false }) {
  //if one-way, pick trip direction
  if (oneWay) {
    await this.selectTripDirection('One-way');
  }

  await this.pickLocation(this.fromInput, origin);
  await this.pickLocation(this.toInput, destination);

  await this.departureDate.click();
  await this.selectCalendarDate(departureDate);

  // Return date only if NOT one-way
  if (!oneWay && returnDate) {
    await this.selectCalendarDate(returnDate);
  }

  await this.selectTripType(tripType);
  await browser.keys('Escape');
}


async pickLocation(input, query) {
  await input.click();
  await input.clearValue();
  await input.addValue(query);

  const spinner = await $('svg.v0n5');
  if (await spinner.isExisting()) {
    await spinner.waitForExist({ timeout: 10000, reverse: true });
  }
  await this.selectLocation(query);
}

async selectLocation(location) {
  const option = await $(`li[role="option"][aria-label*="${location}"]`);
  await option.waitForExist({ timeout: 15000 });
  await option.waitForClickable({ timeout: 15000 });
  await option.click();
}

async selectTripType(tripType) {
  await this.tripType.click();
  const option = await $(`[role="radio"][aria-label="${tripType}"]`);
  await option.waitForExist({ timeout: 10000 });
  await option.waitForClickable({ timeout: 10000 });
  await option.click();
}

    
async selectCalendarDate(accessibleDate) {
  await this.clickWhenReady(await $(`[aria-label*="${accessibleDate}"]`));
}


get tripcomCheckbox() {
  return $('//label[normalize-space()="Trip.com"]/preceding-sibling::span/input[@type="checkbox"]');
}

async uncheckTripComIfSelected() {
  const checkbox = await this.tripcomCheckbox;

 
  // Check if no checkbox, it will just proceed with no error.
  if (!(await checkbox.isExisting())) {
    return;
  }

  if (await checkbox.isSelected()) {
    await checkbox.click();
  }
}

get directFlightCheckBox(){
  return $('//*[text()="Direct flights only"]');
}

async enableDirectFlightsOnly() {
  const label = await this.directFlightCheckBox;
  await label.waitForExist({ timeout: 10000 });

  const checkbox = await $('input[type="checkbox"][aria-label*="Direct" i]');

  if (await checkbox.isExisting()) {
    if (!(await checkbox.isSelected())) {
      await this.clickWhenReady(label);
    }
  } else {
    // Fallback: Click the label instead
    await this.clickWhenReady(label);
  }
}

async submitSearch() {
  await this.uncheckTripComIfSelected();
  await this.searchButton.click();
}

async clearInput(input) {
  const container = await input.$('..');     
  const clearBtn = await container.$('.c_neb-item-button');

  if (await clearBtn.isExisting() && await clearBtn.isDisplayed()) {
    await clearBtn.click();
    await clearBtn.waitForExist({ timeout: 5000, reverse: true });
  }
}

async selectTripDirection(direction) {  // 'Return', 'One-way', 'Multi-city'
  await this.tripTypeSelector.click();

  await browser.waitUntil(
    async () => (await this.tripTypeSelector.getAttribute('aria-expanded')) === 'true',
    { timeout: 5000, timeoutMsg: 'Trip type dropdown did not open' }
  );

  const option = await $(`#flight-trip-type-dropdown [role="option"][aria-label="${direction}"]`);
  await option.waitForClickable({ timeout: 10000 });
  await option.click();
}



get legRows()          { return $$('.f-iD-row'); }
get addFlightButton()  { return $('//*[normalize-space()="Add another flight"]'); }
get clearAllButton()   { return $('//*[normalize-space()="Clear all"]'); }

async searchMultiCity(legs) {
  await this.selectTripDirection('Multi-city');
  await this.ensureLegRows(legs.length);

  for (let i = 0; i < legs.length; i++) {
    await this.fillLeg(i, legs[i]);
  }
}

async ensureLegRows(needed) {
  let rows = await this.legRows;
  while (rows.length < needed) {
    await this.clickWhenReady(this.addFlightButton);
    await browser.pause(400);   
    rows = await this.legRows;
  }
}

async fillLeg(index, { origin, destination, departureDate }) {

  const row = (await this.legRows)[index];
  const from = await row.$('input[aria-label="Origin location"]');
  const to   = await row.$('input[aria-label="Destination location"]');
  const depart = await row.$('[role="button"][aria-label="Departure date"]');

  await this.pickLocationInRow(from, origin);
  await this.pickLocationInRow(to, destination);

  await depart.click();
  await this.selectCalendarDate(departureDate);
}

async pickLocationInRow(input, query) {
  await input.click();
  await input.clearValue();
  await input.addValue(query);

  await browser.waitUntil(
    async () => (await $$('li[role="option"]')).length > 0,
    { timeout: 15000, timeoutMsg: `No suggestion for "${query}"` }
  );
  await this.selectLocation(query);
}
//One Way Scenario
async searchOneWay({ origin, destination, departureDate, tripType }) {
  await this.selectTripDirection('One-way');

  await this.pickLocation(this.fromInput, origin);
  await this.pickLocation(this.toInput, destination);

  await this.departureDate.click();
  await this.selectCalendarDate(departureDate);
  // No return date for One Way scenario
  await this.selectTripType(tripType); // (Economy, First, etc.)
}

}
module.exports = new SearchPage();