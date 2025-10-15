const requireEnv = (key) => {
  const value = Cypress.env(key);
  expect(value, `${key} env variable`).to.be.a('string').and.not.be.empty;
  return value;
};

describe('00 - Seed session via passwordless login', () => {
  it('logs in with magic link and stores the authenticated session', () => {
    // Use USER instead of TEST_EMAIL
    const email = requireEnv('USER');

    cy.log(`Using passwordless email: ${email}`);

    cy.visit('/signin');
    cy.get('input[type="email"]').should('be.visible').clear().type(email);
    cy.get('form')
      .first()
      .within(() => {
        cy.contains('button', /^(Continue|Send (code|link)|Send magic link)$/i).click();
      });

    
  });
});
