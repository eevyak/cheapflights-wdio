const BasePage = require('./BasePage');
class HomePage extends BasePage {
    open() { return super.open('/'); }
    get logo() { return $('.gPDR-logo-image'); }
    get signInButton() { return $('[role="button"][aria-label="Sign in"]'); }
    get hamburgerMenu() { return $('[role="button"][aria-label="Open main navigation"]'); }
    get navigationDrawer() { return $('[role="dialog"][aria-label="Navigation menu"]'); }
    get searchErrorTitle() { return $('.GRvf-title'); }
}
module.exports = new HomePage();