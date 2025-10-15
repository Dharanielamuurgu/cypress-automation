describe('03 - Vulnerabilities view', () => {
  beforeEach(() => {
    cy.loginViaMailtrap('/dashboard');
    cy.contains('a', /vulnerabilities/i, { timeout: 10000 })
      .should('be.visible')
      .click();
    cy.location('pathname', { timeout: 10000 }).should((pathname) => {
      expect(pathname.toLowerCase()).to.include('vulner');
    });
  });

  it('shows vulnerability entries with severity badges', () => {
    cy.contains(/vulnerabilities/i).should('be.visible');
    cy.get('table').first().should('be.visible');
    cy.get('table tbody tr').its('length').should('be.greaterThan', 0);
    cy.get('body').should('contain.text', 'CVE');
    cy.get('body').invoke('text').should('match', /critical|high|medium|low/i);
  });

  it('capitalizes Freshservice label on Create Ticket CTA', () => {
    cy.get('table tbody tr').first().click();
    cy.contains('button', /create ticket/i).should('be.visible').click();

    cy.contains(/select tool/i, { timeout: 10000 })
      .should('be.visible')
      .click({ force: true });

    cy.get('body')
      .contains(/freshservice/i)
      .click({ force: true });

    cy.contains('button', /create ticket in/i)
      .invoke('text')
      .then((text) => {
        const label = text.trim();
        expect(label).to.include('Freshservice');
        expect(label).to.not.include('freshservice');
      });

    cy.contains(/close|cancel/i).click({ force: true });
  });
});
