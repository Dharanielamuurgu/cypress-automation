// cypress/e2e/01-dashboard-smoke.cy.js
describe('01 - Dashboard smoke checks', () => {
  beforeEach(() => {
    cy.loginWithMagicLink(); // uses Cypress.env('MAGIC_LINK')
  });

  it('shows main metrics on the dashboard view', () => {
    cy.location('pathname').should('include', '/dashboard');
    cy.contains(/dashboard/i).should('be.visible');
    cy.get('body').should('contain.text', 'Asset');
    cy.get('body').should('contain.text', 'Vulnerab');
  });
});
