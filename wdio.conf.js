const path = require('node:path');

exports.config = {
    runner: 'local',
    specs: ['./test/specs/**/*.test.js'],
    suites: {
        web: ['./test/specs/homepage.test.js', './test/specs/navigation.test.js', './test/specs/flightSearch.test.js'],
        api: ['./test/specs/apiBooking.test.js']
    },
    maxInstances: 1,
    capabilities: [{
        browserName: 'chrome',
         'wdio:enforceWebDriverClassic': true,
        'goog:chromeOptions': { args: ['--disable-extensions', '--disable-notifications'] }
    }],
    logLevel: 'warn',
    baseUrl: process.env.BASE_URL || 'https://www.cheapflights.com.au',
    waitforTimeout: 15_000,
    connectionRetryTimeout: 120_000,
    connectionRetryCount: 3,
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: { ui: 'bdd', timeout: 60_000 },
    afterTest: async function (_test, _context, { error }) {
        if (error) await browser.saveScreenshot(path.join(process.cwd(), 'test-results', `${Date.now()}-failure.png`));
    },
    suites: {
    web: [
        './test/specs/homepage.test.js',
        './test/specs/navigation.test.js',
        './test/specs/flightSearch.test.js'
    ],
    api: [
        './test/specs/apiBooking.test.js'
    ]
}
};