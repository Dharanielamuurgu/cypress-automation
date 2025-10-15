import SignInPage from '../../support/pageObjects/signInPage';

const signInPage = new SignInPage();

const assertDashboardLanding = () => {
  cy.contains('Dashboard', { timeout: 15000 }).should('be.visible');
  cy.location('pathname', { timeout: 15000 }).should('include', '/dashboard');
};

describe('01 - Authentication flows', () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    signInPage.navigate();
  });

  it('signs in with email + password when credentials are provided', function () {
    const email = Cypress.env('TEST_EMAIL');
    const password = Cypress.env('TEST_PASSWORD');

    if (!email || !password) {
      cy.log('Skipping email/password login: TEST_EMAIL or TEST_PASSWORD not configured.');
      this.skip();
    }

    signInPage.enterEmail(email);
    signInPage.clickContinue();

    cy.get('input[type="password"]').should('be.visible').type(password, { log: false });
    cy.contains('button', /Sign in|Continue/i).click();

    assertDashboardLanding();
  });

  it('launches Microsoft SSO flow', () => {
    cy.window().then((win) => {
      cy.stub(win, 'open').as('windowOpen');
    });

    signInPage.clickContinueWithMicrosoft();

    cy.get('@windowOpen')
      .should('have.been.called')
      .its('firstCall.args.0')
      .should('include', 'login.microsoftonline.com');
  });

  it('launches Google SSO flow', () => {
    cy.window().then((win) => {
      cy.stub(win, 'open').as('windowOpen');
    });

    signInPage.clickContinueWithGoogle();

    cy.get('@windowOpen')
      .should('have.been.called')
      .its('firstCall.args.0')
      .should('include', 'accounts.google.com');
  });

  it('logs in via passwordless email and lands on the dashboard', () => {
    cy.loginViaMailtrap('/dashboard');
    assertDashboardLanding();
  });
});

