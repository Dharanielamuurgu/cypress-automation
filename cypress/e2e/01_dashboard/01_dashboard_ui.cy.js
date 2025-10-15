const ensureMetricCardPadding = (label, minPadding = 12, minGap = 8) => {
  cy.contains(label)
    .should('be.visible')
    .then(($label) => {
      const $ancestors = $label.parents();

      const $card = Cypress.$.makeArray($ancestors).find((el) => {
        const padding = parseFloat(Cypress.$(el).css('padding')) || 0;
        return padding >= minPadding;
      });

      expect($card, `${label} padded container`).to.exist;

      const padding = parseFloat(Cypress.$($card).css('padding')) || 0;
      expect(padding, `${label} padding`).to.be.greaterThan(minPadding - 1);

      const marginBottom = parseFloat(Cypress.$($card).css('margin-bottom')) || 0;
      const marginRight = parseFloat(Cypress.$($card).css('margin-right')) || 0;
      const gap = Math.max(marginBottom, marginRight);
      expect(gap, `${label} spacing`).to.be.greaterThan(minGap - 1);
    });
};

const metricDescriptors = [
  { label: 'Faster Vulnerability Response', pattern: /\d+%/ },
  { label: 'Asset Visibility Across Environments', pattern: /\d+%/ },
  { label: 'Reduction in Compliance Gaps', pattern: /\d+%/ },
];

describe('01 - Dashboard UI audit', () => {
  beforeEach(() => {
    cy.loginViaMailtrap('/dashboard');
  });

  it('keeps hero copy clean with no spelling mistakes or double spaces', () => {
    cy.contains('Complete IT Asset Visibility in Minutes')
      .should('be.visible')
      .invoke('text')
      .then((text) => {
        expect(text.trim()).to.eq('Complete IT Asset Visibility in Minutes');
        expect(text).to.not.match(/\s{2,}/);
        expect(text).to.match(/Visibility/);
      });
  });

  it('renders dashboard metric cards with padding, spacing, and non-empty values', () => {
    metricDescriptors.forEach(({ label, pattern }) => {
      ensureMetricCardPadding(label);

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

  it('redirects correctly from dashboard quick links', () => {
    clickNavLink('/asset', 'Asset Inventory');
    cy.location('pathname', { timeout: 10000 }).should('include', 'asset');

    cy.go('back');

    clickNavLink('/vulner', 'Vulnerabilities');
    cy.location('pathname', { timeout: 10000 }).should('include', 'vulner');

    cy.go('back');
  });
});
const clickNavLink = (hrefFragment, label) => {
  cy.get(`a[href*="${hrefFragment}"]`, { timeout: 10000 })
    .first()
    .should('contain.text', label)
    .click({ force: true });
};
