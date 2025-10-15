const PROFILE_EMAIL = 'dharanielamurugu1797@gmail.com';

const ensureTabHasPadding = (selector) => {
  cy.get(selector)
    .should('be.visible')
    .then(($el) => {
      const padding = parseFloat($el.css('padding') || '0');
      expect(padding, `${selector} padding`).to.be.greaterThan(8);
    });
};

describe('04 - Settings UI audit', () => {
  beforeEach(() => {
    cy.loginViaMailtrap('/settings/profile');
  });

  it('shows profile tab with expected copy and spacing', () => {
    cy.contains('h1, h2', /settings/i)
      .should('be.visible')
      .invoke('text')
      .then((text) => {
        const header = text.trim();
        expect(header.toLowerCase()).to.include('settings');
        expect(header).to.not.match(/\s{2,}/);
      });

    ensureTabHasPadding('[data-testid="settings-profile-panel"], .profile-panel');
    cy.contains(PROFILE_EMAIL).should('be.visible');
  });

  it('renders Downloads and Integrations tabs with consistent styling', () => {
    const tabs = [
      { label: /downloads/i, panel: '[data-testid="settings-downloads-panel"], .downloads-panel' },
      {
        label: /integrations/i,
        panel: '[data-testid="settings-integrations-panel"], .integrations-panel',
      },
    ];

    tabs.forEach(({ label, panel }) => {
      cy.contains('button, a', label)
        .should('be.visible')
        .click({ force: true });

      ensureTabHasPadding(panel);

      cy.contains(panel, label).should('exist');
    });
  });

  it('navigates from settings to Dashboard and back', () => {
    cy.get('a[href*="/dashboard"]', { timeout: 10000 })
      .first()
      .should('be.visible')
      .click({ force: true });

    cy.location('pathname', { timeout: 10000 }).should('include', 'dashboard');

    cy.go('back');
    cy.location('pathname', { timeout: 10000 }).should('include', 'settings');
  });
});
