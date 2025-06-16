// cypress/e2e/add_expense_steps.js
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('que eu estou na página inicial do Dev.Finance', () => { // CORRIGIDO: Adicionado "que " no início da string
  // Visita a URL base configurada em cypress.config.js
  cy.visit('/');
  // Verifica se a página foi carregada corretamente procurando pelo título
  cy.get('img[alt="Logo do Dev Finance"]').should('be.visible');

});

When('eu clico no botão {string}', (buttonText) => {
  // Encontra o botão pelo texto e clica nele
  cy.contains('a.button.new', buttonText).click();
});

When('eu preencho a descrição como {string}', (description) => {
  // Preenche o campo de descrição (input com id="description")
  cy.get('#description').type(description);
});

When('eu preencho o valor como {string}', (amount) => {
  // Preenche o campo de valor (input com id="amount")
  // Remove o ponto decimal para que o Cypress digite apenas números e o ponto.
  // O site dev-finance usa vírgula como separador decimal.
  // A função type() no Cypress não formata números automaticamente.
  // O site converte automaticamente o ponto para vírgula no input.
  cy.get('#amount').type(amount);
});

When('eu preencho a data como {string}', (date) => {
  // Preenche o campo de data (input com id="date")
  cy.get('#date').type(date);
});

When('eu clico no botão Salvar no formulário', () => {
  // Para o botão Salvar dentro do formulário modal, que pode ser confundido com outros botões.
  cy.get('button').contains('Salvar').click();
});

Then('eu devo ver a transação {string} com o valor {string} e a data {string} na tabela', (description, amount, date) => {
     // Verifica se a tabela contém a transação com os valores corretos
    const valorFormatado = `-R$ ${amount.substring(1)}`;

    cy.get('table tbody tr').each(($row) => {
      cy.wrap($row).should('contain', description)
        .and('contain', valorFormatado)
        .and('contain', date);
    });
    });