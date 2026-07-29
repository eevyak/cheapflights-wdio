class BasePage {
    async open(path = '/') 
    { 
        await browser.url(path); 
    }

    async maximize() 
    { 
        await browser.maximizeWindow(); 
    }

    async pause(ms) {
        await browser.pause(ms);
    }

    async clickWhenReady(element) {
         await element.waitForClickable(); 
         await element.click(); 
        }
    async firstDisplayed(selectors, description) {
        for (const selector of selectors) {
            const element = await $(selector);
            if (await element.isDisplayed().catch(() => false)) return element;
        }
        throw new Error(`Could not find a visible ${description}. Checked: ${selectors.join(', ')}`);
    }

    async waitBrowserComplete() {
    await browser.waitUntil(
      async () => (await browser.execute(() => document.readyState)) === 'complete',
      { timeout: 15000, timeoutMsg: 'Page did not load correctly' }
    );
  }
}
module.exports = BasePage;