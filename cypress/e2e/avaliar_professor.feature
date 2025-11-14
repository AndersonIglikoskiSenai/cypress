@avaliar-professor
@educacao
Feature: Avaliar Professor
  Como um aluno
  Eu quero avaliar um professor
  Para fornecer feedback sobre seu desempenho

  Scenario: Avaliar a Prof. Ana Costa com sucesso
    Given que eu estou na página de login do EduAvalia
    When eu clico em "Acessar como Aluno"
    Then eu devo estar na página de avaliação
    When eu procuro pela Prof. Ana Costa
    And eu clico para avaliar a Prof. Ana Costa
    And eu marco respostas para todas as perguntas
    And eu clico no botão "Enviar"
    Then eu devo ver uma mensagem de sucesso
