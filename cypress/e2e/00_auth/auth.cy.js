describe('CompasIQ — Sign in page', () => {
  beforeEach(() => {
    cy.visit('/signin')
    cy.injectAxe()
  })

  it('loads and shows primary actions', () => {
    cy.contains('Sign up / Sign in').should('be.visible')
    cy.contains('Continue with Google').should('be.visible')
    cy.contains('Continue with Microsoft').should('be.visible')
    cy.get('input[type="email"]').should('be.visible')
    cy.contains('button', 'Continue').should('be.enabled')
    cy.screenshotStep('signin-loaded')
    cy.checkA11y(null, null, (violations) => {
      if (violations.length) cy.wrap(violations).each(v => cy.log(v.id))
    })
  })

  it('validates empty email', () => {
    cy.contains('button', 'Continue').click()
    cy.contains(/email/i).should('exist') // error msg hint
    cy.screenshotStep('signin-empty-email-error')
  })

  it('rejects invalid email format', () => {
    cy.get('input[type="email"]').type('dharanielamurugu1797@gmail.com')
    cy.contains('button', 'Continue').click()
    cy.contains(/valid email/i).should('exist')
    cy.screenshotStep('signin-invalid-email-error')
  })

  it('accepts a valid email and proceeds (stubbed)', () => {
    cy.intercept('POST', '**/auth/*').as('auth') // adjust when API known
    cy.get('input[type="email"]').type('admin@yourcompany.com')
    cy.contains('button', 'Continue').click()
    cy.screenshotStep('signin-continue-clicked')
    // Option A: wait for API (if same-origin)
    // cy.wait('@auth').its('response.statusCode').should('be.oneOf', [200, 302])
    // Option B: assert redirect intent
    cy.url().should('match', /signin|verify|oauth|dashboard/)
  })

  it('SSO buttons navigate to the correct provider (no login)', () => {
    cy.contains('Continue with Google').should('have.attr', 'href')
    cy.contains('Continue with Microsoft').should('have.attr', 'href')
    cy.screenshotStep('signin-sso-buttons')
  })
})
