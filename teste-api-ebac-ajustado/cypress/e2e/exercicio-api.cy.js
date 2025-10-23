/// <reference types="cypress" />

describe('Exercício - API /usuarios', () => {
  const baseUser = {
    nome: "Usuário Teste",
    email: `usuario${Date.now()}@teste.com`,
    password: "senha123",
    administrador: "true"
  }

  it('Deve criar, atualizar e deletar um usuário usando comandos customizados', () => {
    // Criar usuário
    cy.criarUsuario(baseUser).then((res) => {
      expect(res.status).to.be.oneOf([200,201])
      const body = res.body
      expect(body).to.have.property('_id').or.have.property('id')
      const id = body._id || body.id || body._userId

      // Buscar usuário criado
      cy.buscarUsuarioPorId(id).then((r2) => {
        expect(r2.status).to.equal(200)
        expect(r2.body).to.have.property('email', baseUser.email)
      })

      // Atualizar usuário
      const novo = { nome: "Nome Alterado", email: `alterado${Date.now()}@teste.com`, password: "senha123", administrador: "true" }
      cy.atualizarUsuarioPorId(id, novo).then((r3) => {
        expect(r3.status).to.be.oneOf([200,201])
        // Validar retorno padrão da API (mensagem ou corpo)
        if (r3.body.message) {
          expect(r3.body.message.toLowerCase()).to.include('atualizado')
        }
      })

      // Deletar usuário
      cy.deletarUsuarioPorId(id).then((r4) => {
        expect(r4.status).to.be.oneOf([200,204])
      })
    })
  })
})
