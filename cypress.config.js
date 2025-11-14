// cypress.config.js
const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const esbuildPreprocessor = require('@badeball/cypress-cucumber-preprocessor/esbuild'); // Importação corrigida

module.exports = defineConfig({
  e2e: {
    // A baseUrl será usada para todos os comandos cy.visit()
    baseUrl: 'https://avade-frontend-om9i.vercel.app/',
    specPattern: 'cypress/e2e/avaliar_professor.feature', // O Cypress procurará por arquivos .feature
    supportFile: false, // Adicionado para resolver o erro "supportFile missing"
    async setupNodeEvents(on, config) {
      // Este é um plugin necessário para a integração do Cucumber
      await addCucumberPreprocessorPlugin(on, config);

      on(
        'file:preprocessor',
        createBundler({
          plugins: [esbuildPreprocessor.default(config)], // Uso corrigido
        })
      );

      return config;
    },
  },
});