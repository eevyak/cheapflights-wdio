const HomePage = require('../../pageobjects/HomePage');
const SearchPage = require('../../pageobjects/SearchPage');
const ResultsPage = require('../../pageobjects/ResultPage');

describe('Flight search', () => {
    beforeEach(async () => { 
        await browser.reloadSession();
        await HomePage.open(); 
        await HomePage.maximize(); 
        await HomePage.waitBrowserComplete();
        const fromElement = await SearchPage.fromInput; // Origin location
        const toElement = await SearchPage.toInput;     // Destination location
        await SearchPage.clearInput(fromElement); 
        await SearchPage.clearInput(toElement);
 
    });
    //TEST 1: searches a valid route and displays results
    it('searches a valid route and displays results', async () => {
    const flight = {
        origin: 'Manila',
        destination: 'Boracay',
        departureDate: 'August 20 2026',
        returnDate: 'August 27 2026',
        tripType: 'Economy',
    };
    await SearchPage.searchFlight(flight);
    await SearchPage.submitSearch();
    await ResultsPage.verifyFlightResultSummary();
    
    });

    //TEST 2: displays "No flights found" for a route with no available flights
    it('displays "No flights found" for a route with no available flights', async () => {
    const flight = {
    origin: 'Boracay',
    destination: 'Bergen',        // change the route that has no flight
    departureDate: 'August 31 2026',
    returnDate: 'August 31 2026',
    tripType: 'First',
    };

    
    await SearchPage.searchFlight(flight);
    await SearchPage.submitSearch();
    await ResultsPage.waitForNoResults();
    await expect(ResultsPage.noResultsMessage).toHaveText('No flights found');
    console.log('Verified: No flights found message is displayed.');
    });

  //TEST 3: searches a direct-only flight and displays results
  it('searches a direct-only flight and displays results', async () => {
  const flight = {
    origin: 'Manila',
    destination: 'Boracay',
    departureDate: 'August 25 2026',
    returnDate: 'August 30 2026',
    tripType: 'Economy',   
  };

  await SearchPage.searchFlight(flight);
  await SearchPage.enableDirectFlightsOnly(); 
  await SearchPage.submitSearch();

  await ResultsPage.verifyFlightResultSummary();
  await ResultsPage.verifyDirectFlightChecked();

});

//TEST 4: searches a one-way flight and displays results
it('searches a one-way flight and displays results', async () => {
    await SearchPage.searchFlight({
    origin: 'Manila',
    destination: 'Boracay',
    departureDate: 'August 8 2026',
    tripType: 'Economy',
    oneWay: true, // this is required for one-way flight scenario
  });
    await SearchPage.submitSearch();
    await browser.pause(3000);
    await ResultsPage.verifyFlightResultSummary();
});

//TEST 5: searches a multi-city itinerary and displays results
it('searches a multi-city itinerary and displays results', async () => {
  await SearchPage.searchMultiCity([
    { origin: 'Manila',  destination: 'Boracay', departureDate: 'August 27 2026' },
    { origin: 'Boracay', destination: 'Cebu',    departureDate: 'August 28 2026' },
    { origin: 'Cebu',    destination: 'Manila',  departureDate: 'August 29 2026' },
  ]);
  await SearchPage.submitSearch();
    // Wait the page to load (document.readyState)
    await browser.waitUntil(
    async () => (await browser.execute(() => document.readyState)) === 'complete',
    { timeout: 15000, timeoutMsg: 'Page did not load correcly' }
    );
  //Multi-City result  flights logs
  const fullResult = await ResultsPage.getFlightResultSummary();
  console.log(`Multi-city result: ${fullResult}`);
  await expect(fullResult).toMatch(/^\d[\d,]*\s+of\s+\d[\d,]*\s+flights$/i);
});

});