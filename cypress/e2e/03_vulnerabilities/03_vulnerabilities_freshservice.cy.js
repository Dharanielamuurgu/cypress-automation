describe('Freshservice button text check', () => {
  beforeEach(() => {
    cy.loginViaMailtrap('/dashboard');
    cy.contains('a', /vulnerabilities/i, { timeout: 10000 })
      .should('be.visible')
      .click();
    cy.location('pathname', { timeout: 10000 }).should((pathname) => {
      expect(pathname.toLowerCase()).to.include('vulner');
    });
  });

  it('should render the Create Ticket CTA with Freshservice capitalized', () => {
    cy.get('table tbody tr').first().click();
    cy.contains('button', /create ticket/i).should('be.visible').click();

    cy.contains(/select tool/i, { timeout: 10000 }).should('be.visible').click({ force: true });
    cy.get('body').contains(/freshservice/i).click({ force: true });

    cy.contains('button', /create ticket in/i)
      .invoke('text')
      .then((text) => {
        const trimmed = text.trim();
        expect(trimmed).to.eq('Create Ticket in Freshservice');
      });

    cy.contains(/close|cancel/i).click({ force: true });
  });
});
