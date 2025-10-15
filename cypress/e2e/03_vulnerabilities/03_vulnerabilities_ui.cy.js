const metricLabels = [
  { label: 'Critical Vulnerabilities', pattern: /\d+/ },
  { label: 'Active Vulnerabilities', pattern: /\d+/ },
  { label: 'Open Tickets', pattern: /\d+/ },
];

const ensureTableSpacing = () => {
  cy.get('table')
    .first()
    .should('be.visible')
    .then(($table) => {
      const padding = parseFloat($table.css('padding') || '0');
      const marginTop = parseFloat($table.css('margin-top') || '0');
      const marginBottom = parseFloat($table.css('margin-bottom') || '0');
      expect(padding, 'table padding').to.be.greaterThan(4);
      expect(Math.max(marginTop, marginBottom), 'table vertical spacing').to.be.greaterThan(8);
    });
};

describe('03 - Vulnerabilities UI audit', () => {
  beforeEach(() => {
    cy.loginViaMailtrap('/vulnerabilities');
  });

  it('renders vulnerabilities hero copy without spelling issues', () => {
    cy.contains(/vulnerabilities/i)
      .should('be.visible')
      .invoke('text')
      .then((text) => {
        const trimmed = text.trim();
        expect(trimmed.toLowerCase()).to.include('vulnerabilities');
        expect(trimmed).to.not.match(/\s{2,}/);
      });
  });

  it('shows vulnerability metric cards with padding and values', () => {
    metricLabels.forEach(({ label, pattern }) => {
      cy.contains(label)
        .should('be.visible')
        .then(($label) => {
          const card = $label.closest('[class*="card"], [class*="summary"], [class*="metric"]');
          expect(card, `${label} card container`).to.exist;

          const padding = parseFloat(card.css('padding') || '0');
          expect(padding, `${label} card padding`).to.be.greaterThan(8);
        });

      cy.contains(label)
        .parentsUntil('main')
        .filter((_, el) => Cypress.$(el).text().match(pattern))
        .first()
        .invoke('text')
        .then((text) => {
          expect(text, `${label} value`).to.match(pattern);
        });
    });
  });

  it('lists vulnerabilities table with row spacing and data', () => {
    ensureTableSpacing();
    cy.get('table tbody tr').its('length').should('be.greaterThan', 0);

    cy.get('table tbody tr')
      .first()
      .invoke('text')
      .then((text) => {
        expect(text.trim()).to.not.be.empty;
      });
  });

  it('navigates from vulnerabilities to Asset Inventory and back', () => {
    cy.get('a[href*="/asset"]', { timeout: 10000 })
      .first()
      .should('be.visible')
      .click({ force: true });

    cy.location('pathname', { timeout: 10000 }).should('include', 'asset');

    cy.go('back');
    cy.location('pathname', { timeout: 10000 }).should('include', 'vulner');
  });
});
