if (!process.env.CYPRESS_USER) throw new Error("CYPRESS_USER not defined");

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: process.env.CYPRESS_BASE_URL,
  },
  // Make USER available inside tests as Cypress.env('USER')
  env: {
    USER: process.env.CYPRESS_USER,
    MAGIC_LINK: process.env.CYPRESS_MAGIC_LINK,
  },
});
