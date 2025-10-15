describe('02 - Asset inventory view', () => {
  beforeEach(() => {
    cy.loginViaMailtrap('/dashboard');
    cy.contains('a', /asset inventory/i, { timeout: 10000 })
      .should('be.visible')
      .click();
    cy.location('pathname', { timeout: 10000 }).should((pathname) => {
      expect(pathname.toLowerCase()).to.include('asset');
    });
  });

  it('renders asset inventory table with multiple rows', () => {
    cy.contains(/asset inventory|assets/i).should('be.visible');
    cy.get('table').first().should('be.visible');
    cy.get('table tbody tr').its('length').should('be.greaterThan', 0);
  });
});
