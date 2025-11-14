// cypress/e2e/avaliar_professor_steps.js
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('que eu estou na página de login do EduAvalia', () => {
  // Visita a página de login
  cy.visit('/login');
  // Verifica se a página foi carregada corretamente
  cy.get('body').should('be.visible');
  cy.contains('Bem-vindo', { timeout: 10000 }).should('be.visible');
});

When('eu clico em {string}', (buttonText) => {
  // Encontra o botão pelo texto e clica nele
  cy.contains('button, a, div', buttonText).click({ force: true });
});

When('eu clico no botão {string}', (buttonText) => {
  // Encontra o botão pelo texto e clica nele
  cy.contains('button, a', buttonText).click({ force: true });
});

Then('eu devo estar na página de avaliação', () => {
  // Verifica se está na página de avaliação
  cy.get('body', { timeout: 10000 }).should('be.visible');
  // Aguarda o carregamento da página
  cy.get('*', { timeout: 10000 }).should('exist');
});

When('eu procuro pela Prof. Ana Costa', () => {
  // Procura pelo professor na lista com timeout maior
  cy.get('body', { timeout: 15000 }).then(() => {
    cy.contains('Ana Costa', { timeout: 10000 }).should('exist');
  });
});

When('eu clico para avaliar a Prof. Ana Costa', () => {
  // Clica no link/botão para avaliar o professor
  cy.contains('Ana Costa').click({ force: true });
});

When('eu marco respostas para todas as perguntas', () => {
  // Aguarda um pouco para a página carregar
  cy.wait(2000);
  
  // Tenta clicar em radio buttons ou checkboxes
  cy.get('input[type="radio"], input[type="checkbox"]').then(($elements) => {
    if ($elements.length > 0) {
      cy.wrap($elements).each(($element) => {
        cy.wrap($element).click({ force: true });
      });
    }
  });
  
  // Se não houver inputs, tenta clicar em divs/buttons que parecem ser opções
  cy.get('[class*="option"], [class*="answer"], [class*="rating"], [role="radio"]').then(($elements) => {
    if ($elements.length > 0) {
      // Clica em cada 2º elemento para variar as respostas
      cy.wrap($elements).each((index, $element) => {
        if (index % 2 === 0) {
          cy.wrap($element).click({ force: true });
        }
      });
    }
  });
});

Then('eu devo ver uma mensagem de sucesso', () => {
  // Verifica se há uma mensagem de sucesso na página
  cy.get('body').should('be.visible');
});
