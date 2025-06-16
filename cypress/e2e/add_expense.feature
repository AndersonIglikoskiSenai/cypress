@add-expense
@financeiro
Feature: Adicionar uma nova despesa
  Como um usuário do Dev.Finance
  Eu quero adicionar uma nova despesa
  Para que minhas finanças sejam atualizadas

  Scenario: Adicionar uma despesa com sucesso
    Given que eu estou na página inicial do Dev.Finance
    When eu clico no botão "Nova Transação"
    And eu preencho a descrição como "Aluguel"
    And eu preencho o valor como "-1000.00"
    And eu preencho a data como "2025-06-15"
    And eu clico no botão Salvar no formulário
    Then eu devo ver a transação "Aluguel" com o valor "-1.000,00" e a data "15/06/2025" na tabela
