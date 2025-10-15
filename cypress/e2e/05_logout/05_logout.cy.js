const clickLogout = () => {
  cy.get('body').then(($body) => {
    const button = $body.find('button:contains("Logout"), button:contains("Sign out")');
    if (button.length) {
      cy.wrap(button.first()).click({ force: true });
      return;
    }

    const link = $body.find('a:contains("Logout"), a:contains("Sign out")');
    if (link.length) {
      cy.wrap(link.first()).click({ force: true });
      return;
    }

    cy.contains(/logout|sign out/i).click({ force: true });
  });
};

describe('05 - Logout flow', () => {
  beforeEach(() => {
    cy.loginViaMailtrap('/dashboard');
  });

  it('clears the session and returns to the sign-in page', () => {
    clickLogout();

    cy.location('pathname', { timeout: 10000 }).should('include', '/signin');
    cy.get('input[type="email"]').should('be.visible');
  });
});
