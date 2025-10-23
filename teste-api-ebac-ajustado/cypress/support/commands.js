// Custom commands for API tests
Cypress.Commands.add('criarUsuario', (usuario) => {
  return cy.request({
    method: 'POST',
    url: '/usuarios',
    failOnStatusCode: false,
    body: usuario
  })
})

Cypress.Commands.add('deletarUsuarioPorId', (id) => {
  return cy.request({
    method: 'DELETE',
    url: `/usuarios/${id}`,
    failOnStatusCode: false
  })
})

Cypress.Commands.add('buscarUsuarioPorId', (id) => {
  return cy.request({
    method: 'GET',
    url: `/usuarios/${id}`,
    failOnStatusCode: false
  })
})

Cypress.Commands.add('atualizarUsuarioPorId', (id, body) => {
  return cy.request({
    method: 'PUT',
    url: `/usuarios/${id}`,
    failOnStatusCode: false,
    body
  })
})
