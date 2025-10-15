// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
// cypress/support/commands.js
Cypress.Commands.add('loginWithMagicLink', (magicLink) => {
  const link = magicLink || Cypress.env('MAGIC_LINK');

  if (!link || typeof link !== 'string' || !link.startsWith('http')) {
    throw new Error(
      'MAGIC_LINK not provided or invalid. Pass it via CYPRESS_MAGIC_LINK env var or --env MAGIC_LINK=...'
    );
  }

  // Avoid printing full token to logs
  const masked = link.replace(/([?&]token=)[^&]+/, '$1***');
  cy.log(`Visiting magic link: ${masked}`);

  // Go to the magic link; app should redirect to /dashboard if valid
  cy.visit(link, { timeout: 60_000 });

  // Wait for redirect + page to load
  cy.location('pathname', { timeout: 30_000 }).should('include', '/dashboard');
  cy.contains(/dashboard/i, { timeout: 30_000 }).should('be.visible');
});
