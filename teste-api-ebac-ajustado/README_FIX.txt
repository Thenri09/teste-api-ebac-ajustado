Correções aplicadas por assistente:
- Adicionado cypress/support/commands.js com comandos customizados: criarUsuario, buscarUsuarioPorId, atualizarUsuarioPorId, deletarUsuarioPorId
- Adicionado teste de exemplo em cypress/e2e/exercicio-api.cy.js que usa os comandos customizados e valida status codes e mensagens.
- Adicionado cypress.config.js com baseUrl = http://localhost:3000 e suporte apontando para commands.js
- Removidos arquivos com 'example' ou 'scaffold' se presentes.
Recomendações:
- Rode o servidor ServeRest em http://localhost:3000 antes de executar `npx cypress open` ou `npx cypress run`
- Ajuste os campos do corpo do usuário conforme a API real (nome, email, password, administrador)
