# Cheapflights Automation — Technical Exam

End-to-end UI and API test automation for [Cheapflights AU](https://www.cheapflights.com.au)
built with **WebdriverIO** + **Mocha**, structured using the **Page Object Model**.

## Tech Stack

- **Test Runner:** WebdriverIO
- **Framework:** Mocha (BDD)
- **Language:** JavaScript (Node.js)
- **Browser:** Chrome (classic WebDriver protocol)
- **API assertions:** Chai + native `fetch`
- **Reporter:** spec

## Coverage

### UI Tests
| Spec | Scenarios |
|------|-----------|
| `homepage.test.js` | Logo display, sign-in control, logo/sign-in layout, empty-search error (negative) |
| `navigation.test.js` | Opens flight search from the hamburger menu |
| `flightSearch.test.js` | Round-trip search, one-way, multi-city, direct-only, and "No flights found" (negative) |

### API Tests (`apiBooking.test.js`)
Full CRUD flow against the [Restful Booker API](https://restful-booker.herokuapp.com) including negative cases:
- POST create + full field assertions
- Malformed JSON rejection (negative)
- GET by ID + 404 for unknown ID (negative)
- PUT update + no-token denial (negative)
- DELETE + no-token denial (negative)

## Project Structure

Project-Folder/
    pageobjects/
        BasePage.js
        HomePage.js
        SearchPage.js
        ResultPage.js
    test/
        specs/
            homepage.test.js
            navigation.test.js
            flightSearch.test.js
            apiBooking.test.js
    wdio.conf.js
    package.json


## Prerequisites

- **Node.js** 18 or newer (required for native `fetch` in the API tests)
- **Google Chrome** installed

## Setup

```bash
git clone https://github.com/eevyak/cheapflights-wdio.git
cd cheapflights-wdio
npm install
Running the Tests
# Run all tests
npm test

# Run the UI suite only
npx wdio run wdio.conf.js --suite web

# Run the API suite only
npx wdio run wdio.conf.js --suite api

# Run a single spec file
npx wdio run wdio.conf.js --spec ./test/specs/flightSearch.test.js